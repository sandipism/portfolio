# Owner review — items needing your confirmation

Phase 4, 8 Dec 2026. One consolidated list; nothing here blocks the site, because
every unconfirmed claim or photograph is **hidden from public pages** until you
answer. Reply with the item numbers and your answers (a short line each is enough).

Items carried over from earlier phases (`REDESIGN_PLAN.md` §14) are merged in and
renumbered here, so this document replaces that list.

---

## A. Contact form — needed from you first

**1. Form-delivery account.** The site is static (GitHub Pages) and cannot send
email itself. The old form only opened the visitor's mail app (`mailto:`), which
does nothing for visitors without a configured mail client (most phones and
webmail users). It now posts to a form service that emails you. I need you to
create the account because it is tied to your inbox:

1. Sign up at formspree.io (free plan: 50 messages/month) with the address that
   should receive enquiries (currently `sandip.acharya888@gmail.com`).
2. Create a form, confirm the verification email Formspree sends, and in the
   form's settings restrict allowed domains to `sandip-acharya.com.np`.
3. Copy the form endpoint (`https://formspree.io/f/xxxxxxxx`).
4. In GitHub: *Settings → Secrets and variables → Actions → Variables → New
   repository variable* named `CONTACT_FORM_ENDPOINT` with that URL (it is not a
   secret; it is visible in the page source by design).
5. Re-run the *Deploy to GitHub Pages* workflow.
6. Send yourself a test message from the live `/contact` page and tell me whether
   it arrived (check Spam). **I could not verify real email receipt: I have no
   access to your inbox or to the service. Until step 6 is done, treat delivery as
   unverified.** Until the variable is set, the form falls back to `mailto:` and says so.

**2. Is `sandip.acharya888@gmail.com` the right inbox**, and should enquiries go
anywhere else too (a second recipient, or an autoresponder)?

## B. Career and project facts

**3. Solid Waste Management project (Yachiyo).** Public pages now show only what
you confirmed: organisation, role "Engineer", start Nov 2023, cities (Kathmandu,
Bhaktapur, Lalitpur, Pokhara). Hidden until you answer: project title, end date,
development partner, your responsibilities and deliverables.

**4. Flood-control start date.** You said you joined Yachiyo in Nov 2023 on the
SWM project and that it overlapped the flood project by about three months, so
the flood project cannot have started in Nov 2023. Pages now say "at Yachiyo since
Nov 2023" instead of claiming the project start. Please give the flood project's
start month. The career timeline bar still begins at Nov 2023 (your Yachiyo start).

**5. UNDP field office, Surkhet.** Exact dates and title of this separate MRB and
Associates assignment (shown as "While at MRB and Associates, 2017–2019").

**6. Lattice Design and Developers.** Which buildings were in Pharping and which
in Chandragiri; was the Koshish facility in Pharping (the About page says so)?

**7. Social Welfare Council evaluation.** Owner, Dec 2026: say "evaluation of DRR
projects", not a number. Fieldwork in Pokhara, Kawasoti and Madhyabindu, plus one
more municipality between Pokhara and Kawasoti (name to confirm).

**8. Biratnagar** is shown as the flood project's general location, with basin and
full project title unpublished. Confirm that is still what you want.

**9. Years of experience.** Numeric claims ("8 years") are gone; the site says
"since 2017". Your first role began Oct 2017, which is nine years by Dec 2026.
Prefer "9 years", "since 2017", or something else? (I deleted the unused
`data/about.js` that still said 8 years.)

**10. Named projects and clients.** About/case studies name the Supreme Court of
Nepal, Holiday Inn Kathmandu, Kalika Tower, the Dharahara peer review, USAID NRSEP,
UNDP, UNOPS, JICA and the Government of India programme. Confirm you may name
each publicly and that "took part in the structural peer review" is accurate.

**11. Nepal Engineering Council registration** (Class 'A', No. 19084) is shown on
Home, About and in structured data. Confirm the number is correct, current and
fine to publish.

**12. Phone number** (+977-9861148921) appears on `/contact`. Keep or remove?

**13. Case-study "Context & problem" paragraphs** were written from your role
descriptions plus public background (e.g. the 2015 Gorkha earthquake). Please read
each for accuracy.

**14. Tools per project** (HEC-HMS, HEC-RAS, ETABS …) are not attributed to
individual projects. Tell me which tools belong to which project if you want that.

**15. Outcomes.** Only the Dakchinkali research states an outcome. Add verified
outcomes (maps adopted, buildings retrofitted, people trained …) if you have them.

**16. Map pins** are general locations (town centres). Lattice work is pinned at
Pharping and Chandragiri; Nuwakot and Dakchinkali are approximate. Confirm.

**17. CV and LinkedIn cross-check.** No CV exists in the repository or in the files
you uploaded, and LinkedIn is not reachable from my environment, so I could
**not** cross-reference the site against your CV. Please upload a current CV; it
will also switch on a "Download CV" button. (Cross-referencing was done against
`data/`, the repository content and `REDESIGN_PLAN.md` only.)

