import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import { SiteRefinements } from "@/design/site-refinements";

it("renders the live design without preview controls or overrides", () => {
  const {container}=render(<MemoryRouter><SiteRefinements><p>Website</p></SiteRefinements></MemoryRouter>);
  const wrapper=container.querySelector(".site-refinements")!;
  expect(wrapper.getAttributeNames().some(key => key.startsWith("data-polish-"))).toBe(false);
  expect(container.querySelector(".polish-panel")).toBeNull();
});
