/**
 * @vitest-environment jsdom
 */
// Value: protects=/start-with-ai ends at the sprint and the care plan with prices from lib/offers, /next gives talk
//   attendees and worksheet readers one button and no price, tagged apart, a finished scorecard says which page sent the visitor and
//   leads to the review, and VolunteerReady links to the live product;
//   fails_when=a page grows a second hero button, a price is retyped or shown to talk visitors, the source tag drops
//   out, or an unlisted ?source= reaches analytics; why_new=pages and tags added after the first buyer review
//   (2026-12-21); seam=next/link mocked, analytics mocked; no_claim=how the pages look (e2e/visual)
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/analytics", () => ({ trackEvent }));
vi.mock("@/components/ui/CaseStudyScroll", () => ({ CaseStudyScroll: () => null }));
vi.mock("@/lib/actions", () => ({ submitScorecard: vi.fn() }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const StartWithAiPage = (await import("@/app/start-with-ai/page")).default;
const AfterTheTalkPage = (await import("@/app/next/page")).default;
const QuickbooksPage = (await import("@/app/quickbooks-integration/page")).default;
const SpreadsheetPage = (await import("@/app/spreadsheet-replacement/page")).default;
const TalksPage = (await import("@/app/talks/page")).default;
const CaseStudyPage = (await import("@/app/work/[slug]/page")).default;
const { Scorecard } = await import("@/components/ui/Scorecard");
const { caseStudies, caseStudySlugs } = await import("@/lib/case-studies");
const offers = await import("@/lib/offers");
const { SCORECARD_QUESTIONS, scorecardOrigin } = await import("@/lib/scorecard");
const { normalizeSource } = await import("@/lib/sources");
const { startWithAiFaqs, startWithAiInboxStory, startWithAiRunningCost, startWithAiStory } = await import("@/lib/start-with-ai");
const { AGENCY_SERVER_MONTHLY, paragraphText, posts } = await import("@/lib/posts");

const hrefs = (el: Element) => [...el.querySelectorAll("a")].map((a) => a.getAttribute("href"));

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  trackEvent.mockClear();
  window.history.replaceState(null, "", "/");
});

describe("/start-with-ai", () => {
  it("leads to the sprint, then the care plan, priced from lib/offers", () => {
    const { container } = render(<StartWithAiPage />);
    const text = container.textContent ?? "";
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(text).toContain(offers.formatSprintPrice());
    expect(text).toContain(`watches for bad or missing data, month to month: ${offers.careTiersText()}.`);
    expect(startWithAiFaqs.at(-1)!.answer).toContain(offers.careTiersText());
    expect(text).not.toContain(offers.formatCarePrice());
    const links = hrefs(container);
    expect(links).toContain("/automation-sprint");
    expect(links).toContain("/care-plan");
    expect(links).toContain("/scorecard?source=start-with-ai");
    expect(text).not.toMatch(/undefined|NaN/);
    const faq = [...container.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent!));
    expect(faq.find((b) => b["@type"] === "FAQPage").mainEntity).toHaveLength(startWithAiFaqs.length);
  });

  // Value: protects=an owner whose automation already gives wrong answers finds a first step and a price here;
  //   fails_when=the case, its links or its price goes, or the flat review price is offered for an automation with no
  //   code, which the review's scope leaves out; why_new=the page only covered owners starting out, ChatGPT and
  //   AI-built apps (buyer review, 2026-12-24); seam=next/link mocked; no_claim=what a fix costs
  it("gives a running automation that's wrong a first step, a price and a rescue to read", () => {
    const { container } = render(<StartWithAiPage />);
    const row = [...container.querySelectorAll("h3")].find((h) => /gives us wrong answers/.test(h.textContent ?? ""))!.parentElement!;
    const text = row.textContent ?? "";
    expect(text).toContain("Bring those to a 20-minute call.");
    expect(text).toContain(`For an app with its own code, that's the app review: a flat ${offers.formatReviewPrice()}, with a written report within ${offers.REVIEW_TURNAROUND}`);
    expect(text).toContain("no code of its own, I quote that step after the call");
    expect(text).toContain("a price for the fix before I start it");
    expect(hrefs(row)).toEqual(["/work/automation-rescue", "/app-rescue"]);
  });

  // Value: protects=the page pairs the automation that failed with an AI job that worked, told as Jason's own product
  //   with a person approving every reply; fails_when=either story drops out, the order flips, or the ownership or
  //   approval line goes; why_new=the only story was a failure (buyer review, 2026-12-22); seam=next/link mocked;
  //   no_claim=the dates behind the story, which live in his mail
  it("follows the automation that failed with an AI job that worked", () => {
    const { container } = render(<StartWithAiPage />);
    const text = container.textContent ?? "";
    const [before, after] = startWithAiInboxStory;
    expect(text).toContain(startWithAiStory);
    expect(text.indexOf(before)).toBeGreaterThan(text.indexOf(startWithAiStory));
    expect(text.indexOf(after)).toBeGreaterThan(text.indexOf(before));
    expect(before).toContain("my own product");
    expect(after).toContain("No reply went out until I approved it.");
    expect(hrefs(container)).toContain("/work/volunteerready");
  });

  // Value: protects=an owner gets one real running cost that matches the post it links, and isn't told it's the whole bill;
  //   fails_when=the figure drifts from the post, the link goes, or the line on what it leaves out goes; why_new=the page said
  //   tools are billed to the client and gave no figure (buyer review, 2027-01-01); seam=next/link mocked; no_claim=what
  //   another business would pay
  it("gives a real monthly running cost, what it leaves out and the post behind it", () => {
    const { container } = render(<StartWithAiPage />);
    expect(container.textContent).toContain(startWithAiRunningCost);
    const post = posts["four-dashboards-one-question"].body.map(paragraphText).join(" ");
    expect(post).toContain(`about ${AGENCY_SERVER_MONTHLY} a month`);
    expect(startWithAiRunningCost).toContain(`about ${AGENCY_SERVER_MONTHLY} a month`);
    expect(startWithAiRunningCost).toContain("It doesn't cover the separate database");
    expect(hrefs(container)).toContain("/writing/four-dashboards-one-question");
  });
});