**18. Biography wording** on `/about` is narrative text written in an earlier
phase. Please review tone and facts.

**19. Research paper summary.** The IOE paper PDF is not reachable from my
environment, so the publication page uses only the abstract text already on the
site. Please confirm that abstract and, if you like, give 2–3 key findings to add.

**20. Rasuwa/Kathmandu article images and sources.** Several article photos come
from media. Confirm usage rights or give credits. (Article claims are scientific
reconstructions and were left untouched, including phrases such as "remained
pending", which are legitimate.)

## C. Photographs

**21. What was in the upload.** The zip held 28 raw JPEGs (all ≤ 1683 px, no
EXIF). It did **not** contain an organised folder, WebP files, a photo index or a
featured shortlist, so I created the index (below) and the WebP files for the four
published images myself. Your originals were not modified and are **not** committed
(the repository is public and the set includes unpublished and third-party images).
If a different folder with those files exists, send it and I will reconcile.

**Published now (only where the photo itself shows the association, with captions
describing only what is visible):**

| Page | Photo | Caption basis |
|---|---|---|
| Home (Expertise) | #25 river reach, bamboo bank lattice | no project or place named |
| About (biography) | #17 building under construction | no project or place named |
| Case study: Dakchinkali school research | #21 conference | slide title and banner are legible in the photo |
| Case study: Solid waste management | #22 waste site | content plus date (Dec 2023) fit the assignment; 278 px wide, low resolution |

**22. #21 (conference).** Is the standing presenter you? The caption deliberately
says only "the paper presented at the 14th IOE Graduate Conference".

**23. #22 (waste site).** Confirm it belongs to the SWM assignment and which site.
Do you have a higher-resolution original (it is only 278 × 208 px)?

**24. #25 on the homepage and #17 on About.** Confirm you are happy to show them.
Do you want a project or place added to either caption?

**25. Held back — copyright.** #1 is a figure from a ScienceDirect article
(`1-s2.0-S2666592125000435-gr17_lrg`, Elsevier). Publish only if it is from your
own paper and you hold the rights. #2 (filename from a Facebook download, a
tower structural model, possibly Dharahara) — is it yours, and may it be shown?

**26. Held back — client work.** #6, #7, #27 are architectural renders and #28 an
ETABS model. #27's filename names a private client's residence. Confirm each is
your own work and that the client permits publication.

**27. Held back — project association uncertain.** Please assign a project (or
"none") to each:

- River fieldwork #20, #24, #25, #26 (Nov 2023 – Jul 2024): flood-control project
  or SWM? #20 may be a waste site rather than a river. Intended use: flood-control
  case study.
- Construction #8 (Jan 2020), #9 (Jan 2021), #10–#13 (Jun–Jul 2021), #14 (Sep
  2021), #15 (Jan 2022), #16, #17 (Feb–Mar 2022), #18 (Aug 2022), #3, #4, #5:
  independent consulting or Lattice? Several (2020–Jul 2021) predate your Aug 2021
  Lattice start. Intended use: the two building-delivery case studies.
- #18 may be the Koshish facility (item 6). Not stated.

**28. Held back — people.** #4, #8, #19, #23, #24 show identifiable colleagues,
workers or officials. Publish only with their consent.

**29. Sharper originals.** If you have the camera originals (the upload looks
downsized), send the ones you want on the homepage; the current largest published
width is 1262 px.

Full index: see `docs/PHOTO_INDEX.md`.

## D. Search and indexing

**30. Google Search Console.** I cannot reach Search Console from this
environment, so I could not verify the configuration or request indexing. To
finish: verify `https://sandip-acharya.com.np/` (DNS TXT, or add the HTML-tag
code as repository variable `GOOGLE_SITE_VERIFICATION`), submit
`/sitemap.xml`, and use *URL inspection → Request indexing* for `/`, `/about`,
`/portfolio`, `/research`, `/contact`. Or add me as a delegated user and tell me.

**31. www / non-www.** Canonical is `https://sandip-acharya.com.np` (no `www`).
Check the DNS/Pages setting redirects `www.` to it.

## E. Decisions I took that you may want to reverse

**32. Rasuwa event map** was moved from `public/event_layout` to
`archive/rasuwa-event-map` (kept in git, no longer deployed, 19 MB lighter). It
was already unlinked and hidden; this removes the obsolete live route.

**33. TerraScope submodule was not modified.** My GitHub access in this session
covers `sandipism/portfolio` only. The audit of its Overpass handling is in
`docs/PHASE4_NOTES.md`; to change it I need access to `sandipism/terrascope`.

**34. Deployment.** Changes are committed on branch `claude/cool-turing-dszu0r`.
The deploy workflow runs on pushes to `main`; I did not push to `main` or open a
pull request without your say-so. Tell me to open the PR / merge.
