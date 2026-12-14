import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vitest";
import { caseStudySlugs } from "../lib/case-studies";
import { locationSlugs } from "../lib/locations";
import { postSlugs, posts } from "../lib/posts";
import sitemap from "../app/sitemap";
import { SAMPLE_REVIEW } from "../lib/sample-review";
import { OFFER_ROUTES, OFFER_ROUTE_UPDATED } from "../lib/site";

/** Every static route under app/: folders holding a page.tsx, skipping dynamic [segment] folders (covered by their slug lists). */
function staticPageRoutes(dir = "app", prefix = ""): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (!statSync(path).isDirectory()) return entry === "page.tsx" ? [prefix || "/"] : [];
    if (entry.startsWith("[") || entry.startsWith("(") || entry.startsWith("_")) return [];
    return staticPageRoutes(path, `${prefix}/${entry}`);
  });
}

describe("sitemap", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);

  // Value: protects=a new page reaches Google without anyone remembering app/sitemap.ts; fails_when=a static page.tsx
  //   ships with no sitemap entry; why_new=offer routes come from OFFER_ROUTES but one-off pages (/scorecard, the sample
  //   report) are listed by hand; seam=none; no_claim=dynamic [slug] pages (covered by the slug-list tests below)
  it("lists every static page in app/", () => {
    const routes = staticPageRoutes();
    expect(routes.length).toBeGreaterThan(10);
    for (const route of routes) {
      expect(urls, route).toContain(route === "/" ? "https://www.jasonshultz.com" : `https://www.jasonshultz.com${route}`);
    }
  });

  it("lists only www.jasonshultz.com URLs", () => {
    for (const url of urls) expect(url, url).toMatch(/^https:\/\/www\.jasonshultz\.com(\/|$)/);
  });

  it("includes all case study slugs", () => {
    for (const slug of caseStudySlugs) {
      expect(urls).toContain(`https://www.jasonshultz.com/work/${slug}`);
    }
  });

  it("includes all location slugs", () => {
    for (const slug of locationSlugs) {
      expect(urls).toContain(`https://www.jasonshultz.com/locations/${slug}`);
    }
  });

  // Value: protects=the /writing index is dated by its newest post, each post by its own date;
  //   fails_when=the index date is hardcoded or picks the oldest post, or a post entry drops its date;
  //   why_new=the index entry's lastModified was unasserted; seam=none; no_claim=crawlers re-fetch on that date
  it("includes /writing and every post, dated by its publish date", () => {
    const newest = postSlugs.map((slug) => posts[slug].date).sort().at(-1);
    expect(entries.find((e) => e.url === "https://www.jasonshultz.com/writing")?.lastModified).toBe(newest);
    for (const slug of postSlugs) {
      const entry = entries.find((e) => e.url === `https://www.jasonshultz.com/writing/${slug}`);
      expect(entry?.lastModified, slug).toBe(posts[slug].date);
    }
  });

  it("includes the sample review report, dated by its last update", () => {
    const entry = entries.find((e) => e.url === "https://www.jasonshultz.com/ai-app-review/sample-report");
    expect(entry?.lastModified).toBe(SAMPLE_REVIEW.updated);
  });

  it("includes core pages", () => {
    expect(urls).toContain("https://www.jasonshultz.com");
    expect(urls).toContain("https://www.jasonshultz.com/work");
    expect(urls).toContain("https://www.jasonshultz.com/about");
    expect(urls).toContain("https://www.jasonshultz.com/contact");
  });

  // Value: protects=every offer page is in the sitemap; fails_when=a new offer route skips app/sitemap.ts;
  //   why_new=the old test listed two offer URLs by hand; seam=none; no_claim=search engines crawl them
  it("includes every offer route", () => {
    for (const route of OFFER_ROUTES) expect(urls).toContain(`https://www.jasonshultz.com${route}`);
  });

  // Value: protects=offer page dates are real calendar dates that aren't ahead of the build;
  //   fails_when=a date is mistyped, or is set ahead instead of refreshed on merge day;
  //   why_new=offer dates moved into OFFER_ROUTE_UPDATED; seam=none; no_claim=the date matches the last edit
  it("offer route dates are YYYY-MM-DD and not in the future", () => {
    // One day of slack: dates are written in local (Pacific) time, and CI clocks run in UTC.
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    for (const route of OFFER_ROUTES) {
      const date = OFFER_ROUTE_UPDATED[route];
      expect(date, route).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(date)), route).toBe(false);
      expect(date <= tomorrow, `${route}: ${date} is in the future`).toBe(true);
    }
  });

  it("all lastModified are static strings, not dynamic Date instances", () => {
    for (const entry of entries) {
      if (entry.lastModified !== undefined) {
        expect(entry.lastModified).not.toBeInstanceOf(Date);
      }
    }
  });
});