// Value: protects=the pages that sell one kind of sprint name the care plan right beside the sprint price, as optional;
//   fails_when=the line leaves that row, lands on another answer, loses its link or retypes the price;
//   why_new=both pages linked it only in the footer (buyer review, 2026-12-22); seam=next/link mocked; no_claim=layout
describe.each([
  ["/quickbooks-integration", QuickbooksPage],
  ["/spreadsheet-replacement", SpreadsheetPage],
])("%s", (_path, Page) => {
  it("says the care plan comes after the sprint, beside the sprint price", () => {
    const { container } = render(<Page />);
    const links = [...container.querySelectorAll('a[href="/care-plan"]')];
    expect(links).toHaveLength(1);
    const cost = links[0].closest("dd")!.textContent!.trim();
    expect(cost).toContain(`one automation sprint: ${offers.formatSprintPrice()}`);
    expect(cost).toMatch(/starts\. Then I keep it running for /);
    expect(cost.endsWith(`${offers.formatSingleCarePrice()} a month, if you want it.`)).toBe(true);
  });
});

// Value: protects=the three case studies closest to a sprint end with the sprint and the care plan, priced from lib/offers;
//   fails_when=either link drops out, a price is retyped, or the line spreads to a study it wasn't written for;
//   why_new=they linked both offers only in the footer (buyer review, 2026-12-26); seam=next/link and the scroll
//   narrative mocked; no_claim=layout
describe("case study endings", () => {
  const withLine = ["pharma-wms", "print-portal", "automation-rescue"];

  it.each(caseStudySlugs)("%s", async (slug) => {
    const { container } = render(await CaseStudyPage({ params: Promise.resolve({ slug }) }));
    const line = container.querySelector('[data-testid="start-smaller"]');
    if (!withLine.includes(slug)) {
      expect(line).toBeNull();
      return;
    }
    expect(hrefs(line!)).toEqual(["/automation-sprint", "/care-plan"]);
    expect(line!.textContent).toContain(offers.formatSprintPrice());
    expect(line!.textContent).toContain(`${offers.formatSingleCarePrice()} a month, if you want it.`);
    fireEvent.click(line!.querySelector("a")!);
    expect(trackEvent).toHaveBeenLastCalledWith("offer_click", { route: "/automation-sprint", placement: `work-${slug}` });
  });
});

