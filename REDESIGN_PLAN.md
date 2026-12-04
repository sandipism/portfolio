# Website Redesign Plan — sandip-acharya.com.np

> **Persistent source of truth for the redesign.** Read this file first in any new
> session and resume from the first unchecked task in §6. Update it after every
> milestone (tasks, files, test results, issues).

- **Redesign branch:** `website-redesign` (mirrors the session branch
  `claude/kind-cori-jijui9`). Production branch `main` is untouched.
- **Production deploy:** GitHub Actions → GitHub Pages on push to `main` only
  (`.github/workflows/deploy.yml`). Nothing is deployed until the owner merges.
- **Last updated:** 2026-12-04 — Phase 1 in progress.

---

## 1. Redesign objectives

Turn the site from an online CV into a professional authority platform for civil
engineering, disaster risk reduction (DRR), flood risk and hydrological modelling,
GIS/remote sensing, climate and infrastructure resilience, research and
international development consulting.

Audience: development organisations, UN agencies, consulting firms, government
institutions, researchers, recruiters, collaborators.

The site should demonstrate expertise, impact and scientific credibility, and be
useful (research, tools) even to visitors who are not hiring.

## 2. Assessment of the existing site (baseline, `main` @ 8d8450e)

**Stack:** Next.js 16 App Router, `output: "export"` (fully static), Tailwind v4,
`gray-matter` + `react-markdown` for Markdown articles, data in `data/*.js`.
TerraScope is a git submodule (`public/terrascope` → `sandipism/terrascope`),
a plain HTML/JS app shown in an iframe. The Rasuwa map (`public/event_layout`) is
a qgis2web Leaflet export.

**Strengths**
- Clean data/content separation (`data/`, `content/blog/`), easy to extend.
- Static export → fast, cheap, secure hosting; sitemap/robots already generated.
- Substantial original research writing (Rasuwa 2026 reconstruction, hazard
  attribution analysis, Kathmandu 2024 lessons) and a real geospatial product
  (TerraScope).
- Skip link, focus styles, accessible contact form validation already present.

**Weaknesses**
- 10-item navigation; CV split across Experience/Education/Skills/Projects pages.
- Generic dark "tech template" look (grid pattern, pill badges, icon cards,
  10 equal competency cards) — not distinctive or editorial.
- Homepage = name + title + competency cards + a heavy iframe map; it does not
  say what problems are solved, show work, research or TerraScope.
- Projects are short paragraphs in cards; no case-study depth.
- Publications and articles are separate and under-presented.
- Homepage embeds the Rasuwa map iframe, which loads two ~9 MB GeoJSON country
  layers (`Countries_inset_1.js`, `Countriesinset_0.js`) → very poor LCP/bytes.
- `Reveal` hides content (`opacity-0`) until JS runs → no-JS/LCP risk; no
  reduced-motion handling.
- Phone number and nationality published on several pages.
- No CV download, no headshot, no Person/Article structured data, SVG OG image
  (not supported by most social platforms), no canonical URLs.
- Content inconsistencies: "8 years of experience" (career starts Oct 2017 →
  ~9 years by Dec 2026); SWC evaluation (May–Jul 2026) written in present tense.

## 3. Design system and visual guidelines

**Concept — "Field notebook meets scientific atlas."** Warm ivory paper, deep
forest ink, cartographic line work (real SRTM-derived contours), figure numbers
and captions like a journal, monospace metadata like map marginalia.

**Colour tokens** (`app/globals.css` `@theme`)

| Token | Hex | Use | Contrast on ivory |
|---|---|---|---|
| `forest-900` | `#102A30` | Primary text, dark bands, footer | 13.9:1 |
| `forest-700` | `#2C4A4F` | Secondary text | 8.6:1 |
| `forest-500` | `#5A7175` | Muted text / metadata (≥ 14 px) | 4.7:1 |
| `teal-600` | `#27766D` | Links, accents, primary buttons | 5.0:1 |
| `teal-700` | `#1F5F58` | Link hover | 6.9:1 |
| `sage-300` | `#B5C9A5` | Decorative lines, map fills, on-dark accents | decorative |
| `ivory-50` | `#F5F3ED` | Page background | — |
| `ivory-100` | `#ECE8DE` | Alternate band / subtle panels | — |
| `line` | `#D9D3C5` | Hairline rules | — |
| `earth-500` | `#C78A46` | Small accents on dark, map markers | decorative only on ivory |
| `earth-700` | `#8F5E26` | Earth text on ivory | 5.2:1 |

