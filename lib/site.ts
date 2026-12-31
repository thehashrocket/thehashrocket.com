export const CONTACT_EMAIL = "jason@jasonshultz.com";

/** When I answer messages and calls. The care plan's reply promise and the phone line both read this. */
export const OFFICE_HOURS = "Monday to Friday, 8am to 5pm Pacific";

/** Sits beside the number on /contact. Promises a call back, never that a call is picked up. */
export const PHONE_NOTE = `${OFFICE_HOURS}. If you get voicemail, leave a message and I'll call back within one business day.`;

export const LINKEDIN_URL = "https://www.linkedin.com/in/jasonshultz/";
export const GITHUB_URL = "https://github.com/thehashrocket";

/**
 * How the site names Jason: page titles, the footer, JSON-LD and share images.
 * Consultant framing, because the site sells offers to business owners. Not a job title for recruiters.
 */
export const JOB_TITLE = "Software & Automation Consultant";
export const SITE_TITLE = `Jason Shultz — ${JOB_TITLE}`;

/** Where Jason is based. Homepage text, Person JSON-LD and /llms.txt all read this. */
export const HOME_BASE = { city: "Manteca", region: "CA", regionName: "California" } as const;

/**
 * The towns the site names as its service area: the four location pages' cities, home base first.
 * ServiceJsonLd's areaServed and /llms.txt read this, so the schema and the plain-text facts agree.
 */
export const SERVICE_TOWNS = ["Manteca", "Stockton", "Modesto", "Tracy", "Lathrop", "Sacramento"] as const;

/** One plain sentence with where Jason works, for the homepage and /llms.txt. */
export const SERVICE_AREA_SENTENCE = `Based in ${HOME_BASE.city}, ${HOME_BASE.regionName}. I work with businesses in Stockton, Modesto, Tracy, Lathrop and Sacramento, and remotely.`;

/** The default meta description, share-card text and Person JSON-LD description. Outcome first, for owners. */
export const SITE_DESCRIPTION =
  "Custom software, automation, and rescues of legacy or AI-built apps for owner-operated businesses, from a consultant with 20+ years of experience.";

/**
 * Every booking button says "Book a free 20-minute call", so a Cal.com profile URL is sent
 * straight to that event. The profile page lists every event type (15, 20 and 30 minutes)
 * and makes the visitor choose again.
 */
export const BOOKING_EVENT_SLUG = "20min";

/**
 * The Cal.com booking URL, tagged with where the visitor came from. Returns
 * null when NEXT_PUBLIC_CALCOM_URL is unset or invalid, so callers can fall back
 * to the contact form instead of rendering a dead button. A cal.com profile URL
 * (one path segment) goes to BOOKING_EVENT_SLUG; a URL that already names an event is kept.
 */
export function getBookingUrl(source?: string): string | null {
  const base = process.env.NEXT_PUBLIC_CALCOM_URL?.trim();
  if (!base || !URL.canParse(base)) return null;

  const url = new URL(base);
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const segments = url.pathname.split("/").filter(Boolean);
  if (url.hostname === "cal.com" && segments.length === 1) {
    url.pathname = `/${segments[0]}/${BOOKING_EVENT_SLUG}`;
  }
  if (source) url.searchParams.set("source", source);
  return url.toString();
}

export function getContactHref(source?: string): string {
  return source ? `/contact?source=${encodeURIComponent(source)}` : "/contact";
}

/**
 * Offer and talk pages, not only priced offers. The sitemap, metadata,
 * first-screen and canvas-dimming checks all iterate this list. /llms.txt lists them in
 * this order, so it follows the buyer's path: the sprint, the care plan after it, custom
 * applications for a job bigger than a sprint, the page for owners still deciding about AI,
 * three places a sprint often starts, then the app work.
 */
export const OFFER_ROUTES = ["/automation-sprint", "/care-plan", "/custom-applications", "/start-with-ai", "/quickbooks-integration", "/spreadsheet-replacement", "/print-shops", "/ai-app-review", "/app-rescue", "/talks"] as const;

export type OfferRoute = (typeof OFFER_ROUTES)[number];

/** Sitemap lastModified per offer route (YYYY-MM-DD). Refresh a route's date when its page changes. */
export const OFFER_ROUTE_UPDATED: Record<OfferRoute, string> = {
  "/automation-sprint": "2026-12-31",
  "/care-plan": "2026-12-30",
  "/custom-applications": "2026-12-29",
  "/start-with-ai": "2026-12-27",
  "/quickbooks-integration": "2026-12-27",
  "/spreadsheet-replacement": "2026-12-27",
  "/print-shops": "2026-12-29",
  "/ai-app-review": "2026-12-31",
  "/app-rescue": "2026-12-30",
  "/talks": "2026-12-21",
};
