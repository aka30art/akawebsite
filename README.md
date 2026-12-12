# AKA30STUDIO

Plain static website for AKA30STUDIO, the parent creative-company website and
digital home for Akashi (AKASHI30).

## Stack

Plain static HTML/CSS/JS. No build step, no framework, no backend, no
database, no checkout and no payment handling.

## Run locally

```sh
cd ~/workspace/aka30studio
python3 -m http.server 8000
```

Then open http://localhost:8000/. Pages load `data/content.json` with
`fetch`, so serve the site over HTTP rather than opening it as `file://`.

## Structure

```
index.html            Homepage: statement, selected work, ventures, current focus
art.html              AKASHI30 launch selection
prints.html           Art prints
music.html            AKA music
dop.html              DOP, with a link to the DOP site
worksite-pilot.html   Worksite Pilot
studio.html           Studio and contact
css/style.css         Shared dark studio stylesheet
js/main.js            Content rendering, full-screen menu, reveal on scroll
data/content.json     Nav, statement, selected work, ventures, focus, contact
assets/artwork/       The three launch artwork images
```

## Content as data

Add work to `selectedWork.items` or a venture to `ventures.items` in
`data/content.json`. The homepage and Art page render the same selected-work
data. Static fallback content is included in the HTML and should be kept in
sync with the JSON.

## Content rules

- Selected work is the approved launch top row: 03 Vertical Bisection Disc,
  25 Sun Disc Lines and 01 Concentric Orbital Grid.
- No invented artwork titles, biography, prices, sizes, editions or contact
  details.
- Contact is Instagram: @aka30studio.
- Art is for looking; prints are for buying. Portfolio pages carry no prices.

## Design

Pure black ground, huge thin display capitals, quiet letter-spaced uppercase
labels, numbered sections, hairline rules and generous negative space. The
soft nebula glow appears only on the homepage and Art page. The header and
full-screen numbered menu are opaque black. AKA30STUDIO is the quiet parent
name; AKASHI30 leads on art pages.

## Accessibility

Skip link, semantic landmarks, one `h1` per page, `aria-current` on the
active nav item, keyboard-friendly menu (Escape closes, Tab stays within the
open menu, focus returns to the toggle), visible focus states, real alt text
and `prefers-reduced-motion` support.

## Deployment (12 Dec 2026)

Live in repo `aka30art/akawebsite` (GitHub Pages, main branch root),
replacing the previous AKASHI Visual Archive site at the user's instruction.
Backup of the previous site: branch `backup/2026-12-12-pre-aka30studio`
(commit ed829c2b). The three launch images are inlined as data URIs in
`index.html`, `art.html` and `data/content.json` because the push route
accepts UTF-8 text only; originals live in the local working copy. Old
files not part of this site (about.html, assets/archive/, butterfly
images) remain in the repo unlinked until cleaned up.
