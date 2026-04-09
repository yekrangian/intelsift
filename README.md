# Intel Sift (intelsift.com)

Static marketing site for **Intel Sift** — AI-assisted threat intelligence processing (ingest, triage, analyst-ready output). No build step: plain HTML, CSS, and JavaScript.

## Repo layout

| Path | Purpose |
|------|---------|
| `frontend/` | Site served in production: `index.html`, `css/`, `js/`, `icons/`. |
| `branding/` | Brand exploration and guidelines — see [`branding/README.md`](branding/README.md). |

### Frontend (high level)

- **`index.html`** — Home: header, hero, service / how-it-works / why / contact, footer.
- **`css/main.css`** — Global styles and layout; brand tokens (colors, type) aligned with the Intel Sift palette.
- **`js/main.js`** — Mobile navigation.
- **`js/hero-motion.js`** — Hero “motion” hex grid: animated cells with threat-intel keyword flashes; respects `prefers-reduced-motion`.

The live hero uses a separate, lighter implementation from the full interactive demo in `branding/intel-sift.html`.

## Cloudflare Pages

If you deploy with **Cloudflare Pages** connected to this repo:

- **Build command**: *(leave empty)*
- **Build output directory**: `frontend`

That serves `frontend/index.html` as the site root.

## Branding

Authoritative color, type, and mark guidance lives in **`branding/intel-sift.html`** (multi-tab explorer). The **`branding/README.md`** file explains how to open it and how it relates to this repo.
