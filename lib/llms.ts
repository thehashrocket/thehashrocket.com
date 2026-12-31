// /llms.txt: a plain-text summary of who Jason is, what the site sells, where and for how much,
// for AI assistants that read it (https://llmstxt.org). Built from the same constants the pages
// render, so a price or town changed in lib/ changes here too. Facts only: every line is something
// an assistant may repeat to a customer word for word.
import { getContactPhone } from "@/lib/phone";
import { OFFER_ROUTES, PHONE_NOTE, SERVICE_AREA_SENTENCE, SITE_DESCRIPTION, SITE_TITLE, CONTACT_EMAIL } from "@/lib/site";
import {
  BUILD_BOTH_PLATFORMS_TEXT,
  BUILD_PRICE_FLOOR,
  REVIEW_TURNAROUND,
  SPRINT_WEEKS,
  TALK_MINUTES_MAX,
  TALK_MINUTES_MIN,
  formatCarePrice,
  formatReviewPrice,
  formatSprintPrice,
  formatUsd,
} from "@/lib/offers";

const SITE_URL = "https://www.jasonshultz.com";

/** One line per OFFER_ROUTES page. A new offer route is a compile error until it has a line here. */
const OFFER_LINES: Record<(typeof OFFER_ROUTES)[number], string> = {
  "/automation-sprint": `Automation sprint: one business process automated in ${SPRINT_WEEKS} weeks, at a fixed price set before work starts, ${formatSprintPrice()}.`,
  "/custom-applications": `Custom applications: web and mobile apps designed and built for one business, such as an internal system, a customer portal or a product. Builds start at ${formatUsd(BUILD_PRICE_FLOOR)}, after a paid discovery phase. ${BUILD_BOTH_PLATFORMS_TEXT}`,
  "/start-with-ai": `Where to start with AI: how an owner picks the first job to hand to AI or automation, what to leave alone, when AI isn't needed, and what to do about an automation that gives wrong answers. Leads to the automation sprint.`,
  "/ai-app-review": `AI-built app review: a written report on what's risky in an app built with AI or inherited from someone else, and what to fix first. ${formatReviewPrice()}, within ${REVIEW_TURNAROUND}.`,
  "/app-rescue": `App rescue: legacy or AI-built apps mapped, secured and fixed. Starts with the ${formatReviewPrice()} review; fixes are priced before work starts.`,
  "/quickbooks-integration": `QuickBooks integration: orders and invoices sent to QuickBooks automatically. Usually one automation sprint, ${formatSprintPrice()}.`,
  "/spreadsheet-replacement": `Spreadsheet replacement: a plain answer on whether to keep a business-critical spreadsheet, automate around it, buy software or build a system.`,
  "/print-shops": `Software for print shops: a production portal from quote to QuickBooks, scoped to the shop.`,
  "/care-plan": `Care plan: monitoring, checks for bad or missing data in automations I built or fixed, backups, updates and a same-business-day reply when something breaks (planned days off are the exception, and clients hear about those ahead of time), ${formatCarePrice()} a month.`,
  "/talks": `Free talk: ${TALK_MINUTES_MIN}–${TALK_MINUTES_MAX} minutes for chambers of commerce, SBDCs and business groups.`,
};

export function buildLlmsTxt(): string {
  const services = OFFER_ROUTES.map((route) => `- ${OFFER_LINES[route]} ${SITE_URL}${route}`);
  const phone = getContactPhone();
  return [
    `# ${SITE_TITLE}`,
    "",
    `> ${SITE_DESCRIPTION} ${SERVICE_AREA_SENTENCE}`,
    "",
    "## Services",
    "Where to start: an automation sprint to fix one process, then the care plan to keep it running.",
    "",
    ...services,
    "",
    "## Contact",
    `- Book a free 20-minute call or send a message: ${SITE_URL}/contact`,
    `- Email: ${CONTACT_EMAIL}`,
    ...(phone ? [`- Phone: ${phone.display}. ${PHONE_NOTE}`] : []),
    "",
    "## More",
    `- About: ${SITE_URL}/about`,
    `- Case studies: ${SITE_URL}/work`,
    `- Writing: ${SITE_URL}/writing`,
    `- Locations: ${SITE_URL}/locations`,
    "",
  ].join("\n");
}
