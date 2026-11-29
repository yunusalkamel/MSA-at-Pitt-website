import { SITE_NAME } from "./brand.js";
import { canonicalPath } from "./seo.js";

const photos = {
  "/": ["home", "Pitt MSA students gathered outside a campus building"],
  "/about": ["about", "Group portrait at a Pitt MSA gala"],
  "/events": ["events", "Students sharing a meal at Friendsgiving"],
  "/resources": ["resources", "Students making cards together on campus"],
  "/resources/prayer": ["prayer", "Students gathered for Friday prayer at Pitt"],
  "/resources/new-to-pitt": ["student-guide", "Students gathered on the lawn at Pitt"],
  "/resources/chaplain": ["chaplain", "University Chaplain Imam Muhammad Patel"],
  "/resources/faq": ["faq", "Two students in Pitt MSA sweatshirts by the river"],
  "/join": ["join", "Members of Pitt MSA together outside"],
  "/contact": ["contact", "Pitt MSA students together after a program"],
  "/gallery": ["gallery", "Pitt MSA members on a group outing"],
  "/board": ["board", "Student volunteers at a Pitt MSA event"],
};

export function getSharePhoto(origin, pathname, override) {
  if (override) {
    try {
      const url = new URL(override, origin);
      if (url.protocol === "https:" || url.protocol === "http:") return { url: url.href, alt: SITE_NAME };
    } catch { /* Fall back to a public photo for an invalid CMS value. */ }
  }

  const path = pathname ? canonicalPath(pathname) : "";
  const photo = Object.prototype.hasOwnProperty.call(photos, path) ? photos[path] : undefined;
  const asset = photo ? `/photos/share/${photo[0]}.jpg` : "/photos/brand/social-card.jpg";
  return { url: new URL(asset, origin).href, alt: photo?.[1] || SITE_NAME };
}
