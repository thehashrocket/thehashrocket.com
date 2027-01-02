// Every offer number on the site lives here and renders through these
// formatters, so changing an offer is one edit. Page copy lives in
// lib/offer-content.ts. Keep this file free of value imports: client
// components may use it (test/offers.test.ts enforces type-only imports).

/** AI-built app review: flat fee in US dollars. */
export const REVIEW_PRICE = 1500;
/** From the agreed start date to the written report. Down from 3 weeks (owner decision, 2026-12-27). */
export const REVIEW_TURNAROUND = "2 weeks";
/** Reviews taken per month; null hides the line. Revisit with real hours (TODOS.md, 90-day read). */
export const REVIEW_MONTHLY_CAP: number | null = 2;
export const REVIEW_MAX_INTEGRATIONS = 3;
/** The fee is credited toward a fix, rebuild or sprint whose scope is signed within this many days of the report. */
export const REVIEW_CREDIT_DAYS = 30;
/**
 * "small-door": the review sits in the starter ladder beside the sprint.
 * "premium": it leaves the ladder and gets its own line (reviewLineText).
 */
export type ReviewFraming = "small-door" | "premium";
export const REVIEW_FRAMING: ReviewFraming = "small-door";

/** Automation sprint: one process, fixed before work starts. */
export const SPRINT_PRICE_MIN = 3500;
export const SPRINT_PRICE_MAX = 5000;
export const SPRINT_WEEKS = "2–3";
/** Sprints taken per month; null hides the line. Revisit with real hours (TODOS.md, 90-day read). */
export const SPRINT_MONTHLY_CAP: number | null = 1;
export const SPRINT_MAX_SYSTEMS = 3;
/** What a client owes when a sprint's result never passes its success metric (owner decision, 2027-01-02). */
export const SPRINT_NEVER_PASSES_TEXT =
  "If the result never passes, you don't owe the second half, and you keep everything I built. The first half stays paid, for the work done.";

/**
 * Care plan: two tiers by how many sites, apps and automations it covers (#89). One is CARE_PLAN_MIN
 * a month with CARE_PLAN_HOURS; two up to CARE_PLAN_MAX_ITEMS is CARE_PLAN_MAX with CARE_PLAN_MAX_HOURS.
 * An automation counts as one, however many systems it connects (owner decision, 2026-12-27). That is not
 * SPRINT_MAX_SYSTEMS, which counts the systems one sprint may touch. More is quoted. Unused hours don't
 * roll over; routine and security updates never use them.
 */
export const CARE_PLAN_MIN = 300;
export const CARE_PLAN_MAX = 600;
export const CARE_PLAN_HOURS = 2;
export const CARE_PLAN_MAX_HOURS = 3;
export const CARE_PLAN_MAX_ITEMS = 3;
/** Total care-plan clients, not per month; null hides the line. Capacity math: docs/DOMAIN.md. */
export const CARE_PLAN_MAX_CLIENTS: number | null = 5;

/**
 * Whether Jason can take a new sprint, a new app review and a new care-plan client now (yes, owner decision, 2026-12-30).
 * It sets the end of the capacity line on /automation-sprint, /ai-app-review and /care-plan. When any of them fills up,
 * set this to false and all three go back to asking about the next start or opening. No date, so nothing goes stale.
 */
export const HAS_ROOM_FOR_CLIENTS: boolean = true;
export const ROOM_FOR_CLIENTS_TEXT = "I have room for new clients.";

/** The free talk for chambers, SBDCs and business groups, in minutes. */
export const TALK_MINUTES_MIN = 30;
export const TALK_MINUTES_MAX = 45;

/** Larger builds. */
export const BUILD_PRICE_FLOOR = 10000;
/** Goes with the build price wherever the copy offers web and mobile together. How much more is quoted, never published (owner decision, 2026-12-27). */
export const BUILD_BOTH_PLATFORMS_TEXT = "An app for both web and mobile costs more than the starting price.";

