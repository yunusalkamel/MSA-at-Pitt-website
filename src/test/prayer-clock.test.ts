import { expect, it } from "vitest";
import { calcDay, fm } from "@/lib/prayerClock";

it("matches the Oakland ICP timetable on November 30, 2026", () => {
  const times = calcDay(40.4490, -79.9619, 2026, 11, 30);
  expect(Object.fromEntries(Object.entries(times).map(([name, time]) => [name, fm(time)]))).toEqual({
    Fajr: "6:02am",
    Sunrise: "7:23am",
    Dhuhr: "12:09pm",
    Asr: "2:35pm",
    Maghrib: "4:54pm",
    Isha: "6:15pm",
  });
});
