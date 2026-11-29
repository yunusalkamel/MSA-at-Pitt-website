import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import BalancedPreview from "@/design/BalancedPreview";
import { useDesignReview, useSectionReview, readReviewChoices, reviewOn, reviewKey, REVIEW_STORAGE } from "@/design/preview-state";
import VisualSections from "@/components/VisualSections";
import SectionDivider from "@/components/SectionDivider";

afterEach(cleanup);
beforeEach(() => localStorage.clear());

function Example() {
  const simple = useSectionReview("hero");
  return <main><VisualSections names={["Hero", "Our story"]}>
    <section><h1>{simple ? "Balanced hero" : "Original hero"}</h1><a href="/events">Events</a></section>
    <SectionDivider />
    <section><h2>Our story</h2><p>All original content stays present.</p></section>
  </VisualSections></main>;
}
const mount = () => render(<MemoryRouter><BalancedPreview><Example /></BalancedPreview></MemoryRouter>);

describe("isolated design review", () => {
  it("keeps the saved mix and new agenda when comparing campus-first section order", async () => {
    function Home() {
      const { agenda } = useDesignReview();
      return <main><VisualSections names={["Hero", "Stats", "Upcoming Events", "Prayer at Pitt", "New to MSA"]}>
        <section>Hero</section><section>Stats</section><section>Events</section>
        <section>Prayer times</section><section>Student guide</section>
      </VisualSections><output>{agenda ? "New agenda on" : "New agenda off"}</output></main>;
    }
    render(<MemoryRouter initialEntries={["/?design=campus"]}><BalancedPreview><Home /></BalancedPreview></MemoryRouter>);
    const order = () => [...document.querySelectorAll<HTMLElement>("[data-preview-section]")].map(node => node.dataset.previewSection);
    expect(order()).toEqual(["hero", "prayer-at-pitt", "new-to-msa", "upcoming-events", "stats"]);
    expect(screen.getByText("New agenda on")).toBeInTheDocument();
    fireEvent.click(await screen.findByRole("switch", { name: "Simpler prayer and student guide first" }));
    expect(order()).toEqual(["hero", "stats", "upcoming-events", "prayer-at-pitt", "new-to-msa"]);
    fireEvent.click(screen.getByRole("button", { name: "My saved mix" }));
    expect(screen.getByText("New agenda on")).toBeInTheDocument();
    expect(document.querySelector('[data-preview-section="hero"]')).toHaveAttribute("data-preview-balanced");
    expect(document.querySelector('[data-preview-section="hero"]')).not.toHaveAttribute("data-preview-campus");
  });
  it("defaults to the balanced treatment and isolates section choices by page", () => {
    expect(reviewOn({}, "/", "hero")).toBe(true);
    const choices = { [reviewKey("/", "hero")]: false };
    expect(reviewOn(choices, "/", "hero")).toBe(false);
    expect(reviewOn(choices, "/about", "hero")).toBe(true);
    expect(reviewOn({ "*::default": false }, "/about", "hero")).toBe(false);
  });
  it("ignores broken or unexpected persisted values", () => {
    expect(readReviewChoices("not json")).toEqual({});
    expect(readReviewChoices('[true]')).toEqual({});
    expect(readReviewChoices('{"/::hero":false,"bad":true,"/::stats":"false"}')).toEqual({ "/::hero": false });
  });
  it("lists switches in reading order and changes presentation without removing content", async () => {
    mount();
    await waitFor(() => expect(screen.getByRole("switch", { name: "Simpler hero" })).toBeChecked());
    const headings = [...document.querySelectorAll(".review-section-name")].map(node => node.textContent);
    expect(headings.indexOf("01Hero")).toBeLessThan(headings.indexOf("02Our story"));
    fireEvent.click(screen.getByRole("switch", { name: "Simpler hero" }));
    expect(screen.getByRole("heading", { name: "Original hero" })).toBeInTheDocument();
    expect(screen.getByText("All original content stays present.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Events" })).toHaveAttribute("href", "/events");
    expect(JSON.parse(localStorage.getItem(REVIEW_STORAGE)!)["/::hero"]).toBe(false);
  });
  it("restores the original globally and remembers individual overrides after remount", async () => {
    const first = mount();
    await screen.findByRole("switch", { name: "Simpler hero" });
    fireEvent.click(screen.getByRole("button", { name: "Original everywhere" }));
    expect(screen.getByRole("heading", { name: "Original hero" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Simpler hero" }));
    expect(screen.getByRole("heading", { name: "Balanced hero" })).toBeInTheDocument();
    first.unmount();
    mount();
    expect(screen.getByRole("heading", { name: "Balanced hero" })).toBeInTheDocument();
    expect(document.querySelector('[data-preview-section="our-story"]')).not.toHaveAttribute("data-preview-balanced");
  });
  it("offers a further step while keeping each section independently reversible", async () => {
    mount();
    await screen.findByRole("switch", { name: "Simpler hero" });
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(document.querySelector('[data-preview-section="hero"]')).toHaveAttribute("data-preview-further", "true");
    fireEvent.click(screen.getByRole("switch", { name: "Simpler hero" }));
    expect(document.querySelector('[data-preview-section="hero"]')).not.toHaveAttribute("data-preview-further");
    expect(screen.getByRole("heading", { name: "Original hero" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Balanced everywhere" }));
    expect(document.querySelector('[data-preview-section="our-story"]')).not.toHaveAttribute("data-preview-further");
    expect(screen.getByText("All original content stays present.")).toBeInTheDocument();
  });
});
