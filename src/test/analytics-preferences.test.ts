import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { clarityPage, clarityConsentKey, consentGiven, consentKey, setOptInRequirement } from "@/lib/analyticsPolicy";
import { startClarity } from "@/lib/clarity";
import { visit, trackStory } from "@/lib/traffic";

vi.mock("@/config/site", () => ({ isPublicSiteOrigin: () => true }));

beforeEach(() => setOptInRequirement(false));

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.history.replaceState(null, "", "/");
  document.querySelector('script[src*="clarity.ms/tag/"]')?.remove();
  delete window.clarity;
  document.body.removeAttribute("data-clarity-mask");
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("enables both preferences on first visit and preserves independent opt-outs", () => {
  expect(consentGiven()).toBe(true);
  expect(consentGiven(clarityConsentKey)).toBe(true);

  localStorage.setItem(consentKey, "no");
  expect(consentGiven()).toBe(false);
  expect(consentGiven(clarityConsentKey)).toBe(true);

  localStorage.setItem(consentKey, "yes");
  localStorage.setItem(clarityConsentKey, "no");
  expect(consentGiven()).toBe(true);
  expect(consentGiven(clarityConsentKey)).toBe(false);
});

it("requires an explicit choice in regions requiring opt-in", () => {
  setOptInRequirement(true);
  expect(consentGiven()).toBe(false);
  expect(consentGiven(clarityConsentKey)).toBe(false);
  localStorage.setItem(clarityConsentKey, "yes");
  expect(consentGiven(clarityConsentKey)).toBe(true);
});

it("starts the masked recorder by default and respects a saved opt-out", () => {
  localStorage.setItem(clarityConsentKey, "no");
  startClarity();
  expect(window.clarity).toBeUndefined();

  localStorage.removeItem(clarityConsentKey);
  startClarity();
  expect(window.clarity).toBeDefined();
  expect(document.body).toHaveAttribute("data-clarity-mask", "true");
  expect(document.querySelector('script[src*="clarity.ms/tag/"]')).toBeInTheDocument();
});

it("sends page views and story interactions by default, and stops after opting out", async () => {
  vi.stubEnv("PROD", true);
  vi.stubEnv("VITE_OPTIONAL_ANALYTICS", "true");
  vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
  const requests = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", requests);

  visit("/");
  trackStory("story_open", "test-story");
  await vi.waitFor(() => expect(requests).toHaveBeenCalledTimes(2));
  expect(JSON.parse(requests.mock.calls[0][1].body).event).toBe("page_view");
  expect(JSON.parse(requests.mock.calls[1][1].body).event).toBe("story_open");

  localStorage.setItem(consentKey, "no");
  window.history.replaceState(null, "", "/events");
  visit("/events");
  trackStory("story_complete", "test-story");
  expect(requests).toHaveBeenCalledTimes(2);
});

it("does not record the membership form", () => {
  expect(clarityPage(new URL("https://msaatpitt.org/join#membership-form"))).toBe(false);
  window.history.replaceState(null, "", "/join");
  startClarity();
  expect(window.clarity).toBeUndefined();
});
