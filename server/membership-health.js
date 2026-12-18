import { membershipQuestions, membershipViewUrl } from "../shared/membership-form.js";

// Read the public question schema as JSON without executing Google's scripts.
export function checkForm(html) {
  const raw = html.match(/FB_PUBLIC_LOAD_DATA_\s*=\s*(\[[\s\S]*?\])\s*;\s*<\/script>/)?.[1];
  if (!raw) throw new Error("Missing public form schema");
  const questions = JSON.parse(raw)[1][1];
  const expected = new Map(Object.values(membershipQuestions).map(q => [q.entry, q]));
  expected.set("661673493", { type: "radio", options: ["No"], required: true });
  for (const question of questions) {
    if (question[3] === 8) return false;
    for (const [id, options, required] of question[4] || []) {
      const key = String(id);
      const local = expected.get(key);
      if (!local && required) return false;
      if (!local) continue;
      if (required && !local.required) return false;
      const type = key === membershipQuestions.groups.entry ? 4 : local.type === "radio" ? 2 : local.type === "textarea" ? 1 : 0;
      if (question[3] !== type) return false;
      for (const option of local.options || []) {
        if (option === "Neither") continue;
        const answer = option === "Grad School / Other" ? "Grad School" : option;
        if (!options?.some(([label]) => label === answer)) return false;
      }
      expected.delete(key);
    }
  }
  return expected.size === 0;
}

export async function membershipHealth() {
  try {
    const response = await fetch(membershipViewUrl, { signal: AbortSignal.timeout(4500) });
    if (response.ok) return checkForm(await response.text())
      ? "Question IDs and choices match the public form."
      : "Form changed. Ask the web lead to check registration before collecting responses.";
  } catch { /* A timeout or new Google markup is inconclusive. */ }
  return "Unable to verify the Google Form. Check access and retry.";
}
