import { createContext, useContext } from "react";

export type PolishOption = { id: string; page: string; group: "Framing" | "Motion" | "Dark mode" | "Depth" | "Photos"; title: string; detail: string };
export const polishOptions: PolishOption[] = [
  { id: "dark-surfaces", page: "*", group: "Dark mode", title: "Less blue around the edges", detail: "Give peripheral panels, muted areas and borders a quieter graphite-green tone while retaining the gold accents." },
  { id: "dark-navigation", page: "*", group: "Dark mode", title: "Match the dark navigation and footer", detail: "Keep liquid glass, but soften the cool-blue highlights and make the footer feel connected to the rest of the page." },
  { id: "layered-shadows", page: "*", group: "Depth", title: "Layered shadows", detail: "A short contact shadow, a soft ambient shadow and an inner highlight instead of one heavy blur. Only on surfaces that need depth." },
  { id: "heading-motion", page: "*", group: "Motion", title: "Gentle section headings", detail: "A quick, opacity-only reveal in place of the repeated rise animation." },
  { id: "card-motion", page: "*", group: "Motion", title: "Calmer content entrances", detail: "Show informational cards together, without delayed cascades or horizontal slides. Interactive transitions remain." },
  { id: "utility-motion", page: "*", group: "Motion", title: "Immediate page introductions", detail: "Make utility headings readable immediately. Keep the photographic parallax and homepage collage." },
  { id: "navigation-motion", page: "*", group: "Motion", title: "Navigation ready immediately", detail: "Show the glass menu on arrival instead of delaying it with a slide; keep the mobile panel transition." },
  { id: "hover-motion", page: "*", group: "Motion", title: "Restrained hover feedback", detail: "Use shadow/outline and shorter color changes instead of lifting, bouncing or scaling ordinary panels." },
  { id: "verse-framing", page: "*", group: "Framing", title: "Remove decorative verse boxes", detail: "Keep the Arabic, translation and reference; replace an extra glass rectangle with a simple dividing rule." },
  { id: "home-event-aside", page: "/", group: "Framing", title: "Open the See all events panel", detail: "Keep the action and calendar links, without making it look like another event card." },
  { id: "home-story-frame", page: "/", group: "Framing", title: "Simpler Our story photo", detail: "Remove the extra halo and padded glass frame around the photograph." },
  { id: "home-subscribe", page: "/", group: "Framing", title: "A lighter calendar subscription area", detail: "Keep the heading, buttons and color; reduce the large enclosing border and shadow." },
  { id: "home-pillars", page: "/", group: "Framing", title: "Photo-led focus cards", detail: "Keep the four photos and all text, but let them sit in an open editorial grid with small icons." },
  { id: "home-welcome", page: "/", group: "Framing", title: "New to MSA as two columns", detail: "Keep the subtle color in links and headings; trade the two boxes for simple column dividers." },
  { id: "about-story-frame", page: "/about", group: "Framing", title: "Simplify the mission image frame", detail: "Use the same restrained treatment as the homepage story photo." },
  { id: "about-pillars", page: "/about", group: "Framing", title: "Open the four focus areas", detail: "Preserve photos and descriptions; remove unnecessary nested card framing." },
  { id: "events-calendar", page: "/events", group: "Framing", title: "Let the calendar stand on its own", detail: "Reduce the outer box around an already structured calendar, keeping individual days, buttons and event pills intact." },
  { id: "event-sheet-motion", page: "/events", group: "Motion", title: "Quicker event details", detail: "Use a brief, deliberate dialog transition rather than a slow animated panel." },
  { id: "prayer-motion", page: "/resources/prayer", group: "Motion", title: "A single soft next-prayer pulse", detail: "Keep the gold next-prayer indicator prominent, with a quieter one-time pulse." },
  { id: "prayer-rooms", page: "/resources/prayer", group: "Framing", title: "Prayer rooms as practical rows", detail: "Use simple separators for locations and photos, leaving the important Jummah and prayer times boxes intact." },
  { id: "prayer-rooms-local", page: "/resources/prayer", group: "Framing", title: "Reduce local masjid framing", detail: "Keep both mosque photos and directions, with one light divider per listing." },
  { id: "resources-actions", page: "/resources", group: "Framing", title: "Simpler stay-connected row", detail: "Leave the functional resource tiles alone. Remove the extra wrapper around calendar and Linktree actions." },
  { id: "resources-motion", page: "/resources", group: "Motion", title: "Refine the card detail transition", detail: "Keep the existing deliberate reveal speed, make the easing smoother and reduce the extra icon rotation." },
  { id: "guide-note", page: "/resources/new-to-pitt", group: "Framing", title: "Student-guide callout", detail: "Use a single gold rule for the additional note, rather than another glass card." },
  { id: "chaplain-frame", page: "/resources/chaplain", group: "Framing", title: "Cleaner chaplain profile", detail: "Keep Imam Muhammad’s portrait, availability and actions, but remove the heavy outer frame." },
  { id: "faq-rows", page: "/resources/faq", group: "Framing", title: "Questions as an accordion list", detail: "Replace a stack of rounded boxes with accessible full-width dividers." },
  { id: "faq-motion", page: "/resources/faq", group: "Motion", title: "Crisp question expansion", detail: "A short height animation with no delayed list entrance." },
  { id: "board-frame", page: "/board", group: "Framing", title: "Remove the chart’s outer card", detail: "The individual role cards and connections remain; remove the redundant enclosing container." },
  { id: "gallery-motion", page: "/gallery", group: "Motion", title: "Keep gallery images steady", detail: "Use opacity/outline feedback rather than a photo zoom. Keep story progress and viewer controls." },
  { id: "join-photo-cards", page: "/join", group: "Framing", title: "Open Find your people", detail: "Keep all four photographs and descriptions, with lighter image-led framing." },
  { id: "join-cta", page: "/join", group: "Framing", title: "Simpler next-event callout", detail: "Keep the event button and copy. Use a rule instead of one more large box." },
  { id: "contact-methods", page: "/contact", group: "Framing", title: "Contact methods in an open grid", detail: "Keep every contact action and the new feedback form. Separate contact methods with small rules." },
  { id: "board-photo", page: "/board", group: "Photos", title: "A community photograph above the chart", detail: "An optional authentic group photo for context, not a representation of the current board." },
  { id: "faq-photo", page: "/resources/faq", group: "Photos", title: "A gathering photo near the FAQ footer", detail: "Shows what attending an event actually looks like after the practical answers." },
  { id: "contact-photo", page: "/contact", group: "Photos", title: "A friendly community image above feedback", detail: "An optional photo between practical contact actions and the form." },
  { id: "islam-photo", page: "/resources/new-to-islam", group: "Photos", title: "Reflection room photo", detail: "A single real image introduces the local, practical guide." },
  { id: "khutbah-photo", page: "/resources/khutbah-guide", group: "Photos", title: "Speaker at a MSA gathering", detail: "An optional photo adds context without altering the instructional sections." },
];
export type PolishChoices = Record<string, boolean>;
export const polishIds = polishOptions.map(o => o.id);
export const makePolishChoices = (on: boolean): PolishChoices => Object.fromEntries(polishIds.map(id => [id, on]));
export function loadPolishChoices(saved?: string | null): PolishChoices {
  const defaults = makePolishChoices(true);
  try { const old = JSON.parse(saved || "{}"); return Object.fromEntries(polishIds.map(id => [id, typeof old[id] === "boolean" ? old[id] : defaults[id]])); } catch { return defaults; }
}
export const PolishContext = createContext<PolishChoices>({});
export const usePolish = (id: string) => !!useContext(PolishContext)[id];
