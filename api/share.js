import { publicPageTitle } from "../server/public-page.js";
import { SITE_NAME } from "../shared/brand.js";
import { createClient } from "@sanity/client";
import { environment } from "../server/management.js";
import { getSiteOrigin } from "../shared/site-origin.js";
import { canonicalPath, canonicalUrl, scheduled, SEO_PAGES, shareDescription, shareTitle } from "../shared/seo.js";
import { getSharePhoto } from "../shared/share-photos.js";

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;",
}[char]));

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") return res.status(405).end();
  const requestedPath = typeof req.query?.path === "string" ? "/" + req.query.path.replace(/^\/+|\/+$/g, "") : "/";
  if (!/^(?:\/[a-z0-9-]+)*\/?$/.test(requestedPath) || /^(?:\/admin|\/owner|\/auth)(?:\/|$)/.test(requestedPath))
    return res.status(404).end();

  const path = canonicalPath(requestedPath);
  const origin = getSiteOrigin(process.env.SITE_ORIGIN,process.env.VERCEL_PROJECT_PRODUCTION_URL);
  let fields = {};
  let label;
  try {
    const client = createClient({
      projectId:process.env.SANITY_PROJECT_ID || "rwdbbktc", dataset:environment(),
      apiVersion:"2024-01-01", useCdn:false, timeout:3000, maxRetries:0,
    });
    const published = await client.getDocument("website-inline-content");
    fields = JSON.parse(published?.fieldsJson || "{}") ?? {};
    label = await publicPageTitle(path, fields, client);
    if (!label) return res.status(404).end();
  } catch {
    if (!Object.prototype.hasOwnProperty.call(SEO_PAGES, path)) return res.status(503).end();
  }

  const pages = Object.values(fields).filter(field => field?.kind === "page");
  const custom = pages.find(page => page.path === path);
  const page = custom ?? fields["shared/visual/page/" + path];
  if ((custom && custom.visibility !== "published") ||
      (page && (!scheduled(page) || (page.visibility && page.visibility !== "published")))) return res.status(404).end();

  const title = shareTitle(path, label);
  const description = shareDescription(path, page?.description, page?.subtitle);
  const photo = getSharePhoto(origin, path, page?.share);
  const url = canonicalUrl(origin, path);
  res.setHeader("Content-Type","text/html; charset=utf-8");
  res.setHeader("Cache-Control","public, s-maxage=60, stale-while-revalidate=120");
  res.setHeader("Vary","User-Agent");
  if (req.method === "HEAD") return res.end();
  const meta = (key,value,type="property") => `<meta ${type}="${key}" content="${escape(value)}">`;
  return res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${escape(title)}</title>
${meta("description",description,"name")}
<link rel="canonical" href="${escape(url)}">
${[
  ["og:type","website"],["og:site_name",SITE_NAME],["og:url",url],["og:title",title],
  ["og:description",description],["og:image",photo.url],["og:image:alt",photo.alt],
].map(([key,value])=>meta(key,value)).join("\n")}
${[
  ["twitter:card","summary_large_image"],["twitter:title",title],["twitter:description",description],
  ["twitter:image",photo.url],["twitter:image:alt",photo.alt],
].map(([key,value])=>meta(key,value,"name")).join("\n")}
</head><body><a href="${escape(url)}">${escape(title)}</a></body></html>`);
}
