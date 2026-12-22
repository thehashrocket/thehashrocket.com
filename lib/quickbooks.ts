// Copy for /quickbooks-integration. Three real QuickBooks integrations, all anonymized:
// never name the clients (project rule). The wholesaler is the Pharma WMS case study and the
// print shop is the Print Portal case study; the manufacturer has none yet. Facts confirmed by
// Jason 2026-12-14: wholesaler on QuickBooks Online; print shop integration built on Desktop,
// then migrated to Online when the shop switched, with one person re-keying website invoices into QuickBooks; manufacturer
// synced orders, invoices and inventory from a system Jason supervised and helped build.
// He has no hours or error counts for these: don't add any he hasn't supplied.
import type { FAQ } from "@/lib/locations";
import { SPRINT_WEEKS, formatSprintPrice } from "@/lib/offers";

export const QUICKBOOKS_SOURCE = "quickbooks-integration";

export const quickbooksHero = {
  headline: "Stop typing the same order into QuickBooks twice.",
  subline:
    "For owners who pay someone to retype orders and invoices into QuickBooks. I've connected QuickBooks for a pharmaceutical wholesaler, a manufacturer and a commercial printer, so the books fill themselves in from the system the business already runs on.",
};

/** What double entry costs an owner. Phrased as the pattern, not as any one client's numbers. */
export const doubleEntryCosts = [
  {
    title: "A job that shouldn't exist",
    body: "At one print shop, the sales system and QuickBooks never talked. One person's job was copying every invoice from the website into QuickBooks so customers could be billed.",
  },
  {
    title: "Hours nobody gets back",
    body: "Even when it isn't a whole job, someone spends part of every week copying orders and invoices from one screen to another. It's skilled time spent on work a computer should do.",
  },
  {
    title: "Mistakes that show up at month end",
    body: "A transposed number or a skipped invoice doesn't announce itself. It turns up when the books don't reconcile, weeks after anyone remembers why.",
  },
  {
    title: "Invoices that go out late",
    body: "When billing waits for someone to type it in, cash waits too. Busy weeks are exactly when it falls behind.",
  },
];

export interface QuickbooksIntegration {
  business: string;
  /** What was connected and why it mattered to the owner. Keep to confirmed facts. */
  body: string;
  /** A case study that tells the full story, when there is one. */
  caseStudy?: string;
}

export const quickbooksIntegrations: QuickbooksIntegration[] = [
  {
    business: "A pharmaceutical wholesaler",
    body: "A distributor moving $200M+ a year, the same one whose warehouse system I built. I built an extensive QuickBooks Online integration for it, so the books are filled in from the records the business already keeps.",
    caseStudy: "pharma-wms",
  },
  {
    business: "A manufacturer of commercial interior materials",
    body: "Orders, invoices and inventory flow from its ordering system into QuickBooks. I supervised and helped build that system, then connected it.",
  },
  {
    business: "A commercial printer",
    body: "One person's job was retyping website invoices into QuickBooks. Now customers, invoices and payments sync in both directions, and nobody re-keys invoices. Built on QuickBooks Desktop, then carried over when the shop moved to QuickBooks Online.",
    caseStudy: "print-portal",
  },
];

/** Things commonly connected. A menu for the owner, not a claim about any one client. */
export const quickbooksSyncs = [
  "New customers, created once and shared by both systems",
  "Invoices raised automatically when an order ships or a job closes",
  "Payments recorded against the right invoice",
  "Products and prices kept in step, so the order system quotes what QuickBooks bills",
];

/** How every integration is run. These are the rules from the "Automate the boring job first" post. */
export const quickbooksSafeguards = [
  "For the first two weeks it runs next to your current process, and the person who owns the books compares the two before the manual step goes away.",
  "When it can't match a record, it flags it for a person instead of guessing.",
  "Every sync is logged, so you can see what was sent to QuickBooks and when.",
  "Your bookkeeper can switch it off without calling me.",
];

export const quickbooksPaths = [
  {
    path: "Use a ready-made connector",
    bestFit: "Your order system already lists QuickBooks as an integration, and it moves the records you need.",
    cost: "A monthly fee, often small. Try it first; I'll tell you if it's enough.",
  },
  {
    path: "A custom integration",
    bestFit: "No connector exists, or it skips the records that matter, or it can't handle how your business actually bills.",
    cost: `Usually one automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, price fixed before work starts.`,
    /** Adds the care plan line after the sprint price (ThenCarePlan). */
    thenCarePlan: true,
  },
];

export const quickbooksFaqs: FAQ[] = [
  {
    question: "Do I have to replace QuickBooks?",
    answer:
      "No. Your bookkeeper keeps working in QuickBooks the way they do today. The integration fills it in so they stop retyping.",
  },
  {
    question: "Do you work with QuickBooks Online or Desktop?",
    answer:
      "Both. I built the print shop's integration on QuickBooks Desktop, then moved it to QuickBooks Online when the shop switched, and the wholesaler's runs on Online. If you're planning that move yourself, the integration can come with you.",
  },
  {
    question: "Could it mess up my books?",
    answer:
      "That's the right worry, and it's why it runs alongside your current process for two weeks first. Anything it can't match goes to a person, every sync is logged, and your bookkeeper can turn it off.",
  },
  {
    question: "What does it cost?",
    answer: `Most QuickBooks integrations fit an automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, with the price fixed before work starts. If a ready-made connector would do the job, I'll tell you that instead.`,
  },
];
