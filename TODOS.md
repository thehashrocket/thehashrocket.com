# TODOS

## Tech Debt Audit (2026-05-12)

### ~~[P1] Wire case study pages to `setCurrentScene`~~ ✓ COMPLETED
- **Completed:** v0.2.0.0 (2026-05-12) — `SceneSync` component added to `app/work/[slug]/page.tsx`; calls `setCurrentScene(slug)` on mount and `resetScene()` on unmount. Direct-URL navigation now loads the correct scene.

### ~~[P1] Fix Sentry org — currently pointing at `volunteerready`~~ ✓ RESOLVED
- **Resolution (2026-05-12):** `volunteerready` IS the correct Sentry org slug for this account. `project: "thehashrocket-org"` is also already correct. Config was fine. False alarm in original audit.

### ~~[P1] Name `MORPH_DURATION_MS` constant and fix AtlasCard navigation logic~~ ✓ COMPLETED
- **Completed:** v0.2.1.0 (2026-05-12) — `MORPH_DURATION_MS = 3000` extracted to `lib/constants.ts` (v0.2.0.0); `AtlasCard` navigation rewired to use `morphRunning` watcher + `navigatedRef` double-nav guard instead of raw `setTimeout` (v0.2.1.0). Scene `onMorphComplete` now drives the state machine.

### ~~[P2] Extract `usePrefersReducedMotion` and `useMediaQuery` hooks~~ ✓ COMPLETED
- **Completed:** v0.2.1.0 (2026-05-12) — Both hooks in `lib/hooks.ts`, reactive to system changes. All 5 scenes updated. 9 unit tests.

### ~~[P2] Pass `accent` color as prop to scenes instead of hardcoding~~ ✓ COMPLETED
- **Completed:** v0.2.1.0 (2026-05-12) — `SceneProps` extended with `accent?: string`; `SceneRouter` passes `caseStudies[slug].accent` to each scene.

### ~~[P2] Write foundational E2E tests~~ ✓ COMPLETED
- **Completed:** v0.2.1.0 (2026-05-12) — `playwright.config.ts` + `test:e2e` script added; 6 specs in `test/e2e/` covering contact form (honeypot, validation, happy path) and scene wiring (sentinel assertions).

### ~~[P2] Upgrade dev toolchain — Vitest 4, eslint 10, then TypeScript 6~~ PARTIALLY COMPLETE (PR4)
- **Completed (PR4, 2026-05-12):** Removed dead `@vitejs/plugin-react` devDep; upgraded `vitest` 3.2.4 → 4.0.18; upgraded `typescript` 5.9.3 → 6.0.3.
- **Remaining:** `eslint` 9.x → 10.x is **blocked** — `eslint-plugin-react@7.x` (transitive dep of `eslint-config-next@16.2.3`) uses `context.getFilename()` which was removed in ESLint 10. Cannot upgrade until `eslint-config-next` ships a version that bundles a compatible `eslint-plugin-react`.
- **Also found (PR4):** 12 pre-existing React Compiler lint errors in scene/hook source files (flagged by `eslint-plugin-react-compiler` via `eslint-config-next`). Not introduced by PR4. Should be fixed in a separate PR.
- **What:** Upgrade `eslint` 9.x → 10.x when unblocked
- **Why:** ESLint 10 standardizes flat config and removes legacy APIs; staying on 9.x is fine but gap grows over time.
- **Effort:** S (CC: ~15 min) | **Priority:** P2
- **Depends on:** `eslint-config-next` shipping with `eslint-plugin-react` ≥8 (which supports ESLint 10) — check on Next.js 16.x.y patch release notes
- **Checked (2026-05-14):** Bumped to Next 16.2.6; `eslint-config-next@16.2.6` still pins `eslint-plugin-react@^7.37.0`. Still blocked. Re-check on the next minor (16.3.x) or major (17.x) bump.
- **Checked (2026-08-05):** Bumped to Next 16.2.11; `eslint-config-next` still pinned at 16.2.3 and still on `eslint-plugin-react@7.37.5`. Still blocked.
- **Now blocks CI (2026-08-05):** v0.2.4.0 added `.github/workflows/ci.yml` with `pnpm run lint` set to `continue-on-error: true` specifically because of these 12 errors. A red lint would permanently block Dependabot auto-merge. Clear the 12 errors, then remove `continue-on-error` from the lint step.
- **Context:** PR4 (2026-05-12). Pre-existing lint errors need a separate cleanup PR before ESLint upgrade is worthwhile.