**Typography** (self-hosted at build via `next/font/google`, `display: swap`)
- Headings: **Manrope** 600–700, tight tracking, sizes capped (H1 ≤ 4rem).
- Body: **Inter** 400/500, 17 px base, 1.65 line height, 68–72ch measure.
- Metadata/labels: **IBM Plex Mono** 400/500, uppercase, 0.72–0.8rem, +0.08em.

**Layout & spacing**
- Container max 1200 px, 20/32/48 px gutters; 12-column mental grid.
- Section rhythm: 96 px (desktop) / 64 px (mobile); hairline rules separate
  sections instead of boxes. Radii ≤ 4 px. No drop shadows.
- Sections are introduced by a mono index label (`01 — Expertise`).
- Breakpoints tested: 375, 768, 1280, 1680 px.

**Imagery**
- Authentic only: contours generated from public SRTM-derived Terrain Tiles,
  screenshots of TerraScope / Rasuwa map, article photographs already on the
  site. Every figure gets a caption and source line.
- No stock photography, no icon grids, no skill bars.

**Motion**: one subtle fade-up on below-the-fold blocks, disabled under
`prefers-reduced-motion`; content is visible without JS.

## 4. Information architecture

Primary navigation: **Home · About · Portfolio · Research & Insights · GeoLab ·
Contact** + **Download CV** (shown only when `profile.cvUrl` is set).

| New route | Content | Replaces / old URL handling |
|---|---|---|
| `/` | Homepage | — |
| `/about` | Narrative bio, timeline, experience, education, registration, capabilities, training | `/experience`, `/education`, `/skills` → redirect stubs to `/about#…` (Phase 2) |
| `/portfolio` | Case-study index (+ `/portfolio/[slug]` case studies) | `/projects` → redirect stub (Phase 2) |
| `/research` | Research & Insights: publications + articles, themes | `/publications`, `/blog` → redirect stubs (Phase 3) |
| `/blog/[slug]` | Article pages — **URLs kept unchanged** (SEO, shared links) | — |
| `/geolab` | GeoLab hub (app registry in `data/geolab.js`) | — |
| `/terrascope` | TerraScope landing page — **URL kept** | — |
| `/terrascope/index.html` | TerraScope app (submodule) — **URL kept** | — |
| `/event_layout/` | Rasuwa interactive map — **URL kept** | — |
| `/contact` | Contact | — |

Redirects: the site is a static export on GitHub Pages (no server redirects), so
retired routes become small static pages with `<meta http-equiv="refresh">`,
`rel=canonical` to the new URL, `noindex`, and a visible link. Old routes keep
working until their content is fully consolidated.

## 5. Implementation phases

1. **Foundation & homepage** — plan, branch, tokens, fonts, header/footer,
   homepage, layout primitives, interim `/portfolio`, `/research`, `/geolab`.
2. **Professional portfolio** — About consolidation, case studies, redirects for
   `/experience`, `/education`, `/skills`, `/projects`; project map of Nepal.
3. **Research & Insights** — merged index with themes/filters, article template
   (TOC, figures, references, related), publication detail with citation/DOI,
   redirects for `/publications`, `/blog`.
4. **GeoLab & TerraScope** — app registry pages, TerraScope landing page,
   (TerraScope UI work happens in the `sandipism/terrascope` repo — see §7).
5. **Technical optimisation** — SEO (canonical, OG PNGs, JSON-LD), performance,
   accessibility, security headers via meta, code quality.
6. **Final QA** — build/lint, link check, screenshots, Lighthouse, console.

## 6. Prioritised task checklist

### Phase 1 — Foundation & homepage
- [x] Create `REDESIGN_PLAN.md`; create `website-redesign` branch
- [ ] Design tokens + fonts (`app/globals.css`, `app/layout.jsx`)
- [ ] Legacy-page bridge: remap old `ink-*`/`resilience-*` tokens to the light
      palette so un-redesigned pages remain legible until their phase
- [ ] Layout primitives (`components/ui/*`: Container, Section, SectionHeader,
      Label, ButtonLink, Figure)
- [ ] Header (6 items, CV action, accessible mobile menu with Esc/route close)
- [ ] Footer (no phone number; email + LinkedIn; IA links)
- [ ] Hero contour figure generated from Terrain Tiles (`scripts/`, `public/images/`)
- [ ] Homepage: hero, credentials, 4 expertise pillars, selected work,
      TerraScope feature, research & insights, closing CTA
