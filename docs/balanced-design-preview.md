# Balanced design review

- [x] Based on main after merged PR #64.
- [x] Use the real public pages, live data, original images and editor IDs.
- [x] Keep the rotating collage, script identity, parallax and frosted navigation.
- [x] Keep resource photo cards and flips, daily prayer / almanac, stories and albums.
- [x] Add section switches in rendered reading order, page selection and a global reset.
- [x] Remember review choices locally and provide a copy-selections action.
- [x] Restore outlined external-link icons in place of text diagonal arrows.
- [x] Add a third "Next step" preset without overwriting the original or balanced options.
- [x] Give the agenda readable schedule rows, full titles, attendance notes, and a details action.
- [x] Keep gold and green accents, simplify selected page introductions, and enlarge community photos.
- [x] Keep the preview read-only with respect to the CMS and published design settings.

The design controls and CSS load only for the Vercel preview of
`codex/balanced-design-preview`, or local development with `DESIGN_REVIEW=1`.
The controls are deliberately absent from a normal production build.

On means the selected treatment (Balanced or Next step); off means the original treatment. Navigation,
background and footer choices apply across pages. Other choices are page-specific.
The original content is retained, with a few shorter fallback descriptions in the
balanced home story / events introduction and Resources introduction. Saved CMS
text continues to take precedence. No publishing action is available in the review.
The optional `?design=next` link opens the third preset while retaining saved section
choices. In that preset the Events page opens its agenda first, with the calendar
still available. Calendar description links, safe bold / italic emphasis and all
registration actions are retained. Displayed calendar prose uses commas in place
of em dashes; source events and their URLs are not rewritten.

This is a review branch, not a production rollout. Approved choices will need to be
carried into a separate publishable implementation after review.
