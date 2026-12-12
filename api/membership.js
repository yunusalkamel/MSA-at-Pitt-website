import { isSiteOrigin } from "../shared/site-origin.js";
import { membershipQuestions, membershipResponseUrl, pittEmailPattern } from "../shared/membership-form.js";
import { confirmedResponse } from "./feedback.js";

const pittEmail = new RegExp("^" + pittEmailPattern + "$");
const legacyGroupOptions = [...membershipQuestions.groups.options.slice(0, 2), "Service groupchat (Volunteer oppurtunities)"];
const maxLength = { name: 200, email: 320, phone: 80, suggestions: 3000 };

export function membershipBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body) || body.website) return null;
  const params = new URLSearchParams({ fvv: "1", pageHistory: "0" });
  for (const [key, question] of Object.entries(membershipQuestions)) {
    const field = "entry." + question.entry;
    const value = body[key];
    if (key === "groups" && Array.isArray(value)) {
      // A previously loaded version of the site posted an array.
      if (new Set(value).size !== value.length || value.some(option => !legacyGroupOptions.includes(option))) return null;
      for (const option of legacyGroupOptions.slice(0, 2)) {
        if (value.includes(option)) params.append(field, option);
      }
      params.append(field + "_sentinel", "");
      continue;
    }
    if (typeof value !== "string") return null;
    let answer = value.trim();
    if (question.required && !answer) return null;
    if (question.type === "radio") {
      if (key === "year" && answer === "Grad School") answer = "Grad School / Other";
      if (answer && !question.options.includes(answer)) return null;
      params.append(field + "_sentinel", "");
    } else if (answer.length > maxLength[key]) return null;
    if (key === "email" && !pittEmail.test(answer)) return null;
    // Match the currently published Google Form's existing option values.
    if (key === "year" && answer === "Grad School / Other") answer = "Grad School";
    if (key === "groups" && answer === "Neither") answer = "";
    if (answer) params.append(field, answer);
  }
  // The linked form still requires a newsletter answer. With no opt-in, send No.
  params.set("entry.661673493", "No");
  params.set("entry.661673493_sentinel", "");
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
