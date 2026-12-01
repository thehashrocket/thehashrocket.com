# Changelog

## [0.11.0.0] - 2026-11-30

### Added
- A Writing section at /writing, linked from the site footer. It lists each post with its date and a one-line summary.
- The first post, "Automate the boring job first", at /writing/automate-the-boring-job-first. It tells how Jason's own timesheet automation logged 1.9 hours for an 11.6-hour day, and the rules he now builds every client automation by. It ends with a link to the worksheet and a "Book a 20-minute call" button.
- A shared post on LinkedIn or elsewhere shows the post's own title, summary and preview image, not the site's default card.
- The /talks page now shows the talk abstract organizers can paste into their event listing, and a download link for the one-page "Pick your first automation" worksheet.
- Calls booked from the post are tagged with the post they came from, so you can see which post brought someone in.

## [0.10.4.0] - 2026-11-16

### Changed
- The site now calls Jason a "Software & Automation Consultant" instead of a "Senior Full-Stack Engineer". The new title shows in Google results, link previews, the footer, the structured data search engines read, and the share images for the home, About and city pages. The old title read like a job seeker on a site that sells fixed-price work to business owners.
- The About page bio and the city pages' search descriptions use the same consultant framing.
- The title lives in one place (`JOB_TITLE` in `lib/site.ts`), and a claims test now fails if "full-stack engineer" creeps back into site source.

## [0.10.3.0] - 2026-11-16

### Added
- ModelChef is on the Lab page, first in the list, linking to modelchef.tv. It's a weekly cooking competition for language models where AI judges score the apps each model builds, and the card says those are the same checks behind the AI-built app review.

## [0.10.2.0] - 2026-11-15

### Added
- Booking-button clicks, offer-link clicks and sent contact messages now show up as custom events in Vercel Analytics as well as Google Analytics, under the same event names.
- A sent message now records which offer it was about (for example "Automation sprint", or "none" when no type was picked), so you can see which offer brings in leads.

### Changed
- Only messages that were really sent count as leads. Spam-bot submissions caught by the hidden form field and test runs no longer count, so the Google Analytics lead count may step down from this release onward. That drop is the cleanup, not fewer real leads.
- Events only ever carry the offer, page source, link route and placement. A visitor's name, email address or message never reaches either analytics service.
- A message sent or a link clicked before the page has finished loading still reaches Vercel Analytics, because the event waits until Vercel's script is ready.

## [0.10.1.0] - 2026-11-15

### Changed
- The homepage Services section shows each offer as a card with its price, one plain sentence and a link. The paid offers come first (the automation sprint, the AI-built app review and the care plan), then the free talk and the print-shop page. They now stand out more than the stats above them.
- The site footer links all five offer pages. The sprint, the app review and the care plan were missing.
- Screen readers announce each Services card by its name, price and call to action instead of reading the whole card as one link.

### Fixed
- The floating dots in the background no longer sit on top of headings or body text. A dot fades out while it passes behind text and fades back in once it drifts clear, on every page with the hero background.

## [0.10.0.0] - 2026-11-15

### Added
- A care plan page at /care-plan for keeping a site or app looked after once it's built. It lists what's covered (monitoring every 5 minutes, daily backups with a quarterly test restore, security and routine updates, and a same-business-day reply when something breaks) and spells out the price: $300 a month with 2 hours for one system, $600 a month with 3 hours for two or three, and a quote beyond that.
- The page says what it takes before coverage starts. Something Jason built or fixed is covered from handoff, an app built with AI starts with the AI-built app review, and anything else gets an onboarding check quoted after a short call.
- The care plan's terms are on the page. They say what the included hours cover, that routine and security updates never use them, that major upgrades and extra time are quoted first, and that it's month to month with 30 days' notice.

### Changed
- The pricing sentence on the homepage, the contact page and the city pages now ends with the care plan, linked.
- The automation sprint page has an "After handoff" section pointing to the care plan where it used to say upkeep was available on request, and the AI-built app review page links to it after the questions.
- The homepage's Services list, the "Keep it running" card and the "How it works" steps link to the care plan.
- Arriving at the contact form from the care plan selects "Ongoing support" and shows the monthly price.
- The city pages' answers about ongoing support now describe the care plan's price and included hours instead of open-ended monthly support.

## [0.9.1.0] - 2026-11-15

### Changed
- The contact address on the site is now jason@jasonshultz.com, matching the site's own domain, and messages from the contact form arrive there.
- Pressing Reply on a contact-form message now answers the person who wrote in.

### Fixed
- The contact form refuses an email address that is really a list or a display name (for example two addresses separated by a comma), so a reply always reaches one person.
- Contact-form mail keeps sending if the sender setting is mistyped. Anything other than an address on mail.jasonshultz.com falls back to the default sender and is logged.

## [0.9.0.0] - 2026-11-15

### Added
- The contact form now tells sprint and review visitors what happens next for their offer. Sprint visitors see a call about the process and a one-page scope; review visitors see a call to confirm the app fits, then a start date, access checklist and walkthrough. The steps sit right under "What do you need?" and change as soon as you pick a different type.
- After you send a message, the confirmation names what you sent (for example "Message sent (Automation sprint).") and the type stays selected, so a follow-up keeps it.
- The 3D background behind the contact page is dimmed from the moment the page loads, so the form is easy to read.

### Changed
- On the automation sprint and AI-built app review pages, the facts you decide on (what the price depends on, where the work happens) read as normal body text next to the price instead of small gray fine print, and the price line is larger. Both heroes, including the booking button, fit on an iPhone SE screen.
- The AI-built app review headline is shorter: "Find out what's risky in your AI-built app."
- The local line under each offer's price is shorter: Central Valley based, in person or remote, and you talk to Jason directly.
- On a phone, the homepage's booking button is now on the first screen.
- An offer's price shows on the contact form only while that offer is selected, and the line above the form says which page you came from.
- While a message is sending, the form's fields are locked, so nothing you type in the meantime is lost.

