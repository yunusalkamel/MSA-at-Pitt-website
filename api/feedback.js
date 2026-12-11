import { isSiteOrigin } from "../shared/site-origin.js";

const responseUrl = "https://docs.google.com/forms/d/e/1FAIpQLSf4Mxrk2dXPCS5v9pu0HIAjrc0D7fEoXaAinYgqZ-Qfi_2oig/formResponse";
export const categories = ["General feedback", "Event idea", "Suggestion", "Concern", "Other"];

export function feedbackBody(body) {
  if (!body || typeof body.message !== "string" || typeof body.category !== "string" || body.website) return null;
  const message = body.message.trim();
  if (!message || message.length > 3000 || !categories.includes(body.category)) return null;
  return new URLSearchParams({ "entry.606104500": body.category === "General feedback" ? message : body.category + ":\n" + message, fvv: "1", pageHistory: "0" });
}

export function confirmedResponse(html) {
  return typeof html === "string" && /Your response has been recorded\.?/i.test(html) &&
    /freebirdFormviewerViewResponseConfirmationMessage|class="vHW8K"|class="[^"]*responseConfirmationMessage/i.test(html);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (process.env.VERCEL_ENV !== "production" || !isSiteOrigin(req.headers.origin, process.env.SITE_ORIGIN, [process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL]) || req.headers["sec-fetch-site"] === "cross-site")
    return res.status(403).json({ error: "Use the published site to send feedback." });
  const data = feedbackBody(req.body);
  if (!data) return res.status(400).json({ error: "Please check your feedback and try again." });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(responseUrl, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString(), signal: controller.signal, redirect: "follow" });
    if (response.ok && confirmedResponse(await response.text())) return res.status(200).json({ received: true });
  } catch { /* Do not log private feedback or retry a potentially received submission. */ } finally { clearTimeout(timer); }
  return res.status(502).json({ error: "Google did not confirm receipt." });
}
