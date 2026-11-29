import type { ReviewChoices } from "./preview-state";

const approvedSections = {
  "*": ["navigation", "background", "footer"],
  "/": ["hero", "stats", "upcoming-events", "our-story", "life-with-msa", "calendar-subscription", "prayer-at-pitt", "what-drives-us", "partners", "new-to-msa", "get-involved"],
  "/about": ["page-introduction", "our-story", "what-drives-us", "get-involved", "leadership"],
  "/events": ["built-in-4", "built-in-5"],
  "/resources/prayer": ["page-introduction", "today-s-times", "jummah-prayer", "on-campus-prayer-spaces", "local-masajid", "next-steps"],
  "/resources": ["page-introduction", "resource-cards", "get-in-touch"],
  "/resources/new-to-pitt": ["built-in-0", "built-in-1", "built-in-2"],
  "/resources/chaplain": ["built-in-0", "built-in-1", "built-in-2", "built-in-3"],
  "/resources/faq": ["page-introduction", "frequently-asked-questions", "next-steps", "find-support"],
  "/board": ["built-in-0", "built-in-1"],
  "/gallery": ["built-in-0", "built-in-1", "built-in-2", "built-in-3", "built-in-4"],
  "/join": ["ways-to-join", "find-your-people", "what-to-expect"],
  "/contact": ["built-in-1", "built-in-2"],
};

export const savedMix: ReviewChoices = {
  "*::default": false,
  "*::saved": true,
  "/events::agenda-layout": true,
  "/events::built-in-0": false,
  "/events::built-in-3": false,
  "/join::page-introduction": false,
  "/contact::built-in-0": false,
  ...Object.fromEntries(Object.entries(approvedSections).flatMap(([path, sections]) =>
    sections.map(section => [`${path}::${section}`, true]),
  )),
};

export const campusPreview: ReviewChoices = {
  ...savedMix,
  "*::campus": true,
  "/::home-order": true,
};
