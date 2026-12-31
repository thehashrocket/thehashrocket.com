/**
 * @vitest-environment jsdom
 * The Cal.com fallback: with NEXT_PUBLIC_CALCOM_URL unset, no CTA may render a
 * dead booking button or a link from the contact page back to itself.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";

vi.mock("next/link", () => ({
  default: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));

vi.mock("@/lib/actions", () => ({ submitContact: vi.fn() }));

const { ClosingCta } = await import("@/components/ui/ClosingCta");
const ContactPage = (await import("@/app/contact/page")).default;

const CAL_URL = "https://example.com/me";

function links(container: HTMLElement) {
  return [...container.querySelectorAll("a")].map((a) => ({
    text: a.textContent,
    href: a.getAttribute("href"),
  }));
}

async function renderContactPage(source?: string | string[]) {
  return render(await ContactPage({ searchParams: Promise.resolve({ source }) }));
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("ClosingCta", () => {
  // Value: protects=without Cal.com the CTA is one link to the form, keeping the source;
  //   fails_when=the BookingLink null branch or the secondary-link gate is removed or inverted;
  //   why_new=site.test.ts covers the URL helpers only, no test renders either component;
  //   seam=none; no_claim=next/link navigation (mocked as a plain anchor)
  it("offers a single contact link when Cal.com is unset", () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "");
    const { container } = render(<ClosingCta source="stockton" />);
    expect(links(container)).toEqual([
      { text: "Start a conversation", href: "/contact?source=stockton" },
    ]);
  });

  // Value: protects=with Cal.com the CTA books in a new tab and still offers the form, both tagged;
  //   fails_when=the source is dropped from either link or the external link loses target/rel;
  //   why_new=site.test.ts checks the URL string, not what the buttons link to;
  //   seam=none; no_claim=Cal.com honours ?source= (env stubbed with a fake URL)
  it("offers booking and the form when Cal.com is set", () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", CAL_URL);
    const { container } = render(<ClosingCta source="stockton" />);
    expect(links(container)).toEqual([
      { text: "Book a free 20-minute call", href: `${CAL_URL}?source=stockton` },
      { text: "Send a message", href: "/contact?source=stockton" },
    ]);
    const booking = container.querySelector(`a[href^='${CAL_URL}']`);
    expect(booking?.getAttribute("target")).toBe("_blank");
    expect(booking?.getAttribute("rel")).toContain("noopener");
  });
});

describe("ContactPage", () => {
  // Value: protects=the contact page shows booking only with Cal.com, forwards only known sources and tags the rest "contact";
  //   fails_when=the booking gate goes, a raw ?source= reaches Cal.com or the hidden form field, or a visit from
  //   "Let's Talk" books a call with no source (buyer review, 2026-12-27);
  //   why_new=e2e opens /contact without a source and with no Cal.com assertion; nothing covers the gate;
  //   seam=none; no_claim=real searchParams parsing or form submission (props passed directly)
  it("gates booking on Cal.com and forwards only known sources", async () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "");
    const unset = (await renderContactPage("home")).container;
    expect(links(unset).map((l) => l.text)).not.toContain("Start a conversation");
    expect(unset.querySelector("input[name='source']")?.getAttribute("value")).toBe("home");

    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", CAL_URL);
    const known = (await renderContactPage("home")).container;
    expect(links(known)).toContainEqual({
      text: "Book a free 20-minute call",
      href: `${CAL_URL}?source=home`,
    });

    // No source is how the nav's "Let's Talk" arrives.
    for (const unknown of [undefined, "evil&x=1", ["home", "work"]]) {
      const page = (await renderContactPage(unknown)).container;
      expect(links(page)).toContainEqual({ text: "Book a free 20-minute call", href: `${CAL_URL}?source=contact` });
      expect(page.querySelector("input[name='source']")).toBeNull();
    }
  });

  // Value: protects=/contact preselects the project type per offer source and shows only that offer's context line;
  //   fails_when=page stops passing projectTypeForSource, the intro map mis-keys a source, or a talk source shows prices or timelines;
  //   why_new=the intro became a per-source map; the timeline and next steps now follow the project type; seam=none;
  //   no_claim=real searchParams parsing or server action submission
  it("tailors the intro, preselect and fields to each source", async () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "");
    const cases: [string | string[] | undefined, string, RegExp, boolean][] = [
      ["ai-app-review", "AI-built app review", /You came from the AI-built app review page\./, true],
      ["automation-sprint", "Automation sprint", /You came from the automation sprint page\./, true],
      ["care-plan", "Ongoing support", /You came from the care plan page\./, true],
      ["custom-applications", "New build", /You came from the custom applications page\./, true],
      ["start-with-ai", "Starting with AI", /You came from the “Where do I start with AI\?” page\./, true],
      ["talks", "A talk for my group", /Tell me about your group/, false],
      ["talk-attendee", "", /Heard me speak\?/, true],
      ["worksheet", "", /Filled in the worksheet\?/, true],
      ["print-shops", "New build", /Start with a/, true],
      ["quickbooks-integration", "Automation sprint", /You came from the QuickBooks integration page\./, true],
      ["app-rescue", "Rescue", /You came from the app rescue page\./, true],
      ["spreadsheet-replacement", "New build", /You came from the spreadsheet replacement page\./, true],
      ["home", "", /Start with a/, true],
      ["evil&x=1", "", /Start with a/, true],
      [["home", "work"], "", /Start with a/, true],
      [undefined, "", /Start with a/, true],
    ];
    for (const [source, projectType, intro, hasTimeline] of cases) {
      const { container, unmount } = await renderContactPage(source);
      const label = JSON.stringify(source);
      expect(container.querySelector<HTMLSelectElement>("#projectType")?.value, label).toBe(projectType);
      expect(container.textContent, label).toMatch(intro);
      expect(container.querySelector("#timeline") !== null, label).toBe(hasTimeline);
      const steps = container.querySelector('[data-testid="next-steps"]')?.textContent ?? "";
      const expectedSteps =
        source === "talks"
          ? /We pick a date and a format\./
          : source === "automation-sprint" || source === "quickbooks-integration"
            ? /We do a 20-minute call about the process\./
            : source === "start-with-ai"
              ? /We do a 20-minute call about the job you’d hand off first\./
              : source === "ai-app-review"
                ? /confirm the app fits the review’s scope\./
                : /We do a 20-minute call\./;
      expect(steps, label).toMatch(expectedSteps);
      // The offer's price line sits with its steps, only for the priced offers.
      const terms = container.querySelector('[data-testid="offer-terms"]')?.textContent ?? null;
      if (source === "automation-sprint" || source === "quickbooks-integration" || source === "start-with-ai") expect(terms, label).toMatch(/fixed before work starts/);
      else if (source === "ai-app-review") expect(terms, label).toMatch(/It's a flat \$/);
      else if (source === "app-rescue") expect(terms, label).toMatch(/Most rescues start with a written review/);
      else if (source === "care-plan") expect(terms, label).toMatch(/a month, with \d+–\d+ hours included\./);
      else if (source === "custom-applications") expect(terms, label).toMatch(/Builds start at \$.*A paid discovery comes first/);
      else expect(terms, label).toBeNull();
      if (source === "talks" || source === "talk-attendee" || source === "worksheet") {
        expect(container.textContent, label).not.toMatch(/\$\d/);
      }
      unmount();
    }
  });
});
