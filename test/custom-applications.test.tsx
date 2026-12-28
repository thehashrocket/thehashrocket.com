/**
 * @vitest-environment jsdom
 */
// Value: protects=/custom-applications says what he builds with real work behind each kind, web and mobile, gives the starting price and
//   the paid discovery, and still points to the sprint and the care plan; fails_when=a kind loses its study or claims more
//   than it, an unfinished build reads as finished, a price is retyped, or the page grows a build timeline
//   he hasn't set; why_new=new page (Jason, 2026-12-27); seam=next/link mocked; no_claim=layout
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const Page = (await import("@/app/custom-applications/page")).default;
const { caseStudies } = await import("@/lib/case-studies");
const { applicationKinds, customApplicationsFaqs } = await import("@/lib/custom-applications");
const { careerEntries } = await import("@/lib/experience");
const offers = await import("@/lib/offers");

const hrefs = (el: Element) => [...el.querySelectorAll("a")].map((a) => a.getAttribute("href"));
const bodyOf = (slug: string) => applicationKinds.find((item) => item.caseStudy === slug)!.body;

afterEach(cleanup);

describe("/custom-applications", () => {
  it("backs every kind of application with a case study that exists, or the job on /about", () => {
    const { container } = render(<Page />);
    for (const item of applicationKinds) {
      if (!item.caseStudy) continue;
      expect(caseStudies[item.caseStudy], item.kind).toBeDefined();
      expect(hrefs(container), item.kind).toContain(`/work/${item.caseStudy}`);
    }
    expect(caseStudies["pharma-wms"].results.join()).toMatch(/\$200M\+.*1 → 4 facilities/);
    expect(bodyOf("pharma-wms")).toMatch(/\$200M\+ .*from one facility to four/);
    expect(bodyOf("print-portal")).toContain(caseStudies["print-portal"].results[0]);
  });

  // The warehouse apps are a job, not a case study: they carry no results and don't borrow the Pharma WMS ones.
  it("offers mobile, with a job on /about as the only example and no results claimed", () => {
    const { container } = render(<Page />);
    const withoutStudy = applicationKinds.filter((item) => !item.caseStudy);
    expect(withoutStudy.map((item) => item.kind)).toEqual(["A mobile app"]);
    const row = [...container.querySelectorAll("h3")].find((h) => h.textContent === "A mobile app")!.closest("li")!;
    expect(hrefs(row)).toEqual(["/about"]);
    expect(withoutStudy[0].body).toContain("React Native");
    expect(withoutStudy[0].body).not.toMatch(/%|\$|pharma/i);
    const job = careerEntries.find((entry) => entry.startYear === 2018)!;
    expect(job.endYear).toBe(2020);
    expect(job.summary).toContain("Led development of the system connecting a distributor's React Native warehouse apps to its online store");
    expect(job.technologies).toContain("React Native");
    expect(container.textContent).toContain("Yes, I build for web and mobile.");
    expect(container.textContent).not.toMatch(/iPhone|Android|\biOS\b/);
  });

  it("says a build isn't finished only when it isn't", () => {
    for (const item of applicationKinds) {
      if (!item.caseStudy) continue;
      const unfinished = caseStudies[item.caseStudy].status === "In progress";
      expect(item.body.includes("still being built"), item.kind).toBe(unfinished);
    }
  });

  it("starts at the build price after a paid discovery, then offers the care plan", () => {
    const { container } = render(<Page />);
    const text = container.textContent ?? "";
    const floor = offers.formatUsd(offers.BUILD_PRICE_FLOOR);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(text).toContain(`From ${floor} · starts with a paid discovery${offers.BUILD_BOTH_PLATFORMS_TEXT}`);
    expect(customApplicationsFaqs[0].answer).toContain(`Builds start at ${floor}. ${offers.BUILD_BOTH_PLATFORMS_TEXT}`);
    const row = [...container.querySelectorAll("h3")].find((h) => h.textContent === "Build an application")!.parentElement!;
    expect(row.textContent).toContain(`Builds start at ${floor}.`);
    expect(row.textContent).toContain(`Then I keep it running for ${offers.careRangeText()}, if you want it.`);
    expect(hrefs(row)).toEqual(["/care-plan"]);
    expect(text).not.toMatch(/undefined|NaN/);
  });

  it("rules out buying and a single sprint before a build", () => {
    const { container } = render(<Page />);
    const row = [...container.querySelectorAll("h3")].find((h) => h.textContent === "Automate one process")!.parentElement!;
    expect(row.textContent).toContain(`One automation sprint: ${offers.formatSprintPrice()}`);
    expect(hrefs(container)).toEqual(expect.arrayContaining(["/automation-sprint", "/spreadsheet-replacement", "/app-rescue"]));
  });

  // The only weeks on the page belong to the sprint.
  it("promises no build timeline", () => {
    const text = render(<Page />).container.textContent ?? "";
    expect(text.replaceAll(`${offers.SPRINT_WEEKS} weeks`, "")).not.toMatch(/\d\s*(weeks|months)/i);
  });

  it("publishes the FAQ and a Service with no price in its markup", () => {
    const blocks = [...render(<Page />).container.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent!));
    expect(blocks.find((b) => b["@type"] === "Service")).not.toHaveProperty("offers");
    expect(blocks.find((b) => b["@type"] === "FAQPage").mainEntity).toHaveLength(customApplicationsFaqs.length);
  });
});
