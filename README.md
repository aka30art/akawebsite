# AKA30STUDIO — Phase 1

Plain static website for AKA30STUDIO, the parent creative-company website and
digital home for Akashi (AKASHI30). Built locally only — no repo, no push,
no deploy, no spending, no sign-ups.

## Stack

Plain static HTML/CSS/JS. No build step, no framework, no backend, no
database, no checkout, no payment handling. Suitable for GitHub Pages
when the user decides on the repo, domain and go-live.

## Run locally

```sh
cd ~/workspace/aka30studio
python3 -m http.server 8000
```

Then open http://localhost:8000/ — every page loads `data/content.json`
with `fetch`, so the site must be served over HTTP, not opened as
`file://` (browsers block `fetch` from `file://`).

## Structure

```
index.html            Homepage: statement, selected work, ventures, current focus, footer
art.html              Stub — Art (AKASHI30)
prints.html           Stub — Prints (shop opens in phase 2)
music.html            Stub — Music (AKA)
dop.html              Stub — DOP streetwear
worksite-pilot.html   Stub — Worksite Pilot
studio.html           Stub — Studio / Contact
css/style.css         Shared stylesheet (dark-room gallery, see Design)
js/main.js            Loads data/content.json, renders data sections,
                      full-screen numbered menu, reveal on scroll
data/content.json     Single source of content: nav, statement, selected
                      work placeholders, venture cards, current focus, contact
assets/brand/         Brand assets (logo, wordmark) — empty in phase 1
assets/artwork/<collection-slug>/   Artwork, one folder per collection
assets/music/         Music assets
assets/dop/           DOP assets
assets/worksite-pilot/ Worksite Pilot assets
```

## Content as data

Add a collection without touching layout code: add an item to
`selectedWork.items` in `data/content.json` (or a venture to
`ventures.items`). Pages render the JSON on load. The homepage also
carries the statement text statically as a no-JavaScript fallback; the
script replaces it from the JSON when it loads, so keep the two in sync.

## Placeholders — deliberately left

- **Selected work:** the approved launch top row (03 Vertical Bisection
  Disc, 25 Sun Disc Lines, 01 Concentric Orbital Grid) with real
  titles/palettes from the Instagram launch. Nothing invented.
- **All stub pages:** marked "Placeholder section", coming in later phases.
- **Contact:** footer links instagram.com/aka30studio, "Art prints
  coming soon". No email or address invented.
- **Prints:** no products, no prices. Shop is phase 2.
- **No biography** anywhere — none was supplied.
- **Assets:** the 3 launch images live in `assets/artwork/`; brand,
  music, DOP and Worksite Pilot folders are still empty.

## Design

Dark redesign (12 Dec 2026), matched to the user's existing sites:
AKASHI Visual Archive (dark-room gallery — pure black ground, huge
thin display capitals, tiny letter-spaced uppercase labels, hairline
rules, one blurred nebula glow bottom-right slowly cycling hue) and
DOP (numbered sections, full-screen numbered menu). The glow belongs
to art — homepage and Art page only; DOP's red accent is not borrowed
for the studio chrome. AKA monogram top-left, two-line hamburger
top-right opening a translucent full-screen menu with oversized thin
numbered links (01–07). Numbered sections and venture rows, square-
register artwork grid with numbered captions, generous negative
space, deliberate asymmetry. AKA30STUDIO is the quiet parent name;
AKASHI30 leads on art pages. Art is for looking, Prints is for
buying — no prices on portfolio pages. No generic gradients (the
nebula glow excepted), no decorative Japanese motifs, no template-
like corporate iconography.

## Accessibility

Skip link, semantic landmarks, one `h1` per page, `aria-current` on
the active nav item, full-screen menu is keyboard-friendly (Escape
closes, Tab is trapped while open, focus returns to the toggle),
visible focus states, real alt text on artwork,
`prefers-reduced-motion` respected (glow animation, reveal and
transitions all switch off).

## Decisions still owed before going live

Repo visibility decided 11 Dec 2026 07:29 GMT: **PUBLIC**. Still owed:
domain name, country/VAT (phase 2 shop only), stack confirmation
(plain static chosen here as the agreed fallback).

## Deployment (12 Dec 2026)

Live in repo `aka30art/akawebsite` (GitHub Pages, main branch root),
replacing the previous AKASHI Visual Archive site at the user's instruction.
Backup of the previous site: branch `backup/2026-12-12-pre-aka30studio`
(commit ed829c2b). The three Selected work images are inlined as data URIs
in `index.html` and `data/content.json` because the push route accepts
UTF-8 text only; originals live in the local working copy. Old files not
part of this site (about.html, assets/archive/, butterfly images) remain
in the repo unlinked until cleaned up.
