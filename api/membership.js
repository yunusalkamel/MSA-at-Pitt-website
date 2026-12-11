import { isSiteOrigin } from "../shared/site-origin.js";
import { membershipQuestions, membershipResponseUrl } from "../shared/membership-form.js";
import { confirmedResponse } from "./feedback.js";

const maxLength = { name: 200, email: 320, phone: 80, suggestions: 3000 };

export function membershipBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body) || body.website) return null;
  const params = new URLSearchParams({ fvv: "1", pageHistory: "0" });
  for (const [key, question] of Object.entries(membershipQuestions)) {
    const field = "entry." + question.entry;
    const value = body[key];
    if (question.type === "checkbox") {
      if (!Array.isArray(value) || value.length > question.options.length ||
          new Set(value).size !== value.length || value.some(v => !question.options.includes(v))) return null;
      for (const option of question.options) if (value.includes(option)) params.append(field, option);
      params.append(field + "_sentinel", "");
      continue;
    }
    if (typeof value !== "string") return null;
    const answer = value.trim();
    if (question.required && !answer) return null;
    if (question.type === "radio") {
      if (!question.options.includes(answer)) return null;
      params.append(field + "_sentinel", "");
    } else if (answer.length > maxLength[key]) return null;
    if (key === "email" && !/^[^\s@]+@[^\s@]+$/.test(answer)) return null;
    if (answer) params.append(field, answer);
  }
  return params;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (process.env.VERCEL_ENV !== "production" ||
    !isSiteOrigin(req.headers.origin, process.env.SITE_ORIGIN, [process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL]) ||
    req.headers["sec-fetch-site"] === "cross-site") return res.status(403).json({ error: "Use the published site to register." });
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")) return res.status(415).json({ error: "Unsupported request format." });
  const data = membershipBody(req.body);
  if (!data) return res.status(400).json({ error: "Check the required answers and try again." });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(membershipResponseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: data.toString(),
      signal: controller.signal,
      redirect: "follow",
    });
    if (response.ok && confirmedResponse(await response.text())) return res.status(200).json({ received: true });
  } catch { /* Never log membership information or retry an uncertain submission. */ }
  finally { clearTimeout(timer); }
  return res.status(502).json({ error: "Google did not confirm receipt." });
}
