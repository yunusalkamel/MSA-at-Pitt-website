import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import EventDetailSheet from "@/components/events/EventDetailSheet";
import type { MSAEvent } from "@/data/events";
const base={id:"weekly",title:"Soccer",categories:["sports"],tags:[],location:"Pitt",timeLabel:"7 PM",shortBlurb:"",calendarFallbackUrl:"https://calendar.google.com/calendar",startDate:"2026-12-01"} as MSAEvent;
it("keeps registration and calendar links together in event details",()=> {
 const view=render(<EventDetailSheet event={{...base,rsvpUrl:"https://forms.gle/signup",addToCalendarUrl:"https://calendar.google.com/event"}} onClose={()=>{}}/>);
 expect(view.getByRole("link",{name:/RSVP/})).toHaveAttribute("href","https://forms.gle/signup");
 const google = view.getByRole("link",{name:"Google"});
 expect(google.getAttribute("href")).toContain("dates=20261201T190000%2F20261201T200000");
 expect(decodeURIComponent(view.getByRole("link",{name:/Apple/}).getAttribute("href")!)).toContain("DTSTART;TZID=America/New_York:20261201T190000");
});
it("shows the date without the time on past events and keeps their calendar export",()=> {
 const view=render(<EventDetailSheet event={{...base,isPast:true}} onClose={()=>{}}/>);
 expect(view.getByText("Tuesday, Dec 1")).toBeVisible();
 expect(view.queryByText(/7pm/i)).toBeNull();
 const google = view.getByRole("link",{name:"Google"});
 expect(google.getAttribute("href")).toContain("dates=20261201T190000%2F20261201T200000");
 expect(decodeURIComponent(view.getByRole("link",{name:/Apple/}).getAttribute("href")!)).toContain("DTSTART;TZID=America/New_York:20261201T190000");
});
it("offers Linktree while required registration is pending",()=> {
 const view=render(<EventDetailSheet event={{...base,description:"Registration required. Link coming soon."}} onClose={()=>{}}/>);
 expect(view.getByRole("link",{name:/Linktree/})).toHaveAttribute("href","https://linktr.ee/msa.at.pitt");
 expect(view.queryByRole("link",{name:/RSVP/})).toBeNull();
});
it("keeps placeholder locations as text and public tags free of AI markers", () => {
 const view = render(<EventDetailSheet event={{...base, location:"Location to be announced", tags:["Sports"], tagSource:"ai"}} onClose={()=>{}}/>);
 expect(view.getByText("Location to be announced")).toBeVisible();
 expect(view.queryByRole("link", {name:/open in maps/i})).toBeNull();
 expect(view.getByText("Sports")).toBeVisible();
 expect(view.queryByTitle("AI-assisted tag")).toBeNull();
});

it("shows a full local date and a compact time range for the selected occurrence", () => {
  const view = render(<EventDetailSheet event={{...base, startDate:"2026-12-18", timeLabel:"Friday · 6:00 PM - 8:00 PM"}} onClose={()=>{}}/>);
  expect(view.getByText("Friday, Dec 18, 6–8pm")).toBeVisible();
  expect(view.getByRole("link", {name:"Google"}).getAttribute("href")).toContain("20261218T180000%2F20261218T200000");
});
