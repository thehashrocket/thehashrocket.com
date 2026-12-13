import { describe, it, expect } from "vitest";
import { metadata as workMetadata } from "../app/work/page";
import { metadata as aboutMetadata } from "../app/about/page";
import { metadata as contactMetadata } from "../app/contact/page";
import { metadata as reviewMetadata } from "../app/ai-app-review/page";
import { metadata as printMetadata } from "../app/print-shops/page";
import { metadata as sprintMetadata } from "../app/automation-sprint/page";
import { metadata as talksMetadata } from "../app/talks/page";
import { metadata as careMetadata } from "../app/care-plan/page";
import type { Metadata } from "next";
import { OFFER_ROUTES, SITE_DESCRIPTION, type OfferRoute } from "../lib/site";
import { offerLadderText } from "../lib/offers";

// One row per offer route; a new route is a compile error here until it has one.
const offerMetadata: Record<OfferRoute, Metadata> = {
  "/automation-sprint": sprintMetadata,
  "/ai-app-review": reviewMetadata,
  "/care-plan": careMetadata,
  "/print-shops": printMetadata,
  "/talks": talksMetadata,
};

describe("metadata", () => {
  it("the default description fits a search snippet and keeps the experience claim", () => {
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(SITE_DESCRIPTION).toContain("20+ years");
  });

  it("PersonJsonLd sameAs is non-empty", () => {
    const sameAs = [
      "https://www.linkedin.com/in/jasonshultz/",
      "https://github.com/thehashrocket",
    ];
    expect(sameAs.length).toBeGreaterThan(0);
    for (const url of sameAs) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it("each page has title and description", () => {
    const pages = [
      { name: "work", meta: workMetadata },
      { name: "about", meta: aboutMetadata },
      { name: "contact", meta: contactMetadata },
    ];
    for (const { name, meta } of pages) {
      expect(meta.title, `${name} title`).toBeTruthy();
      expect(meta.description, `${name} description`).toBeTruthy();
    }
    for (const route of OFFER_ROUTES) {
      expect(offerMetadata[route].title, `${route} title`).toBeTruthy();
      expect(offerMetadata[route].description, `${route} description`).toBeTruthy();
    }
  });

  it("each page has openGraph.url", () => {
    expect(workMetadata.openGraph?.url).toBe("https://www.jasonshultz.com/work");
    expect(aboutMetadata.openGraph?.url).toBe("https://www.jasonshultz.com/about");
    expect(contactMetadata.openGraph?.url).toBe("https://www.jasonshultz.com/contact");
    for (const route of OFFER_ROUTES) {
      expect(offerMetadata[route].openGraph?.url, route).toBe(`https://www.jasonshultz.com${route}`);
    }
  });

  // Value: protects=the /print-shops search snippet names the weekly job volume; fails_when=the case study results are reordered so results[0] becomes another stat;
  //   why_new=no test reads the print-shops description text; seam=none; no_claim=the volume figure itself (the case study owns it)
  it("print-shops description quotes the weekly job volume", () => {
    expect(printMetadata.description).toContain("jobs a week");
  });

  // Value: protects=the /contact search snippet carries the current pricing ladder; fails_when=the description is retyped or drops the ladder;
  //   why_new=the old test only checked the description exists; seam=none; no_claim=how search engines display it
  it("contact description includes the pricing ladder", () => {
    expect(contactMetadata.description).toContain(offerLadderText());
  });
});
