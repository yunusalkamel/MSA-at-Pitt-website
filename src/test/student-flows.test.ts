import { expect, it } from "vitest";
import { fridayDetails } from "@/hooks/usePrayerSchedule";
import { singleEvent } from "@/components/events/singleEvent";
import type { MSAEvent } from "@/data/events";
import { publicPageTitle } from "../../server/public-page.js";
import { checkForm } from "../../server/membership-health.js";
import { membershipQuestions } from "../../shared/membership-form.js";

const friday = { year: 2026, month: 12, day: 18 };
const event = {
  title: "Jummah", categories: ["jumuah"], location: "WPU Ballroom",
  startDate: "2026-12-18", timeLabel: "Friday · 1:30 PM - 2:00 PM", id: "jummah-18",
} as MSAEvent;

it("uses the exact Friday occurrence and never carries last week's room forward", () => {
  const earlier = { ...event, startDate: "2026-12-11", location: "Different room" };
  expect(fridayDetails(friday, [earlier, event])).toMatchObject({ today: true, room: event.location, minutes: 810 });
  expect(fridayDetails({ ...friday, day: 19 }, [event])).toMatchObject({ day: "2026-12-25", room: null });
});

it("preserves all-day ends and rolls a timed event over midnight", () => {
  const day = singleEvent({ ...event, timeLabel: "All day", endDate: "2026-12-20" })!;
  expect(new URL(day.google).searchParams.get("dates")).toBe("20261218/20261220");
  const late = singleEvent({ ...event, timeLabel: "11:30 PM - 1:00 AM" })!;
  expect(decodeURIComponent(late.apple)).toContain("DTEND;TZID=America/New_York:20261219T010000");
});

it("resolves published pages and visible albums while rejecting unknown and draft URLs", async () => {
  const fields = {
    "shared/visual/page/student": {kind:"page", path:"/welcome", visibility:"published", title:"Welcome"},
    "shared/visual/page/private": {kind:"page", path:"/draft", visibility:"draft", title:"Draft"},
    "shared/visual/collection/albums": {kind:"collection", items:[{slug:"gala", title:"Gala"}]},
  };
  expect(await publicPageTitle("/welcome",fields,{})).toBe("Welcome");
  expect(await publicPageTitle("/gallery/gala",fields,{})).toBe("Gala");
  for (const path of ["/missing","/draft","/gallery/other"]) expect(await publicPageTitle(path,fields,{})).toBeNull();
});

it("detects changed choices and new required Google Form questions", () => {
  type Question = { entry: string; type: string; label: string; options?: string[]; required: boolean };
  const questions: unknown[] = Object.entries(membershipQuestions as Record<string, Question>).map(([key,q]) => {
    const type = key === "groups" ? 4 : q.type === "radio" ? 2 : q.type === "textarea" ? 1 : 0;
    const options = "options" in q ? q.options?.map(option => [option.replace(" / Other", "")]) : null;
    return [null, q.label, null, type, [[Number(q.entry), options, Number(q.required)]]];
  });
  questions.push([null, "Newsletter", null, 2, [[661673493, [["No"]], 1]]]);
  const form = () => "FB_PUBLIC_LOAD_DATA_ = " + JSON.stringify([null,[null,questions]]) + ";</script>";
  expect(checkForm(form())).toBe(true);
  expect(checkForm(form().replace("Freshman", "First year"))).toBe(false);
  questions.push([null, "New question", null, 0, [[9876, null, 1]]]);
  expect(checkForm(form())).toBe(false);
});
