/**
 * @vitest-environment jsdom
 */
// Value: protects=About and Work each link the sprint and the care plan with prices from lib/offers, and About says what
//   Jason has built with AI, next to the case studies that back it;
//   fails_when=either link or price drops out, the click loses its placement, or the AI line goes further than the studies;
//   why_new=About never mentioned AI and neither page linked an offer in its body (buyer review, 2026-12-27);
//   seam=next/link, analytics and the timeline mocked; no_claim=layout
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/analytics", () => ({ trackEvent }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

// The career timeline needs browser observers jsdom lacks, and has its own test.
vi.mock("@/components/ui/Timeline", () => ({ Timeline: () => null }));

const AboutPage = (await import("@/app/about/page")).default;
const WorkPage = (await import("@/app/work/page")).default;
const { caseStudies } = await import("@/lib/case-studies");
const offers = await import("@/lib/offers");

const hrefs = (el: Element) => [...el.querySelectorAll("a")].map((a) => a.getAttribute("href"));

afterEach(() => {
  cleanup();
  trackEvent.mockClear();
});

describe.each([
  ["about", AboutPage],
  ["work", WorkPage],
])("/%s", (placement, Page) => {
  it("links the sprint, then the care plan, with their prices", () => {
    const line = render(<Page />).container.querySelector(`[data-testid="${placement}-offers"]`)!;
    expect(hrefs(line)).toEqual(["/automation-sprint", "/care-plan"]);
    expect(line.textContent).toContain(`one process for ${offers.formatSprintPrice()}`);
    expect(line.textContent).toContain(`${offers.formatSingleCarePrice()} a month, if you want it.`);
    fireEvent.click(line.querySelector("a")!);
    expect(trackEvent).toHaveBeenLastCalledWith("offer_click", { route: "/automation-sprint", placement });
  });
});

// Value: protects=About and Work each say he builds applications and link the page; fails_when=either link drops out, loses its
//   placement, or About retypes the price; why_new=neither named it as a service (Jason, 2026-12-27); seam=as above;
//   no_claim=layout
describe("custom applications", () => {
  it.each([
    ["about", AboutPage],
    ["work", WorkPage],
  ])("/%s links the page", (placement, Page) => {
    const { container } = render(<Page />);
    const links = container.querySelectorAll('a[href="/custom-applications"]');
    expect(links).toHaveLength(1);
    fireEvent.click(links[0]);
    expect(trackEvent).toHaveBeenLastCalledWith("offer_click", { route: "/custom-applications", placement });
  });

  it("/about gives the starting price and the discovery", () => {
    const line = render(<AboutPage />).container.querySelector('[data-testid="about-builds"]')!;
    expect(line.textContent).toContain(`start at ${offers.formatUsd(offers.BUILD_PRICE_FLOOR)}, after a paid discovery. ${offers.BUILD_BOTH_PLATFORMS_TEXT}`);
  });
});

describe("/about", () => {
  // Value: protects=a buyer who sees a current job on the timeline reads how client work fits, with the care plan's exception;
  //   fails_when=the line or its exception drops out; why_new=About never said it (buyer review, 2026-12-31); seam=as above;
  //   no_claim=how fast he replies
  it("says client work runs alongside his job, with the same reply promise as the care plan", () => {
    const line = render(<AboutPage />).container.querySelector('[data-testid="about-client-work"]')!;
    expect(line.textContent).toContain("I do client work alongside my engineering job, and clients hear back the same business day.");
    expect(line.textContent).toContain("Planned days off are the exception, and I tell clients about those ahead of time.");
  });

  it("says what he has built with AI, as far as the case studies go", () => {
    const { container } = render(<AboutPage />);
    const line = [...container.querySelectorAll("p")].find((p) => p.textContent?.startsWith("I work with AI too."))!;
    expect(hrefs(line)).toEqual(["/work/grant-discovery", "/work/volunteerready", "/start-with-ai"]);
    const claim = "matches applicants with grants they would otherwise miss";
    expect(line.textContent).toContain(claim);
    expect(caseStudies["grant-discovery"].outcome).toContain(claim);
    const story = caseStudies.volunteerready.beats.map((beat) => beat.body).join(" ");
    expect(line.textContent).toContain("no reply went out until I approved it");
    expect(story).toContain("No reply went out until I approved it");
  });
});
