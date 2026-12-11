import { SITE_NAME } from "./brand.js";
import { canonicalPath } from "./seo.js";

const photos = {
  "/": ["home-collage", "Muslim Student Association at the University of Pittsburgh with a collage of student events"],
  "/about": ["about", "Group portrait at a Pitt MSA gala"],
  "/events": ["events", "Students sharing a meal at Friendsgiving"],
  "/resources": ["resources", "Students making cards together on campus"],
  "/resources/prayer": ["prayer-campus", "Students praying outdoors on campus"],
  "/resources/new-to-pitt": ["student-guide", "Students gathered on the lawn at Pitt"],
  "/resources/new-to-islam": ["new-to-islam", "Students in the William Pitt Union reflection room"],
  "/resources/khutbah-guide": ["khutbah-guide", "A speaker at an MSA gathering beside the river"],
  "/resources/chaplain": ["chaplain-landscape", "University Chaplain Imam Muhammad Patel"],
  "/resources/faq": ["faq", "Two students in Pitt MSA sweatshirts by the river"],
  "/join": ["join", "Members of Pitt MSA together outside"],
  "/contact": ["contact", "Pitt MSA students together after a program"],
  "/gallery": ["gallery", "Pitt MSA members on a group outing"],
  "/board": ["board", "Student volunteers at a Pitt MSA event"],
};

export function getSharePhoto(origin, pathname, override) {
  const path = pathname ? canonicalPath(pathname) : "";
  if (override) {
    try {
      const url = new URL(override, origin);
      const retiredPortrait = path === "/resources/chaplain" && url.pathname === "/photos/share/chaplain.jpg";
      if (!retiredPortrait && (url.protocol === "https:" || url.protocol === "http:")) return { url: url.href, alt: SITE_NAME };
    } catch { /* Fall back to a public photo for an invalid CMS value. */ }
  }

  const photo = Object.prototype.hasOwnProperty.call(photos, path) ? photos[path] : undefined;
  const asset = photo ? `/photos/share/${photo[0]}.jpg` : "/photos/brand/social-card.jpg";
  return { url: new URL(asset, origin).href, alt: photo?.[1] || SITE_NAME };
}
