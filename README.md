# Kunjid Palaw website

Static site, no build step. Pages: `index.html` (home), `menu.html`, `story.html`.

Run locally: `python3 -m http.server 8770` in this folder, then open http://localhost:8770

## Design
Mobile first: most visitors come from a phone. Dark and photo-led, with a slim logo bar on top and a dock at the bottom of the screen (Home, Menu, Reserve, Visit, Story) on every screen size. The home page has swipe rails for signature dishes and reels, the menu categories as a list, and a Visit section.

- `css/styles.css` holds everything. The phone layout is the default; `@media (min-width: …)` rules add room on larger screens.
- `js/site.js` builds the top bar, dock, footer and reels, and drives the scroll effects.
- When CSS or JS changes, bump the `?v=` number on the `<link>`/`<script>` tags so browsers drop the cached copy.

## Still to fill in from the client
- **Phone, hours, socials:** `SITE` at the top of `js/site.js` (the address is filled in from the TikTok bio). The Reserve and Call buttons, the Visit section and Get directions all read from there.
- **Reels:** the home page plays the six newest videos from @kunjidpalaw through TikTok's own embed player. To change them, edit the video numbers in `REELS` at the top of `js/site.js` (the number at the end of a TikTok video link).
- **Menu:** `js/menu-data.js` (names, Dari names, prices, tags, `featured`, optional `img`). The menu page and the home page both read from it.
- **Dish photos:** signature cards borrow crops of the spread photo until real photos are added via `img` in `js/menu-data.js`.
- **Our Story:** `story.html` is a placeholder for now.

## Brand
- `js/sprite.js` holds the logo, mark and motif, taken from the client's SVGs (Door-04 and Logo Final). The door pattern follows Door-03.
- Colors are CSS variables at the top of `css/styles.css`.
- Fonts: Advercase for headlines (self-hosted in `assets/fonts/`; check that its license covers web embedding), Inter for body text and Lalezar for Dari, both from Google Fonts.
