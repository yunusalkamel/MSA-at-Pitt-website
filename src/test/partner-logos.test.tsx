import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PartnerLogos from "@/components/PartnerLogos";

function pointer(target: Element, type: string, x: number) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, button: 0 });
  Object.defineProperties(event, { pointerType: { value: "mouse" }, pointerId: { value: 1 } });
  fireEvent(target, event);
}

describe("community partner links", () => {
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
  });
  afterEach(() => vi.unstubAllGlobals());

  function setup() {
    const view = render(<MemoryRouter><PartnerLogos /></MemoryRouter>);
    const link = view.getAllByRole("link", { name: /Attawheed/ })[0];
    const marquee = link.closest(".cursor-grab") as HTMLElement;
    const capture = vi.fn();
    marquee.setPointerCapture = capture;
    return { link, marquee, capture };
  }

  it("leaves the anchor as the click target on the first click, including small pointer jitter", () => {
    const { link, capture } = setup();
    pointer(link, "pointerdown", 100);
    pointer(link, "pointermove", 103);
    pointer(link, "pointerup", 103);
    expect(capture).not.toHaveBeenCalled();
    expect(fireEvent.click(link, { detail: 1 })).toBe(true);
    expect(link).toHaveAttribute("href", "https://attawheed.org");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("captures and suppresses navigation only after a real drag, then allows the next click", () => {
    const { link, marquee, capture } = setup();
    pointer(link, "pointerdown", 100);
    pointer(link, "pointermove", 125);
    expect(capture).toHaveBeenCalledWith(1);
    pointer(marquee, "pointerup", 125);
    expect(fireEvent.click(link, { detail: 1 })).toBe(false);
    pointer(link, "pointerdown", 125);
    pointer(link, "pointerup", 125);
    expect(fireEvent.click(link, { detail: 1 })).toBe(true);
  });
});
