/**
 * @vitest-environment jsdom
 * Tests for app/ai-app-review/sample-report/page.tsx and the link to it from /ai-app-review.
 */
// Value: protects=the sample report shows every finding in priority order with what it protects, the five offer-page
//   questions are each answered, the "not verified" list renders, and the offer page links to the sample;
//   fails_when=a finding or answer drops off, findings fall out of priority order, the answers drift from the offer
//   page's questions, or the offer page loses its link; why_new=the sample report is new; seam=next/link mocked;
//   no_claim=the findings are true (a person checks that against ModelChef)
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

const { default: React } = await import("react");
const { render } = await import("@testing-library/react");
const { sampleAnswers, sampleFindings, sampleNotVerified } = await import("@/lib/sample-review");
const { scannerQuestions } = await import("@/lib/offer-content");
const reportPage = await import("@/app/ai-app-review/sample-report/page");
const offerPage = await import("@/app/ai-app-review/page");

const PRIORITY_ORDER = ["Fix first", "Fix soon", "When convenient"];

describe("sample AI-built app review", () => {
  it("answers exactly the questions the offer page promises", () => {
    expect(sampleAnswers.map((a) => a.question)).toEqual(scannerQuestions);
  });

  it("lists findings in priority order", () => {
    const ranks = sampleFindings.map((f) => PRIORITY_ORDER.indexOf(f.priority));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it("renders every answer, finding and unverified item", () => {
    const { container } = render(React.createElement(reportPage.default));
    const text = container.textContent ?? "";
    for (const { answer } of sampleAnswers) expect(text).toContain(answer);
    for (const finding of sampleFindings) {
      expect(text).toContain(finding.title);
      expect(text).toContain(finding.protects);
    }
    for (const item of sampleNotVerified) expect(text).toContain(item);
  });

  it("keeps fixed findings on the page and says what changed", () => {
    const { container } = render(React.createElement(reportPage.default));
    const text = container.textContent ?? "";
    for (const finding of sampleFindings.filter((f) => f.fixed)) {
      expect(text).toContain(finding.title);
      expect(text).toContain(finding.fixed!.change);
    }
  });

  it("is linked from the offer page", () => {
    const { container } = render(React.createElement(offerPage.default));
    expect(container.querySelector('a[href="/ai-app-review/sample-report"]')).not.toBeNull();
  });
});
