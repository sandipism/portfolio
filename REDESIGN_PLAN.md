# Website Redesign Plan — sandip-acharya.com.np

> **Persistent source of truth for the redesign.** Read this file first in any new
> session and resume from the first unchecked task in §6. Update it after every
> milestone (tasks, files, test results, issues).

- **Redesign branch:** `website-redesign` (mirrors the session branch
  `claude/kind-cori-jijui9`). Production branch `main` is untouched.
- **Production deploy:** GitHub Actions → GitHub Pages on push to `main` only
  (`.github/workflows/deploy.yml`). Nothing is deployed until the owner merges.
- **Last updated:** 2026-12-04 — All phases complete; deployed to production 2026-12-05 (main @ 89679e3).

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
| `forest-500` | `#4F6569` | Muted text / metadata (darkened from `#5A7175` for AA on `ivory-100`) | 5.6:1 |
| `teal-600` | `#236B63` | Links, accents, primary buttons (darkened from `#27766D` for AA on `ivory-100/200`) | 5.6:1 |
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
- [x] Design tokens + fonts (`app/globals.css`, `app/layout.jsx`)
- [x] Legacy-page bridge: remap old `ink-*`/`resilience-*` tokens to the light
      palette so un-redesigned pages remain legible until their phase
- [x] Layout primitives (`components/ui/*`: Container, Section, SectionHeader,
      Label, ButtonLink, Figure)
- [x] Header (6 items, CV action, accessible mobile menu with Esc/route close)
- [x] Footer (no phone number; email + LinkedIn; IA links)
- [x] Hero contour figure generated from Terrain Tiles (`scripts/`, `public/images/`)
- [x] Homepage: hero, credentials, 4 expertise pillars, selected work,
      TerraScope feature, research & insights, closing CTA
- [x] Interim `/portfolio`, `/research`, `/geolab` pages in the new design
- [x] TerraScope preview screenshot (Rasuwa map previewed with the generated corridor figure instead: its Google basemap tiles cannot be captured here)
- [x] Reveal: visible without JS, respects reduced motion
- [x] Build + lint pass; screenshots at 375/768/1280/1680; console check

### Phase 2 — Professional portfolio
- [x] About: narrative bio (engineer → reconstruction → DRR → flood/GIS)
- [x] Career timeline + experience (outcome-focused, past tense where ended)
- [x] Education, NEC registration, capabilities (grouped, no bars), languages
- [x] Removed nationality, phone and email from About (phone kept on Contact only)
- [x] `data/projects.js` → case-study schema; `/portfolio/[slug]` template
- [x] 7 case studies: flood control masterplan, SWC evaluation, Nuwakot
      reconstruction, NRSEP seismic assessment (incl. Dharahara peer review),
      Dakchinkali MSc research, Lattice institutional delivery, independent consulting
- [x] Nepal locator + central-Nepal contour map with numbered, verified locations
      (`components/maps/ProjectMap.jsx`, `scripts/generate_nepal_outline.py`)
- [x] Redirect stubs: `/experience`, `/education`, `/skills`, `/projects`
- [x] Contact page redesign (enquiry types, keep `mailto:` flow, honeypot field,
      better feedback; phone shown only if owner confirms, see §14.6)
- [x] Deleted `ExperienceItem`, `ProjectCard` (unused). `PublicationCard`, `BlogList`,
      `Section` remain until Phase 3 replaces `/publications` and `/blog`

- [ ] Training & certifications section — **no data in repo**; add when provided (§14)

### Phase 2 refinement (owner review, Dec 2026) — see §16
- [x] Interactive Leaflet project map replaces the static contour/outline map
- [x] Owner-verified project locations; MRB and Associates spelling
- [x] New assignments: Solid Waste Management (YEC), UNDP field office (Surkhet)
- [x] Broader professional narrative (About, Portfolio, homepage credentials)
- [x] Rasuwa event map hidden from public pages; files kept for future submodule