## [0.8.1.0] - 2026-11-14

### Fixed
- Clicking Services in the nav no longer draws a blue box around the Services heading. If you use the keyboard instead, a thin green underline shows where you landed, so you know the next Tab continues from that section.
- Page text no longer shows through the top navigation bar while you scroll; the bar now has a solid background.
- When you tab backwards through the page, the link you land on stays visible below the navigation bar instead of sliding under it.

## [0.8.0.0] - 2026-11-14

### Added
- The homepage has a Services section that links every offer, including the automation sprint, the AI-built app review, the talk and the print shop page. "Services" is the first link in the main nav and the phone menu, and following it puts keyboard focus on the section so the next Tab continues from there.
- `/talks` introduces the speaker with a photo, a short bio and a link to the About page.
- The sprint and review pages say the work happens in person around Sacramento, Stockton and Modesto or remotely, and that you work with Jason directly.

### Changed
- The homepage's second button is now the automation sprint with its price, next to booking a call, so both fixed-price ways in are on the first screen of a laptop.
- The contact form lets a talk room on shared venue Wi-Fi write in. One connection can send up to 10 messages an hour and 30 a day (it was 3 an hour), and one email address can send 3 an hour. Only a message that actually sends counts, so a mail outage never locks a visitor out of retrying.
- When a message is refused for sending too often, the form says how long to wait and offers your email address and a booking link.
- The sprint and review pages say how many you take each month: 1 sprint and 2 reviews.
- The review fee is credited toward a fix or a sprint when you sign its scope within 30 days of the report; the work itself can start later.

### Fixed
- The contact form keeps everything you typed when a message can't be sent, with or without JavaScript, and says plainly that it wasn't sent. It used to clear the form on any error.
- A send that hangs for more than 10 seconds now ends with a clear "wasn't sent" message instead of a form that spins until the server gives up.
- The phone menu scrolls on short screens, every item is at least 44px tall, Escape returns focus to the menu button, and the page no longer stays locked after you tap a link.
- A booking started from the contact form keeps the page it came from, so talk and offer bookings are no longer counted as plain contact-page bookings.

## [0.7.0.0] - 2026-11-14

### Added
- `/talks`: a free 30–45 minute talk for chambers, SBDCs and business groups, in person around Sacramento, Stockton and Modesto or online. The page leads with the talk title, lists what attendees leave with, and makes "Ask about a date" the main action, with booking a call as the second option. It has its own share image, is listed in the sitemap, and is linked from the footer and the About page.
- Organizers who reach `/contact` from the talk page find "A talk for my group" already chosen. "A talk for my group" is a new choice in the form.

### Changed
- On the sprint, review, print shop and talk pages, the 3D background dims once you scroll past the opening section, so the text below is easier to read. Case studies dim the same way they did before.
- The contact form's "What happens next" steps now follow the project type the visitor has chosen. A talk shows its own steps, says that sending doesn't reserve a date, and drops the timeline question. Choosing another type brings the usual steps back, and a sent message resets the form to the type it started with.
- Links inside paragraphs are always underlined, so they no longer rely on color alone.

## [0.6.0.0] - 2026-11-14

### Added
- `/automation-sprint`: one business process automated in 2–3 weeks for a fixed price of $3,500–$5,000, set in a one-page scope before work starts. The page shows three examples, each linked to the case study it comes from, plus the steps, what you need to provide, the terms and a FAQ. It has its own share image and Service and FAQ structured data, and it is listed in the sitemap.
- Visitors who reach `/contact` from the sprint page find "Automation sprint" already chosen, with a short intro that matches where they came from.

### Changed
- The AI-built app review is now $1,500. Its fee is credited toward a fix or an automation sprint that starts within 30 days of the report, up to that work's price.
- Pricing reads the same everywhere. Visitors can start with a $3,500–$5,000 automation sprint or a $1,500 review, and larger builds start at $10,000. The homepage, the contact page and the city-page FAQs all use that sentence, and ongoing support is described as a monthly plan instead of a retainer.
- City pages show the lowest fixed price ($1.5K) in the top badge, replacing "$10K+ projects".
- The homepage links "Build it" to the automation sprint, and "How it works" offers the sprint or the review before paid discovery.

### Fixed
- The contact form rejects email addresses over 254 characters before checking their format, so a very long value can no longer tie up the server.
- A message that fits the 5,000-character box is no longer rejected because the browser sends each line break as two characters.
- The contact form always sends email and applies its rate limit on the live site, even if the test-only setting is left on by mistake.
- The rate limit now keys on the visitor address Vercel provides, which a visitor cannot fake, and name and message length limits match on the page and the server.

## [0.5.0.0] - 2026-11-13

### Added
- `/ai-app-review`: a fixed-fee review for an app built with AI or inherited from someone else. It shows the price, turnaround, monthly capacity and scope limits, says what is checked and what it isn't, and credits the fee toward a fix that starts within 30 days.
- `/print-shops`: a page for print shop owners built from the Print Portal case study, with its results, the quote-to-invoice workflow, and an honest comparison of configuring a packaged system, connecting existing tools, or building custom.
- Visitors who arrive at `/contact` from either page find the matching project type already chosen, and can still change it. "AI-built app review" is a new choice in the form.
- Search engines get Service structured data for the review and FAQ structured data on both pages, and both pages have their own share images.

### Changed
- The homepage "Rescue it" service now names apps built with AI and links to the review. "How it works" offers a fixed-fee review as an alternative to paid discovery, and the pricing line shows the review fee beside the $10,000 project floor.
- The Print Portal case study and the footer link to `/print-shops`.

## [0.4.1.0] - 2026-11-05

