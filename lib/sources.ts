import { caseStudySlugs } from "@/lib/case-studies";
import { locationSlugs } from "@/lib/locations";
import { postSlugs } from "@/lib/posts";

const KNOWN_SOURCES = new Set<string>([
  "home",
  "work",
  "about",
  "locations",
  "ai-app-review",
  "scorecard",
  "print-shops",
  "quickbooks-integration",
  "app-rescue",
  "spreadsheet-replacement",
  "automation-sprint",
  "start-with-ai",
  "care-plan",
  "custom-applications",
  "talks",
  "talk-attendee",
  "worksheet",
  // Tags for links shared off-site, such as /contact?source=linkedin.
  "linkedin",
  "referral",
  ...locationSlugs,
  ...caseStudySlugs.map((slug) => `work-${slug}`),
  ...postSlugs.map((slug) => `writing-${slug}`),
]);

/**
 * ?source= is visitor-controlled and reaches the email subject and Cal.com, so
 * only values the site itself generates get through.
 */
export function normalizeSource(value: unknown): string | undefined {
  return typeof value === "string" && KNOWN_SOURCES.has(value) ? value : undefined;
}
