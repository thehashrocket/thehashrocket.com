// Copy for /custom-applications: designing and building a whole application, web or mobile (he offers
// both, 2026-12-27). Every example is an existing case study, told only as far as that study goes, except
// the mobile one: that is a job on /about, so it claims no results, and nothing here says those apps are part of the
// Pharma WMS study. Don't name phone platforms or a separate mobile price he hasn't given; web and mobile together
// costs more than the starting price, with no figure (2026-12-27). Don't add a kind of
// application with no work behind it, or hours, dollars, timelines or counts he hasn't supplied.
import type { FAQ } from "@/lib/locations";
import {
  BUILD_BOTH_PLATFORMS_TEXT,
  BUILD_FREE_FIX_DAYS,
  BUILD_FREE_FIX_TEXT,
  BUILD_PAYMENT_TEXT,
  BUILD_PRICE_FLOOR,
  CARE_BOTH_PLATFORMS_TEXT,
  CARE_PLAN_MAX,
  SPRINT_WEEKS,
  careRangeText,
  formatSprintPrice,
  formatUsd,
} from "@/lib/offers";

export const CUSTOM_APPLICATIONS_SOURCE = "custom-applications";

const buildFloor = formatUsd(BUILD_PRICE_FLOOR);

export const customApplicationsHero = {
  headline: "Software built around how your business works.",
  subline:
    "For owners whose work has outgrown spreadsheets, paper or the software they can buy. I design and build web and mobile apps: the system your team works in all day, the portal your customers log in to, or a product of your own.",
  priceLine: `From ${buildFloor} · starts with a paid discovery`,
  priceNote: BUILD_BOTH_PLATFORMS_TEXT,
};

export interface ApplicationKind {
  kind: string;
  /** The real example. Keep to what the case study (or /about) says. */
  body: string;
  /** The case study behind it. Without one, the page links the job on /about instead. */
  caseStudy?: string;
}

export const applicationKinds: ApplicationKind[] = [
  {
    kind: "A system your team works in",
    body: "A pharmaceutical distributor ran its warehouses on spreadsheets and legacy tools. I built one warehouse system with barcode workflows, automated compliance checks and live inventory across facilities. It handles $200M+ in distribution a year, and the business grew from one facility to four without a rebuild.",
    caseStudy: "pharma-wms",
  },
  {
    kind: "A portal your staff and customers share",
    body: "A print shop ran every job on a paper ticket. Now each of its four departments opens a live queue, clients approve proofs online, and invoices sync with QuickBooks. The portal handles 200 jobs a week, and no paper tickets are left.",
    caseStudy: "print-portal",
  },
  {
    kind: "A mobile app",
    body: "From 2018 to 2020 I worked on a distributor's warehouse apps, built with React and React Native. I led development of the system that connected them to its online store.",
  },
  {
    kind: "A product of your own",
    body: "VolunteerReady is mine. I took it from an empty repo to a live platform where nonprofits post opportunities, screen volunteers, order background checks and track hours, with billing built in. You can open it and look around.",
    caseStudy: "volunteerready",
  },
  {
    kind: "One platform in place of several",
    body: "A print company ran nine aging online stores, each with its own code and its own patches to keep up with. I rebuilt them as one application where each store keeps its own catalog and branding. All nine are live on it, and their orders go straight into the print shop's production system.",
    caseStudy: "storefront-consolidation",
  },
];

export const buildSteps = [
  "We start with a 20-minute call. You tell me what the software has to do and who would use it, and I tell you whether you need a custom application at all.",
  "Then comes a paid discovery. I map how the work gets done today, find the real problems and give you a written plan with estimates. You own that plan, whatever you decide next.",
  `If you go ahead, we agree on the scope and the price before the build starts. ${BUILD_PAYMENT_TEXT}`,
  `The application ships, and you get a handoff you can follow. ${BUILD_FREE_FIX_TEXT} You own the code, and the accounts it runs on are in your name.`,
];

export interface BuildPath {
  path: string;
  bestFit: string;
  cost: string;
  /** Adds the care plan line after the cost (ThenCarePlan), with the range: a build may end up as more than one app. */
  thenCarePlan?: true;
}

export const buildPaths: BuildPath[] = [
  {
    path: "Buy it",
    bestFit: "Software made for your industry already works the way you do.",
    cost: "A subscription. If that's your answer, I'll say so on the call.",
  },
  {
    path: "Automate one process",
    bestFit: "The tools you have mostly work, and one job in between them eats the hours.",
    cost: `One automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, price fixed before work starts.`,
  },
  {
    path: "Build an application",
    bestFit: "Several people, locations or customers would depend on it, and nothing you can buy fits how you work.",
    cost: `The discovery comes first and is quoted after the call. Builds start at ${buildFloor}.`,
    thenCarePlan: true,
  },
];

export const customApplicationsFaqs: FAQ[] = [
  {
    question: "What does a custom application cost?",
    answer: `Builds start at ${buildFloor}. ${BUILD_BOTH_PLATFORMS_TEXT} A paid discovery comes first, quoted after a 20-minute call, and its written plan gives you the estimates for the build. After launch, the care plan is ${careRangeText()}, if you want it.`,
  },
  {
    question: "When do I pay for a build?",
    answer: `${BUILD_PAYMENT_TEXT} We agree on the price before the build starts, so you know all three amounts up front. The discovery comes before that and is quoted after the call.`,
  },
  {
    question: "What if something isn't right after launch?",
    answer: `${BUILD_FREE_FIX_TEXT} Thirty days is long enough to take it through a month-end, and the free fixes still apply after you've paid the last third. After the ${BUILD_FREE_FIX_DAYS} days, the care plan's included hours cover fixes, if you want it.`,
  },
  {
    question: "How long does a build take?",
    answer:
      "It depends on how much the application has to do and how many people it has to work for. The written plan from the discovery comes with estimates, so you see them before you commit to the build.",
  },
  {
    question: "Do you build mobile apps too?",
    answer:
      "Yes, I build for web and mobile. An app for both costs more than the starting price, so the discovery works out which one your team or your customers need. You don't pay for both when one will do.",
  },
  {
    question: "Who looks after a mobile app once it's live?",
    answer: `I can, on the care plan. ${CARE_BOTH_PLATFORMS_TEXT} Looking after both is ${formatUsd(CARE_PLAN_MAX)} a month. The app store accounts are yours, and I handle the releases.`,
  },
  {
    question: "Do I have to start with something this big?",
    answer: `No. If one process causes most of the trouble, start there: an automation sprint takes on that one process for ${formatSprintPrice()} in ${SPRINT_WEEKS} weeks. If the job turns out to be bigger than a sprint, I'll tell you on the call.`,
  },
  {
    question: "Will it work with the software we already use?",
    answer:
      "That's usually part of the job. The distributor's and the print shop's systems both sync with QuickBooks, and VolunteerReady connects to Stripe for billing and to two background check services.",
  },
  {
    question: "Who owns the code and the logins, and what if you're away?",
    answer:
      "You own the code. The accounts it runs on are in your name, billed to you directly, and you keep the main login. If I'm away, or you'd rather work with someone else later, any developer can pick it up.",
  },
];
