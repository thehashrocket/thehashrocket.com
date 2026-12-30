// Copy for /app-rescue: rescuing a legacy app, or one built with AI, that the business now
// depends on. Every story here is an existing case study (anonymized there already) or the
// published ModelChef sample review, Jason's own app. Don't add a rescue that has no case
// study behind it, and don't add hours, dollars or counts he hasn't supplied.
// test/claims.test.ts bans rescue counts and exclusivity claims on purpose.
import type { FAQ } from "@/lib/locations";
import {
  BUILD_PRICE_FLOOR,
  RESCUE_FIX_PAYMENT_TEXT,
  RESCUE_FREE_FIX_TEXT,
  REVIEW_CREDIT_DAYS,
  REVIEW_CREDIT_TEXT,
  REVIEW_TURNAROUND,
  formatReviewPrice,
  formatSingleCarePrice,
  formatUsd,
} from "@/lib/offers";

export const APP_RESCUE_SOURCE = "app-rescue";

export const appRescueHero = {
  headline: "Your business runs on an app nobody wants to touch.",
  subline:
    "For owners whose developer moved on, or whose app was built with AI by someone who can't explain how it works. I work out what it actually does, tell you plainly whether to fix it, rebuild it or replace it, and then fix what matters first.",
};

/** What a fragile app costs an owner. The pattern, not any one client's numbers. */
export const fragileAppCosts = [
  {
    title: "Every change is a gamble",
    body: "Nobody knows what a fix will break, so small changes wait for months or go out and break something else. You stop asking for improvements because each one feels risky.",
  },
  {
    title: "The person who understood it is gone",
    body: "The developer moved on, the agency stopped answering, or the app was built with AI over a few weekends. Either way, nobody left can say how it works or what it depends on.",
  },
  {
    title: "Risks you can't see",
    body: "Passwords sitting in the code, backups nobody has tested, customer data nobody has checked. None of it shows until the day something goes wrong.",
  },
  {
    title: "The business has outgrown it",
    body: "The feature you need, the integration you want, the second location: all of it waits, because nobody is willing to open the code. So the real work moves into side spreadsheets and inboxes, and updating the app becomes a chore somebody does after hours. The app stays in place while the business quietly runs somewhere else.",
  },
];

export interface RescueStory {
  business: string;
  /** What was wrong and what happened. Keep to what the case study says. */
  body: string;
  /** The case study that tells the full story. */
  caseStudy: string;
}

/** One line each; the case studies carry the detail. Order: fix, audit, fix, rebuild. */
export const rescueStories: RescueStory[] = [
  {
    business: "A recruiting firm",
    body: "Its candidate pipeline ran on automations that had grown piece by piece, and they started misbehaving. I mapped every workflow before touching anything, told the owner early that the job was bigger than the estimate, and the pipeline was working again when I was done.",
    caseStudy: "automation-rescue",
  },
  {
    business: "A group of nonprofit and e-commerce websites",
    body: "82 sites built years earlier on tooling nobody maintained anymore, some on versions of PHP past the end of their support. I kept every site's design and replaced what was underneath, without a rebuild.",
    caseStudy: "wordpress-modernization",
  },
  {
    business: "125 client sites on eight servers",
    body: "Years of growth had left no single view of what ran where. I audited all of it, turned a vague sense of dread into a ranked fix list with estimates, then patched and hardened the servers and shut two down entirely.",
    caseStudy: "fleet-security-audit",
  },
  {
    business: "A print company with nine online stores",
    body: "Nine aging storefronts, each its own codebase and patch schedule. Fixing them in place had stopped being realistic, so I recommended a rebuild, and all nine now run on one platform. Sometimes the honest answer is to start over.",
    caseStudy: "storefront-consolidation",
  },
];

export const rescueSteps = [
  "I map it before I touch it: what the app does, where it runs, what it connects to, and who holds the keys to each account.",
  `You get a written report in plain language: what's risky, what to fix first, and whether to fix, rebuild or replace it. For a single app, that's the review: a flat ${formatReviewPrice()}, with the report within ${REVIEW_TURNAROUND}. Larger systems get a quote instead.`,
  `If fixing is the right call, the top items get a fixed price before work starts. ${RESCUE_FIX_PAYMENT_TEXT} ${RESCUE_FREE_FIX_TEXT}`,
  `Once it's stable, a monthly care plan keeps it patched, backed up and watched, if you want one. For one app, that's ${formatSingleCarePrice()} a month.`,
];

export const rescuePaths = [
  {
    path: "Fix it",
    bestFit: "The foundation is sound and the problems are specific.",
    cost: "A fixed quote for the top items, agreed before work starts.",
  },
  {
    path: "Rebuild it",
    bestFit: "Patching it costs more every year than replacing it would, or it can't be made safe where it stands.",
    cost: `Quoted after the review. Larger builds start at ${formatUsd(BUILD_PRICE_FLOOR)}. Sign the scope within ${REVIEW_CREDIT_DAYS} days of the report and the review fee is credited toward the rebuild.`,
  },
  {
    path: "Replace it",
    bestFit: "Off-the-shelf software now does what the app was built to do, for a monthly fee.",
    cost: "A subscription. I'll tell you which one and whether it fits how you work, even when that means you don't need me.",
  },
];

export const appRescueFaqs: FAQ[] = [
  {
    question: "The developer is gone and I'm not sure what I have. Where do we start?",
    answer:
      "With a list of what you own: the code, the hosting account, the domain, the database and the accounts the app connects to. Getting every one of those into your name comes before any fix, and it's the first thing I check.",
  },
  {
    question: "Will you work on code someone else wrote?",
    answer:
      "Yes. Reading someone else's code and working out what it really does is the first step of every rescue. I don't change anything until I know what it touches.",
  },
  {
    question: "It was built with AI. Is that a problem?",
    answer:
      "Not by itself. The app in my sample report was built largely with an AI coding assistant, and the verdict was to fix it, not rebuild it. The risk is usually what nobody checked: keys in the code, who can see what, and whether anything is backed up.",
  },
  {
    question: "Do I have to rebuild it?",
    answer:
      "Not necessarily. A rebuild spends money on the parts that already work. I recommend one only when keeping the old app alive costs more than replacing it, and the report says why.",
  },
  {
    question: "What does it cost?",
    answer: `For a single app, the first step is the review: a flat ${formatReviewPrice()}, with the written report within ${REVIEW_TURNAROUND}. Larger systems get a quote for the assessment instead. Fixes are priced before work starts. ${REVIEW_CREDIT_TEXT}`,
  },
  {
    question: "When do I pay for a fix, and what if it doesn't hold?",
    answer: `${RESCUE_FIX_PAYMENT_TEXT} The price is fixed before work starts, so you know both amounts up front. ${RESCUE_FREE_FIX_TEXT}`,
  },
];
