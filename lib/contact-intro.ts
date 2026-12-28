// What /contact says above the form, by allow-listed source. Kept out of the
// page module because app-router pages may only export page fields.
import { AI_PROJECT_TYPE, CARE_PROJECT_TYPE, REVIEW_PROJECT_TYPE, SPRINT_PROJECT_TYPE, type ProjectType } from "@/lib/contact-options";
import {
  BUILD_PRICE_FLOOR,
  REVIEW_TURNAROUND,
  formatCareHours,
  formatCarePrice,
  formatReviewPrice,
  formatSprintPrice,
  formatUsd,
  offerLadderText,
} from "@/lib/offers";

const GENERIC_OPENING = "Tell me what's broken or what you need.";

export interface ContactIntro {
  /** The intro paragraph. */
  text: string;
  /**
   * A second, emphasized line naming the page the visitor came from. Worded as where they
   * came from, not what they want, so it stays true when they pick a different type.
   */
  context?: string;
  /**
   * The offer's price and terms. ContactForm shows them only while the selected
   * project type is still `termsType`, so a visitor who switches offers never sees
   * the wrong price.
   */
  terms?: { text: string; termsType: ProjectType };
}

/** Offer sources name their offer instead of repeating the price list; talk sources show no prices. */
export function contactIntro(source: string | undefined): ContactIntro {
  switch (source) {
    case "ai-app-review":
      return {
        text: GENERIC_OPENING,
        context: "You came from the AI-built app review page.",
        terms: {
          text: `It's a flat ${formatReviewPrice()}, with the written report within ${REVIEW_TURNAROUND}.`,
          termsType: REVIEW_PROJECT_TYPE,
        },
      };
    case "scorecard":
      return {
        text: "Tell me what the app does and which answers worried you.",
        context: "You came from the AI-built app scorecard.",
        terms: {
          text: `The review is a flat ${formatReviewPrice()}, with the written report within ${REVIEW_TURNAROUND}.`,
          termsType: REVIEW_PROJECT_TYPE,
        },
      };
    case "quickbooks-integration":
      return {
        text: "Tell me which system your orders or jobs live in, and what gets retyped into QuickBooks.",
        context: "You came from the QuickBooks integration page.",
        terms: {
          text: `Most QuickBooks integrations fit an automation sprint: ${formatSprintPrice()}, fixed before work starts.`,
          termsType: SPRINT_PROJECT_TYPE,
        },
      };
    case "app-rescue":
      return {
        text: "Tell me what the app does for the business and what happened to the person who built it.",
        context: "You came from the app rescue page.",
        terms: {
          text: `Most rescues start with a written review: a flat ${formatReviewPrice()} for a single app, with the report within ${REVIEW_TURNAROUND}.`,
          termsType: "Rescue",
        },
      };
    case "spreadsheet-replacement":
      return {
        text: "Tell me what the spreadsheet tracks, how many people touch it and what goes wrong with it.",
        context: "You came from the spreadsheet replacement page.",
      };
    case "automation-sprint":
      return {
        text: GENERIC_OPENING,
        context: "You came from the automation sprint page.",
        terms: {
          text: `It's ${formatSprintPrice()}, fixed before work starts.`,
          termsType: SPRINT_PROJECT_TYPE,
        },
      };
    case "start-with-ai":
      return {
        text: "Tell me which job you'd hand off first, or what you're being asked to do with AI.",
        context: "You came from the “Where do I start with AI?” page.",
        terms: {
          text: `If the job fits an automation sprint, it's ${formatSprintPrice()}, fixed before work starts.`,
          termsType: AI_PROJECT_TYPE,
        },
      };
    case "care-plan":
      return {
        text: "Tell me what you run and how it's looked after today.",
        context: "You came from the care plan page.",
        terms: {
          text: `It's ${formatCarePrice()} a month, with ${formatCareHours()} hours included.`,
          termsType: CARE_PROJECT_TYPE,
        },
      };
    case "custom-applications":
      return {
        text: "Tell me what the software has to do, who would use it and how the work gets done today.",
        context: "You came from the custom applications page.",
        terms: {
          text: `Builds start at ${formatUsd(BUILD_PRICE_FLOOR)}. A paid discovery comes first, quoted after the call.`,
          termsType: "New build",
        },
      };
    case "talks":
      return {
        text: "Tell me about your group, the likely date and roughly how many people.",
        context: "You came from the talks page.",
      };
    case "talk-attendee":
      return { text: "Heard me speak? Tell me which job you'd hand off first." };
    case "worksheet":
      return { text: "Filled in the worksheet? Tell me which job you'd hand off first." };
    default:
      return { text: `${GENERIC_OPENING} ${offerLadderText()}` };
  }
}
