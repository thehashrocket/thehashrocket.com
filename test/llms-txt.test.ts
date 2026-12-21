import { describe, expect, it } from "vitest";
import { buildLlmsTxt } from "../lib/llms";
import { CONTACT_EMAIL, OFFER_ROUTES, SERVICE_TOWNS } from "../lib/site";
import { formatCarePrice, formatReviewPrice, formatSprintPrice } from "../lib/offers";

// Value: protects=/llms.txt states the same prices, towns and contact the pages render, and lists every offer page;
//   fails_when=an offer route has no line, a price is retyped instead of read from lib/offers.ts, a town or the email drops out;
//   why_new=/llms.txt is new; seam=none; no_claim=whether any assistant reads it
describe("llms.txt", () => {
  const text = buildLlmsTxt();

  it("links every offer page", () => {
    for (const route of OFFER_ROUTES) expect(text).toContain(`https://www.jasonshultz.com${route}`);
  });

  it("quotes prices from lib/offers.ts", () => {
    expect(text).toContain(formatSprintPrice());
    expect(text).toContain(formatReviewPrice());
    expect(text).toContain(formatCarePrice());
  });

  it("names home base, every service town and the contact email", () => {
    expect(text).toContain("Based in Manteca, California");
    for (const town of SERVICE_TOWNS) expect(text).toContain(town);
    expect(text).toContain(CONTACT_EMAIL);
  });

  it("opens with the llms.txt title line", () => {
    expect(text.startsWith("# Jason Shultz")).toBe(true);
  });
});