- [ ] Interim `/portfolio`, `/research`, `/geolab` pages in the new design
- [ ] TerraScope + Rasuwa map preview screenshots for GeoLab/home
- [ ] Reveal: visible without JS, respects reduced motion
- [ ] Build + lint pass; screenshots at 375/768/1280/1680; console check

### Phase 2 — Professional portfolio
- [ ] About: narrative bio (engineer → reconstruction → DRR → flood/GIS)
- [ ] Career timeline + experience (outcome-focused, past tense where ended)
- [ ] Education, NEC registration, capabilities (grouped, no bars), languages
- [ ] Remove nationality/phone from About; keep email via Contact
- [ ] `data/projects.js` → case-study schema; `/portfolio/[slug]` template
- [ ] Case studies: Flood control master plan, Independent evaluation (SWC),
      Post-earthquake housing reconstruction (Nuwakot), Seismic vulnerability
      (NRSEP), Dharahara peer review, Lattice institutional projects
- [ ] Static Nepal project map (Natural Earth outline, verified locations only)
- [ ] Redirect stubs: `/experience`, `/education`, `/skills`, `/projects`

### Phase 3 — Research & Insights
- [ ] `/research` index: publications vs articles, theme filter
- [ ] Article template: TOC (long articles), figure captions, references,
      related articles, reading width 68ch
- [ ] Publication page: full citation, link, abstract, method, findings
- [ ] Redirect stubs: `/publications`, `/blog`

### Phase 4 — GeoLab & TerraScope
- [ ] `/geolab` registry cards → detail sections (purpose, audience, method,
      data, limitations, status, version, launch)
- [ ] TerraScope landing page (what/who/how/parameters/data/resolution/
      outputs/limitations/interpretation/disclaimer)
- [ ] Rasuwa map entry; lazy, click-to-load embed
- [ ] TerraScope app UI improvements → **separate repo**, needs owner approval

### Phase 5 — Technical optimisation
- [ ] Canonical URLs per page; unique titles/descriptions
- [ ] OG images as PNG (1200×630) per section
- [ ] JSON-LD: Person, WebSite, Article, ScholarlyArticle, SoftwareApplication
- [ ] Sitemap updated for new routes; robots
- [ ] Image optimisation (responsive sizes, WebP), font subsetting
- [ ] Rasuwa map: replace 2 × 9 MB world GeoJSON with clipped layer (needs approval
      — changes the map export)
- [ ] Accessibility audit (axe), contrast, keyboard, reduced motion

### Phase 6 — Final QA
- [ ] Build/lint, link checker, Lighthouse (mobile+desktop), screenshots,
      console errors, metadata/sitemap/JSON-LD validation

## 7. Technical constraints

- Keep Next.js static export + GitHub Pages; no framework migration.
- No new runtime dependencies without need (Phase 1 added none; fonts via
  built-in `next/font`).
- TerraScope engine, datasets and APIs are **not modified**. The app lives in the
  `sandipism/terrascope` submodule; this session only has write access to
  `sandipism/portfolio`, so TerraScope UI changes need that repo.
- Never fabricate statistics, outcomes or credentials. Confidential project
  details are not published.
- Contact form is `mailto:` based (static hosting) — preserved.

## 8. Acceptance criteria

- Coherent, distinctive identity applied site-wide; nav = 6 items + CV.
- Homepage communicates who/what/why within the first viewport.
- Every number/claim traceable to `data/*` or existing content.
- All existing URLs resolve (directly or via redirect stub).
- `npm run build` and `npm run lint` pass with no warnings.
- No horizontal scroll at 320–1680 px; visible focus; AA contrast for text.
- Lighthouse ≥ 90 (perf/a11y/best practices/SEO) on homepage where feasible;
  LCP ≤ 2.5 s, CLS ≤ 0.1 measured, not assumed.

## 9. Architectural & design decisions (log)

