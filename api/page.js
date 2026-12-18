import { readFile } from "node:fs/promises";
import { createClient } from "@sanity/client";
import { environment } from "../server/management.js";
import { publicPageTitle } from "../server/public-page.js";
import { canonicalPath, escapeXml, shareTitle } from "../shared/seo.js";

// Static pages are handled directly by Vercel. Resolve CMS routes before sending the SPA.
export default async function handler(req, res) {
  if (!["GET", "HEAD"].includes(req.method)) return res.status(405).end();
  const path = canonicalPath("/" + String(req.query?.path ?? "").replace(/^\/+/, ""));
  const shell = await readFile("dist/spa.html", "utf8");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "private, no-store");
  let status = 200;
  let html = shell;
  try {
    const client = createClient({
      projectId: process.env.SANITY_PROJECT_ID || "rwdbbktc", dataset: environment(),
      apiVersion: "2024-01-01", useCdn: true, timeout: 3000, maxRetries: 0,
    });
    const current = await client.getDocument("website-inline-content");
    const title = await publicPageTitle(path, JSON.parse(current?.fieldsJson || "{}"), client);
    if (title) {
      const social = escapeXml(shareTitle(path, title));
      html = shell.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, (_, tag) => tag + social);
    } else {
      status = 404;
      res.setHeader("X-Robots-Tag", "noindex");
    }
  } catch {
    // A temporary CMS outage is not evidence that a page was removed.
    status = 503;
    res.setHeader("Retry-After", "60");
  }
  return req.method === "HEAD" ? res.status(status).end() : res.status(status).send(html);
}
