import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler, { membershipBody } from "../../api/membership.js";
import { membershipResponseUrl, membershipQuestions } from "../../shared/membership-form.js";

const origin = "https://msaatpitt.org";
const answers = {
  name: "Example Student", year: "Junior", email: "example@pitt.edu", phone: "555-0100",
  mainGroup: "No", groups: "Brothers groupchat",
  instagram: "No", suggestions: "Example for a mocked test",
};
function response() {
  return { code: 200, setHeader: vi.fn(), json: vi.fn(), status(code: number) { this.code = code; return this; } };
}
const request = { method: "POST", headers: { origin, "content-type": "application/json", "sec-fetch-site": "same-origin" }, body: answers };
beforeEach(() => { vi.stubEnv("VERCEL_ENV", "production"); vi.stubEnv("SITE_ORIGIN", origin); });
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
describe("membership form handoff", () => {
  it("maps the revised answers to the existing form without opting anyone into the newsletter", () => {
    expect(Object.keys(membershipQuestions)).toHaveLength(8);
    const data = membershipBody(answers)!;
    expect(data.get("entry.854408468")).toBe(answers.name);
    expect(data.get("entry.755116893")).toBe("Junior");
    expect(data.get("entry.1182020542")).toBe(answers.email);
    expect(data.get("entry.1570210186")).toBe(answers.phone);
    expect(data.get("entry.1087881364")).toBe("No");
    expect(data.getAll("entry.6192314")).toEqual([answers.groups]);
    expect(data.get("entry.661673493")).toBe("No");
    expect(data.get("entry.697986772")).toBe("No");
    expect(data.get("entry.1595409905")).toBe(answers.suggestions);
    expect(membershipBody({ ...answers, groups: "Neither", suggestions: "" })?.getAll("entry.6192314")).toEqual([]);
  });
  it("rejects missing required answers, invalid options, and honeypot input", () => {
    for (const key of ["name", "year", "email", "phone", "mainGroup", "instagram"]) expect(membershipBody({ ...answers, [key]: "" })).toBeNull();
    expect(membershipBody({ ...answers, year:"Unknown" })).toBeNull();
    expect(membershipBody({ ...answers, groups:["Other"] })).toBeNull();
    expect(membershipBody({ ...answers, email:"not an email" })).toBeNull();
    expect(membershipBody({ ...answers, email:"example@example.edu" })).toBeNull();
    expect(membershipBody({ ...answers, email:"example@PITT.EDU" })).toBeTruthy();
    expect(membershipBody({ ...answers, year:"Grad School / Other" })?.get("entry.755116893")).toBe("Grad School");
    expect(membershipBody({ ...answers, groups:["Sisters groupchat", "Service groupchat (Volunteer oppurtunities)"] })?.getAll("entry.6192314")).toEqual(["Sisters groupchat"]);
    expect(membershipBody({ ...answers, website:"spam" })).toBeNull();
  });
  it("sends only to the exact original form endpoint and requires confirmed receipt", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, text: async () => '<div class="vHW8K">Your response has been recorded.</div>' });
    vi.stubGlobal("fetch", fetcher);
    const res = response(); await handler(request, res);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher.mock.calls[0][0]).toBe(membershipResponseUrl);
    expect(res.json).toHaveBeenCalledWith({received:true});
    expect(res.setHeader).toHaveBeenCalledWith("Cache-Control", "private, no-store");
    fetcher.mockResolvedValue({ok:true,text:async()=>"<html>Sign in</html>"});
    const fail = response(); await handler(request, fail);
    expect(fail.code).toBe(502);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });
  it("rejects preview, cross-site and invalid requests before contacting Google", async () => {
    const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    vi.stubEnv("VERCEL_ENV", "preview");
    const preview = response(); await handler(request, preview); expect(preview.code).toBe(403);
    vi.stubEnv("VERCEL_ENV", "production");
    const cross = response(); await handler({ ...request, headers: { ...request.headers, origin:"https://example.com" } }, cross); expect(cross.code).toBe(403);
    const invalid = response(); await handler({ ...request, body: { ...answers, name: "" } }, invalid); expect(invalid.code).toBe(400);
    expect(fetcher).not.toHaveBeenCalled();
  });
});