| # | Decision | Rationale |
|---|---|---|
| D1 | Light ivory editorial theme; deep-forest bands for emphasis and footer | Publication/atlas feel; better long-form readability than the old dark theme |
| D2 | Remap legacy `ink-*`/`resilience-*` tokens to the new palette (inverted ink scale) rather than rewriting all pages in Phase 1 | Keeps every un-redesigned page legible while phases proceed |
| D3 | Fonts through `next/font/google` (self-hosted at build) | No runtime requests to Google, no layout shift, no new dependency |
| D4 | Hero figure = real contours from AWS Terrain Tiles (SRTM-derived, ~30 m) for central Nepal, generated offline by `scripts/generate_contours.py` into a static SVG | Authentic, on-brand geospatial imagery; zero runtime cost |
| D5 | Article URLs stay at `/blog/[slug]`; `/research` is the index | Preserve inbound links and search rankings |
| D6 | `/terrascope` stays as the TerraScope landing URL; GeoLab links to it | Preserve existing URL |
| D7 | Retired routes → static meta-refresh stubs (Phase 2/3) | GitHub Pages has no server redirects |
| D8 | Rasuwa iframe removed from the homepage; previewed via screenshot, embedded in GeoLab on demand | Homepage was loading ~18 MB of GeoJSON |
| D9 | "Download CV" rendered only when `profile.cvUrl` is set | No current CV file exists in the repo |
| D10 | Phone number removed from header/footer/home | Avoid unnecessary exposure of personal information |

## 10. Files

### Created
- `REDESIGN_PLAN.md`
- `components/ui/primitives.jsx` (Container, Section, SectionHeader, Label, ButtonLink, Figure, MetaList)
- `components/home/HeroContours.jsx`
- `data/expertise.js`, `data/geolab.js`, `lib/site.js`
- `app/portfolio/page.jsx`, `app/research/page.jsx`, `app/geolab/page.jsx`
- `scripts/generate_contours.py`, `scripts/README.md`
- `public/images/topo/central-nepal-contours.svg`
- `public/images/geolab/terrascope-preview.jpg`, `public/images/geolab/rasuwa-map-preview.jpg`

### Modified
- `app/globals.css`, `app/layout.jsx`, `app/page.jsx`, `app/sitemap.js`
- `components/Header.jsx`, `components/Footer.jsx`, `components/Reveal.jsx`,
  `components/ContactForm.jsx` (contrast only), `components/Section.jsx`
- `data/profile.js` (`cvUrl`, positioning), `data/projects.js` (slugs, metadata)
- `lib/metadata.js` (homepage title/description)
- Legacy pages: `text-white` → token classes for legibility on light theme

## 11. Completed and pending

- **Completed:** plan + branch.
- **Pending / next:** Phase 1 implementation.

## 12. Testing results

See the Phase 1 entry below; append one entry per phase.

**Phase 1 — 2026-12-04**
- `npm run build`: see commit log entry / summary (recorded below after run).
- `npm run lint`: see below.

## 13. Known issues

- Rasuwa map (`/event_layout/`) loads ~18 MB of world-country GeoJSON; not
  changed (external qgis2web export) — proposed fix in Phase 5, needs approval.
- OG image is SVG (`public/og-image.svg`); most social platforms require PNG/JPG —
  Phase 5.
- No CV file and no professional headshot in the repo.
- TerraScope app UI improvements require access to `sandipism/terrascope`.
- Contact form opens the visitor's mail client (no backend). Spam protection is
  limited to not publishing a scrapeable form endpoint; a form service
  (e.g. Formspree with honeypot) would need the owner's account.

## 14. Content requiring owner verification

1. **Years of experience** — site says "8 years"; career data starts Oct 2017
   (≈ 9 years by Dec 2026). New homepage says "since 2017" instead of a number.
2. **SWC evaluation** (May–Jul 2026) — now written in past tense ("Led"); confirm
   it is complete and that "six donor-funded projects" may be stated publicly.
3. **YEC / JICA river basin** — basin name withheld as on current site; confirm
   whether the basin/project name can be published.
4. **CV PDF** — provide a current CV to enable "Download CV" (`profile.cvUrl`).
5. **Headshot / field photographs** — authentic photos would strengthen About and
   case studies.
6. **Phone number** — removed from global UI; confirm whether it should appear
   on Contact.
7. **Partners named on homepage** (JICA, USAID/NRSEP, UNOPS, SWC) — they are the
   programme contexts listed in Experience; confirm wording is acceptable.
8. **Rasuwa/Kathmandu article photographs** — confirm usage rights/credits for
   images sourced from media.

## 15. Resuming in a new session

1. `git fetch origin website-redesign && git checkout website-redesign`
   (or the session branch `claude/kind-cori-jijui9`).
2. `git submodule update --init` (TerraScope), `npm ci`.
3. Read §6 and start at the first unchecked task; read only files for that task.
4. Verify with `npm run build && npm run lint`; screenshot with Playwright
   (`npx next start` is not used — serve `out/` with any static server, e.g.
   `npx serve out` or `python3 -m http.server -d out`).
5. Update §6, §10–§14 and commit at each milestone.
