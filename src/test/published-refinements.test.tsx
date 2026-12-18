import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SiteRefinements } from "@/design/site-refinements";
import { Content, TextField } from "@/editor/content";

function Check() {
  return <TextField id="Contact_14">General questions</TextField>;
}

describe("published pages", () => {
  it("uses the fixed approved choices and exposes no comparison controls", () => {
    localStorage.setItem("msa-audit-preview-v1", JSON.stringify({"contact-copy": false, "nav-contrast": true}));
    try {
      const view = render(<MemoryRouter initialEntries={["/contact"]}><SiteRefinements><Check /></SiteRefinements></MemoryRouter>);
      const wrapper = view.container.querySelector(".site-refinements");
      expect(wrapper).toHaveAttribute("data-page", "/contact");
      expect(view.getByText("General questions")).toBeInTheDocument();
      expect(view.queryByRole("switch")).toBeNull();
    } finally { localStorage.removeItem("msa-audit-preview-v1"); }
  });
  it("keeps the revised copy editable and honors subsequent CMS edits", () => {
    const props = { editing: true, fields: {"/contact/Contact_14": { kind: "text" as const, runs: [{text: "Pitt MSA — updated by marketing"}] }} };
    const view = render(<MemoryRouter initialEntries={["/contact"]}><Content.Provider value={props}><SiteRefinements><Check /></SiteRefinements></Content.Provider></MemoryRouter>);
    expect(view.getByText("Pitt MSA — updated by marketing").closest("[data-edit-text]")).toHaveAttribute("data-edit-text", "/contact/Contact_14");
  });
});