### Fixed
- The audit steps for Dependabot security PRs can now fail. They used `pnpm audit --ignore-unfixable`, which exits 0 even with fixable advisories, so those PRs could auto-merge with no working check. Each step now runs a plain scoped audit after it.
- `pnpm audit` reports no known vulnerabilities. Scoped overrides move `minimatch` under `typescript-estree` to 11 and `glob` under Sentry's bundler plugin to 14.

### Heads-up
- Drop the `glob` override once Sentry is on 11.11 or later, or it will hold that version back.
- An advisory a PR can't fix now holds that security PR for a human, with no label or comment to explain why. Issue #66 tracks a notifier.

## [0.4.0.0] - 2026-11-05

### Added
- Visitors can book a call from the homepage, `/contact`, `/about`, `/work`, every case study and every location page. If the booking URL is missing or unusable, the buttons fall back to the contact form.
- `/contact` now shows the $10,000 project floor, what happens next, two optional questions (what you need, rough timeline) and a plain email address.
- `/lab` holds the side projects, linked from About and the footer.
- A Manteca, Tracy & Lathrop location page.
- Case studies open with a result bar and a fact panel, end with a CTA written for that study, and show an architecture diagram.
- `test/claims.test.ts` fails the test suite if a known-bad claim returns, `cal.com` is hardcoded, or a location points at a study that does not exist.

### Changed
- The homepage now speaks to owner-operated businesses running on paper and spreadsheets, with a photo, proof strip, services, four featured studies, and how it works.
- `/work` is grouped by what a buyer is shopping for and leads with outcomes. Storefront Consolidation is tagged In progress and its results are written as targets.
- Location pages show the three most relevant studies, and each industry tile says how the work applies.
- About has a photo, a shorter stack and domain list, and a timeline back to 2000.
- Locations moved from the top nav to the footer, which also gained Lab, LinkedIn and GitHub.
- `?source=` is now limited to values the site generates, plus `linkedin` and `referral` for shared links.
- Moved to pnpm 12.14. The security overrides now live in `pnpm-workspace.yaml`, because pnpm 12 ignores the `pnpm` field in `package.json`. Vercel still builds with pnpm 10.

### Removed
- Claims with no case study behind them: government work, food-safety experience, and named institutions on the location pages.
- The unbacked Nonprofit Matching and Grant Discovery numbers.
- All case study screenshots, including one that showed a client name.
- The nonprofit and grant highlights from the 2014-2016 timeline entry, which described later work.

## [0.3.4.0] - 2026-10-28

