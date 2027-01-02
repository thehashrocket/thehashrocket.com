// Page copy for the offer pages. Numbers come from lib/offers.ts; this file
// never types a price (test/claims.test.ts scans it). Keep client components
// on lib/offers.ts so this copy stays out of client bundles.
import type { FAQ } from "@/lib/locations";
import {
  BUILD_FREE_FIX_DAYS,
  BUILD_PRICE_FLOOR,
  CARE_BOTH_PLATFORMS_TEXT,
  CARE_PLAN_HOURS,
  CARE_PLAN_MAX,
  CARE_PLAN_MAX_HOURS,
  CARE_PLAN_MAX_ITEMS,
  CARE_PLAN_MIN,
  RESCUE_FREE_FIX_DAYS,
  REVIEW_CREDIT_DAYS,
  REVIEW_CREDIT_TEXT,
  REVIEW_MAX_INTEGRATIONS,
  REVIEW_PRICE,
  REVIEW_TURNAROUND,
  SPRINT_MAX_SYSTEMS,
  SPRINT_NEVER_PASSES_TEXT,
  SPRINT_PRICE_MAX,
  SPRINT_PRICE_MIN,
  SPRINT_WEEKS,
  formatReviewPrice,
  formatSingleCarePrice,
  formatSprintPrice,
  formatUsd,
} from "@/lib/offers";
import { OFFICE_HOURS } from "@/lib/site";

// --- AI-built app review ------------------------------------------------------

export const scannerQuestions = [
  "Can the business depend on this app day to day?",
  "What breaks first as more people use it?",
  "Who owns the data, and is anything backing it up?",
  "Could another engineer pick it up and maintain it?",
  "Should you fix it, rebuild it, or replace it with off-the-shelf software?",
];

export const reviewChecks = [
  "Secrets in the source code and the repository history",
  "Sign-in, permissions, and who can reach what",
  "How customer and business data is stored and handled",
  "Dependencies and how out of date they are",
  "Backups, deploys, and what happens when something fails",
];

export const reviewDeliverables = [
  "A written report in plain language that you keep",
  "Fixes in priority order, with what each one protects",
  "A call to walk through the findings together",
  "When fixing is the right call, a fixed quote to fix the top items",
];

export const reviewIsNot = [
  "It isn't a penetration test. I review the code and configuration; I don't attack the running system.",
  "It isn't the fixes. You get the list and, if you want it, a quote. The work itself is separate.",
];

export const reviewSteps = [
  "Book a call or send a message. We confirm the app fits the scope below.",
  "You grant read access and we do a 30-minute walkthrough of how the app is used.",
  `You get the report within ${REVIEW_TURNAROUND}, then we go through it on a call.`,
];

export const reviewScope = [
  `One codebase, one production deployment, one database, a single tenant, and up to ${REVIEW_MAX_INTEGRATIONS} third-party integrations. Anything larger gets a quote instead.`,
  "What I need from you: read access to the repository, read access to the hosting console, and a 30-minute walkthrough.",
  // Both owner-confirmed, 2026-12-31. The sample report says a client's report is private too.
  "Your report is private, and my access to your code and hosting ends when the work does.",
  "The turnaround starts on the agreed start date, once access works and the walkthrough is done. Incomplete access delays the start.",
  "You pay half the fee to start and half when I deliver the report.",
  "Anything urgent, like a live exposed secret or open admin access, is reported the same day I find it.",
  "Anything the access doesn't reach is listed in the report as not verified.",
];

export const reviewFaqs: FAQ[] = [
  {
    question: "Does it matter which AI tool built the app?",
    answer:
      "No. Lovable, Bolt, Replit, Cursor, ChatGPT, or a contractor who leaned on one of them: the review looks at what was built, not how. Apps you inherited from someone else qualify too.",
  },
  {
    question: "Is this a security audit or a penetration test?",
    answer:
      "It's a code and configuration review. Automated scanning is included, but the value is a senior engineer reading the code and telling you what matters. It doesn't replace a penetration test if your industry requires one.",
  },
  {
    question: "When do I pay for the review?",
    answer: `Half to start, and half when I deliver the report: ${formatUsd(REVIEW_PRICE / 2)} each time. If you go on to a fix, a rebuild or an automation sprint, both halves count toward the credit.`,
  },
  {
    question: "What happens after the review?",
    answer: `You keep the report whatever you decide. If fixing is the right call, I give you a fixed quote for the top items. ${REVIEW_CREDIT_TEXT}`,
  },
  {
    question: "Do I still need a paid discovery?",
    answer:
      "Not for this app. For a single AI-built app, the review takes the place of discovery: it's the written plan you'd otherwise pay for.",
  },
];