### [P2] Finish the TypeScript 7 migration once typescript-eslint supports it
- **What:** Drop the `typescript7` alias, move `typescript` to ^7, add `experimental.useTypeScriptCli: true` to `next.config.ts`, and point both typecheck scripts back at a bare `tsc`. Then delete the alias-specific assertions in `test/typescript-toolchain.test.ts` and the CI comment that explains them.
- **Why:** TypeScript 7 type checks this project in 0.52s against 2.72s — roughly 5x. v0.2.6.0 took the speedup as a local-only script because the full swap breaks linting.
- **Blocked on:** typescript-eslint supporting TypeScript 7. `@typescript-eslint/typescript-estree` reads `ts.ModuleKind.CommonJs` at module load; under TS 7 that object does not exist, so `pnpm lint` exits 2 before linting anything. **Checked 2026-08-05:** latest stable (8.66.0) and canary (8.66.1-alpha.4) both peer on `>=4.8.4 <6.1.0`. Re-check for a release that widens that range.
- **Already verified (2026-08-05), do not re-derive:** the full swap builds and typechecks clean — `next build` passes with `experimental.useTypeScriptCli` and correctly fails on a planted type error. Linting is the only blocker. Scoping a TS 6 copy to the ESLint chain via `pnpm.packageExtensions` does **not** work; pnpm builds the variant but peer resolution still hands that subtree the root compiler.
- **Also unverified:** whether Next's `plugins: [{ "name": "next" }]` TS plugin loads under TypeScript 7's LSP. Irrelevant while editors stay on 6; check before the full flip.
- **Effort:** S (CC: ~15 min once unblocked) | **Priority:** P2

### [P3] Decide whether a too-short name deserves a visible inline error
- **What:** The contact form's name field relies on the browser's native constraint-validation tooltip. `lib/actions.ts:38` has a matching server-side message that a real browser can never reach, because `minLength={2}` blocks submission first.
- **Why:** The native tooltip is unstyled, disappears on the next interaction, and is not announced consistently by screen readers. The other fields have the same shape. Either surface the message in the UI or accept the native behavior deliberately.
- **Context:** Surfaced in v0.2.5.0 as "a product decision about whether validation should be enforced client-side, server-side, or both." v0.2.6.0 fixed the *test* to assert what the product actually does; the design question itself is still open.
- **Effort:** S (CC: ~20 min) | **Priority:** P3

---

## CI & Supply Chain (2026-08-05)

### ~~[P2] Machine-enforce that the lockfile stays free of known-vulnerable versions~~ ✓ COMPLETED
- **Completed:** v0.2.7.0 (2026-08-10) — solved with a scoped `pnpm audit` gate rather than `dependency-review-action`. The concern this item raised against `pnpm audit` was that a blanket run would deadlock auto-merge on an unrelated pre-existing advisory. That is addressed directly: the audit runs advisory-only for humans, and the *blocking* form fires solely on the Dependabot security PRs that auto-merge unattended, scoped with `--prod` / `--dev` so a development advisory cannot hold back a production security patch, and with `--ignore-unfixable` so an advisory with no published resolution cannot deadlock anything. `test/typescript-toolchain.test.ts` asserts the gate's condition stays in sync with the merge step's.
- **Note:** the coverage is not identical to `dependency-review-action`, which fails only on vulnerabilities a PR *introduces*. This gate fails on any fixable vulnerability in the audited class. Adding `dependency-review-action` as a complement is still reasonable; it is no longer load-bearing.

### [P3] Cover `CaseStudyScroll`'s scroll-driven behavior
- **What:** `components/ui/CaseStudyScroll.tsx` uses motion's `useScroll` + `useMotionValueEvent` and has no test. `Timeline.tsx` (the other motion consumer) is covered by `test/timeline.test.tsx`.
- **Why:** It was the one uncovered path in the v0.2.7.0 coverage audit, and it rode through a motion major (12 → 13) unverified. Motion 13's only breaking change was unrelated, so nothing broke — but the next major has no such guarantee.
- **Effort:** M (CC: ~20 min) | **Priority:** P3
- **Risk:** Scroll-driven behavior unit-tests badly; a jsdom test that fakes scroll offsets would assert the mock, not the component. Better as an E2E that scrolls a real case study page and checks scene progress — which pairs with the item below.
- **Context:** Surfaced by the coverage audit during the v0.2.7.0 ship. Coverage passed at 93% (target 80%) with this as the sole gap; not worth faking a passing unit test to close it.

