import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import AgendaView from "@/components/events/AgendaView";
import { DesignReview } from "@/design/preview-state";
import { linkifyText } from "@/lib/linkify";
import type { MSAEvent } from "@/data/events";

afterEach(cleanup);
const event = {
  id: "agenda-check", title: "Halaqa — a longer title that needs room", startDate: "2099-01-02",
  timeLabel: "6:00 PM", location: "William Pitt Union, third floor", categories: ["halaqa"],
  tags: ["Halaqa"], description: "No RSVP needed", shortBlurb: "", isSignature: false,
  calendarFallbackUrl: "https://calendar.google.com/calendar",
} as MSAEvent;
it("retains full event information and opens details with a calendar action", () => {
  render(<MemoryRouter><DesignReview.Provider value={{ enabled: true, further: true, on: () => true }}>
    <AgendaView events={[event]} />
  </DesignReview.Provider></MemoryRouter>);
  expect(screen.getByText("Halaqa, a longer title that needs room")).toBeInTheDocument();
  expect(screen.getByText(event.location)).toBeInTheDocument();
  expect(screen.getByText("No RSVP needed")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Halaqa, a longer title/ }));
  expect(screen.getByRole("link", { name: /Add to Calendar/i })).toHaveAttribute("href", event.calendarFallbackUrl);
});
it("keeps calendar emphasis and links without allowing active HTML", () => {
  const view = render(<div>{linkifyText('<p><strong>Registration closes Friday</strong>. <em>Arrive early.</em> Open — everyone welcome. <a href="https://example.org/register">Register — here</a><script>bad()</script></p>')}</div>);
  expect(view.container.querySelector("strong")).toHaveTextContent("Registration closes Friday");
  expect(view.container.querySelector("em")).toHaveTextContent("Arrive early.");
  expect(screen.getByRole("link", { name: "Register, here" })).toHaveAttribute("href", "https://example.org/register");
  expect(view.container.textContent).not.toContain("—");
  expect(view.container.querySelector("script")).toBeNull();
});
