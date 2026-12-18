import type { MSAEvent } from "@/data/events";
import { getTimeOnly, parseStartMinutes } from "./calendar-utils";

const zone = "America/New_York";

export function eventDateLabel(event: MSAEvent) {
  const day = new Date(event.startDate + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long", month: "short", day: "numeric",
  });
  if (event.isPast) return day;
  const time = getTimeOnly(event.timeLabel).toLowerCase().replace(/:00\b/g, "")
    .replace(/\s+([ap]m)/g, "$1").replace(/\s*[-–]\s*/g, "–")
    .replace(/([ap]m)–(?=\d+(?::\d+)?\1)/, "–");
  return [day, time].filter(Boolean).join(", ");
}

// The feed supplies Pittsburgh wall times. Keep them independent of the device zone.
function stamp(date: string, minutes = 0) {
  const instant = new Date(date + "T00:00:00Z");
  instant.setUTCMinutes(minutes);
  return instant.toISOString().replace(/[-:]/g, "").slice(0, 15);
}

function escapeText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\r\n?|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}

export function singleEvent(event: MSAEvent) {
  const time = getTimeOnly(event.timeLabel);
  const allDay = /^all day$/i.test(time);
  const startMinutes = parseStartMinutes(event);
  if (!allDay && startMinutes >= 1440) return null;
  const endTime = time.split(/\s*[-–]\s*/)[1];
  const endMinutes = endTime ? parseStartMinutes({ ...event, timeLabel: endTime }) : startMinutes;
  if (!allDay && endTime && endMinutes >= 1440) return null;
  const laterDay = event.endDate && event.endDate > event.startDate ? event.endDate : undefined;
  // A listing with no end time gets a one-hour personal reminder.
  const finish = !endTime && !laterDay ? startMinutes + 60 : endMinutes;
  const start = allDay ? stamp(event.startDate).slice(0, 8) : stamp(event.startDate, startMinutes);
  const end = allDay ? stamp(laterDay || event.startDate, laterDay ? 0 : 1440).slice(0, 8)
    : stamp(laterDay || event.startDate, finish + (!laterDay && finish < startMinutes ? 1440 : 0));
  const details = "https://msaatpitt.org/events?event=" + encodeURIComponent(event.id);
  const query = new URLSearchParams({
    action: "TEMPLATE", text: event.title, dates: start + "/" + end,
    ctz: zone, location: event.location || "", details,
  });
  const qualifier = allDay ? "VALUE=DATE" : "TZID=" + zone;
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MSA at Pitt//Events//EN", "BEGIN:VEVENT",
    "UID:" + escapeText(event.id) + "@msaatpitt.org",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART;" + qualifier + ":" + start, "DTEND;" + qualifier + ":" + end,
    "SUMMARY:" + escapeText(event.title), "LOCATION:" + escapeText(event.location || ""),
    "URL:" + details, "END:VEVENT", "END:VCALENDAR", "",
  ];
  return {
    google: "https://calendar.google.com/calendar/render?" + query,
    apple: "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n")),
  };
}