### [P3] Run the Playwright suite in CI before auto-merging dependency bumps
- **What:** Add browser install + the 6 e2e specs to the `verify` job.
- **Why:** Auto-merge currently gates on typecheck, unit tests, and `next build`. A dependency bump that breaks only in a real browser (Server Actions, routing, image optimization) would merge undetected.
- **Effort:** S (CC: ~10 min) | **Priority:** P3
- **Risk:** E2E flake converts directly into security patches sitting unmerged, which is the failure this automation exists to prevent. Only worth adding if the suite proves stable.
- **Context:** Explicitly deferred by Jason during the v0.2.4.0 ship — reliability of the auto-merge gate was judged more important than breadth of coverage. Revisit if a bump ever slips through.
- **Unblocked (2026-08-05, v0.2.6.0):** the stated precondition is now met. The contact form spec that had never been able to pass is fixed, so the suite is 6/6 green and has been for repeated local runs. The remaining cost is browser install time in CI, not flake.

### ~~[P3] Fix `package.json` name~~ ✓ COMPLETED
- **Completed:** v0.2.1.0 (2026-05-12) — `"name"` changed from `"temp-scaffold"` to `"thehashrocket-com"`.

### ~~[P3] Clean up `next.config.ts` vestigial comment~~ ✓ COMPLETED
- **Completed:** v0.2.1.0 (2026-05-12) — Confirmed `componentCache` is not a real Next.js 16 option (not present in `node_modules/next/dist/`). The `experimental: {}` block was dead code; removed entirely.

---

## Deferred from Design Review (2026-04-21) — 3D Scenes

### ~~Canvas Dimming for Case Study Pages~~ ✓ COMPLETED
- **Completed:** dims the whole canvas to 20% once the narrative reaches the viewport, so one change covers all eight scenes. Body text measured at 5.21:1 or better over the brightest dimmed scene. Dims only; the render loop still runs.

## Deferred from Eng Review (2026-04-13) — WebGL Crash Fix

### THREE.Clock Deprecation Warning
- **What:** THREE.js logs "THREE.Clock: This module has been deprecated. Please use THREE.Timer instead." R3F v9 uses Clock internally.
- **Why:** Clock could be removed in a future three.js major, breaking 3D scenes. Currently cosmetic (console warning only).
- **Effort:** S (CC: ~15 min) | **Priority:** P3
- **Depends on:** @react-three/fiber releasing a version that uses THREE.Timer internally
- **Risk:** None currently. Only becomes a problem on a future three.js upgrade.
- **Context:** Spotted in Sentry breadcrumbs during WebGL crash investigation. The fix is upstream in R3F, not in our code. Check R3F changelog on next dependency update.

## Deferred from Design Review (2026-06-11)

### [Medium] Geo/locations pages lean on uniform bordered card lists
- **What:** `components/ui/geo/ServicesSection.tsx`, `components/ui/geo/CaseStudiesSection.tsx`, and `app/locations/page.tsx` use stacked bordered-card lists for marketing composition.
- **Why:** docs/DESIGN.md direction is editorial/asymmetric, cards only when the card IS the interaction. Uniform card lists read as template, not craft. [codex finding]
- **Effort:** M (CC: ~30 min) | **Priority:** P2 — needs a layout direction decision, not just CSS.

### [Medium] Mobile "hero only" 3D scene policy unenforced
- **What:** docs/DESIGN.md Responsive Tiers say mobile renders the hero scene only, but `SceneRouter` mounts case-study scenes on mobile too.
- **Why:** Mobile GPU/battery cost and spec drift. [codex finding]
- **Effort:** S (CC: ~20 min) | **Priority:** P2 — pairs well with the existing "Canvas Dimming" TODO above.

### [Medium] First-screen brand signal is soft
- **What:** Homepage first viewport identifies the person only via the small nav wordmark; the headline carries positioning but not identity.
- **Why:** Failed cross-model litmus "brand unmistakable in first screen." Brand/content decision (e.g., name/role lockup in hero eyebrow).
- **Effort:** S | **Priority:** P2

### [Medium] Pharma WMS has no screenshot asset
- **What:** `public/images/work/pharma-wms.png` doesn't exist; /work now shows an intentional typographic placeholder (FINDING-003, 2026-06-11).
- **Why:** A real product visual converts better than a placeholder. Content asset, can't be generated truthfully.
- **Effort:** content task | **Priority:** P2

