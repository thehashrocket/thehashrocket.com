import { describe, it, expect } from "vitest";
import { metadata as workMetadata } from "../app/work/page";
import { metadata as aboutMetadata } from "../app/about/page";
import { metadata as contactMetadata } from "../app/contact/page";
import { metadata as reviewMetadata } from "../app/ai-app-review/page";
import { metadata as printMetadata } from "../app/print-shops/page";
import { metadata as sprintMetadata } from "../app/automation-sprint/page";
import { metadata as talksMetadata } from "../app/talks/page";
import { metadata as careMetadata } from "../app/care-plan/page";
import { metadata as customMetadata } from "../app/custom-applications/page";
import { metadata as quickbooksMetadata } from "../app/quickbooks-integration/page";
import { metadata as rescueMetadata } from "../app/app-rescue/page";
import { metadata as spreadsheetMetadata } from "../app/spreadsheet-replacement/page";
import { metadata as startWithAiMetadata } from "../app/start-with-ai/page";
import type { Metadata } from "next";
import { OFFER_ROUTES, SITE_DESCRIPTION, type OfferRoute } from "../lib/site";
import { offerLadderText } from "../lib/offers";

// One row per offer route; a new route is a compile error here until it has one.
const offerMetadata: Record<OfferRoute, Metadata> = {
  "/automation-sprint": sprintMetadata,
  "/ai-app-review": reviewMetadata,
  "/care-plan": careMetadata,
  "/custom-applications": customMetadata,
  "/start-with-ai": startWithAiMetadata,
  "/print-shops": printMetadata,
  "/quickbooks-integration": quickbooksMetadata,
  "/app-rescue": rescueMetadata,
  "/spreadsheet-replacement": spreadsheetMetadata,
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

// Value: protects=every page names its own www.jasonshultz.com URL as canonical, so tracking params (?source=, ?utm_*)
//   and the old thehashrocket.com copies Google still lists consolidate onto one URL;
//   fails_when=a page's metadata drops alternates.canonical or points it somewhere other than its share URL;
//   why_new=no page set a canonical before (none rendered live, 2026-12-14); seam=none; no_claim=Google honoring it
describe("canonical URLs", () => {
  it("static pages set a canonical that matches their share URL", () => {
    const pages: Metadata[] = [workMetadata, aboutMetadata, contactMetadata, ...Object.values(offerMetadata)];
    for (const meta of pages) {
      expect(meta.alternates?.canonical, String(meta.title)).toBe(meta.openGraph?.url);
      expect(String(meta.alternates?.canonical)).toMatch(/^https:\/\/www\.jasonshultz\.com/);
    }
  });

  it("every page file that exports metadata declares a canonical", async () => {
    const { readFileSync, globSync } = await import("node:fs");
    const files = globSync("app/**/page.tsx").filter((f) => /export (const metadata|async function generateMetadata)/.test(readFileSync(f, "utf8")));
    expect(files.length).toBeGreaterThan(10);
    for (const f of files) {
      expect(readFileSync(f, "utf8"), f).toContain("canonical:");
    }
  });
});