### Phase 3 — Research & Insights
- [x] `/research` index: publications vs articles, theme filter (§17)
- [x] Article template: TOC (long articles), figure captions, references,
      related articles, reading width 68ch
- [x] Publication page: citation (APA + BibTeX), link, summary, method,
      contribution — abstract/findings not copied (paper unreachable, §17.3)
- [x] Redirect stubs: `/publications`, `/blog`

### Phase 4 — GeoLab & TerraScope
- [x] Keep the Rasuwa app excluded until its submodule exists (§16.4)
- [x] `/geolab` registry: launch + "Method, data & limitations" link per app
- [x] TerraScope landing page `/terrascope` (what/who/how/checks/sources/
      resolution/outputs/limitations/disclaimer/attribution, version read from
      the submodule's index.html, SoftwareApplication JSON-LD)
- [x] Click-to-load embed (`components/geolab/ClickToLoadApp.jsx`) + new-tab launch
- Rasuwa map entry deferred (hidden, §16.4)
- [ ] TerraScope app UI improvements → **separate repo**, needs owner approval

### Phase 5 — Technical optimisation (done 2026-12-05)
- [x] Canonical URLs per page; unique titles/descriptions (scan: no duplicates
      or missing values across 28 pages; one h1 per page)
- [x] OG image as JPEG 1200×630 in the new identity (`public/og-image.jpg`,
      replaces the SVG that social networks ignore); added to case-study and
      publication pages and Twitter card
- [x] JSON-LD: Person (home), Article, ScholarlyArticle, SoftwareApplication
- [x] Sitemap (20 URLs, all 200) and robots verified
- [x] Images: responsive sizes/WebP (Phases 2–3), fonts self-hosted Latin subsets
- [x] axe-core (WCAG 2 A/AA + best practice) on 13 representative pages: 0
      violations after fixes (focusable scroll regions, unique table labels)
- [x] No horizontal overflow at 360 px on any sitemap URL; no broken internal
      links or image sources
- Deferred: Rasuwa GeoJSON clipping (app hidden); per-section OG images;
  Lighthouse re-run (not available offline here)

### Phase 6 — Final QA & deployment (done 2026-12-05)
- [x] Build (31 pages) and lint clean; axe clean; no overflow at 360 px; no
      broken internal links; regression tests (project map, contact form, 404,
      redirects, TerraScope) pass
- [x] TerraScope submodule reference unchanged (d0e625e)
- [x] `website-redesign` fast-forwarded into `main` (8d8450e → 89679e3) with
      owner approval; GitHub Pages workflow run 47485998731 succeeded
- [x] Live check https://sandip-acharya.com.np: all main routes 200, redirect
      stubs work, TerraScope launches and embeds, project map renders, no
      console errors, HTTPS served; custom domain/DNS settings untouched
- Rollback: re-deploy `main` at 8d8450e (previous production) if needed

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

### Created (Phase 2)
- `app/portfolio/[slug]/page.jsx` (case-study template, CreativeWork JSON-LD)
- `components/about/CareerTimeline.jsx`, `components/maps/ProjectMap.jsx`,
  `components/maps/nepal-outline.json`, `components/layout/RedirectStub.jsx`
- `data/contact.js` (enquiry types), `lib/portfolio.js` (map entries, ordering)
- `scripts/generate_nepal_outline.py`

### Modified (Phase 2)
- `app/about/page.jsx` (rewritten: narrative, timeline, experience, education,
  registration, capabilities), `app/portfolio/page.jsx` (index + map),
  `app/contact/page.jsx`, `components/ContactForm.jsx` (enquiry type,
  organisation, honeypot, min length, live status), `app/sitemap.js`
- `app/experience|education|skills|projects/page.jsx` → redirect stubs
  (`/about#experience`, `/about#education`, `/about#capabilities`, `/portfolio`)
- `data/projects.js` (case-study schema: problem, contribution, methods,
  deliverables, outcomes, stakeholders, locations, related), `data/experience.js`
  (start/end, caseStudy link; SWC bullets → past tense), `data/expertise.js`,
  `components/home/HeroContours.jsx` (custom/numbered places)
- Deleted: `components/ExperienceItem.jsx`, `components/ProjectCard.jsx`
- Unused but kept pending owner review: `data/about.js`, `data/competencies.js`
  (original wording, superseded by the About narrative and `data/expertise.js`)

### Created (Phase 1)
- `REDESIGN_PLAN.md`
- `components/ui/primitives.jsx` (Container, Section, SectionHeader, Label, ButtonLink, ArrowLink, Figure, MetaList)
- `components/layout/PageIntro.jsx`
- `components/home/HeroContours.jsx`, `components/home/central-nepal-rivers.json`
- `data/expertise.js`, `data/geolab.js`, `lib/site.js`, `lib/images.js`
- `app/portfolio/page.jsx`, `app/research/page.jsx`, `app/geolab/page.jsx`
- `scripts/generate_contours.py` (needs numpy, pillow, matplotlib; tooling only)
- `public/images/topo/central-nepal-contours.svg` + `.json` (projection metadata)
- `public/images/geolab/terrascope-preview.jpg`, `terrascope-preview-960.jpg`
- `public/images/blog/thumbs/*.jpg` (800 px thumbnails of existing article images)

### Modified (Phase 1)
- `app/globals.css`, `app/layout.jsx`, `app/page.jsx`, `app/sitemap.js`
- `components/Header.jsx`, `components/Footer.jsx`, `components/Reveal.jsx`,
  `components/ContactForm.jsx` (contrast only), `components/BlogList.jsx` (contrast only)
- `data/profile.js` (`cvUrl`, `positioning`, `practiceSince`), `data/projects.js`
  (slugs, period, partner, category, significance, methods; SWC entry → past tense)
- `lib/metadata.js` (site title/description), `lib/blog/posts.js` (exposes `coverImageAlt`, `coverImageCaption`)
- `app/blog/[slug]/page.jsx` (heading/badge colours only)

## 11. Completed and pending

- **Completed:** Phase 1, Phase 2 (all items in §6 except training/certifications,
  which needs owner data).
- **Pending / next:** Phase 3 — Research & Insights. Start with `/research`
  index (themes, publications vs articles), then the article template
  `app/blog/[slug]/page.jsx` (TOC, figures, references, related), then redirect
  stubs for `/publications` and `/blog` using `components/layout/RedirectStub.jsx`.

## 12. Testing results

See the Phase 1 entry below; append one entry per phase.

**Phase 1 — 2026-12-04**
- `npm run build`: pass (21 static pages). `npm run lint`: pass, 0 warnings.
- Screenshots (Playwright, served `out/` with clean URLs + gzip like GitHub Pages):
  home at 375/768/1280/1440/1680; About, Portfolio, Research, GeoLab, Contact,
  Experience, TerraScope, one article at 1280. No horizontal overflow at
  320/375/768/1680. No console errors on the new pages.
- Mobile menu: opens with `aria-expanded`, Esc closes and returns focus to the
  toggle, closes after navigation; active section marked with `aria-current`.
- Lighthouse 12 (local, simulated throttling; mobile = Moto G Power / slow 4G):

| Page | Device | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 93 | 100 | 100 | 100 | 3.0 s | 0 | 140 ms |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 10 ms |
| `/portfolio` | mobile | 96 | 100 | 100 | 100 | 2.6 s | 0 | 90 ms |
| `/research` | mobile | 94 | 100 | 100 | 100 | 3.0 s | 0 | 110 ms |
| `/geolab` | mobile | 95 | 100 | 100 | 100 | 2.9 s | 0 | 80 ms |
| `/portfolio`, `/research`, `/geolab` | desktop | 100 | 100 | 100 | 100 | ≤ 0.7 s | 0 | ≤ 10 ms |

  Baseline before the token fix: mobile `/` accessibility 96 (colour contrast).
  Mobile LCP (text paragraph, render delay after web-font swap) is still
  above 2.5 s under simulation; real-network field data not available.

**Phase 2 — 2026-12-04**
- `npm run build` pass (28 static pages); `npm run lint` pass, 0 warnings.
- Redirect stubs verified in Chromium: `/experience` → `/about#experience`,
  `/education` → `/about#education`, `/skills` → `/about#capabilities`,
  `/projects` → `/portfolio`; stubs carry `noindex` and canonical to the target.
- Contact form (Playwright, 390 px): empty submit → 5 errors, summary in live
  region, focus on first field; invalid email and short message messages shown;
  valid submit builds `mailto:` with `[Enquiry type] Subject` and organisation.
- No horizontal overflow at 320/375/768 px on About, Portfolio, a case study,
  Contact, GeoLab, Research, Home. No console errors.
- Lighthouse 12 (local, gzip, simulated):

| Page | Mobile perf / LCP / TBT | Desktop perf | A11y · BP · SEO (both) |
|---|---|---|---|
| `/about` | 90 / 2.8 s / 280 ms | 100 | 100 · 100 · 100 |
| `/portfolio` | 98 / 2.3 s / 90 ms | 100 | 100 · 100 · 100 |
| `/portfolio/river-basin-…` | 96 / 2.7 s / 110 ms | 100 | 100 · 100 · 100 |
| `/contact` | 95 / 2.7 s / 130 ms | 100 | 100 · 100 · 100 |

  CLS 0 on all pages.

## 13. Known issues

- Mobile LCP 2.6–3.0 s (simulated). Phase 5: trim font weights/subsets,
  consider `display: optional` for Manrope, reduce client JS (Header is the only
  client component on most pages; Reveal could become CSS-only).
- Rasuwa map is hidden pending a rebuild (§16.4). It requests two missing files (`css/L.Control.Layers.Tree.css`,
  `js/L.Control.Layers.Tree.min.js` → 404); pre-existing in the export.
- Legacy pages (About, Experience, Education, Skills, Projects, Publications,
  Blog, Contact, TerraScope) are legible on the new palette via bridge tokens
  but still use the old card/pill layouts until their phase.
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

**Added in Phase 2 refinement (Dec 2026)**
*Owner answers (2026-12-05):* SWM role shown as "Engineer" (formal title Local
SWM Expert); joined YEC Nov 2023 on SWM, overlapping the flood project for about
three months; flood role shown as "Engineer" (formal title Flood Control
Masterplan Expert, owner asked to omit); UNDP Surkhet was a separate MRB
assignment; Lattice: Koshish mental-health facility in Pharping, residential and
other projects in Chandragiri and elsewhere. Still open: SWM end date, partner and
duties; flood project start month (timeline still shows YEC from Nov 2023);
UNDP Surkhet dates; LinkedIn cross-check.
16. **Solid Waste Management project (YEC)** — need: exact project title, your
    designation, dates, development partner, responsibilities, deliverables.
    Shown publicly as "dates to be confirmed"; no role/duties stated.
17. **Date conflict** — the flood-control role is recorded as Nov 2023 – present,
    but the SWM project came *before* it at YEC. Is Nov 2023 your YEC start
    date (SWM first, flood project later)? Please give both projects' dates.
18. **UNDP Surkhet** — was it a separate MRB and Associates assignment or part of
    USAID NRSEP? Exact dates and title? (Currently a separate case study,
    "within Oct 2017 – Oct 2019".)
19. **Lattice projects** — which facilities were in Pharping vs Chandragiri, and
    was the Koshish facility one of them?
20. **SWC evaluation** — Pokhara and Kawasoti are shown as fieldwork locations;
    confirm no other districts should appear.
21. **Biratnagar** is shown as the flood project's general location; the basin
    and full project title remain unpublished — confirm.
22. LinkedIn was not reachable for cross-checking; please compare the About
    page and timeline with your LinkedIn and CV.

**Added in Phase 2**
9. **Case-study "Context & problem" paragraphs** are framing written from the
   role descriptions (and, for reconstruction/NRSEP, the public fact of the 2015
   Gorkha earthquake). Please check each reads accurately.
10. **Tools per project** — specific software (HEC-HMS/HEC-RAS/ETABS…) is *not*
    attributed to individual projects because the records do not say which was
    used where. Confirm to add.
11. **Outcomes** — only the Dakchinkali research has a stated outcome. Add any
    verified outcomes (e.g. maps adopted, buildings retrofitted, people trained).
12. **Map locations** — Nuwakot and Dakchinkali are approximate centroids;
    Lattice projects are mapped at Kathmandu (employer location). Confirm.
13. **Training & certifications** — none in the repo; provide to add a section.
14. **Biography** (`/about`) — new narrative wording; please review tone and facts.
15. **Phone number** is shown on `/contact` only (kept as an existing contact
    mechanism); confirm or remove (`app/contact/page.jsx`).

**From Phase 1**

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

## 16. Phase 2 refinement (2026-12-05)

### 16.1 Changes
- `components/maps/ProjectMap.jsx` rewritten as a client-only Leaflet map:
  lazy-loaded (IntersectionObserver + dynamic `import("leaflet")`), basemap
  switcher, scale bar, marker clustering (`leaflet.markercluster`), colour-coded
  markers by category (multi-category places use a split marker with a count),
  a distinct square marker for the Kathmandu professional base, popups listing
  every project at a place, category filters (`aria-pressed`), project list
  synced with the map (select → highlight + zoom), deep link
  `/portfolio?project=<slug>#project-map`, reset view, full screen (Fullscreen
  API with CSS fallback), scroll-wheel zoom only after the map is clicked or
  focused, loading/error states. `mode="single"` is used on case-study pages.
- Data: `data/locations.js` (gazetteer), `data/mapCategories.js` (categories
  and colours), `lib/portfolio.js#buildMapData`. Projects use `locationIds`,
  `organization`, `developmentPartner`.
- New dependencies: `leaflet@1.9`, `leaflet.markercluster@1.5` (≈180 KB
  unminified, loaded only on pages with a map, only when scrolled near).
- Removed: `components/maps/nepal-outline.json`, `scripts/generate_nepal_outline.py`.
  The homepage hero keeps the SRTM terrain figure (Kathmandu only) and links to
  the project map.

### 16.2 Verified project locations (owner-provided, Dec 2026)

Coordinates are representative city/municipality/district-HQ points — general
locations, not sites. Popups and captions say so.

| Location | Lat, Lon | Precision | Project(s) | Category |
|---|---|---|---|---|
| Kathmandu | 27.7172, 85.3240 | city | Professional base; Solid Waste Management (YEC) | Base / SWM |
| Lalitpur | 27.6588, 85.3247 | city | Solid Waste Management (YEC) | SWM |
| Bhaktapur | 27.6710, 85.4298 | city | Solid Waste Management (YEC) | SWM |
| Pokhara | 28.2096, 83.9856 | city | Solid Waste Management (YEC); SWC evaluation | SWM; M&E |
| Kawasoti | 27.6383, 84.1240 | municipality | SWC evaluation | M&E |
| Biratnagar | 26.4525, 87.2718 | city | JICA flood control (YEC) | Flood Risk & Hydrology |
| Nuwakot | 27.9000, 85.1600 | district HQ | Post-earthquake reconstruction (UNOPS/GoI) | Disaster Recovery |
| Surkhet (Birendranagar) | 28.6019, 81.6339 | city | UNDP field office seismic assessment (MRB and Associates) | Disaster Risk Assessment |
| Pharping | 27.6140, 85.2640 | city | Project Engineer, Lattice Design and Developers | Infrastructure Engineering |
| Chandragiri | 27.6770, 85.2180 | municipality | Project Engineer, Lattice Design and Developers | Infrastructure Engineering |
| Dakchinkali | 27.6200, 85.2650 | municipality | MSc research (school seismic vulnerability) | Research |
| Rasuwagadhi | 28.2794, 85.3777 | landmark | Rasuwa 2026 flood reconstruction (article) | Research |

Not mapped (no published location): NRSEP schools & health posts; independent
consulting.

### 16.3 Basemap implementation & licensing
- **Google Hybrid is not used.** Google imagery may only be used through the
  Google Maps Platform **Map Tiles API** (API key, billing account, session
  tokens, Google logo + attribution). Unofficial `mt*.google.com` tile URLs
  breach Google's terms. To add it later: create a referrer-restricted key,
  request a session token for `mapType: "satellite"` with `layerTypes:
  ["layerRoadmap"]`, and add a tile layer in `BASEMAPS` — the key is a public
  browser key but must be restricted to the site's domain; never commit an
  unrestricted key.
- **Default:** Esri World Imagery + Esri `World_Transportation` and
  `World_Boundaries_and_Places` reference overlays ("Satellite + labels").
  Attribution shown. Esri permits this with attribution for non-commercial
  use; for commercial use or high traffic, register an ArcGIS Location Platform
  account and use an API key (same tiles, metered).
- **Alternative:** OpenStreetMap standard tiles ("Streets") under the OSM tile
  usage policy (low-traffic sites, attribution required). For heavy traffic use
  a commercial OSM tile provider.
- TerraScope already uses the same Esri imagery; it is unaffected.

### 16.4 Rasuwa event map — future submodule
- Hidden from Home, GeoLab (`public: false` in `data/geolab.js`), footer and
  expertise links. `robots.txt` disallows `/event_layout/`.
- Kept: `public/event_layout/` (qgis2web export + GeoJSON data), all Rasuwa
  articles, photographs and `Blogs/` source material.
- Plan: rebuild as an independent repository (e.g. `sandipism/rasuwa-2026`),
  add as a git submodule at `public/rasuwa/` (like `public/terrascope`), then set
  `public: true` and new `launchHref` in `data/geolab.js`. Fix known issues
  then: two missing files (`L.Control.Layers.Tree.*`) and two duplicated ~9 MB
  world-country GeoJSON layers (clip to the region).

### 16.5 Information verification
- LinkedIn could not be read from this environment (host not reachable), and
  no CV file exists in the repo. Cross-check used `data/*` + owner corrections.
- "MRN and Associates" did not appear anywhere in the repo; all references now
  read "MRB and Associates".

### 16.6 Tests (2026-12-05)
- `npm run build` (30 pages) and `npm run lint` pass, 0 warnings.
- Playwright (served `out/`): 12 locations on the full map; filters return the
  expected locations (SWM 4, M&E 3, Flood 2, Infrastructure 3, Research 3,
  Risk 2, Recovery 2 — each includes the base); list highlight marks 2 markers
  (Pokhara + Kawasoti); Pokhara popup lists both projects with correct
  case-study links; basemap switch loads OSM tiles; attribution updates;
  full screen toggles; scroll-wheel hint shown; deep link opens Biratnagar;
  case-study maps show 4 (SWM), 2 (Lattice), 1 (Surkhet) markers, none for
  NRSEP; no `/event_layout` links on Home/GeoLab/Portfolio/About; Rasuwa
  articles 200; TerraScope 200 and loads; `/experience` redirect intact; no
  horizontal overflow at 375 px; no console errors (OSM tiles are blocked by
  this sandbox's proxy only).
- No Lighthouse re-run (map is lazy-loaded below the fold; re-audit in Phase 5).

## 17. Phase 3 — Research & Insights (2026-12-05)

### 17.1 Changes
- `/research` (`components/research/ResearchIndex.jsx`): theme filter
  (aria-pressed chips with counts, live-region summary) over publications and
  articles; works without JS (all items rendered). Themes are derived from
  existing tags in `lib/research.js#THEMES` — no new claims.
- `/research/publications/[slug]`: header, PDF link, summary, method and
  contribution (from the Dakchinkali case study), keywords, APA + BibTeX with
  copy buttons, Google Scholar `citation_*` meta tags, ScholarlyArticle JSON-LD.
  `data/publications.js` gained `slug`, `type`, `caseStudy`.
- `/blog/[slug]` article template rebuilt in the new design: breadcrumb,
  "not peer reviewed" note, 68ch measure, sticky TOC for long articles
  (≥1200 words and ≥4 sections; collapsible on mobile), heading anchors,
  figures with captions (italic "Figure N:" lines become figcaptions, else the
  alt text), scrollable tables, external links open in a new tab, styled
  source lists, topics, author box, related articles by shared tags, Article
  JSON-LD, canonical URL. Article URLs unchanged.
- Images: `public/images/blog/large/` (≤1400 px, metadata stripped; only where
  ≥15% smaller) + existing 800 px thumbs via `srcset` (`lib/images#largeFor`).
  Largest article images drop from 1.5–1.7 MB to ~260–320 KB.
- `/blog` and `/publications` are redirect stubs to `/research#…`.
- Removed unused `components/BlogList.jsx`, `components/PublicationCard.jsx`.
- Sitemap: publication page added; retired routes removed.

### 17.2 Tests
- Build (31 pages) and lint pass.
- Playwright: theme filter counts correct (e.g. Seismic → 1 publication,
  0 articles with empty-state message); APA copy writes the expected citation;
  TOC links all resolve (14 / 6 / none for the short Kathmandu article); no
  duplicate ids; 5 "Figure N" captions on the Misnamed article, no stray
  caption paragraphs; all article images return 200; `/blog` and
  `/publications` redirect; no horizontal overflow at 375 px; no console errors.

### 17.3 Not done / needs owner input
- The paper PDF (conference.ioe.edu.np) is not reachable from this
  environment, so the publication page does not quote the abstract or numeric
  findings. Owner can supply the abstract and 2–3 key findings (e.g. criterion
  weights, ranking) to add.
- Articles' own content (claims, sources) was not edited.

## 18. Personal-brand SEO (2026-12-05)
- Audit: homepage indexable (robots index,follow; canonical https://sandip-acharya.com.np),
  robots.txt allows all but /event_layout/, sitemap lists all 20 indexable pages, content in
  static HTML, noindex only on redirect stubs and 404, live routes return 200.
- Homepage: title "Sandip Acharya | Civil Engineer & Disaster Risk Specialist"; H1 is
  "Sandip Acharya" (tagline kept below as text); description and site defaults name the person.
- JSON-LD @graph on the homepage: Person (#person, sameAs LinkedIn, image, credential),
  WebSite (#website, publisher → Person), ProfilePage (mainEntity → Person).
- Search Console: `verification.google` emitted only when NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  is set; the deploy workflow reads it from the repository variable GOOGLE_SITE_VERIFICATION.
  DNS TXT or HTML-file verification need no code.

## 15. Resuming in a new session

1. `git fetch origin website-redesign && git checkout website-redesign`
   (or the session branch `claude/kind-cori-jijui9`).
2. `git submodule update --init` (TerraScope), `npm ci`.
3. Read §6 and start at the first unchecked task; read only files for that task.
4. Verify with `npm run build && npm run lint`. `next start` does not work with
   `output: "export"`; serve `out/` with a static server that maps `/about` →
   `about.html` (e.g. `npx serve out`), then screenshot with Playwright. Use
   mouse-wheel scrolling before full-page captures: `scroll-behavior: smooth`
   turns `window.scrollTo` into an animation, leaving reveal blocks unrevealed.
5. Update §6, §10–§14 and commit at each milestone.