### [Low] Print Portal cyan accent (#06b6d4) undocumented
- **What:** `lib/case-studies.ts` uses cyan for print-portal; docs/DESIGN.md case-study tints table only lists green/blue/amber.
- **Why:** Either document the cyan in docs/DESIGN.md or change the accent. Spec/docs drift.
- **Effort:** XS | **Priority:** P3

### [Low] Mobile nav lacks full modal semantics
- **What:** Escape-to-close + scroll lock shipped (FINDING-005); focus trap and background inerting still missing in `components/layout/MobileNav.tsx`.
- **Effort:** S | **Priority:** P3

### [Low] No mobile viewport E2E coverage
- **What:** `playwright.config.ts` runs Desktop Chrome only; mobile nav, hero fit, and small-screen layout are untested.
- **Effort:** S | **Priority:** P3

### [Polish] Heading scale / button padding drift
- **What:** Homepage H2 is 60px (scale says 48/64); button paddings vary py-2 / py-2.5 / py-3 across Nav, page CTAs, and geo CTASection.
- **Effort:** S token sweep | **Priority:** P3

## Geo Landing Pages

### Google Business Profile Setup
- **What:** Create and verify a Google Business Profile for thehashrocket.com targeting Central Valley service area (Sacramento, Stockton/San Joaquin County, Modesto/Stanislaus County)
- **Why:** GBP is the #1 local search ranking factor. Without it, geo pages rank in organic but don't appear in Google Maps / local pack.
- **Effort:** S (30 min setup + verification wait) | **Priority:** P1
- **Depends on:** Geo landing pages deployed and indexed
- **Risk:** Requires service area verification which can take 1-2 weeks. Manual process, not automatable.
- **Context:** Accepted as a documented post-deploy step during CEO plan review (2026-04-11). Set up immediately after geo pages go live. Add geo page URLs as website links in GBP.

### Expand Geo Pages to Northern California
- **What:** Add geo landing pages for additional Northern California cities (Fresno, San Jose, Oakland, etc.)
- **Why:** If initial 3 geo pages generate leads, each new city is a direct revenue multiplier with near-zero marginal cost.
- **Effort:** S per city (architecture in place) | **Priority:** P2
- **Depends on:** Geo v1 deployed + 3 months of Search Console data showing traction (organic traffic + at least 1 form fill from geo pages)
- **Risk:** Without traction data, expanding prematurely wastes research time on local economic context per city.
- **Context:** lib/locations.ts data-driven architecture makes adding cities trivial: add config entry, create OG image, write local context section. Gate on real data.

## Future Enhancements

### AI Chat Widget
- **What:** LLM-powered chat widget answering questions about experience, skills, availability
- **Why:** Instant 24/7 answers for potential clients. Differentiator.
- **Effort:** M (CC: ~30 min) | **Priority:** P3
- **Depends on:** Site launched, case study content finalized (LLM needs content to ground responses)
- **Risk:** Hallucination about experience/rates. Needs guardrails, content grounding, and testing before launch.
- **Context:** Deferred from expansion proposal #3 (2026-04-10). The core site must prove conversion before adding AI. Revisit after 1 month of traffic data.

### Sound Design
- **What:** Subtle ambient audio in 3D scenes (muted by default, toggle to enable)
- **Why:** Immersive experience for visitors who opt in
- **Effort:** S (CC: ~15 min) | **Priority:** P3
- **Depends on:** Phase 2 launched, audience feedback on the creative experience
- **Risk:** Polarizing. Many users dislike any audio on websites. Must be muted by default with clear toggle.
- **Context:** Deferred from expansion proposal #7 (2026-04-10). Add only if creative/agency audience feedback suggests it.

### CMS Integration (Phase 3)
- **What:** Migrate blog posts from repo files to a headless CMS (Sanity, Contentful, or similar)
- **Why:** Better authoring experience if blog grows beyond ~10 posts or if non-dev collaborators need to publish
- **Effort:** M (CC: ~45 min) | **Priority:** P3
- **Depends on:** Blog launched (v0.11.0.0, /writing), 10+ posts written, pain point validated
- **Risk:** Vendor lock-in, hosting cost, another dependency to maintain
- **Context:** /writing launched with posts as typed data in `lib/posts.ts` (like `lib/case-studies.ts`), which keeps copy under `test/claims.test.ts`. The owner's plan: move to MDX in the repo at three or more posts, and only consider a CMS after that if content velocity demands it.