// --- Automation sprint ----------------------------------------------------------

export interface SprintExample {
  title: string;
  body: string;
  /** Case study that backs the example. */
  proofSlug: string;
}

/** Only examples a case study backs (claims rule). */
export const sprintExamples: SprintExample[] = [
  {
    title: "Quote to invoice",
    body: "A job moves from quote to invoice without anyone retyping it, and the invoice goes out as a PDF.",
    proofSlug: "print-portal",
  },
  {
    title: "QuickBooks sync",
    body: "Jobs, customers and invoices sync with QuickBooks both ways, so nobody re-keys invoices by hand.",
    proofSlug: "print-portal",
  },
  {
    // From startWithAiInboxStory (lib/start-with-ai.ts) and the VolunteerReady study: keep the facts the same. His own
    // product, never a client's, and in the past tense, as there.
    title: "Sorting an inbox with AI",
    body: "Replies to my own product's outreach emails weren't reaching my inbox. AI read everything that came in, twice a day, skipped the junk and sent me the real ones with a note on what each one needed. No reply went out until I approved it.",
    proofSlug: "volunteerready",
  },
  {
    title: "An automation that broke",
    body: "An automation the business relies on stopped working reliably. I work out what it does, then repair it.",
    proofSlug: "automation-rescue",
  },
];

/** Three pages about one kind of sprint each, linked from the homepage's sprint card and the sprint page. */
export const sprintStartingPoints: { href: string; label: string; note?: string }[] = [
  { href: "/quickbooks-integration", label: "Orders and invoices someone retypes into QuickBooks" },
  {
    href: "/spreadsheet-replacement",
    label: "The spreadsheet only one person understands",
    // The sprint price doesn't buy a replacement: spreadsheetPaths (lib/spreadsheet-replacement.ts) says the same.
    note: `A sprint automates around it, so nobody copies data in or out by hand. Replacing it with a full system is quoted after a call, and larger builds start at ${formatUsd(BUILD_PRICE_FLOOR)}.`,
  },
  {
    href: "/print-shops",
    label: "Paper job tickets in a print shop",
    // Same reason as the spreadsheet: /print-shops only offers the sprint for connecting two tools a shop already runs.
    note: `A sprint can connect two tools you already run, so nobody retypes the same job between them. A full portal that replaces the tickets is a larger build, and those start at ${formatUsd(BUILD_PRICE_FLOOR)}.`,
  },
];

export const sprintTooBig = "Bigger than one sprint? I'll tell you on the call and quote it separately.";

// The customer-information half of the scope step is the same promise as that answer on /start-with-ai: change them together.
export const sprintSteps = [
  "A 20-minute call about the process that's costing you the most time.",
  "A one-page scope: the one process, the systems it touches, a fixed price, and one success metric we both sign. If the job uses AI, the scope also settles your customers' information before anything gets connected: which data the job needs, where it goes and what stays out.",
  "The build.",
  "Handoff: we check the result against the success metric together. The second half of the price is due the day it passes.",
  "For the first two weeks after handoff it runs next to the old way, and the person who owns the process compares the two before the old way goes away.",
];

/**
 * A made-up scope for the sprint page, so a buyer can see what they'd sign (buyer review, 2027-01-01). Always labeled as an
 * example, never a client's job or a result. Its metric has to be one both sides can check on handoff day, because the
 * second payment waits for it. Its terms repeat sprintTerms and sprintSteps: change them together.
 */
export const sampleScopeIntro =
  "I made this job up to show you what you'd be signing. It isn't a client's project. The success metric is something we can check together on handoff day, because the second half of the price waits for it.";

