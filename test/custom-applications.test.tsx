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

  // Value: protects=the page says when a build is paid, in the steps and as a question, and what upkeep of a mobile app costs;
  //   fails_when=either place drops the three payments, or web plus mobile is priced as one app; why_new=a buyer couldn't see
  //   when $10,000 falls due (buyer review, 2026-12-28); seam=none; no_claim=how he invoices
  it("says a build is paid in thirds, and web plus mobile is two apps on the care plan", () => {
    const { container } = render(<Page />);
    const steps = container.querySelector("ol")!.textContent;
    expect(offers.BUILD_PAYMENT_TEXT).toMatch(/a third to start, a third once .*working version together, and a third at launch/);
    expect(steps).toContain(offers.BUILD_PAYMENT_TEXT);
    const answer = (question: RegExp) => customApplicationsFaqs.find((faq) => question.test(faq.question))!.answer;
    expect(answer(/When do I pay/)).toContain(offers.BUILD_PAYMENT_TEXT);
    const upkeep = answer(/looks after a mobile app/);
    expect(upkeep).toContain(offers.CARE_BOTH_PLATFORMS_TEXT);
    expect(upkeep).toContain(`${offers.formatUsd(offers.CARE_PLAN_MAX)} a month`);
    expect(upkeep).toContain("The app store accounts are yours, and I handle the releases.");
  });

  // Value: protects=the page says what is fixed free after launch, for how long, and that new features aren't part of it;
  //   fails_when=the steps or the FAQ drop the free fixes; why_new=the last third fell due at launch with nothing promised
  //   after it (buyer review, 2026-12-29); seam=none; no_claim=what counts as matching a given client's plan
  it("fixes what doesn't match the plan for 30 days after launch", () => {
    const { container } = render(<Page />);
    expect(offers.BUILD_FREE_FIX_DAYS).toBe(30);
    expect(offers.BUILD_FREE_FIX_TEXT).toMatch(/^For 30 days after launch, .*written plan is fixed at no charge\. New features are extra\.$/);
    expect(container.querySelector("ol")!.textContent).toContain(offers.BUILD_FREE_FIX_TEXT);
    const answer = customApplicationsFaqs.find((faq) => /isn't right after launch/.test(faq.question))!.answer;
    expect(answer).toContain(offers.BUILD_FREE_FIX_TEXT);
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
