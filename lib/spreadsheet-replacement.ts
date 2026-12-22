// Copy for /spreadsheet-replacement: owners whose business runs on a spreadsheet it has
// outgrown. The proof is the two case studies where a spreadsheet was actually replaced
// (Pharma WMS and Print Portal), told only as far as those case studies go. Don't add a
// replacement that has no case study behind it, and don't add hours, dollars or counts
// Jason hasn't supplied.
import type { FAQ } from "@/lib/locations";
import { BUILD_PRICE_FLOOR, SPRINT_WEEKS, formatSprintPrice, formatUsd } from "@/lib/offers";

export const SPREADSHEET_SOURCE = "spreadsheet-replacement";

export const spreadsheetHero = {
  headline: "Your business runs on a spreadsheet only one person understands.",
  subline:
    "For owners whose orders, jobs or inventory live in a spreadsheet that has grown past what a spreadsheet can do. I've replaced them with real systems for a pharmaceutical distributor and a print shop, so work gets entered once and everyone sees the same numbers.",
};

/** What an outgrown spreadsheet costs an owner. The pattern, not any one client's numbers. */
export const spreadsheetCosts = [
  {
    title: "One person holds it together",
    body: "Someone knows which tabs to update, which columns not to touch and which formula breaks if you sort. When they're out sick or on vacation, the work waits for them.",
  },
  {
    title: "Two copies, two answers",
    body: "The office has one version, the floor has another, and somebody emailed a third last Tuesday. Every meeting starts by arguing about which number is right.",
  },
  {
    title: "Mistakes that don't look like mistakes",
    body: "A formula dragged one row short or a value pasted over a calculation gives no error. It just gives the wrong number, and you find out when a customer or an auditor does.",
  },
  {
    title: "Growth means another copy",
    body: "A second location, a second shift or five more people means copying the spreadsheet and the routine around it. Every copy is one more place for things to drift.",
  },
];

export interface SpreadsheetStory {
  business: string;
  /** What the spreadsheet was doing and what replaced it. Keep to what the case study says. */
  body: string;
  /** The case study that tells the full story. */
  caseStudy: string;
}

export const spreadsheetStories: SpreadsheetStory[] = [
  {
    business: "A pharmaceutical distributor",
    body: "Warehouse operations across several facilities ran on spreadsheets and legacy tools. Compliance errors were common, and adding a facility meant copying the manual process. I replaced them with one warehouse system that every facility shares. By the distributor's own numbers, compliance incidents fell 98%, and it grew from one facility to four without a rebuild.",
    caseStudy: "pharma-wms",
  },
  {
    business: "A commercial print shop",
    body: "Quotes, proofs, press runs and invoices were tracked on paper and in spreadsheets, and finding out where a job stood meant walking the floor and asking. Now every job moves through one portal, each department works from its own live queue, and no paper tickets are left.",
    caseStudy: "print-portal",
  },
];

export const spreadsheetSteps = [
  "I start with the spreadsheet and the people who use it: which tabs matter, what gets typed by hand, and which numbers somebody double-checks before trusting them.",
  "You get a plain answer: keep it, automate around it, buy something off the shelf, or build. If the answer involves me, you get a price before any work starts.",
  "Your history comes with you. What's in the spreadsheet is moved into the new system and checked against the original, so nobody retypes years of records.",
  "For the first two weeks the new system runs next to the spreadsheet, and the person who owns it compares the two before the spreadsheet is retired.",
];

export const spreadsheetPaths = [
  {
    path: "Keep the spreadsheet",
    bestFit: "One or two people use it, it's mostly right, and a mistake is cheap to fix.",
    cost: "Nothing. If that's your situation, I'll say so on the call.",
  },
  {
    path: "Automate around it",
    bestFit: "The spreadsheet is fine, but someone copies data into it or out of it by hand every week.",
    cost: `Usually one automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, price fixed before work starts.`,
    /** Adds the care plan line after the sprint price (ThenCarePlan). */
    thenCarePlan: true,
  },
  {
    path: "Buy off the shelf",
    bestFit: "Software built for your industry already does what the spreadsheet does, the way you work.",
    cost: "A subscription. I'll tell you which one and whether it fits, even when that means you don't need me.",
  },
  {
    path: "Build a real system",
    bestFit: "Several people or locations depend on it, it feeds other systems, and nothing off the shelf fits how you work.",
    cost: `Quoted after a call. Larger builds start at ${formatUsd(BUILD_PRICE_FLOOR)}.`,
  },
];

export const spreadsheetFaqs: FAQ[] = [
  {
    question: "My spreadsheet works. Is it really a problem?",
    answer:
      "Maybe not. If one or two people use it and a mistake is cheap, keep it. It's time to move when several people edit it, when it lives in more than one copy, or when a wrong number costs money before anyone notices.",
  },
  {
    question: "Couldn't I just buy software for this?",
    answer:
      "Sometimes, yes. If a tool built for your industry does what your spreadsheet does, a subscription will cost less than anything I'd build, and I'll tell you so. Custom makes sense when the spreadsheet holds the way your business actually works and nothing off the shelf fits it.",
  },
  {
    question: "What happens to everything that's already in the spreadsheet?",
    answer:
      "It moves into the new system and gets checked against the original before anyone relies on it. Then the two run side by side for two weeks, so you can see they agree before the spreadsheet is retired.",
  },
  {
    question: "Will my team have to learn something new?",
    answer:
      "Some, but the goal is fewer steps than the spreadsheet, not more. A replacement only sticks if it's where the work actually happens. If people still do the job in the spreadsheet and their inbox, then copy it into the new system before they go home, keeping it current becomes a second job, and second jobs get dropped. So each person sees the screens their job needs and does that job there. At the print shop, staff across nine roles each see only their own part of the work.",
  },
  {
    question: "Can it still connect to QuickBooks?",
    answer:
      "Yes. The distributor's and the print shop's systems both sync with QuickBooks, so the books fill themselves in from the same records the business runs on.",
  },
  {
    question: "What does it cost?",
    answer: `It depends which answer fits. Automating around a spreadsheet usually fits an automation sprint: ${formatSprintPrice()}, ${SPRINT_WEEKS} weeks, fixed before work starts. Replacing it with a full system is quoted after a call, and larger builds start at ${formatUsd(BUILD_PRICE_FLOOR)}. If keeping the spreadsheet or buying software is the right call, that's what I'll tell you.`,
  },
];
