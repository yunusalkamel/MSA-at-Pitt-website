import { describe, expect, it } from "vitest";
import { loadPolishChoices, makePolishChoices, polishIds, polishOptions } from "@/design/polish-state";
describe("design comparison", () => {
  it("provides distinct independent switches", () => {
    expect(new Set(polishIds).size).toBe(polishIds.length);
    expect(polishOptions.filter(o => o.group === "Photos")).toHaveLength(5);
    expect(Object.values(makePolishChoices(false)).every(value => !value)).toBe(true);
  });
  it("restores only known validated choices from storage", () => {
    const choices = loadPolishChoices(JSON.stringify({ "dark-surfaces": false, "faq-motion": true, unknown: true, "board-frame": "bad" }));
    expect(choices["dark-surfaces"]).toBe(false);
    expect(choices["faq-motion"]).toBe(true);
    expect(choices["board-frame"]).toBe(true);
    expect(choices.unknown).toBeUndefined();
    expect(loadPolishChoices("bad")).toEqual(makePolishChoices(true));
  });
});