/** When a build is paid. The working version is one the client and Jason go through together (owner decision, 2026-12-28). */
export const BUILD_PAYMENT_TEXT =
  "You pay a third to start, a third once we've gone through a working version together, and a third at launch.";
/** Free fixes after a build launches, counted from launch: long enough to include a month-end (owner decision, 2026-12-29). */
export const BUILD_FREE_FIX_DAYS = 30;
export const BUILD_FREE_FIX_TEXT = `For ${BUILD_FREE_FIX_DAYS} days after launch, anything that doesn't match the written plan is fixed at no charge. New features are extra.`;

/** When a rescue fix is paid for (owner decision, 2026-12-29). Not the sprint's term: its second half waits for the result to pass. */
export const RESCUE_FIX_PAYMENT_TEXT = "You pay half to start and half when the fix is live.";
/** How long a rescue fix is covered if the same problem returns, counted from the day it goes live (owner decision, 2026-12-29). */
export const RESCUE_FREE_FIX_DAYS = 14;
export const RESCUE_FREE_FIX_TEXT = `If the same problem comes back within ${RESCUE_FREE_FIX_DAYS} days of the fix going live, I fix it again at no charge.`;

/** How the care plan counts one product on both platforms, so it falls in the second tier (owner decision, 2026-12-28). */
export const CARE_BOTH_PLATFORMS_TEXT = "A web app and its mobile app count as two.";

/** Know Your Way Out's town study (knowyourwayout.com), quoted in the launch post. Not a consulting offer; it lives here so the price guard in test/claims.test.ts still covers it. */
export const KYWO_STUDY_PRICE = 99;

// Fixed locale and currency so server and client render the same string.
const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatUsd(amount: number): string {
  return priceFormat.format(amount);
}

/** "$3,500–$5,000". Throws on an inverted or empty range: a bad constant must break the build, not render. */
export function formatUsdRange(min: number, max: number): string {
  if (!(min < max)) throw new Error(`formatUsdRange: min (${min}) must be below max (${max})`);
  return `${formatUsd(min)}–${formatUsd(max)}`;
}

export function formatReviewPrice(): string {
  return formatUsd(REVIEW_PRICE);
}

export function formatSprintPrice(): string {
  return formatUsdRange(SPRINT_PRICE_MIN, SPRINT_PRICE_MAX);
}

/** "$300–$600", without the "a month": callers say the period in their own words. */
export function formatCarePrice(): string {
  return formatUsdRange(CARE_PLAN_MIN, CARE_PLAN_MAX);
}

/** "$300": the care plan for one site or app with one production deployment, or one automation (so, one sprint). */
export function formatSingleCarePrice(): string {
  return formatUsd(CARE_PLAN_MIN);
}

/** "$300–$600 a month (up to 3 apps or automations)": the range with its limit, for a build that may end up as more than one. */
export function careRangeText(): string {
  return `${formatCarePrice()} a month (up to ${CARE_PLAN_MAX_ITEMS} apps or automations)`;
}

/** Both care tiers in a sentence, for answers about what upkeep costs after a sprint or a build. */
export function careTiersText(): string {
  return `${formatUsd(CARE_PLAN_MIN)} a month for one app or automation, however many systems it connects, or ${formatUsd(CARE_PLAN_MAX)} for 2 or ${CARE_PLAN_MAX_ITEMS}`;
}

/** "2–3": included hours across the two tiers. Throws on an inverted range, like formatUsdRange. */
export function formatCareHours(): string {
  if (!(CARE_PLAN_HOURS < CARE_PLAN_MAX_HOURS)) {
    throw new Error(`formatCareHours: ${CARE_PLAN_HOURS} must be below ${CARE_PLAN_MAX_HOURS}`);
  }
  return `${CARE_PLAN_HOURS}–${CARE_PLAN_MAX_HOURS}`;
}