export const sampleScope: { label: string; body: string }[] = [
  {
    label: "The one process",
    body: "Orders from the website get typed into QuickBooks by hand. After the sprint, they go in on their own. An order with something missing goes to a person instead of being guessed at.",
  },
  {
    label: "Systems it touches",
    body: "Two: the website's order form and QuickBooks Online.",
  },
  {
    label: "Success metric",
    body: "On handoff day, 20 complete orders that nobody has typed in yet go through it. All 20 show up in QuickBooks once, with the right customer, items and total.",
  },
  {
    label: "Not included",
    body: "Refunds, and cleaning up old orders or duplicate customers already in QuickBooks. Those would be quoted separately.",
  },
  {
    label: "Needed from you",
    body: "Access to both systems on the start date, and the person who types in the orders today to answer questions.",
  },
  {
    label: "AI and customer data",
    body: "This job doesn't need AI. If yours does, this part says which data it needs, where it goes and what stays out.",
  },
  {
    label: "Time",
    body: `${SPRINT_WEEKS} weeks, starting when we've both signed and access works.`,
  },
  {
    label: "Price",
    body: `One fixed amount in the ${formatSprintPrice()} range, written here before you sign. Half to start, and half on the day all 20 orders pass. ${SPRINT_NEVER_PASSES_TEXT}`,
  },
  {
    label: "After handoff",
    body: "For 14 days it runs next to the old way, and anything that misses the success metric is fixed at no charge.",
  },
];

export const sprintPrerequisites = [
  "Access to every system the process touches, ready on the start date.",
  "One person on your side who owns the process and can answer questions within a day or two.",
];

// The two weeks next to the old way and the 14 days of free fixes are one window, both starting at
// handoff. /quickbooks-integration, /start-with-ai and the first post promise the same two weeks.
// The second half is due when the result passes, not just at go-live (owner decision, 2026-12-31). A review, a rescue fix
// and a build have their own payment terms.
export const sprintTerms = [
  "The clock starts when the one-page scope is signed and access works.",
  "You pay half the price to start and half on the day the result passes the success metric. We check that on handoff day, the day it goes live. If it misses, the second half waits until it passes.",
  SPRINT_NEVER_PASSES_TEXT,
  "Third-party subscriptions are yours and billed to you directly.",
  "If the process changes mid-sprint, the change gets its own scope. Nothing expands quietly.",
  "Cleaning up data beyond what the process needs is quoted separately.",
  "If I'm waiting on your side for more than 5 business days, the clock pauses.",
  "For 14 days after handoff, the same two weeks it runs next to the old way, anything that misses the success metric is fixed at no charge. Anything else is a change.",
];

export const sprintExclusion =
  "Anything outside the one process is quoted separately as a new scope. Upkeep after handoff is the care plan, below.";

export const sprintFaqs: FAQ[] = [
  {
    question: "What moves a sprint from the low end of the range to the high end?",
    answer: `Mostly how many systems the process touches (up to ${SPRINT_MAX_SYSTEMS}), how clean the data is, and how many exceptions the process has. The price is fixed in the one-page scope before work starts: ${formatUsd(SPRINT_PRICE_MIN)} at the simple end, ${formatUsd(SPRINT_PRICE_MAX)} at the top.`,
  },
  {
    question: "When do I pay for a sprint?",
    answer: `Half to start, and half on the day the result passes the success metric in your scope. We check that together on handoff day, the day it goes live. If it misses, the second half waits until it passes. ${SPRINT_NEVER_PASSES_TEXT} The price is fixed in the one-page scope, so you know both amounts before work starts. The 14 days of free fixes still apply after you've paid the second half.`,
  },
  {
    question: "Who owns the code and the logins, and what if you're away?",
    answer:
      "You own the code. The accounts it runs on are in your name, billed to you directly, and you keep the main login. If I'm away, or you'd rather work with someone else later, any developer can pick it up.",
  },
  {
    question: "Do I need custom automation at all?",
    answer:
      "Often not. Sometimes a feature in software you already pay for does the job, and I'll tell you so on the first call. Sometimes a small integration between tools you already use is enough. A custom build makes sense when neither of those fits how your business actually works.",
  },
  {
    question: "What if the process is bigger than one sprint?",
    answer:
      "Then the scope call says so and you get a quote for the larger build instead. The sprint is for one process with a clear finish line.",
  },
];

