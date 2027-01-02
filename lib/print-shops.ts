// Copy for /print-shops. Results and the workflow come from the Print Portal
// case study (caseStudies["print-portal"]), never retyped here. One print shop
// client: say "a print shop", never imply many.
import type { FAQ } from "@/lib/locations";
import { BUILD_PRICE_FLOOR, SPRINT_WEEKS, careTiersText, formatSprintPrice, formatUsd } from "@/lib/offers";

export const PRINT_SHOP_SOURCE = "print-shops";

export const printShopHero = {
  headline: "Job tickets to invoices, without the paper.",
  subline:
    "For print shop owners whose jobs still live on paper tickets and spreadsheets. I built a production portal for a print shop that now runs every job through it, from quote to QuickBooks.",
};

export interface PrintShopPath {
  path: string;
  bestFit: string;
  disruption: string;
  ownership: string;
  cost: string;
  /**
   * Adds the care plan line after the cost (ThenCarePlan). A sprint is one automation, so one price
   * applies; a build may end up as more than one app, so it shows the range.
   */
  thenCarePlan?: "connected" | "range";
}

export const printShopPaths: PrintShopPath[] = [
  {
    path: "Configure a packaged print MIS",
    bestFit: "Your workflow matches how the software expects a shop to run.",
    disruption: "High at the start: migrating jobs and customers, and retraining every department.",
    ownership: "The vendor maintains it; you pay the subscription and live with its limits.",
    cost: "The vendor's subscription. If that's your answer, I'll say so on the call.",
  },
  {
    path: "Connect what you already run",
    bestFit: "The tools mostly work, but people retype the same job between them.",
    disruption: "Low: a small integration, and staff keep the screens they know.",
    ownership: "Little to maintain, though it breaks when a vendor changes its API.",
    cost: `Connecting two tools can fit one automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, price fixed before work starts.`,
    thenCarePlan: "connected",
  },
  {
    path: "Build custom",
    bestFit: "Your shop works in a way no package fits, and the gap costs you every week.",
    disruption: "Medium: migration and staff adoption, staged one department at a time.",
    ownership: "You own it and it needs maintenance, from me or from another engineer.",
    cost: `Quoted after a call. Larger builds start at ${formatUsd(BUILD_PRICE_FLOOR)}.`,
    thenCarePlan: "range",
  },
];

export const printShopPathsNote =
  "A packaged MIS is often the right answer. On a call I'll tell you which of the three fits your shop, including when it isn't custom software.";

export const printShopFeatures = [
  "Quotes that become work orders without retyping",
  "Online proof approval, as many rounds as the job needs",
  "A live queue for each department: prepress, press, bindery, shipping",
  "Customers, invoices, and payments synced with QuickBooks",
  "Shipping by FedEx, UPS, USPS, or courier from the same system",
];

export const printShopFaqs: FAQ[] = [
  {
    question: "What does it cost?",
    answer: `It depends which answer fits. Connecting two tools you already run can fit one automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, fixed before work starts. A full portal that replaces the paper tickets is a larger build, quoted after a call, and those start at ${formatUsd(BUILD_PRICE_FLOOR)}. Keeping it running after either one is optional, on the care plan: ${careTiersText()}.`,
  },
  {
    question: "How long does it take to get off paper?",
    answer:
      "It depends on how many departments and steps your jobs pass through. A discovery call and a written plan come first, so you know the timeline and cost before any build starts.",
  },
  {
    question: "Do we have to switch everything at once?",
    answer:
      "No. Rollout goes one department at a time, so the floor keeps running while each queue moves over.",
  },
  {
    question: "Will it work with QuickBooks?",
    // The same facts as the Online or Desktop answer on /quickbooks-integration (lib/quickbooks.ts): change them together.
    answer:
      "Yes, Online or Desktop. I built the print shop's integration on QuickBooks Desktop, then moved it to QuickBooks Online when the shop switched. Customers, invoices, and payments sync in both directions, so nobody re-keys invoices.",
    link: { href: "/quickbooks-integration", label: "See how I connect QuickBooks" },
  },
];