## Completed

### Motion `useScroll` dev warning on /work/[slug] pages (ISSUE-001 from /qa)
- **Completed:** 2026-05-14 — Added `html { position: relative }` to `app/globals.css`. Motion's `scroll()` defaults `container = document.scrollingElement` (`<html>`), and its dev-time check warns when that container is `position: static`. The fix was verified by cold-restarting the dev server (Turbopack CSS HMR did not pick up `<html>`-level rule changes during the initial QA pass — `pkill -f "next dev" && npm run dev` was required). Zero warnings post-restart across all 4 case study detail pages.

### 3D Scenes for Non-Pharma Case Studies
- **What:** Dedicated R3F canvas scenes for nonprofit-matching (graph nodes), grant-discovery (particle clusters), and print-portal (pipeline flow) case studies
- **Completed:** v0.1.5.0 (2026-04-21)

## Offers & Verticals (from /autoplan, 2026-11-13)

### [P2] 90-day read on each offer page
- **What:** 90 days after each page ships, count real messages and booked calls by `source` and project type, and compare to the owner-set bars. `/ai-app-review` and `/print-shops`: on or after 2027-02-11 (defaults: 2 qualified review inquiries; 1 qualified print conversation per 20 outreach touches; the review price dropped to $1,500 with release 1, so restart the review count from that date). `/automation-sprint` (`source=automation-sprint`, type "Automation sprint"): on or after 2027-02-12, 90 days after release 1 (default: 2 qualified inquiries and 1 sale). `/talks` (shipped in release 2): 90 days from the first organizer outreach touch, not from merge (bar: 2 talks given and 1 qualified opportunity, from `source=talks` and `source=talk-attendee`; also log prep and travel hours per talk). `/care-plan` (shipped 2026-11-15, ahead of its trigger): 1 signup from a sprint or review handoff, clock from the first delivered handoff, read as acceptance per eligible handoff (also log care hours per client against the 2 included). Below a bar, cut or rewrite that page.
- **Ledger:** keep a manual lead log with origin, offer, qualified, proposal, sale and delivery hours; `source` records the last click, not where the lead first heard of you.
- **Caps (#101):** log actual hours on the first sprint and the first review, then revisit `SPRINT_MONTHLY_CAP` (1) and `REVIEW_MONTHLY_CAP` (2) and their monthly revenue (1 sprint + 2 reviews ≈ $6,500–$8,000 gross at full use) with this read.
- **Why:** Both pages were built ahead of demand evidence; this is the kill/keep check.
- **Context:** CTA clicks are not bookings: `book_call_click` (in GA4 and Vercel Analytics) counts clicks on the Cal.com link, and the booked-call count comes from Cal.com's bookings, by `source`, checked by hand at this read. `generate_lead` counts only messages that were really sent, with `offer` (#115). Keep a manual inquiry log with the first page that prompted contact and outreach touch counts. Verify one real Cal.com booking carries `source` first.
- **Effort:** S (CC: ~10 min) | **Priority:** P2 | **Depends on:** pages shipped

### [P3] Print Portal scene behind /print-shops
- **What:** Run `PrintPortalScene` behind `/print-shops` with dimming below the hero and mobile suppression.
- **Why:** Deferred in design review: `SceneSync` alone gives no dimming (that lives in `CaseStudyScroll`), so text would sit on busy imagery.
- **Effort:** M (CC: ~20 min) | **Priority:** P3 | **Depends on:** /print-shops earning its 90-day bar

### [P3] Anonymized sample review report
- **What:** Publish a redacted sample of a real AI-built app review on `/ai-app-review`.
- **Why:** Shows what the fixed fee buys; Codex CEO review flagged it.
- **Context:** Claims rule: only from a real, completed review, with client consent and no identifying details.
- **Effort:** S | **Priority:** P3 | **Depends on:** first paid review

### [P3] Workshop interest capture
- **What:** A small "Claude for your office" workshop interest form or page.
- **Why:** Source-doc idea 5; deferred because the claims rule bars advertising what isn't offered.
- **Effort:** S | **Priority:** P3 | **Depends on:** a first workshop being scheduled

### [P3] Resale-rights clause for future custom builds (not site work)
- **What:** Add a non-exclusive license-to-resell clause (non-competing regions, revenue share) to future build contracts; check the Print Portal contract's reuse terms before final `/print-shops` copy.
- **Why:** Source-doc idea 4; decides whether the print vertical can sell "a faster start from a system already running".
- **Effort:** S (legal review) | **Priority:** P3

### [P3] Mockups for /ai-app-review and /print-shops
- **What:** Run `/design-shotgun` once price, unit and turnaround are set.
- **Why:** Skipped in /autoplan design phase (taste decision) because hero content depended on owner inputs.
- **Effort:** S | **Priority:** P3

## Offer relaunch deferrals (from /autoplan, 2026-11-14)

### [P3] Event JSON-LD on /talks
- **What:** Add schema.org `Event` markup for each scheduled talk on `/talks`.
- **Why:** Scheduled public talks can appear in event search; with no dates there is nothing to mark up.
- **Context:** CEO phase X5. `/talks` ships with no structured data. Add a small `talks` data list in `lib/offer-content.ts` when the first date is booked.
- **Effort:** S (CC: ~10 min) | **Priority:** P3 | **Depends on:** a first scheduled public talk

### [P3] Talk leave-behind
- **What:** A one-page handout or slide link for the talk (`TALK_TITLE` in `lib/talk.ts`), carrying `/contact?source=talk-attendee`.
- **Why:** Attendees need something to take away that preserves attribution.
- **Effort:** M (human) | **Priority:** P3 | **Depends on:** talk content written

### [P3] "Recent talks" line on /talks
- **What:** Add a short "Recent talks" line (group, month) to `/talks` after the first talk is given.
- **Why:** Organizers ask "has this person spoken before?"; today only the speaker line covers credibility.
- **Pros:** Real proof for the next organizer. **Cons:** Needs upkeep; an old date reads as stale.
- **Context:** Deferred by the release 2 design review (2026-11-14); slot goes between the speaker line and the workshops line, no layout change. Pairs with the Event JSON-LD item above.
- **Effort:** S (human) / S (CC) | **Priority:** P3 | **Depends on:** first talk given

### [P3] Record where a lead first heard of the site
- **What:** Optional "How did you hear about me?" field, or keep it in the manual lead ledger.
- **Why:** `source` records the last CTA, not the origin; talks → sprint → contact reads as `automation-sprint` (eng phase, Codex).
- **Context:** The plan's manual ledger covers this for now; add a form field only if the ledger proves unreliable.
- **Effort:** S (CC: ~10 min) | **Priority:** P3 | **Depends on:** first month of the ledger

### ~~[P2] Care plan (lane B)~~ ✓ COMPLETED
- **Completed:** v0.10.0.0 (2026-11-15), #89. `/care-plan` with the five coverage rows, terms, client cap (`CARE_PLAN_MAX_CLIENTS` = 5, capacity math in `docs/DOMAIN.md`) and FAQ; the care clause closes every ladder sentence; linked from the homepage card, How it works, the sprint's "After handoff" section and `/ai-app-review`. Shipped ahead of its trigger (the first delivered sprint or review) by owner decision; the 90-day bar lives in the 90-day read above.

### ~~[P3] /ai-app-review hero doesn't fit a 375×560 screen~~ ✓ COMPLETED
- **Done (v0.9.0.0, 2026-11-15, #108):** shorter H1 and local line (owner-approved), the price and local line moved above the buttons, and mobile-only spacing; both offer pages are in the 560 check.
- **What:** On an iPhone SE under Safari's chrome the review page's booking button sits below the fold (ends at ~607px); the four-line headline plus subline is too tall. `/automation-sprint` passes the same check.
- **Fix:** shorten the H1 or move the price line and actions above the subline, then add `/ai-app-review` to the 560 check in `test/e2e/offer-pages.spec.ts`.
- **Effort:** S | **Priority:** P3

### [P3] Share-image test for /automation-sprint
- **What:** A test that renders `app/automation-sprint/opengraph-image.tsx` and checks the subtitle carries `formatSprintPrice()`.
- **Why:** Deferred from plan: `~/.gstack/projects/thehashrocket-thehashrocket.com/plans/2026-11-14-offer-relaunch.md` (OG tests driven by `OFFER_ROUTES`). The repo has no harness for rendering `next/og` images in vitest yet; the price can't drift today because the image reads the same helper the page does.
- **Effort:** S | **Priority:** P3

## Offer relaunch follow-ups deferrals (from /autoplan, 2026-11-14, issues #97–#101)

### [P2] Bounded outreach test: print-shop problem vs broad sprint pitch
- **What:** For 30 days, send the same number of outreach touches with a print-shop-specific problem (quote to invoice, QuickBooks re-keying) and with the general automation sprint pitch; log qualified conversations, paid commitments and founder hours per arm in the lead ledger.
- **Why:** The site changes assume discoverability is the bottleneck; Codex's CEO review argued the bigger unknown is which buyer/problem pair converts.
- **Pros:** Evidence for where to spend limited evening hours. **Cons:** Owner time; small samples.
- **Context:** Pairs with the 90-day read above; print-shop case study already exists (`/print-shops`, Print Portal).
- **Effort:** S (human) | **Priority:** P2 | **Depends on:** release of #97–#101

### [P2] Talk follow-up routine
- **What:** Before the first talk, prepare the one takeaway, a specific next step tied to each attendee's chosen process, and a consent-based follow-up (who gets an email, when). Raises the "Talk leave-behind" item above.
- **Why:** Unpaid talks must earn prep, travel and follow-up time; the site captures `source=talk-attendee` but nothing plans the bridge to a sprint conversation.
- **Effort:** S (human) | **Priority:** P2 | **Depends on:** first talk booked

### [P3] Demo review report on an app you own
- **What:** Publish a clearly labeled sample AI-built-app review report made from an app you own, instead of waiting for the first paid review (see "Anonymized sample review report" above).
- **Why:** Buyers are asked to pay $1,500 before seeing what they get (Codex CEO review).
- **Effort:** S | **Priority:** P3 | **Depends on:** none

### ~~[P3] Click events for the hero sprint button and Services choices~~ ✓ COMPLETED
- **Done (v0.9.0.0, 2026-11-15, #107):** `TrackedLink` sends `offer_click { route, placement }` from the four Services links (`home-services`) and the hero sprint button (`home-hero`).
- **What:** GA4 events (same `sendGAEvent` pattern as `BookingAnchor`) for the homepage sprint button and each `#services` choice link, with the target route.
- **Why:** The 90-day read can then tell which entry point produced a visit; today only booking clicks and sent messages are recorded.
- **Effort:** S (CC: ~10 min) | **Priority:** P3 | **Depends on:** #100 shipped

### [P3] "Next opening" state when a month is full
- **What:** One constant in `lib/offers.ts` (e.g. `SPRINT_NEXT_OPENING`) that, when set, replaces the cap line with "Next opening: {month}".
- **Why:** With caps of 1 sprint and 2 reviews, a full month needs honest copy; build when it first fills.
- **Until then:** `HAS_ROOM_FOR_CLIENTS` in `lib/offers.ts` (2026-12-30) puts "I have room for new clients" on the sprint, app review and care plan pages. Set it to false when any of them fills.
- **Effort:** S | **Priority:** P3 | **Depends on:** a month filling up

### ~~[P2] Homepage booking button sits below the fold on a 375×667 phone~~ ✓ COMPLETED
- **Done (v0.9.0.0, 2026-11-15, #107):** mobile-only hero spacing and a `text-lg` paragraph; the homepage first-screen test asserts `home-hero-cta` inside 667px at 375 wide.
- **What:** On a 375×667 phone the homepage hero's "Book a 20-minute call" button ends at about 697px, below the first screen. Desktop sizes (1440×900, 1280×720) are fine.
- **Why:** A visitor who types the address after a talk, usually on a phone, has to scroll to the main call to action. Measured on main before #100; #100 did not move it.
- **Options:** tighten the hero's mobile spacing (`pt-24` under the fixed nav, `mt-6`/`mt-10` gaps), shorten the mobile body paragraph, or move the buttons above it on small screens. Then add a 375×667 assertion to the homepage "first screen" test in `test/e2e/offer-pages.spec.ts`.
- **Effort:** S | **Priority:** P2 | **Depends on:** a design choice on the mobile hero

### [P3] Enlarged-text and landscape checks for the mobile menu and offer heroes
- **What:** e2e at 200% text zoom and short landscape (e.g. 667×375) for the mobile menu and offer heroes.
- **Why:** Design review (Codex) flagged that fixed-viewport checks don't prove readability under enlarged text.
- **Effort:** S | **Priority:** P3 | **Depends on:** release of #97–#101
