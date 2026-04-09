# Intel Sift — branding

This folder holds a **single-file brand exploration** for Intel Sift: interactive logo variations, a condensed guidelines sheet, animation demo, colorways, and a full embedded identity system.

## Contents

| File | Purpose |
|------|---------|
| `intel-sift.html` | Self-contained HTML/CSS/JS: the **Khatam** mark, typography specimens, palette chips, usage rules, hex-grid animation, and (in a fifth tab) a full brand identity document injected via Shadow DOM |

There are no separate PNG/SVG exports in this folder; marks and layouts are **inline SVG** inside the HTML.

## How to view

1. Open `intel-sift.html` in a modern desktop browser (double-click or drag into the window).
2. **Network access** is recommended on first load: the page loads **Google Fonts** (Cinzel, Cormorant Garamond, JetBrains Mono). The **Identity System** tab also uses Space Grotesk and IBM Plex Sans in its embedded stylesheet — those families load when that tab’s markup runs; if text looks wrong, check that fonts are not blocked.

No build step or local server is required for basic viewing.

## What “The Khatam” is

The mark is inspired by **khatam** (Persian marquetry): a **hexagonal grid** where each cell reads as data, and the **center** carries the **signal** — a gold focal point on a teal center cell, surrounded by “noise” cells in dusk and midnight tones. The story in copy: *intelligence sifted from noise*.

## Tabs in `intel-sift.html`

1. **Variations** — Eight explorations (V1–V8): classic tight cluster, expanded field, diamond rotation, outline-only, ivory light, jewel tones, monochrome print-friendly, and micro-mark with type lockup.
2. **Brand Sheet** — Primary mark on dark and light, **typography** (Cinzel / Cormorant Garamond / JetBrains Mono), **core palette** with named swatches (e.g. Qanat Teal `#0B6E6E`, Dinar Gold `#E1B944`), and **Do / Don’t** usage rules.
3. **Animated Mark** — Interactive **hex grid**: random “signals,” clickable cells, adjustable pulse speed, wordmark and reset. Illustrates motion language for “cells activating.”
4. **Colorways** — Eight palette pairings (S1–S4 × dark/light), e.g. Gardens, Court, Landscape, Desert — same geometry, different jewel sets.
5. **Identity System** — Long-form **Brand Identity System v1.0 (2026)** rendered inside a **shadow root**: cover, logo system, color ramp, typography (Space Grotesk / IBM Plex Sans / JetBrains Mono), mark anatomy, usage & misuse, motion principles, mockups, voice & tone. The cover logo’s outer ring can **orbit on hover** (JavaScript in the host page).

## Quick reference — core colors (from the Brand Sheet)

Use the HTML for exact chips; common anchors include:

- **Dinar Gold** `#E1B944` — signal / accent / center dot
- **Qanat Teal** `#0B6E6E` — center cell, secure / active states
- **Persepolis Dusk** `#2E4057` — ring “noise” cells
- **Void** `#07090A` — near-black base
- **Dasht Sand** `#F2E8DA` — light surfaces

Named variants in the file also include Karun Midnight, Shiraz Stone, Silk Violet, Zoroaster Flame, etc.

## Usage rules (summary)

From the in-page guidelines — when implementing product UI or print:

- **Minimum size:** about **32px** mark on screen, **8mm** in print (stricter rules for wordmark lockups appear in the Identity System tab).
- **Keep the gold center visible**; it is the defined “signal.”
- **Do not rotate** the primary mark (flat-bottom hex stays grounded).
- **Do not** stretch or skew the hex geometry.
- **Avoid mid-tone grey** backgrounds; prefer deep dark or approved light (e.g. ivory/sand).
- **Outlined variant** is called out as secondary (e.g. embossing), not the default primary mark.

## Technical notes

- **Single file:** All styles and scripts are inline; easy to archive or email, but large.
- **Identity System tab:** Large strings of CSS/HTML are embedded in JavaScript and mounted once into `#identityHost` with `attachShadow({ mode: 'open' })` to isolate styles from the main page.
- **Animated tab:** Builds the hex grid on first visit; switching away and back does not rebuild unless **Reset** is used (implementation detail — see `buildGrid` / `resetGrid` in the file).

## Relationship to the rest of the repo

This folder is **design reference**, not the production frontend. The public site lives under **`../frontend/`** (`index.html`, `css/main.css`, `js/…`). Mirror tokens (colors, type, spacing) in the site stylesheet and export final logos (SVG/PNG) from this exploration when you lock a variant.

The homepage hero uses a **separate** hex animation (`frontend/js/hero-motion.js`) tuned for the marketing layout; behavior and density may differ from the **Animated Mark** tab in `intel-sift.html`.
