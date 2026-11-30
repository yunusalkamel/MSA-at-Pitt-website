import { render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import SiteErrorBoundary from "@/components/SiteErrorBoundary";
import { LINKS } from "@/config/links";
import { readLocal, writeLocal } from "@/lib/browserStorage";

it("keeps all community links available when React rendering fails", () => {
  const report = vi.spyOn(console, "error").mockImplementation(() => {});
  function Broken(): never { throw new Error("Simulated render failure"); }
  try {
    const view = render(<SiteErrorBoundary><Broken /></SiteErrorBoundary>);
    expect(view.getByRole("heading", { name: "This page couldn’t load" })).toBeVisible();
    expect(view.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual([
      LINKS.whatsappAnnouncements, LINKS.instagram, LINKS.experiencePittJoin, LINKS.linktree, `mailto:${LINKS.email}`,
    ]);
  } finally { report.mockRestore(); }
});

it("handles a browser blocking local storage reads and writes", () => {
  const blocked = vi.spyOn(window, "localStorage", "get").mockImplementation(() => { throw new DOMException("Blocked", "SecurityError"); });
  try {
    expect(readLocal("msa-theme")).toBeNull();
    expect(() => writeLocal("msa-theme", "dark")).not.toThrow();
  } finally { blocked.mockRestore(); }
});