describe("/next", () => {
  const visits: [string | string[] | undefined, string][] = [
    [undefined, "talk-attendee"], // the address typed from a slide or a printed worksheet
    ["talk", "talk-attendee"], // a slide or follow-up email link
    ["worksheet", "worksheet"], // the link inside the PDF
    ["evil&x=1", "talk-attendee"],
    [["worksheet", "talk"], "talk-attendee"],
  ];

  it.each(visits)("counts a visit with utm_source %j as %s, with one button and no price", async (utm, source) => {
    for (const url of ["https://cal.com/example", ""]) {
      vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", url);
      const { container, unmount } = render(
        await AfterTheTalkPage({ searchParams: Promise.resolve({ utm_source: utm }) }),
      );
      const cta = screen.getByTestId("booking-cta");
      expect(new URL(cta.getAttribute("href")!, "https://x.test").searchParams.get("source"), url).toBe(source);
      expect(container.querySelectorAll('a[class*="bg-[var(--accent)]"]'), url).toHaveLength(1);
      expect(container.textContent).not.toMatch(/\$\d/);
      expect(hrefs(container)).toContain(`/scorecard?source=${source}`);
      // The worksheet is offered online too, so the page can't assume a talk.
      expect(container.textContent).not.toMatch(/thanks for coming|after the talk/i);
      unmount();
    }
    expect(normalizeSource(source)).toBe(source);
    expect(scorecardOrigin(`?source=${source}`)).toBe(source);
  });

  it("is linked from /talks, for an attendee who types that address instead", () => {
    expect(hrefs(render(<TalksPage />).container)).toContain("/next");
  });
});

describe("scorecard result", () => {
  function finish(search: string, risky: boolean) {
    window.history.replaceState(null, "", `/scorecard${search}`);
    const { container } = render(<Scorecard />);
    for (const q of SCORECARD_QUESTIONS) {
      const value = risky ? q.riskyAnswer : q.riskyAnswer === "yes" ? "no" : "yes";
      fireEvent.click(container.querySelector(`input[name="${q.id}"][value="${value}"]`)!);
    }
    fireEvent.click(screen.getByRole("button", { name: "See my result" }));
  }

  it("counts the result by the page that sent the visitor", () => {
    finish("?source=talk-attendee", true);
    expect(trackEvent).toHaveBeenCalledWith("scorecard_result", { band: "high", source: "talk-attendee" });
  });

  it("only accepts sources the site emits", () => {
    expect(scorecardOrigin("?source=start-with-ai")).toBe("start-with-ai");
    for (const search of ["", "?source=", "?source=evil", "?source=constructor"]) {
      expect(scorecardOrigin(search), search).toBe("direct");
    }
  });

  it("makes the review the main button for a flagged app, before the email form, and counts the click", () => {
    finish("", true);
    const review = screen.getByRole("link", { name: "See the AI-built app review" });
    expect(review.getAttribute("href")).toBe("/ai-app-review");
    expect(review.className).toContain("bg-[var(--accent)]");
    const email = screen.getByLabelText("Email");
    expect(review.compareDocumentPosition(email) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(review);
    expect(trackEvent).toHaveBeenLastCalledWith("offer_click", { route: "/ai-app-review", placement: "scorecard-high" });
  });

  it("keeps the review a quiet link when nothing was flagged", () => {
    finish("", false);
    expect(screen.getByRole("link", { name: "See what the review covers →" }).className).not.toContain("bg-[var(--accent)]");
  });
});

describe("VolunteerReady", () => {
  it("is the only study with a live link, and it points at the product", () => {
    expect(caseStudies.volunteerready.liveSite?.href).toBe("https://volunteerready.org/");
    expect(caseStudySlugs.filter((slug) => caseStudies[slug].liveSite)).toEqual(["volunteerready"]);
  });

  it("tells the AI story /start-with-ai links here for, with the same facts", () => {
    const story = caseStudies.volunteerready.beats.find((beat) => beat.heading.includes("AI"))?.body ?? "";
    const original = startWithAiInboxStory.join(" ");
    for (const fact of ["three were from real people", "more than three weeks", "twice a day", "The next two reached me the same day", "No reply went out until I approved it."]) {
      expect(original, fact).toContain(fact);
      expect(story, fact).toContain(fact);
    }
  });
});