// --- Care plan -----------------------------------------------------------------
// The coverage rows are service promises. The owner confirmed all but "Bad or missing data" on 2026-11-15 (#89); that row
// came from the 2026-12-23 buyer review and has covered automations he fixed since 2026-12-26 (owner decision). Changing one is an owner decision.
// Routine and security updates are part of the base price and never use the included hours (#89, 2026-11-15).

export interface CareCoverage {
  title: string;
  body: string;
  /** A smaller second line, such as the reply window. */
  note?: string;
}

/** Office hours for the reply promise and its one exception, shared by the two coverage rows that promise to get back to you. */
export const careReplyWindow =
  `${OFFICE_HOURS}. After hours, you hear from me the next business morning. The exception is a planned day off, and I tell you about those ahead of time.`;

export const careCoverage: CareCoverage[] = [
  {
    title: "Monitoring",
    body: "I check your sites and services every 5 minutes. When one goes down, the alert comes to me, not you.",
  },
  {
    title: "Bad or missing data",
    body: "An automation can run on time and still get it wrong. For one I built or fixed, monitoring also runs checks we agree on before coverage starts, like whether every order made it across. When a check fails, the alert comes to me and I tell you what it found. The checks catch what we agreed to look for, not every possible mistake.",
    note: careReplyWindow,
  },
  {
    title: "Backups",
    body: "Daily backups, kept for 30 days. Every quarter I restore one to prove it works.",
  },
  {
    title: "Updates",
    body: "Security updates within a week and routine updates monthly, tested first (in staging when your system has one). Updates are included and don't use your hours.",
    note: "For a mobile app, the app store accounts are yours and I handle the releases. The stores review each one and decide when it goes live.",
  },
  {
    title: "Included hours each month",
    body: `${CARE_PLAN_HOURS} hours with one site, app or automation, ${CARE_PLAN_MAX_HOURS} with two or three. For fixes, small changes, questions, or an update that breaks something or needs code changes to apply.`,
  },
  {
    title: "Same-business-day reply when something breaks",
    body: "You tell me what's wrong and I reply the same business day with what I'm doing about it.",
    note: careReplyWindow,
  },
];

/** The two tiers, stated outright so a client with two apps isn't left guessing (#89). */
export const careTiers: { covers: string; price: string; hours: string }[] = [
  { covers: "1 site, app or automation", price: `${formatUsd(CARE_PLAN_MIN)} a month`, hours: `${CARE_PLAN_HOURS} hours included` },
  {
    covers: `2–${CARE_PLAN_MAX_ITEMS} sites, apps or automations`,
    price: `${formatUsd(CARE_PLAN_MAX)} a month`,
    hours: `${CARE_PLAN_MAX_HOURS} hours included`,
  },
  { covers: `More than ${CARE_PLAN_MAX_ITEMS}`, price: "Quoted", hours: "Scoped to what you run" },
];

/** An automation counts as one, whatever it connects (owner decision, 2026-12-27). Systems only move the sprint's own price. */
export const carePriceLine = `An automation counts as one, however many systems it connects, so what one sprint builds is ${formatSingleCarePrice()} a month. A site or app counts as one if it has one production deployment. ${CARE_BOTH_PLATFORMS_TEXT}`;

/** The reply is an acknowledgment and a plan, never a promise the fix lands that day. */
export const careHoursOut =
  "Extra time is quoted before I start it. Routine and security updates never count toward your hours, so they can't use them up before you ask for anything. The same-day reply tells you what's happening and what it will take; it isn't a deadline for the fix.";

