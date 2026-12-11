import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler, { confirmedResponse, feedbackBody } from "../../api/feedback.js";

const origin = "https://msaatpitt.org";
function response() {
  return { code: 200, setHeader: vi.fn(), json: vi.fn(), status(code: number) { this.code = code; return this; } };
}
beforeEach(() => { vi.stubEnv("VERCEL_ENV", "production"); vi.stubEnv("SITE_ORIGIN", origin); });
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
describe("anonymous feedback handoff", () => {
  it("validates and targets only the existing public question", () => {
    expect(feedbackBody({ category: "Event idea", message: "  A study session  " })?.get("entry.606104500")).toBe("Event idea:\nA study session");
    expect(feedbackBody({ category: "General feedback", message: " " })).toBeNull();
    expect(feedbackBody({ category: "unknown", message: "hello" })).toBeNull();
    expect(feedbackBody({ category: "General feedback", message: "hello", website: "bot" })).toBeNull();
  });
  it("requires a confirmed receipt, never a generic 200", async () => {
    expect(confirmedResponse('<div class="vHW8K">Your response has been recorded.</div>')).toBe(true);
    expect(confirmedResponse("<html>Sign in</html>")).toBe(false);
    const fetcher = vi.fn().mockResolvedValue({ ok: true, text: async () => '<div class="vHW8K">Your response has been recorded.</div>' });
    vi.stubGlobal("fetch", fetcher);
    const req = { method: "POST", headers: { origin }, body: { category: "General feedback", message: "mock message" } };
    const res = response(); await handler(req, res);
    expect(res.json).toHaveBeenCalledWith({ received: true });
    expect(fetcher.mock.calls[0][0]).toMatch(/docs\.google\.com\/forms\/d\/e\/.+\/formResponse$/);
    fetcher.mockResolvedValue({ ok: true, text: async () => "<html>Sign in</html>" });
    const fail = response(); await handler(req, fail);
    expect(fail.code).toBe(502);
  });
  it("does not submit from preview or cross-site", async () => {
    const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    vi.stubEnv("VERCEL_ENV", "preview");
    const res = response(); await handler({ method: "POST", headers: { origin }, body: {} }, res);
    expect(res.code).toBe(403); expect(fetcher).not.toHaveBeenCalled();
  });
});