### Changed
- `@sentry/nextjs` 10.77.1 → 11.9.0, following the [v10 → v11 migration guide](https://docs.sentry.io/platforms/javascript/guides/nextjs/migration/v10-to-v11/):
  - `withSentryConfig` already imported from `@sentry/nextjs/config` (moved in 0.3.1.0)
  - Removed `sendDefaultPii: true` from all three `Sentry.init` calls. v11 replaces it with `dataCollection`; leaving that unset keeps the v10 `sendDefaultPii: true` behavior
  - Removed `enableLogs: true`. v11 captures logs when the logger API or a logging integration is used; this site uses neither, so nothing is lost
  - Accepted v11's span-streaming tracing default (`traceLifecycle: 'static'` would keep the v10 transaction model, but Sentry calls that temporary)
  - `tunnelRoute: "/monitoring"` is already a fixed string and there is no middleware, so the v11 tunnel/middleware change doesn't apply
- Verified in a production build: browser SDK initializes on 11.9.0 with BrowserTracing and Replay, client events route through `/monitoring`, and the server proxies them to Sentry ingest

### Heads-up
- Sentry 11 reports Vercel environments by their plain names (`production`, `preview`) instead of `vercel-production` / `vercel-preview`. Any Sentry alert or saved search filtering on the old names needs updating
- `pnpm install` prints an unmet-peer warning for `webpack@^5.112.0` (found 5.106.1, auto-installed as a peer of Sentry's bundler plugin). Harmless: this project builds with Turbopack, so webpack never runs

## [0.3.3.0] - 2026-10-28

### Changed
- `motion` 13.5.1 → 14.7.1. Motion's upgrade guide lists no breaking changes for React in v14 (internal API deprecations only). The site uses `useScroll` + `useMotionValueEvent` (case-study scroll → scene progress) and `motion.li` + `useInView` (About timeline); both verified in a production build: scroll drives the scene morph end to end, and timeline entries fade from opacity 0 to 1 on scroll

## [0.3.2.0] - 2026-10-28

### Changed
- `react` / `react-dom` 19.2.9 → 19.3.1, with `@types/react` / `@types/react-dom` moved to `^19.3` to match the runtime. `@react-three/fiber` 9.8 peers on `>=19 <19.4`, so this is the newest React the 3D stack supports
- `three` 0.185 → 0.186.1 (and `@types/three` 0.186). All nine scenes verified rendering with no console errors
- `vitest` 4.1.12 → 5.0.5. No test changes needed: no nested `vi.mock` calls, no `toThrow('')`, no benchmark or browser-mode usage; `clearMocks` now defaults to true and the suite already resets its own captures
- CLAUDE.md: Node 26 note now names the real gate — Vercel builds/Functions only offer 24.x and 22.x — and says when to revisit

## [0.3.1.0] - 2026-10-28

### Security
- `next` 16.3.1 → 16.4.3 (and `eslint-config-next`, `@next/third-parties`) — picks up the October 14, 2026 out-of-band release: GHSA-673q-mjm6-r5xr (critical, unauthenticated RCE in `use cache` functions returning typed arrays), GHSA-2464-fhr4-w9xw / CVE-2026-96889 (critical, RCE in Image Optimization via SVG through upstream `sharp`), GHSA-p3m5-59mp-jv5r (high, Server Actions DoS — this site's contact form uses a Server Action), plus the earlier 16.3.x advisories that were never picked up
- `sharp` override floor raised `^0.35.0` → `^0.35.5`, the version the Next.js advisory names as the fixed `sharp`
- `react` / `react-dom` 19.2.8 → 19.2.9; `@sentry/nextjs` 10.70.0 → 10.77.1 (critical advisory fixed in ≥10.75.2, staying on the 10.x major)
- Dev: `vitest` 4.1.10 → 4.1.12, `vite` → 8.3.5, `happy-dom` 20 → 21.0.4 (high advisory fixed in 21.0.4)
- Remaining transitive advisories (`undici`, `fast-uri`, `brace-expansion`, `js-yaml`, `nanoid`, `source-map-js`, `fflate`, `zod`) cleared by re-resolving within existing ranges — no new overrides
- `pnpm audit`: 68 vulnerabilities (6 critical, 26 high) → 0

### Changed
- Other in-range patch/minor bumps from `pnpm update`. `@types/react` / `@types/react-dom` held on `~19.2` to match the React 19.2 runtime
- `withSentryConfig` now imported from `@sentry/nextjs/config` (the root export is deprecated and removed in Sentry 11)

### Not taken (deliberately)
- Majors with no security driver: `@sentry/nextjs` 11, `motion` 14, `vitest` 5, `react` 19.3. Toolchain pins per CLAUDE.md: `typescript` 6, `eslint` 9, `@types/node` 24

## [0.3.0.0] - 2026-10-27

### Added
- Four new case studies from recent work, anonymized (no client or employer names): Storefront Consolidation, WordPress Modernization, Fleet Security Audit, Automation Rescue
- Homepage "Lab" section (`components/ui/LabSection.tsx`, data in `lib/side-projects.ts`): Money, Skywave, VolunteerReady, Automation Lab (Skywave and VolunteerReady link out)
- `ConsolidationScene`, `ModernizeScene`, `AuditScene`, `AutomationScene` 3D scenes wired into `SceneRouter`, with unit tests and E2E scene-wiring coverage
- WordPress Modernization connectors on all three geo landing pages

### Changed
- Experience claim updated from "14 years" to "20+ years" across metadata, JSON-LD, hero, about, footer, work, OG images, and geo pages (timeline still starts at 2012)
- Hero, homepage CTA, About bio, and Work intro repositioned toward web application consulting, legacy rescues, and infrastructure
- Case study order now leads with recent web platform work (Pharma WMS, Print Portal, then the new studies)
- Current timeline entry and skills/domains reflect current stack (TypeScript, tRPC, Prisma, PHP/WordPress, n8n, nginx/Apache) and engineering-lead role
- DOMAIN.md: seven-project list plus a confidentiality rule; DESIGN.md: accent tints for all case studies

## [0.2.7.0] - 2026-08-10

### Removed
- Nine of the eleven `pnpm.overrides` entries are gone. Each was added to force a transitive dependency past a specific advisory, and upstream has since widened its own ranges to cover all nine — verified by deleting the block, re-resolving the lockfile, and auditing the result: `brace-expansion` (1.1.18 / 5.0.9), `esbuild` (0.28.1), `fast-uri` (3.1.5), `js-yaml` (4.3.1) and `ws` (8.21.2) all resolve at or above their old floors unaided, and `@babel/core`, `@opentelemetry/core`, and `uuid` are no longer in the tree at all. An override that pins to the version the resolver already picks protects nothing, and once upstream moves past it, it quietly holds the tree at a stale resolution instead.

### Changed
- `postcss` and `sharp` are the only overrides left, and both still carry weight: `next` depends on a postcss range that resolves to 8.4.31 (four open advisories) and pulls a sharp below the libvips floor of 0.35.0. The postcss floor moved to `^8.5.23` to match the newest advisory it closes rather than the oldest.
- Node moves to 24.19.0, the current Active LTS. `engines.node` is now set to `24.x`, which makes this repository the source of truth for the deployed runtime instead of a dashboard setting nothing here can see.
- `next` 16.2.12 → 16.3.0, `motion` 12.43.0 → 13.1.0, `@sentry/nextjs` 10.69.0 → 10.70.0, `resend` 6.18.1 → 6.19.0, `@react-three/drei` 10.7.7 → 10.7.8, `@next/third-parties` 16.2.12 → 16.3.0. Development: `vite` 8.2.0 → 8.2.1, `happy-dom` 20.11.1 → 20.11.2, `@testing-library/jest-dom` 7.0.0 → 7.0.1. Motion 13's only breaking change drops an optional `@emotion/is-prop-valid` dependency, which nothing here relied on.
- `pnpm audit` now runs in CI on every pull request. It is advisory for people and blocking for the Dependabot security updates that merge unattended — an advisory nobody can fix should never redden unrelated work, but "read it on the pull request" means nothing on a pull request no human opens. The blocking form is scoped to the exact set that auto-merges, and to the dependency class each of those updates is able to fix, so a development advisory can never hold back a production security patch.
- `eslint` stays on 9.x. ESLint 10 removed `context.getFilename()`, which `eslint-plugin-react` still calls through `eslint-config-next`, so linting dies before it reads a single file. The newest plugin release does not fix it. Dependabot no longer proposes either this major or `@types/node` 26, with the revisit condition recorded alongside each.

### Fixed
- `@types/node` returns to the Node 24 line. Release 0.2.5.0 set it there deliberately, so that code could not compile against APIs the deployed runtime does not have; an automated dependency update moved it back to 26 shortly afterward and the reasoning was lost. A test now asserts that `.nvmrc`, `engines.node`, and `@types/node` all name the same Node major, so the next attempt fails loudly instead of silently.
- End-to-end tests no longer run against whatever happens to be listening on port 3000. Playwright was configured to adopt an existing server, so an unrelated process — Docker, a second checkout — would silently receive the entire suite and produce failures that pointed at innocent application code. The suite now starts its own server on a dedicated port every time.

### Added
- Twelve tests covering the configuration this release depends on: the two security pins and their advisory floors, the Node version agreement described above, the ESLint pin, the shape of the audit gate, and Playwright's server isolation. Each was verified by breaking the thing it guards and confirming the suite goes red.

## [0.2.6.0] - 2026-08-05

### Added
- `pnpm run typecheck:fast` type checks the project with TypeScript 7, the native Go port — 0.52s against 2.72s for the same clean run, roughly 5x. TypeScript 7 is installed alongside the existing compiler as `typescript7`, an npm alias, so both are available at once.
- `pnpm run typecheck` runs the TypeScript 6 compiler and is the portable gate CI uses. It replaces the bare `tsc` invocation that CI called before.

### Changed
- `typescript` deliberately stays on 6.x. TypeScript 7 ships no JavaScript compiler API — `require("typescript")` resolves to a version stub — and no tsserver, so `@typescript-eslint/typescript-estree` crashes at module load reading `ts.ModuleKind.CommonJs` and `pnpm lint` exits 2 before linting a single file. No typescript-eslint release supports TypeScript 7 yet; the current stable and canary both cap their peer range below 6.1. Scoping a TypeScript 6 copy to just the ESLint chain via `pnpm.packageExtensions` does not work either — peer resolution still hands that subtree the root compiler. Next.js 16.2.12 does support TypeScript 7, but only behind `experimental.useTypeScriptCli`, which is not enough on its own while linting is dead.
- CI type checks with `pnpm run typecheck` instead of `pnpm exec tsc --noEmit`. Installing a second compiler under an alias also installs its `tsc` bin, and the alias wins `node_modules/.bin/tsc` — so a bare `tsc` anywhere in this repo silently runs 7.x rather than 6.x, with no error. Both scripts invoke a compiler by explicit path for that reason, and `test/typescript-toolchain.test.ts` fails loudly if a bare `tsc` is ever reintroduced or either version drifts.

### Fixed
- The failing contact form E2E test from 0.2.5.0 now passes. It asserted the server-side "Name must be at least 2 characters." message, which a real browser can never reach: `minLength={2}` on the name input means native constraint validation blocks submission and the server action never runs. The test now asserts the behavior that actually occurs — that the browser fires `invalid` on the name field and the form's `submit` event never fires — both tied causally to the click. Product behavior is unchanged; only the assertion was wrong. Whether a short name should also surface a visible inline message, rather than relying on the browser's native tooltip, is still an open design question.
- `package.json` and the `VERSION` file agree again. 0.2.5.0 moved `VERSION` to 0.2.5.0 but left `package.json` at 0.2.4.0, so the two release markers had been out of step since that merge. Nothing reads either value at runtime, so no behavior changed.

## [0.2.5.0] - 2026-08-05

### Changed
- All seven open Dependabot pull requests resolved in one consolidated upgrade. CI had verified each of them individually against `main`, but no job ever built the combination they would produce once merged in sequence — so the set was installed, typechecked, unit-tested, built, and run through Playwright together before landing.
- Production dependencies: `next` 16.2.11 → 16.2.12, `react` / `react-dom` 19.2.4 → 19.2.8, `@sentry/nextjs` 10.49.0 → 10.69.0, `three` 0.183.2 → 0.185.1, `motion` 12.38.0 → 12.43.0, `resend` 6.12.2 → 6.18.1, `@react-three/fiber` 9.6.0 → 9.7.0, `@upstash/redis` 1.37.0 → 1.38.1, `@next/third-parties` 16.2.4 → 16.2.12, `zustand` 5.0.12 → 5.0.14.
- Development dependencies: `vite` 7.3.6 → 8.2.0, `jsdom` 26.1.0 → 30.0.1, `@testing-library/jest-dom` 6.9.1 → 7.0.0, `@playwright/test` 1.59.1 → 1.62.1, `tailwindcss` / `@tailwindcss/postcss` 4.2.4 → 4.3.3, `eslint-config-next` 16.2.3 → 16.2.12, `vitest` 4.1.0 → 4.1.10, `happy-dom` 20.9.0 → 20.11.1.
- `@types/node` taken to ^24.13.3 rather than the ^26.1.2 Dependabot proposed. The runtime is pinned to 24.11 by `.nvmrc`, which is what both CI and Vercel build against; typing against Node 26 would let code compile against APIs that do not exist at runtime. The type major is kept in step with the runtime major deliberately.
- `@types/three` bumped 0.183.1 → 0.185.4 alongside `three` itself. Dependabot moved the runtime package but not its types, which drift together — the two were left one minor apart on `main`.
- `@testing-library/dom` added as an explicit dev dependency. `@testing-library/jest-dom` 7.0.0 promotes it to a required peer, and relying on it arriving transitively through `@testing-library/react` leaves resolution to chance.

### Fixed
- `vitest.config.ts` renamed to `vitest.config.mts`. Vite 8 warns that ESM syntax in a file loaded as CommonJS is unsupported by `configLoader: 'native'`, which becomes the default in a future major. The explicit ESM extension resolves it now rather than at the next breaking upgrade.
- `/test-results` and `/playwright-report` added to `.gitignore`. Playwright writes both on every local run and neither was ignored, so failure artifacts showed up as untracked files.

### For contributors
- PR #30 (vitest 4.0.18 → 4.1.0) was closed rather than merged. `main` reached 4.1.0 in 0.2.4.0, so the pull request proposed a version already shipped; it had been conflicting since.
- `test/e2e/contact-form.spec.ts` has one failing test, and it is not a regression from these upgrades. "contact form shows validation error for short name" asserts the server-side message from `lib/actions.ts`, but the name input carries `minLength={2}`, so the browser's native constraint validation blocks submission and the server action never runs. The `minLength` attribute has been present since the initial commit (#1) while the test arrived later in #22 — it has never been able to pass. E2E does not run in CI, which is why it went unnoticed. Left failing rather than papered over, since the fix is a product decision about whether validation should be enforced client-side, server-side, or both.
- The `pnpm lint` step remains non-blocking. The same 12 pre-existing `react-hooks` / react-compiler errors on `main` are still present and unchanged by this upgrade.

## [0.2.4.0] - 2026-08-05

### Security
- All 36 open Dependabot alerts closed — 2 critical, 20 high, 12 moderate, 2 low, across 12 packages. `pnpm audit` now reports no known vulnerabilities.
- `next` upgraded 16.2.6 → 16.2.11 — closes 10 alerts: Middleware/Proxy bypass in App Router with Turbopack and a single locale (GHSA-mgqv-mfjc-4hpr), three SSRF classes (rewrites with attacker-controlled destination hostname, Server Actions on custom servers, internal Server Function endpoint disclosure), cache confusion on requests with bodies including invalid UTF-8 sequences, and DoS in both Server Actions and the SVG path of the Image Optimization API.
- `vitest` upgraded 4.0.18 → 4.1.0 — closes a critical advisory where an exposed Vitest UI server allows arbitrary file read and execution.
- `vite` pinned as a direct dev dependency at ^7.3.6 — closes a `server.fs.deny` bypass on Windows alternate paths and NTLMv2 hash disclosure via UNC path handling in launch-editor. A `pnpm.overrides` entry alone would not move it off 7.3.3.
- Transitive dependencies with no direct upgrade path forced via `pnpm.overrides`: `@babel/core`, `@opentelemetry/core`, `brace-expansion` (both the 1.x and 5.x lines needed separate range selectors), `esbuild`, `fast-uri`, `js-yaml`, `postcss`, `sharp`, `uuid`, and `ws`. The `ws` advisories were found by `pnpm audit` and had no Dependabot alert filed yet.

### Fixed
- Dependabot version updates were silently disabled and had never run. `.github/dependabot.yml` declared `package-ecosystem: "pnpm"`, which is not a value GitHub recognizes — npm, yarn, and pnpm all use `"npm"`, and the package manager is inferred from the lockfile. An invalid value makes the whole file fail to parse, with no error surfaced anywhere. Only security updates were getting through, because those do not read the config file.
- Security advisories no longer queue behind one another. Dependabot keeps a single open pull request per group, so PR #30 (vitest, opened 2026-06-12) blocked every advisory filed after it for two months. Security updates are now split into separate production and development groups, so a stuck dev-dependency PR cannot hold back a production patch.

### Added
- Continuous integration. The repository previously had no CI at all. Every pull request now runs `pnpm install --frozen-lockfile`, typecheck, the unit suite, and a production build, matching how Vercel builds.
- Dependabot security patches are approved and squash-merged automatically once CI passes, so advisories stop waiting on a human. Scope is deliberately narrow: security groups only, patch and minor only. Major security bumps get a `needs-review` label and a comment instead of a merge.

### For contributors
- This project is pnpm-only, and `CLAUDE.md` now says so explicitly. Security pins for transitive dependencies live in `pnpm.overrides`, which npm ignores entirely — it only reads a top-level `overrides` key. Running `npm install` here resolves `postcss` to 8.4.31 and `sharp` to 0.34.5, both with open advisories. `conductor.json` and the Playwright web server command were still invoking npm and now use pnpm.
- New `test/dependabot-config.test.ts` (15 tests) locks down both the Dependabot config and the CI workflow. Both root causes of this incident were silent failures that surfaced no error, so a test is the only thing that catches a recurrence. Every assertion is mutation-verified.
- Auto-merge waits on the exact commit CI tested (`gh pr merge --match-head-commit`). Dependabot force-pushes rebases onto its own branches, so without it the verify job could pass on one commit while the squash landed another.
- Every GitHub Action is pinned to a full commit SHA rather than a mutable tag, since the auto-merge job runs with `contents: write` and no human in the loop. Dependabot keeps the SHAs current.

## [0.2.3.0] - 2026-06-11

### Changed
- Desktop nav links and the "Let's Talk" CTA now have a 44 px minimum touch target — taps land correctly without mis-firing adjacent links
- First image on the /work case study list is preloaded, improving Largest Contentful Paint on that page
- Placeholder typography card shown for case studies that don't yet have a screenshot asset

### Fixed
- `--text-muted` color token corrected to #808080 (was #737373, which failed WCAG AA contrast on the dark background)
- Contact form success and error messages are now announced to screen readers (`role="status"` / `role="alert"`)
- Mobile nav overlay now closes on Escape and prevents background page scroll while open; scroll state is restored correctly when the overlay closes
- Copy ellipsis changed from three periods to the proper `…` character throughout

### For contributors
- Timeout reference in contact form is now properly cancelled on component unmount (prevents state updates on unmounted components)
- Honeypot E2E test updated: confirms no success message appears when the honeypot field is filled (HTML5 validation correctly prevents the form from submitting)

## [0.2.2.1] - 2026-05-14

### Security
- `next` upgraded 16.2.3 → 16.2.6 — closes 13 Dependabot alerts: 7 high (Middleware/Proxy bypass — GHSA-26hh-7cqf-hhc6, -267c-6grr-h53f, -492v-c6pp-mqqv, -36qx-fr4f-26g5; SSRF via WebSocket upgrades — GHSA-c4j6-fc7j-m34r; DoS in Cache Components / Server Components — GHSA-mg66-mrh9-m8jx, -8h8q-6873-q5fj), 4 medium (XSS / DoS / cache poisoning — GHSA-ffhc-5mcf-pf4q, -gx5p-jg67-6x7h, -h64f-5h5j-jqjh, -wfc6-r584-vfw7), 2 low (cache poisoning — GHSA-3g8h-86w9-wvmq, -vfv6-92ff-j949)
- `postcss` forced ≥ 8.5.10 across the dependency tree via `pnpm.overrides` — closes GHSA-qx2v-qp2m-jg93 (XSS via unescaped `</style>` in CSS Stringify Output). Next 16.2.6 still hard-pins `postcss@8.4.31`; the override resolves it to `postcss@8.5.14`.

### For contributors
- Stale `package-lock.json` removed; `pnpm-lock.yaml` is the sole lockfile. `.github/dependabot.yml` already declared `package-ecosystem: "pnpm"`, but the unmanaged npm lockfile was generating fictional `postcss@8.5.9` alerts that didn't match the actual pnpm install. `package-lock.json` and `yarn.lock` added to `.gitignore` so they don't regenerate.
- `CLAUDE.md` GBrain Search Guidance section refreshed by `/sync-gbrain` — explains the new `.gbrain-source` worktree-pin convention (sibling Conductor worktrees each get their own scoped code index) and points to `gbrain autopilot --install` for background refresh.

## [0.2.2.0] - 2026-05-12

### For contributors
- Dead `@vitejs/plugin-react` devDependency removed — it was never imported by `vitest.config.ts` or any source file
- `vitest` upgraded 3.2.4 → 4.0.18 (exact pin — `^` removed to prevent Dependabot from auto-upgrading to 4.1.x, which requires Vite ≥6)
- `typescript` upgraded 5.9.3 → 6.0.3
- Test mock fixed for Vitest 4: `Resend` constructor mock converted from arrow function to `function` keyword (Vitest 4 tightened constructor semantics); duplicate `vi.mock("resend")` removed from test body (was being hoisted and overriding the top-level fix)
- `IntersectionObserver` mock in `test/timeline.test.tsx` updated with `readonly scrollMargin = ""` to satisfy TypeScript 6's updated DOM interface
- ESLint 10 upgrade deferred: `eslint-plugin-react@7.x` (transitive via `eslint-config-next@16.2.3`) uses `context.getFilename()` removed in ESLint 10; blocked until `eslint-config-next` ships a compatible version

## [0.2.1.0] - 2026-05-12

### Changed
- Reactive `usePrefersReducedMotion` and `useMediaQuery` hooks replace stale `useMemo` snapshots — 3D scene animations now respond to system preference and viewport changes without a page reload
- `AtlasCard` navigation rewired: `setTimeout`-based `completeMorph` replaced with a `morphRunning` watcher and `navigatedRef` double-navigation guard, eliminating spurious double-pushes on rapid clicks
- `onMorphComplete` callback threaded through `SceneRouter` conditionally — passed only when `morphRunning` is true, so direct-URL loads no longer fire stray morph timers
- `SceneSync` renders an sr-only DOM sentinel (`data-testid="current-scene"`) enabling WebGL-free E2E test assertions on active scene state
- All five case study scenes accept `accent` and `onMorphComplete` props; accent colors extracted from constants instead of hardcoded strings

### Added
- `lib/hooks.ts` — `usePrefersReducedMotion` and `useMediaQuery` as standalone, reusable hooks
- Playwright E2E foundation: `playwright.config.ts`, `test:e2e` script, 6 specs covering contact form honeypot/validation/happy-path and scene-wiring sentinel assertions
- `TEST_EMAIL_ENABLED` env guard in `lib/actions.ts` — prevents Resend API calls in test environments; `playwright.config.ts` passes the flag to the dev server automatically
- 15 new unit tests: hooks (9), AtlasCard navigation including double-nav guard (5), updated scene-sync sentinel assertion (1)

### For contributors
- `package.json` name corrected from `temp-scaffold` to `thehashrocket-com`
- Dead `experimental: {}` block removed from `next.config.ts` (`componentCache` is not a real Next.js 16 option)
- `jsdom` pinned to `^26` in devDependencies — v27 introduced an ESM-only transitive dependency (`@exodus/bytes`) that breaks the vitest CJS environment
- TS2352 double-cast fix in `test/case-studies.test.ts` (`as unknown as Record<string, unknown>`)

## [0.2.0.0] - 2026-04-22

### Added
- OpenGraph images on all six pages (`/`, `/work`, `/about`, `/contact`, `/work/[slug]`, `/locations`) using `next/og` — each generates a 1200×630 PNG with the site's Space Grotesk/Inter type system
- JSON-LD structured data across the site: `PersonJsonLd` and `WebSiteJsonLd` in the root layout, `BreadcrumbListJsonLd` on case study pages, `LocationJsonLd` and `FAQJsonLd` on location pages
- `generateMetadata` on the location page for per-city `og:title`, `og:description`, and canonical URL
- `openGraph.url` on home, work, about, contact, and location pages
- Location slugs added to the sitemap with `priority: 0.8`
- Font-loading utility (`lib/og-fonts.ts`) with Promise-based cache and retry-on-failure semantics
- OG image template component (`lib/og-image.tsx`) shared across all routes
- 5 new test files covering JSON-LD rendering, metadata exports, sitemap structure, and location page metadata generation — 98 tests total

### Fixed
- Import ordering in `app/page.tsx`
- `openGraph.url` added to location `generateMetadata` for consistency with other pages

## [0.1.5.1] - 2026-04-21

### Added
- Case study images on the /work page for Pharma WMS, Nonprofit Matching, and Grant Discovery — replacing the colored placeholder blocks

## [0.1.5.0] - 2026-04-21

### Added
- 3D canvas scenes for all three non-pharma case studies: graph nodes for Nonprofit Matching, particle clusters for Grant Discovery, pipeline flow for Print Portal
- `NonprofitScene` — progressive graph edge reveal driven by scroll progress (blue accent, 15 nodes, 27 edges)
- `GrantScene` — 100 particles scatter to 5 clusters via eased lerp as scroll increases (amber accent, GPU-efficient with `needsUpdate` only on progress change)
- `PrintPortalScene` — 4 job quads flowing through Prepress → Press → Bindery → Shipping stations with 0.25 phase offsets (cyan accent)
- `prefers-reduced-motion` guard in all five scenes (HeroScene, PharmaScene, and all three new scenes)
- Mobile freeze in all three new scenes — geometry visible, no animation on viewports < 768px

### Fixed
- `HeroScene` used `<mesh>` as a group container for orbiting particles — changed to `<group>` (correct R3F primitive)
- `GrantScene` stale `prevProgress` ref now resets to -1 on deactivation, preventing frozen particles on re-entry at the same scroll position

## [0.1.4.1] - 2026-04-14

### Changed
- Switched Vercel Analytics import from `@vercel/analytics/react` to `@vercel/analytics/next` for automatic Next.js route change tracking

## [0.1.4.0] - 2026-04-13

### Fixed
- WebGL context crash on devices without a GPU (bots, crawlers, headless browsers, old hardware) — `isWebGLSupported()` now caches its result and gates Canvas mounting
- Hydration mismatch in SceneCanvas — WebGL detection deferred to `useEffect` so server and client render the same fallback initially

## [0.1.3.0] - 2026-04-13

### Added
- Career timeline on the About page with progressive disclosure (expanded/compact/condensed tiers), scroll-reveal animations, and responsive mobile layout
- Career data layer (`lib/experience.ts`) with typed entries, skills taxonomy, and domain tags
- Stack & Domains section on the homepage showing tech tags and domain expertise
- Local experience blocks on geo landing pages (Sacramento, Stockton, Modesto) connecting career history to regional credibility
- Data-driven Core Stack and Domains lists on the About page, replacing hardcoded content
- Full test coverage for career data validation and Timeline component rendering

### Changed
- Updated experience claim from "25 years" to "14 years" across all 11 files (layout metadata, JSON-LD, hero, about, footer, geo pages, docs)
- Rewrote About page bio paragraphs with specific domain references from career history
- Work page now imports case study data from `lib/case-studies.ts` instead of duplicating it inline

### Fixed
- Timeline tier logic now handles small entry lists correctly (4 or fewer entries all get full detail)
- Animation delay capped at 400ms to prevent long waits with many entries
- Mobile responsive behavior wired up via `useIsMobile` hook (was previously hardcoded to desktop)

## [0.1.2.2] - 2026-04-13

### Added
- Google Analytics (gtag.js) via `@next/third-parties/google`, gated behind `NEXT_PUBLIC_GA_MEASUREMENT_ID` env var so dev/preview environments stay clean

### Fixed
- FAQ accordion tests updated to match native `details/summary` implementation (pre-existing test breakage from v0.1.2.0)

## [0.1.2.1] - 2026-04-12

### Fixed
- Contact form now correctly detects Resend API failures instead of silently reporting success
- Added error logging for both Resend API errors and unexpected exceptions
- Resend client is now a lazy singleton, avoiding unnecessary instantiation on every request
- Test mocks updated to match the actual Resend SDK `{ data, error }` response shape

## [0.1.2.0] - 2026-04-11

### Changed
- FAQ sections on geo landing pages now use native `<details>/<summary>` accordion instead of static Q&A display — click or keyboard (Enter/Space) to expand/collapse each question
- Restored `<h3>` heading semantics inside accordion summaries for screen readers and SEO document outline
- Added `aria-hidden` on accordion indicator icon to clean up screen reader announcements
- Cross-browser marker suppression for Firefox compatibility

## [0.1.1.0] - 2026-04-11

### Added
- Geo-targeted landing pages for Sacramento, Stockton, and Modesto with city-specific hero copy, industry framing, and local economic context
- Hub page at /locations with staggered layout linking to all 3 cities
- ProfessionalService and FAQPage JSON-LD structured data on each geo page
- Dynamic OG images per city using next/og with committed font files
- Sitemap entries for /locations hub and all geo pages
- Contact form source attribution from geo pages (query param tracks which city page referred the lead)
- "Locations" link in main navigation
- Case study data extracted to shared lib/case-studies.ts (DRY, used by homepage, work pages, and geo pages)
- Per-city case study connectors tying projects to local context
- Trust proof strip in geo page hero (25+ YRS, $10K+, industries, 1:1 direct)
- Breadcrumb navigation on each geo page
- Nearby locations footer linking to sibling cities
- Internal linking from /work/[slug] case study pages to geo pages
- @vercel/analytics integration for page-level tracking
- "Book a scoping call" CTA (Cal.com) alongside contact form CTA
- 3 new test files (20 tests) covering location data, case study data, and geo page integration

## [0.1.0.2] - 2026-04-10

### Added
- Conductor workspace configuration (`conductor.json`) with setup, run, and archive scripts for automated dev environment management

## [0.1.0.1] - 2026-04-10

### Added
- AI agent documentation: `docs/ARCHITECTURE.md` (system architecture, component tree, data flow) and `docs/DOMAIN.md` (business context, brand identity)
- CLAUDE.md enriched with Architecture & Context, Testing, and Conventions sections

### Changed
- Moved `DESIGN.md` to `docs/DESIGN.md` (preserves git history via `git mv`)
- Updated all DESIGN.md references in CLAUDE.md, `app/page.tsx`, and `app/work/page.tsx`

## [0.1.0.0] - 2026-04-10

### Added
- Creative portfolio site with Next.js 16, React 19, and React Three Fiber v9
- Interactive 3D hero scene with wireframe icosahedron and orbiting particles
- Systems atlas homepage with problem-framed case study cards and morph navigation
- Three case study pages (pharma WMS, nonprofit matching, grant discovery) with scroll-driven narratives
- Contact form with Server Actions, honeypot spam protection, and Upstash rate limiting (fail-open)
- Responsive navigation with mobile hamburger menu
- SceneProvider architecture: persistent R3F canvas with lazy-loading and static fallback
- WebGL progressive enhancement with Error Boundary fallback
- JSON-LD structured data (Person + WebSite schemas)
- SEO metadata, robots.txt, and sitemap generation
- Design system with dark theme, WCAG AA contrast-verified color tokens
- Vitest test suite: 16 tests covering contact form, scene store, and WebGL detection