/** What it takes before coverage starts, by where the system came from, each with its cost (#89). */
export const careOnboarding: { from: string; detail: string; href?: string; linkLabel?: string }[] = [
  {
    from: "Something I built or fixed (a sprint, a larger build, or the fixes from a review)",
    detail: "No onboarding check. Coverage can start at handoff.",
  },
  {
    from: "An app built with AI",
    detail: `The AI-built app review is the onboarding check: ${formatReviewPrice()}. The fixes it finds are quoted the usual way, and the review fee is credited toward them if you sign their scope within ${REVIEW_CREDIT_DAYS} days of the report.`,
    href: "/ai-app-review",
    linkLabel: "See the app review →",
  },
  {
    from: "Anything else someone else built",
    detail: "An onboarding check, quoted after a 20-minute call. The fixes it finds are quoted separately.",
  },
];

export const careOnboardingRule = "Coverage starts once the check and any fixes it finds are done.";

export const careTerms: { term: string; detail: string }[] = [
  {
    term: "What hours cover",
    detail: "Fixes, small changes, work on anything that breaks, and any update that breaks something or needs code changes to apply.",
  },
  {
    term: "What doesn't use hours",
    detail: "Monitoring, backups, restore checks, and routine and security updates.",
  },
  {
    term: "Quoted separately",
    detail:
      "Major-version upgrades (a framework, PHP or Node major, or a WordPress major that needs a theme rework) and anything bigger than the hours cover.",
  },
  { term: "Unused hours", detail: "Don't roll over to the next month." },
  {
    term: "Free fixes",
    detail: `Fixes in the free period after a sprint (14 days), a larger build (${BUILD_FREE_FIX_DAYS} days) or a rescue fix (${RESCUE_FREE_FIX_DAYS} days) never use care hours.`,
  },
  { term: "Commitment", detail: "Month to month. Cancel with 30 days' notice." },
];

export const careFaqs: FAQ[] = [
  {
    question: "What sets my monthly price?",
    answer: `How many sites, apps and automations you want looked after. One is ${formatUsd(CARE_PLAN_MIN)} a month with ${CARE_PLAN_HOURS} hours included; two or three are ${formatUsd(CARE_PLAN_MAX)} a month with ${CARE_PLAN_MAX_HOURS} hours. ${carePriceLine} More than ${CARE_PLAN_MAX_ITEMS} is quoted. You get the number before you sign.`,
  },
  {
    question: "What if I need more than my included hours in a month?",
    answer:
      "Extra time is quoted before I start it, so nothing shows up on an invoice you didn't agree to. Routine and security updates don't count toward your hours.",
  },
  {
    question: "Who owns the code and the logins, and what if you're away?",
    answer:
      "You own the code, and the care plan doesn't change that. The accounts are in your name, and you keep the main login. I tell you about planned days off ahead of time. If I'm away, or you decide to stop the plan, any developer can pick it up.",
  },
  {
    question: "Do you look after mobile apps?",
    answer: `Yes. ${CARE_BOTH_PLATFORMS_TEXT} That's ${formatUsd(CARE_PLAN_MAX)} a month for the pair, with ${CARE_PLAN_MAX_HOURS} hours included. The app store accounts are yours, and I handle the releases.`,
  },
  {
    question: "Can you look after something someone else built?",
    answer: `Yes. It starts with an onboarding check. For an app built with AI, that's the ${formatReviewPrice()} AI-built app review; for anything else, the check is quoted after a 20-minute call. Fixes the check finds are quoted separately, and coverage starts once the check and those fixes are done.`,
  },
];

// --- Talks ---------------------------------------------------------------------
// The title and takeaways live in lib/talk.ts (a leaf module the tests import).

/** The hero's one line on what attendees leave with. */
export const talkScope = "You leave with one job picked out and a way to check it’s working.";

export const talkFormat = "In person in the Sacramento, Stockton and Modesto areas, or online.";

// --- Local and reachable (#98, #108) -------------------------------------------
// Sits right under each offer hero's price. Kept to one line on a 375px phone so the
// hero fits a 375x560 screen; the three cities stay on talkFormat (test/offers.test.ts).

export const sprintLocalLine = "Central Valley based. In person or remote, and you talk to me.";

/** The review is delivered remotely, so it leads with that; in person is the option. */
export const reviewLocalLine = "Remote, or in person in the Central Valley. You talk to me.";
