import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import WhatIsIslam, { resolveGuideLocation } from "@/pages/WhatIsIslam";
import { sitemapPaths } from "../../shared/seo.js";
import { safePage } from "../../shared/traffic.js";

vi.mock("@/components/Layout", () => ({ default: ({ children }) => <main>{children}</main> }));
vi.mock("@/lib/usePageMeta", () => ({ usePageMeta: vi.fn() }));

function LocationDisplay() {
  const { hash } = useLocation();
  return <output data-testid="guide-hash">{hash}</output>;
}
function renderGuide(hash = "#welcome") {
  return render(<MemoryRouter initialEntries={["/what-is-islam" + hash]}><WhatIsIslam /><LocationDisplay /></MemoryRouter>);
}

describe("unlisted Islam guide", () => {
  it("has five core chapters and seven optional chapters with deep links", () => {
    expect(resolveGuideLocation("#welcome").track.steps).toHaveLength(5);
    expect(resolveGuideLocation("#s-why").track.steps).toHaveLength(7);
    expect(resolveGuideLocation("#god/order")).toMatchObject({ stepIndex: 2, sectionId: "order" });
    expect(resolveGuideLocation("#unknown").step.id).toBe("welcome");
    expect(sitemapPaths()).not.toContain("/what-is-islam");
    expect(sitemapPaths()).not.toContain("/resources/khutbah-guide");
    expect(safePage("/what-is-islam")).toBeNull();
  });

  it("navigates by chapter and between modules", () => {
    renderGuide();
    expect(screen.getByRole("heading", { name: "What is Islam?" })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "Begin" })[0]);
    expect(screen.getByRole("heading", { name: "Islam in 60 seconds" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("heading", { name: "Is there a God?" })).toBeInTheDocument();
    expect(screen.getByTestId("guide-hash")).toHaveTextContent("#god");
    fireEvent.click(screen.getByRole("button", { name: /Earlier scriptures Optional/i }));
    expect(screen.getByRole("heading", { name: "Why examine earlier scriptures?" })).toBeInTheDocument();
    expect(screen.getByText("Step 1 of 7")).toBeInTheDocument();
  });

  it("offers a saved reading position when returning to the welcome", () => {
    localStorage.setItem("msa-islam-guide-step", "god");
    renderGuide();
    fireEvent.click(screen.getByRole("button", { name: "Continue reading" }));
    expect(screen.getByTestId("guide-hash")).toHaveTextContent("#god");
    localStorage.removeItem("msa-islam-guide-step");
  });

  it("supports scripture tab navigation and inline questions", () => {
    renderGuide("#god/origin");
    const region = screen.getByRole("region", { name: "Why does the universe exist?" });
    const tab = within(region).getByRole("tab", { name: "The heavens and earth" });
    fireEvent.mouseDown(tab, { button: 0, ctrlKey: false });
    expect(within(region).getByText(/Some Muslims see a resonance/)).toBeInTheDocument();
    const question = within(region).getByText("If everything has a cause, who created God?");
    fireEvent.click(question);
    expect(question.closest("details")).toHaveAttribute("open");
  });
});