// Counts from signing, not from the start date: with low monthly caps, a full calendar
// must never cost a client their credit (owner decision on #101). A rebuild counts too (owner decision, 2026-12-30).
export const REVIEW_CREDIT_TEXT = `If you sign a scope for a fix, a rebuild or an automation sprint within ${REVIEW_CREDIT_DAYS} days of the report, the review fee is credited toward it, up to that work's price. The work can start later. Unused credit isn't paid out.`;

/** One rule for every capacity line: an unset or non-positive cap hides it. */
function isShownCap(cap: number | null): cap is number {
  return cap !== null && cap > 0;
}

/** A monthly capacity line ("1 sprint", "2 reviews"), or null when the cap is hidden. Pages pass HAS_ROOM_FOR_CLIENTS. */
export function capLine(cap: number | null, one: string, many: string, hasRoom: boolean): string | null {
  return isShownCap(cap)
    ? `I take ${cap} ${cap === 1 ? one : many} a month. ${hasRoom ? ROOM_FOR_CLIENTS_TEXT : "Ask about the next available start."}`
    : null;
}

/** The care plan's total client cap. Not capLine: that says "a month", which is wrong for a standing cap. */
export function clientCapLine(cap: number | null, hasRoom: boolean): string | null {
  return isShownCap(cap)
    ? `I take on up to ${cap} care-plan ${cap === 1 ? "client" : "clients"}. ${hasRoom ? ROOM_FOR_CLIENTS_TEXT : "Ask about the next opening."}`
    : null;
}

// --- The pricing ladder ------------------------------------------------------

export type LadderOffer = "sprint" | "review" | "build" | "care";

export interface LadderPart {
  /** Which offer this segment names; null for joining text. */
  offer: LadderOffer | null;
  text: string;
  href?: string;
}

/** "a" or "an", by how the formatted price is spoken ("an $8,000", "an $11,000"). */
export function indefiniteArticle(price: string): "a" | "an" {
  // The spoken number starts with its leading digit group: "8"/"80"/"800" (eight…), "11", "18".
  const lead = price.replace(/^\$/, "").split(/[,–]/)[0];
  return lead.startsWith("8") || lead === "11" || lead === "18" ? "an" : "a";
}

/**
 * The ordered pricing sentence as segments, so the homepage can link each offer
 * while metadata and FAQ answers use the plain text. Order by `offer`, never by
 * price string: two offers can share a price.
 */
export function offerLadderParts(framing: ReviewFraming = REVIEW_FRAMING): LadderPart[] {
  const sprint = formatSprintPrice();
  const review = formatReviewPrice();
  const parts: LadderPart[] = [
    { offer: null, text: `Start with ${indefiniteArticle(sprint)} ` },
    { offer: "sprint", text: `${sprint} automation sprint`, href: "/automation-sprint" },
  ];
  if (framing === "small-door") {
    parts.push(
      { offer: null, text: ` or ${indefiniteArticle(review)} ` },
      { offer: "review", text: `${review} AI-built app review`, href: "/ai-app-review" },
    );
  }
  parts.push(
    { offer: null, text: ". " },
    { offer: "build", text: `Larger builds start at ${formatUsd(BUILD_PRICE_FLOOR)}`, href: "/custom-applications" },
    { offer: null, text: ". Keep it running for " },
    { offer: "care", text: `${formatCarePrice()} a month`, href: "/care-plan" },
    { offer: null, text: "." },
  );
  return parts;
}

export function offerLadderText(framing: ReviewFraming = REVIEW_FRAMING): string {
  return offerLadderParts(framing)
    .map((part) => part.text)
    .join("");
}

/** The review's own line under the premium framing; not rendered under small-door. */
export function reviewLineText(): string {
  return `Inherited an app someone built with AI? A fixed-fee review is ${formatReviewPrice()}, with the written report within ${REVIEW_TURNAROUND}.`;
}
