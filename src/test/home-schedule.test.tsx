import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HomeSchedule } from "@/design/HomeSchedule";
import type { MSAEvent } from "@/data/events";

vi.mock("@/components/SectionHeading", () => ({ default: ({ title }: {title: string}) => <h2>{title}</h2> }));

const events = Array.from({ length: 6 }, (_, i) => ({
  id: String(i), title: "Halaqah " + i, startDate: "2026-12-1" + i, timeLabel: "6:00 PM",
  location: "William Pitt Union", categories: ["halaqa"], tags: [], isPast: false,
  rsvpUrl: i === 0 ? "https://example.org/register" : undefined,
})) as MSAEvent[];

it("keeps event details available alongside registration and reveals the remaining dates in order", () => {
  render(<MemoryRouter><HomeSchedule events={events} loading={false} error={false} featured={events[0]} /></MemoryRouter>);
  expect(screen.getByRole("link", {name:"Halaqah 0"})).toHaveAttribute("href", "/events?event=0");
  expect(screen.getByText("RSVP").closest("a")).toHaveAttribute("href", events[0].rsvpUrl);
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
  fireEvent.click(screen.getByRole("button", {name:"Show more events"}));
  expect(screen.getAllByRole("heading", {level: 3}).map(n => n.textContent)).toEqual(events.map(e=>e.title));
  fireEvent.click(screen.getByRole("button", {name:"Show fewer events"}));
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
});
