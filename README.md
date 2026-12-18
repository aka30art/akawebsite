# aka30 Studio. — ORBITAL

Full redesign, approved by Akashi 18 Dec 2026. Structure: ART | MUSIC | DOP | E-SHOP.

Design hybrid of the three supplied concepts:

- **Concept 03 ORBITAL / Creative Intelligence** — identity: black ground,
  concrete greys, white, one orange accent (`#ff5c00`), orbital SVG diagrams
  (rings, ellipse orbits, crosshairs, registration marks, satellite dots),
  monumental uppercase typography. Crosshairs/orbits echo the artwork itself
  (Ex Nihilo orbital lines, The Price Of Existence crop marks).
- **Concept 04 THE INTERFACE** — usability only: restrained navigation
  (inline on desktop, full-screen numbered menu on phone), oversized
  statement, clear content panels, generous spacing, big tap targets.
  Ground stays black so near-black artwork holds.
- **Concept 05 CHROMATIC COLLISION** — one homepage moment: fragmented
  LAMELLA crops, an orange block interruption, outlined LAMELLA wordmark.

Principle: not a conventional artist portfolio — an evolving creative system.
Static foundation (type/grid/nav), dynamic layer (orbital SVG, subtle motion,
`prefers-reduced-motion` respected), content layer (real collections),
experimental layer (collision section).

## Pages

- `index.html` — hero ("Ideas have no fixed form."), disciplines 01–04,
  selected work (LAMELLA top row), Ex Nihilo, collision strip, current focus.
- `art.html` — 01 LAMELLA / 02 Ex Nihilo / 03 The Price Of Existence
  (Price frames native 3:4 so the cream matte is never cropped).
- `music.html`, `dop.html` (DOP red accent on its page only), `studio.html`.
- `shop.html` — E-SHOP: LAMELLA six-piece gallery. No prices/sizes/checkout.
- `prints.html` — redirect to `shop.html` (old URL keeps working).

## Notes

- Data-driven: `data/content.json` + `js/main.js` renderers, with no-JS
  fallbacks in the HTML kept in sync (generated from one data dict).
- Images referenced as `assets/artwork/*.jpg`; inlined as data URIs at
  staging time because the push route accepts UTF-8 text only.
- Accessible: skip link, landmarks, one h1 per page, `aria-current`,
  focus states, alt text, Escape closes the menu, focus trap in menu.
- Only the current AKA art identity is used (standing rule).
