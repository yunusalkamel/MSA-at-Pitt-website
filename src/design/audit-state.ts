import { createContext, useContext } from "react";

export const auditGroups = [
  { path: "*", title: "Across the site", items: [
    ["nav-contrast", "Clearer navigation", "Improve inactive links without changing the liquid glass."],
    ["gold-contrast", "Readable gold text", "Deepen gold accents on Join and Contact in light mode."],
    ["quiet-motion", "Less decorative animation", "Keep hero movement but make ordinary sections appear promptly."],
    ["utility-heroes", "Simpler resource and utility headers", "Reduce repeated eyebrow labels and backgrounds."],
    ["event-order", "Chronological events", "Sort events on the same day by their actual start time."],
    ["event-copy", "Clean event descriptions", "Remove empty filler and hashtag-only descriptions."]]},
  { path: "/", title: "Home", items: [
    ["home-stats", "Cleaner floating stats", "Keep the glass and figures; remove filler and count-up."],
    ["home-event-cards", "Readable event carousel", "Full cards, clear dates and location icons."],
    ["home-story-copy", "Direct About copy", "Describe what MSA actually does."],
    ["home-calendar-cta", "One calendar subscription section", "Remove duplicate calendar links and eyebrow."],
    ["home-pillar-copy", "Specific community descriptions", "Replace generic brotherhood copy with activities."],
    ["home-pillar-cards", "Photo-led focus cards", "Remove decorative icon plaques and excess glass."],
    ["home-partners", "Accessible partner row", "Remove duplicated links and let visitors scroll at their own pace."],
    ["home-cta", "Straightforward invitation", "Keep a single clear invitation to attend an event."]]},
  { path: "/about", title: "About", items: [
    ["about-mission", "Direct mission and introduction", "Less promotional language and repeated content."],
    ["about-quote", "Remove unattributed quote", "Keep the hadith and direct welcome."],
    ["about-cards", "Simpler focus cards", "Keep photos, reduce decorative framing and repeated heading."]]},
  { path: "/events", title: "Events", items: [
    ["events-redundancy", "No redundant event list", "Use the full calendar or agenda rather than another Coming Up list."],
    ["events-card-framing", "Quieter event framing", "Keep event details and visual hierarchy without unnecessary shadows."]]},
  { path: "/resources/prayer", title: "Prayer", items: [
    ["prayer-labels", "Less repeated prayer labels", "Keep Jummah time and remove redundant labels and icon plaques."],
    ["prayer-cards", "Simpler prayer venue cards", "Keep photos, details, directions and the almanac."]]},
  { path: "/resources", title: "Resources", items: [
    ["resources-heading", "One resources heading", "Remove the repeated decorative section heading."],
    ["resources-details", "Visible resource descriptions", "Essential information need not be hidden behind an info button."],
    ["resources-copy", "Clear resource descriptions", "Use specific descriptions instead of promotional filler."]]},
  { path: "/resources/new-to-pitt", title: "New to Pitt", items: [
    ["guide-layout", "Readable student guide", "Document-style sections, desktop topic navigation and readable lists."]]},
  { path: "/resources/chaplain", title: "Chaplain", items: [
    ["chaplain-booking", "Remove unavailable booking", "Keep email and show booking only if a real link exists."],
    ["chaplain-services", "Simple chaplain services", "Compact list with specific descriptions, no emoji grid."]]},
  { path: "/resources/faq", title: "FAQ", items: [
    ["faq-copy", "Direct questions and answers", "Clear answers about attendance, first visits and support."],
    ["faq-feedback", "Accurate anonymous feedback", "Point to the available general feedback form, without promising an unavailable form."]]},
  { path: "/board", title: "Board", items: [
    ["board-colors", "Consistent board chart colors", "Use group colors, less framing, and names that wrap."]]},
  { path: "/gallery", title: "Gallery", items: [
    ["gallery-labels", "Simpler gallery labels", "Remove the Memories eyebrow and redundant album pill."],
    ["gallery-overlays", "More visible album photos", "Reduce the dark overlay but retain legible titles."]]},
  { path: "/join", title: "Join", items: [
    ["join-order", "Attendance first, membership optional", "Put updates and community before the form; remove step numbers."],
    ["join-registration", "Remove false registration confirmation", "Do not claim registration based on a local checkbox."],
    ["join-benefits", "Specific community cards", "Keep photos and use concrete descriptions."],
    ["join-end-cta", "Event invitation at the end", "Replace the repeated membership form with the events link."]]},
  { path: "/contact", title: "Contact", items: [
    ["contact-copy", "Direct contact wording", "Clear headings for general questions and anonymous feedback."],
    ["contact-layout", "Compact contact cards", "Remove decorative icons and excessive framing."]]},
] as const;

export type AuditId = typeof auditGroups[number]["items"][number][0];
export type AuditChoices = Partial<Record<AuditId, boolean>>;
export const auditIds = auditGroups.flatMap(group => group.items.map(item => item[0]));
export const AuditContext = createContext<AuditChoices>({});
export const useAudit = () => useContext(AuditContext);
export const useAuditChange = (id: AuditId) => Boolean(useAudit()[id]);
export const auditDefaults = (enabled: boolean): AuditChoices => Object.fromEntries(auditIds.map(id => [id, enabled]));

// Owner-approved comparison selection. Fixed at build time; no visitor storage or overrides.
export const publishedAuditChoices = Object.freeze({
  "nav-contrast": false,
  "gold-contrast": true,
  "quiet-motion": false,
  "utility-heroes": true,
  "event-order": true,
  "event-copy": true,
  "home-stats": false,
  "home-event-cards": true,
  "home-story-copy": false,
  "home-calendar-cta": false,
  "home-pillar-copy": true,
  "home-pillar-cards": false,
  "home-partners": false,
  "home-cta": false,
  "about-mission": true,
  "about-quote": true,
  "about-cards": false,
  "events-redundancy": true,
  "events-card-framing": true,
  "prayer-labels": true,
  "prayer-cards": true,
  "resources-heading": true,
  "resources-details": false,
  "resources-copy": true,
  "guide-layout": true,
  "chaplain-booking": false,
  "chaplain-services": true,
  "faq-copy": true,
  "faq-feedback": false,
  "board-colors": false,
  "gallery-labels": true,
  "gallery-overlays": true,
  "join-order": true,
  "join-registration": true,
  "join-benefits": true,
  "join-end-cta": true,
  "contact-copy": true,
  "contact-layout": true
}) satisfies Readonly<Record<AuditId, boolean>>;
