import { existsSync } from "node:fs";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import handler from "../../api/share.js";
import { pageHtml } from "../../scripts/search-metadata.mjs";
import { SITE_NAME } from "../../shared/brand.js";
import { SEO_PAGES } from "../../shared/seo.js";
import { getSharePhoto } from "../../shared/share-photos.js";

const { getDocument } = vi.hoisted(() => ({ getDocument: vi.fn() }));
vi.mock("@sanity/client", () => ({ createClient: () => ({ getDocument }) }));

const origin = "https://msaatpitt.org";
beforeEach(() => {
  vi.stubEnv("SITE_ORIGIN", origin);
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("SANITY_EDITOR_DATASET", "production");
});
afterEach(() => { vi.unstubAllEnvs(); getDocument.mockReset(); });

it("adds one distinct, existing photo to the static metadata for every main route", () => {
  const template = '<html><head><meta property="og:image" content="old"><meta name="twitter:image" content="old"></head><body></body></html>';
  const urls = Object.keys(SEO_PAGES).map(path => {
    const { url } = getSharePhoto(origin, path);
    expect(existsSync(`public${new URL(url).pathname}`)).toBe(true);
    const doc = new DOMParser().parseFromString(pageHtml(template, path, origin), "text/html");
    const tags = doc.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]');
    expect([...tags].map(tag => tag.getAttribute("content"))).toEqual([url, url]);
    expect(doc.querySelector('meta[property="og:description"]')?.getAttribute("content")).toBe(SEO_PAGES[path].description);
    return url;
  });
  expect(new Set(urls).size).toBe(urls.length);
});

function response() {
  return { code: 200, setHeader: vi.fn(), send: vi.fn(), end: vi.fn(), status(code: number) { this.code = code; return this; } };
}

it("returns the page photo and exact share branding if the CMS times out", async () => {
  getDocument.mockRejectedValue(new Error("Offline"));
  const res = response();
  await handler({ method: "GET", query: { path: "resources/prayer" } }, res);
  expect(getDocument).toHaveBeenCalledWith("website-inline-content");
  expect(res.code).toBe(200);
  expect(res.send.mock.calls[0][0]).toContain(`<meta property="og:image" content="${origin}/photos/share/prayer-campus.jpg">`);
  expect(res.send.mock.calls[0][0]).toContain(`<meta property="og:title" content="MSA at Pitt | Prayer at Pitt">`);
  expect(res.send.mock.calls[0][0]).toContain(`<meta property="og:description" content="${SEO_PAGES["/resources/prayer"].description}">`);
});

it("honors the editor's published share image and hides unpublished previews", async () => {
  getDocument.mockResolvedValue({ fieldsJson: JSON.stringify({
    "shared/visual/page//about": { kind: "page", share: "/photos/custom.jpg" },
    "shared/visual/page/draft": { kind: "page", path: "/draft", visibility: "draft" },
  }) });
  const about = response();
  await handler({ method: "GET", query: { path: "about" } }, about);
  expect(about.send.mock.calls[0][0]).toContain(`${origin}/photos/custom.jpg`);
  const draft = response();
  await handler({ method: "GET", query: { path: "draft" } }, draft);
  expect(draft.code).toBe(404);
  expect(draft.send).not.toHaveBeenCalled();
});
