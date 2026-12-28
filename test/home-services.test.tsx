/**
 * @vitest-environment jsdom
 */
// Value: protects=the homepage Services section (the nav's Services target) reads as one path, sprint then care plan,
//   with prices rendered from lib/offers.ts, the QuickBooks, spreadsheet and print-shop pages inside the sprint step,
//   and a link to every offer page a buyer could want; and the footer links every offer page (#107);
//   fails_when=a third step or a peer offer card creeps back into the path, a folded page loses its link, or a price is
//   retyped; why_new=eight equal cards read as a menu (buyer review, 2026-12-21); seam=none
//   (next/link and next/navigation mocked as in tracked-link.test.tsx); no_claim=how the grid lays out (e2e)
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, within } from "@testing-library/react";

vi.mock("@next/third-parties/google", () => ({ sendGAEvent: vi.fn() }));
type AnchorProps = { href: string; className?: string; children: React.ReactNode; "aria-label"?: string };
vi.mock("next/link", () => ({
  default: ({ href, className, children, "aria-label": ariaLabel }: AnchorProps) => (
    <a href={href} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  ),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ prefetch: vi.fn(), push: vi.fn() }) }));

const Home = (await import("@/app/page")).default;
const { Footer } = await import("@/components/layout/Footer");
const { OFFER_ROUTES } = await import("@/lib/site");
const offers = await import("@/lib/offers");
const { caseStudies } = await import("@/lib/case-studies");
const { WORKSHEET } = await import("@/lib/talk");

afterEach(cleanup);

const hrefsIn = (el: HTMLElement) =>
  within(el)
    .getAllByRole("link")
    .map((a) => a.getAttribute("href"));

describe("homepage availability", () => {
  it("promises nothing outside the hours in OFFICE_HOURS, and a call back rather than a pickup", () => {
    const text = render(<Home />).container.textContent ?? "";
    expect(text).toContain("still calls you back when something goes sideways");
    expect(text).not.toMatch(/\b2 ?a\.?m\b|paged|24\/7|picks? up the phone/i);
  });
});

describe("homepage Services path", () => {
  it("has two steps, the sprint then the care plan, priced from lib/offers", () => {
    const { getByTestId } = render(<Home />);
    const steps = [...getByTestId("offer-path").children] as HTMLElement[];
    expect(steps).toHaveLength(2);
    expect(steps.map((step) => step.querySelector("h3")?.textContent)).toEqual(["Automation sprint", "Care plan"]);
    expect(steps[0].textContent).toContain(offers.formatSprintPrice());
    expect(steps[1].textContent).toContain(`${offers.formatCarePrice()} a month`);
    expect(hrefsIn(steps[0])).toEqual([
      "/automation-sprint",
      "/quickbooks-integration",
      "/spreadsheet-replacement",
      "/print-shops",
    ]);
    expect(hrefsIn(steps[1])).toEqual(["/care-plan"]);
  });

  // Value: protects=a visitor sees right under the path that he builds whole applications, with the starting price, the
  //   discovery and the two systems that back it, while the path stays two steps; fails_when=the block leaves the
  //   Services section, moves above the path or into it, retypes the price, or claims more than the case studies;
  //   why_new=the homepage never named app development as a service (Jason, 2026-12-27); seam=none; no_claim=layout
  it("names custom applications right after the path, from the build price", () => {
    const { getByTestId } = render(<Home />);
    const block = getByTestId("custom-applications");
    expect(getByTestId("offer-path").nextElementSibling).toBe(block);
    expect(block.querySelector("h3")?.textContent).toBe("Custom applications");
    expect(block.textContent).toContain(`From ${offers.formatUsd(offers.BUILD_PRICE_FLOOR)}`);
    expect(block.textContent).toContain("starts with a paid discovery");
    expect(block.textContent).toContain(offers.BUILD_BOTH_PLATFORMS_TEXT);
    expect(hrefsIn(block)).toEqual(["/custom-applications"]);
    expect(block.textContent).toContain("$200M+ a year in pharma distribution");
    expect(caseStudies["pharma-wms"].results).toContain("$200M+ annual distribution");
    expect(block.textContent).toContain(caseStudies["print-portal"].results[0]);
  });

  // Value: protects=an owner with a one-person spreadsheet sees what the sprint price buys and what replacing it starts at;
  //   fails_when=the note leaves the sprint card or the build price is retyped; why_new=the link sat under the sprint
  //   price, but replacing the spreadsheet is a larger build (buyer review, 2026-12-26); seam=none; no_claim=layout
  it("says the sprint automates around the spreadsheet and a replacement costs more", () => {
    const { getByTestId } = render(<Home />);
    const link = getByTestId("offer-path").querySelector('a[href="/spreadsheet-replacement"]')!;
    const item = link.closest("li")!.textContent ?? "";
    expect(item).toContain("A sprint automates around it");
    expect(item).toContain(`larger builds start at ${offers.formatUsd(offers.BUILD_PRICE_FLOOR)}`);
  });

  // Value: protects=a print shop owner sees that the sprint price connects tools and doesn't buy a portal; fails_when=the
  //   note leaves the sprint card or the build price is retyped; why_new=same gap as the spreadsheet link (2026-12-26);
  //   seam=none; no_claim=layout
  it("says the sprint connects a print shop's tools and a full portal costs more", () => {
    const { getByTestId } = render(<Home />);
    const link = getByTestId("offer-path").querySelector('a[href="/print-shops"]')!;
    const item = link.closest("li")!.textContent ?? "";
    expect(item).toContain("A sprint can connect two tools you already run");
    expect(item).toContain(`a larger build, and those start at ${offers.formatUsd(offers.BUILD_PRICE_FLOOR)}`);
  });

  it("links every offer page except /talks, which is for organizers", () => {
    const { getByTestId } = render(<Home />);
    const hrefs = hrefsIn(getByTestId("service-choices"));
    for (const route of OFFER_ROUTES) {
      if (route === "/talks") expect(hrefs, route).not.toContain(route);
      else expect(hrefs, route).toContain(route);
    }
    expect(hrefs).toContain("/scorecard");
    expect(getByTestId("service-choices").textContent).toContain(offers.formatReviewPrice());
  });

  // Value: protects=a visitor who won't book yet can take the worksheet, not only the AI app scorecard;
  //   fails_when=either link leaves the closing section, or the worksheet stops downloading; why_new=the homepage
  //   offered owners without an app nothing to take away (buyer review, 2026-12-22); seam=none; no_claim=download counts
  it("offers the worksheet and the scorecard to visitors who aren't ready to talk", () => {
    const { getByTestId } = render(<Home />);
    const block = getByTestId("not-ready");
    expect(hrefsIn(block)).toEqual([WORKSHEET.href, "/scorecard"]);
    expect(block.querySelector(`a[href="${WORKSHEET.href}"]`)?.hasAttribute("download")).toBe(true);
  });

  it("features VolunteerReady in Selected work", () => {
    const { container } = render(<Home />);
    expect(container.querySelector('a[href="/work/volunteerready"]')?.textContent).toContain("My own product");
  });
});

describe("footer", () => {
  it("links every offer page", () => {
    const { container } = render(<Footer />);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const route of OFFER_ROUTES) expect(hrefs, route).toContain(route);
  });

  it("links the free scorecard, so it isn't only at the bottom of the homepage", () => {
    const { container } = render(<Footer />);
    expect([...container.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toContain("/scorecard");
  });
});
