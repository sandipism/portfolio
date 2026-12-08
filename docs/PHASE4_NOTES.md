# Phase 4 notes (8 Dec 2026)

## 1. Contact form
- **Diagnosis.** The form only built a `mailto:` link. On phones, webmail-only
  visitors and any browser without a registered mail handler nothing happens, and
  there was no delivery, no record and no error state. It could not be "fixed" in
  place on a static host.
- **Now.** `components/ContactForm.jsx` POSTs JSON to the endpoint in
  `lib/contactConfig.js` (repository variable `CONTACT_FORM_ENDPOINT`, wired in
  `.github/workflows/deploy.yml`). States: validation (inline, focus moves to the
  first error), sending (button disabled), success (confirmation panel), server
  error, rate limit, offline/timeout (15 s) — the typed message is kept on any
  failure and a direct-email link is offered. Spam: hidden honeypot, minimum
  fill time (4 s), input limits, plus the service's own filtering and domain
  allow-list. Without an endpoint it falls back to `mailto:` and says so.
- **Verified locally** against a mock endpoint (Playwright): empty submit → 5 field
  errors + focus; instant submit blocked; valid submit → exactly one JSON payload
  received and success panel; HTTP 500 → error with message kept; network abort →
  offline message; filled honeypot → nothing sent.
- **Not verified:** real email receipt. It needs your Formspree account
  (`OWNER_REVIEW.md` item 1).

## 2. Content
Hidden or reworded: SWM "being verified" notes, "to be confirmed" periods, the
timeline "dates being verified" line, flood-project start claim (now "at Yachiyo
since Nov 2023"), unsupported contact promises ("I read every message"), stale
"8 years" (unused file deleted). Retained: scientific/technical disclaimers
(GeoLab "not validated for engineering design", TerraScope limitations,
confidentiality notes, article uncertainty language). `npm test` fails the build on
any "to be confirmed / being verified / TODO / owner-provided" text.
Open questions: `OWNER_REVIEW.md`.

## 3. Photographs
4 of 28 published; 24 held pending your answers (`docs/PHOTO_INDEX.md`). Responsive
WebP (`srcset`/`sizes`), `loading="lazy"`, intrinsic width/height (no layout shift),
alt text, captions, keyboard-accessible `<dialog>` lightbox (Esc/Close, focus
returns); the large image is fetched only when the lightbox opens. 7 files, 0.57 MB
total. Originals untouched and uncommitted.

## 4. Performance
The site was already near the ceiling (static export, self-hosted fonts, almost no
client JS), so the work was to add photographs without regressing it.

Live site, before (single Lighthouse run, simulated throttling; mobile / desktop):

| Page | Perf | LCP (m/d) | CLS | TBT (m/d) |
|---|---|---|---|---|
| Home | 99 / 100 | 1.1 s / 0.4 s | 0 | 130 / 0 ms |
| About | 98 / 100 | 1.1 s / 0.3 s | 0 | 140 / 0 ms |
| Portfolio | 97 / 100 | 1.3 s / 0.5 s | 0 | 180 / 10 ms |
| Contact | 99 / 100 | 0.9 s / 0.3 s | 0 | 150 / 0 ms |
| GeoLab | 95 / 100 | 0.9 s / 0.5 s | 0 | 250 / 10 ms |

Controlled A/B on the same machine and server (old commit vs. this branch, median
of 2 runs, mobile / desktop; all four categories ≥ 99 in both builds):

| Page | Perf old → new | LCP old → new | CLS | TBT old → new (ms) | Transfer old → new (KB) |
|---|---|---|---|---|---|
| Home | 100/100 → 99/100 | 1.35→1.50 s / 0.50→0.50 s | 0 → 0 | 78→74 / 6→1 | 1126→1392 / 1187→1457 |
| About | 99/100 → 99/100 | 1.50→1.50 s / 0.36→0.36 s | 0 → 0 | 92→82 / 1→4 | 775→991 / 948→1168 |
| Contact | 100/100 → 100/100 | 1.05→1.05 s / 0.28→0.28 s | 0 → 0 | 76→79 / 4→1 | 705→714 / 870→885 |
| Case study (photo) | 100/100 → 100/100 | 1.20→1.20 s / 0.32→0.73 s | 0 → 0 | 78→86 / 7→6 | 758→822 / 881→953 |

(Transfer is uncompressed on the local test server, so absolute KB are higher than
on GitHub Pages.) Photos were then re-encoded at WebP quality 72 (about 20 % smaller
than the measured build). Targets: LCP ≤ 2.5 s ✔, CLS ≤ 0.1 ✔ (0), Lighthouse > 90
on mobile and desktop ✔. **INP is a field metric and cannot be measured in lab;**
TBT (≤ 86 ms) is the lab proxy and the site ships almost no blocking JavaScript.
Remaining third-party requests are map tiles (Esri/OSM) loaded only on the map pages.
Caching: GitHub Pages sets the cache headers and offers no override; fonts and
fingerprinted `_next/static` assets are long-lived, HTML is revalidated.
Post-deployment numbers must be re-measured on the live site.

## 5. SEO
Per-page unique title/description/canonical/OG (enforced by `npm test`);
`sitemap.xml` (21 URLs; lastmod is a fixed content date instead of build time),
`robots.txt` (allow all, sitemap line; stale `/event_layout/` rule removed with the
route); redirect stubs for retired routes are `noindex` with canonical to the target.
Structured data: Person + WebSite + ProfilePage (home), ProfilePage (about),
BreadcrumbList on every section and detail page, Article with author/publisher/
image/dateModified (blog), ScholarlyArticle (publication), CreativeWork (case
studies), SoftwareApplication (TerraScope). Obsolete route removed: the unlinked
Rasuwa map export (19 MB). Not done (needs your access): Search Console
verification and indexing requests (`OWNER_REVIEW.md` item 30). No keyword
stuffing; no claims added.

## 6. Visual / accessibility
Design language unchanged. Added one image to Home, About and two case studies,
placed on the existing grid with captions; no galleries or animation. Lighthouse
accessibility 100 on all tested pages (mobile and desktop); no horizontal overflow
at 390 px and 1440 px on all 27 pages; lightbox is a native modal `<dialog>` (focus
trap, Esc, visible Close).

## 7. TerraScope (submodule, unchanged at `9aad719`)
Audit of `public/terrascope/js/data/sources/overpass.js` and `public-provider.js`:
already has three public Overpass endpoints raced with 5 s hedging, 20 s per-attempt
and 40 s total budgets, one retry, 5-minute failed-server memory, a 15-minute
in-memory query cache, parallel datasets (`Promise.allSettled`, one failing source
does not block others), confidence levels, downloadable reports, and ODbL/Esri/METEOR
attributions on the map. Not changed because this session has no access to
`sandipism/terrascope`. Suggested follow-ups there: persist the Overpass cache in
`sessionStorage` across reloads, and render each dataset's card as it arrives
instead of at the end. WRRDC and the Rasuwa map were not restored.

## 8. Tests run
`npm run lint` (clean), `npm run build` (27 pages), `npm test` (titles, descriptions,
canonicals, one h1, alt text, JSON-LD, 0 broken internal links/assets, sitemap and
robots, photo files, no placeholders), Playwright over all sitemap URLs plus retired
routes and the TerraScope app at 1440 px and 390 px (0 console errors apart from the
expected 404 test page; one prefetch 404 on /terrascope found and fixed), lightbox
open/Esc, contact form scenarios above.
Not exercised: live third-party map tiles/Overpass (outbound access restricted in
this environment), real email delivery.
