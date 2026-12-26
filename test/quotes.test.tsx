// Value: protects=everyone quoted appears by first name and last initial, with how they knew Jason and the year, and
//   only real clients are called clients; fails_when=a surname slips in, a year or label is dropped, or a coworker is
//   called a client; why_new=first quotes on the site (2026-12-26); seam=none; no_claim=that the person agreed
import { describe, expect, it } from "vitest";
import { confidenceQuote, coworkerQuotes, quoteCredit, repeatClientQuote, socialMediaQuote } from "@/lib/quotes";

describe("quotes", () => {
  it("names people by first name and last initial, and calls only clients clients", () => {
    for (const quote of [socialMediaQuote, confidenceQuote, repeatClientQuote, ...coworkerQuotes]) {
      expect(quote.name).toMatch(/^[A-Z][a-z]+ [A-Z]\.$/);
      expect(/\bclient\b/i.test(quote.who), quote.name).toBe(quote.client);
      expect(quoteCredit(quote)).toBe(`${quote.name}, ${quote.who}. Written in ${quote.year}.`);
    }
  });
});
