import { useCallback, useSyncExternalStore } from "react";
import { useCalendarEvents } from "./useCalendarEvents";
import { parseStartMinutes } from "@/components/events/calendar-utils";
import type { MSAEvent } from "@/data/events";
import { calcDay } from "@/lib/prayerClock";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  year: "numeric", month: "numeric", day: "numeric",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export type PrayerLocation = "oakland" | "west";
const locations = {
  oakland: [40.4490, -79.9619],
  west: [40.4065, -80.0839],
} as const;
const listeners = new Set<() => void>();
let minuteStamp = Math.floor(Date.now() / 60000) * 60000;
let timer: ReturnType<typeof setTimeout>;

export function pittsburghDate(date: Date) {
  return Object.fromEntries(clock.formatToParts(date).map(part => [part.type, Number(part.value)]));
}

function tick() {
  clearTimeout(timer);
  const now = Date.now();
  const next = Math.floor(now / 60000) * 60000;
  if (next !== minuteStamp) {
    minuteStamp = next;
    listeners.forEach(notify => notify());
  }
  if (listeners.size > 0) timer = setTimeout(tick, 60000 - now % 60000);
}
function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) {
    tick();
    document.addEventListener("visibilitychange", tick);
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    }
  };
}
const getSnapshot = () => minuteStamp;

export function fridayDetails(date: Record<string, number>, events: MSAEvent[]) {
  const friday = new Date(Date.UTC(date.year, date.month - 1, date.day));
  const today = friday.getUTCDay() === 5;
  friday.setUTCDate(friday.getUTCDate() + (12 - friday.getUTCDay()) % 7);
  const day = friday.toISOString().slice(0, 10);
  const event = events.find(item => item.startDate === day &&
    (item.categories?.includes("jumuah") || /\bjum+[au][’']?a?h?\b/i.test(item.title)) &&
    !/cancel[l]?ed|no jum/i.test(item.title));
  const start = event ? parseStartMinutes(event) : Infinity;
  const room = event?.location?.trim();
  return {
    day, today, minutes: start < 1440 ? start : 14 * 60,
    timeConfirmed: start < 1440,
    room: room && !/^(tba|tbd|location to be announced)/i.test(room) ? room : null,
  };
}

export function usePrayerSchedule(location: PrayerLocation = "oakland", includeFriday = false) {
  const stamp = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const now = new Date(stamp);
  const date = pittsburghDate(now);
  const onDate = useCallback((year: number, month: number, day: number) => {
    const [latitude, longitude] = locations[location];
    return calcDay(latitude, longitude, year, month, day);
  }, [location]);
  const isFriday = new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay() === 5;
  const { events } = useCalendarEvents(includeFriday || isFriday);
  const friday = fridayDetails(date, events);
  const daily = onDate(date.year, date.month, date.day);
  const times = friday.today
    ? { Fajr: daily.Fajr, Sunrise: daily.Sunrise, Jummah: friday.minutes, Asr: daily.Asr, Maghrib: daily.Maghrib, Isha: daily.Isha }
    : daily;
  const minute = date.hour * 60 + date.minute;
  const next = Object.entries(times).find(([name, time]) => name !== "Sunrise" && time != null && time > minute);
  const tomorrow = new Date(Date.UTC(date.year, date.month - 1, date.day + 1));
  const tomorrowFajr = onDate(tomorrow.getUTCFullYear(), tomorrow.getUTCMonth() + 1, tomorrow.getUTCDate()).Fajr;
  return {
    now, date, times, friday, onDate, next: next?.[0] ?? "Fajr",
    minutes: next ? next[1]! - minute : tomorrowFajr == null ? null : 1440 - minute + tomorrowFajr,
  };
}
