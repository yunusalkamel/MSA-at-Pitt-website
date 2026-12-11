import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import { SiteRefinements } from "@/design/site-refinements";
import { publishedPolishChoices } from "@/design/published-polish";

it("publishes exactly the owner's 18 selected treatments", () => {
  const ids = ["verse-framing","home-story-frame","home-subscribe","home-pillars","home-welcome","about-story-frame","about-pillars","events-calendar","prayer-rooms","prayer-rooms-local","guide-note","chaplain-frame","faq-rows","faq-motion","board-frame","board-photo","faq-photo","khutbah-photo"];
  expect(Object.keys(publishedPolishChoices)).toHaveLength(37);
  expect(Object.entries(publishedPolishChoices).filter(([,v])=>v).map(([id])=>id).sort()).toEqual(ids.sort());
  const {container}=render(<MemoryRouter><SiteRefinements><p>Website</p></SiteRefinements></MemoryRouter>);
  const wrapper=container.querySelector(".site-refinements")!;
  for(const [id,on] of Object.entries(publishedPolishChoices)) expect(wrapper.hasAttribute("data-polish-"+id)).toBe(on);
  expect(container.querySelector(".polish-panel")).toBeNull();
});
