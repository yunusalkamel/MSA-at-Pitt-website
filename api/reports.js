import { management } from "../server/management.js";
import { analyticsSettings } from "../server/analytics-settings.js";
import { connections, report } from "../server/reports.js";
// Clarity requires affirmative cookie consent in the EEA, UK and Switzerland.
const optInCountries = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH".split(" "));
export function requiresVisitorOptIn(country) {
  return !/^[A-Z]{2}$/.test(country || "") || country === "XX" || optInCountries.has(country);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  if (req.method === "GET") {
    if (process.env.VERCEL_ENV !== "production") return res.status(404).end();
    try {
      const settings = await analyticsSettings();
      // The response depends on the requesting visitor, so it cannot be shared by the CDN.
      return res.json({ ...settings, optInRequired: requiresVisitorOptIn(req.headers["x-vercel-ip-country"]) });
    } catch { return res.status(503).end(); }
  }
  if (req.method !== "POST") return res.status(405).end();
  try {
    const authorize = await management(req);
    await authorize("owner_session");
    const body = req.body || {};
    if (body.action === "verify") return res.json(await connections());
    if (body.action === "settings")
      return res.json(await analyticsSettings(body.enabled, body.provider));
    return res.json(await report(body));
  } catch (e) {
    return res
      .status(e.publicStatus || 503)
      .json({
        error: e.publicStatus
          ? e.message
          : "Reporting service unavailable. Check configuration and retry.",
      });
  }
}
