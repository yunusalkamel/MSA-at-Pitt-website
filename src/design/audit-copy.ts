import type { AuditChoices, AuditId } from "./audit-state";

const copy: Record<string, readonly [AuditId, string]> = {
  About_5: ["about-mission", "Muslim students at the University of Pittsburgh."],
  About_9: ["about-mission", "We organize Jummah, halaqahs, iftars, social events and service projects for Muslim students at Pitt."],
  About_13: ["about-mission", "Students come together for weekly prayers, study circles, sports, outings and Eid celebrations throughout the year."],
  About_14: ["about-mission", "Our events are open to everyone."],
  Index_75: ["home-cta", "Come to an MSA event"],
  Index_77: ["home-cta", "Everyone is welcome. No membership form is required to attend."],
  FAQ_13: ["faq-copy", "Frequently asked "],
  FAQ_14: ["faq-copy", "questions"],
  FAQ_15: ["faq-copy", "Answers about joining, events, prayer and student support."],
  FAQ_17: ["faq-copy", "Prayer times & spaces "],
  Join_21: ["join-benefits", "Life with the MSA"],
  Contact_11: ["contact-copy", "Contact "],
  Contact_12: ["contact-copy", "the MSA"],
  Contact_13: ["contact-copy", "Questions about events, prayer spaces or getting involved? Get in touch."],
  Contact_14: ["contact-copy", "General questions"],
  Contact_15: ["contact-copy", "Email us or send a message on Instagram."],
  Contact_18: ["contact-copy", "Anonymous feedback"],
  Contact_19: ["contact-copy", "Share questions, concerns or suggestions with the board."],
  OrgChart_5: ["board-colors", "Meet this year's executive board and committee chairs."],
  Chaplain_11: ["chaplain-services", "Imam Muhammad Patel serves as university chaplain and offers Islamic guidance to students."],
};
const resources: Record<string, string> = {
  "Mental health, support services, and wellness tools compiled specifically for MSA at Pitt members.": "Mental health and wellness resources for students.",
  "Access counseling services, crisis hotlines, stress management tips, and self-care guides curated by MSA members who understand your unique journey.": "Counseling services, crisis hotlines, stress management and self-care resources.",
  "Just taken your shahada, or exploring Islam? This guide was made with you in mind.": "A guide for new Muslims and anyone learning about Islam.",
  "Step-by-step guidance for new Muslims, from learning how to pray, to finding a supportive community, to understanding the basics of Islamic practice.": "Learn how to pray, connect with other Muslims and understand the basics of Islamic practice.",
  "Have feedback for the MSA board? Share it anonymously. We read every response.": "Send anonymous feedback to the MSA board.",
  "Your voice matters. Completely anonymous, no login required. A trusted sister on the board reads responses from the sisters-only form.": "Use the general anonymous feedback form to share suggestions or concerns.",
};
export function auditReplacement(id: string, original: string, choices: AuditChoices): string | undefined {
  const fixed = copy[id];
  if (fixed && choices[fixed[0]]) return fixed[1];
  if (choices["resources-copy"] && /^(Resources_(?:2|3|9|13))$/.test(id)) return resources[original.trim()];
  if (choices["home-pillar-copy"] && id === "Index_73" && /lifelong bonds|dedicated brothers|shared everyday/i.test(original)) return "Brothers' and sisters' socials, sports, study sessions and outings throughout the semester.";
  if (choices["join-order"] && id === "Join_11") {
    if (original === "Stay in the loop.") return "WhatsApp announcements";
    if (original === "Find your people.") return "Brothers' and sisters' chats";
  }
  if (choices["join-benefits"]) {
    if (id === "Join_23" && original === "A community that shows up") return "Meet other students";
    if (id === "Join_24" && /someone always knows/i.test(original)) return "Meet other Muslim students at Pitt at socials, study sessions and outings.";
    if (id === "Join_23" && original === "You'll get event invites") return "Events and activities";
  }
}
