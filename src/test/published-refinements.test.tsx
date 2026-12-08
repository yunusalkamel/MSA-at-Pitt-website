import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SiteRefinements } from "@/design/site-refinements";
import { auditIds, publishedAuditChoices, useAuditChange } from "@/design/audit-state";
import { Content, TextField } from "@/editor/content";

const approved = [
  "gold-contrast", "utility-heroes", "event-order", "event-copy", "home-event-cards", "home-pillar-copy",
  "about-mission", "about-quote", "events-redundancy", "events-card-framing", "prayer-labels", "prayer-cards",
  "resources-heading", "resources-copy", "guide-layout", "chaplain-services", "faq-copy",
  "gallery-labels", "gallery-overlays", "join-order", "join-registration", "join-benefits", "join-end-cta",
  "contact-copy", "contact-layout",
];
function Check() {
  return <TextField id="Contact_14">{useAuditChange("contact-copy") ? "Say Salam" : "Original"}</TextField>;
}

describe("published owner-approved refinements", () => {
  it("matches the exact saved 25-of-38 selection", () => {
    expect(auditIds.filter(id => publishedAuditChoices[id])).toEqual(approved);
    expect(auditIds.filter(id => !publishedAuditChoices[id])).toHaveLength(13);
  });
  it("uses the fixed approved choices and exposes no comparison controls", () => {
    localStorage.setItem("msa-audit-preview-v1", JSON.stringify({"contact-copy": false, "nav-contrast": true}));
    try {
      const view = render(<MemoryRouter initialEntries={["/contact"]}><SiteRefinements><Check /></SiteRefinements></MemoryRouter>);
      const wrapper = view.container.querySelector(".site-refinements");
      for (const id of approved) expect(wrapper).toHaveAttribute("data-audit-" + id);
      expect(wrapper).not.toHaveAttribute("data-audit-nav-contrast");
      expect(view.getByText("General questions")).toBeInTheDocument();
      expect(view.queryByRole("switch")).toBeNull();
    } finally { localStorage.removeItem("msa-audit-preview-v1"); }
  });
  it("keeps the revised copy editable and honors subsequent CMS edits", () => {
    const props = { editing: true, fields: {"/contact/Contact_14": { kind: "text" as const, runs: [{text: "Updated by marketing"}] }} };
    const view = render(<MemoryRouter initialEntries={["/contact"]}><Content.Provider value={props}><SiteRefinements><Check /></SiteRefinements></Content.Provider></MemoryRouter>);
    expect(view.getByText("Updated by marketing").closest("[data-edit-text]")).toHaveAttribute("data-edit-text", "/contact/Contact_14");
  });
});
