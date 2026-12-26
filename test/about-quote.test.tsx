/**
 * @vitest-environment jsdom
 */
// Value: protects=the quote on About stays word for word, with the name, how they knew Jason and the year;
//   fails_when=a quote is reworded or trimmed, a credit is dropped, or someone adds a link or Review/rating markup;
//   why_new=first quotes on the site (2026-12-26); seam=none (next/link, next/navigation and the booking link
//   mocked as in the page tests); no_claim=that the person agreed
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, within } from "@testing-library/react";

vi.mock("@next/third-parties/google", () => ({ sendGAEvent: vi.fn() }));
vi.mock("next/link", () => ({
  default: ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ prefetch: vi.fn(), push: vi.fn() }) }));
vi.mock("@/components/ui/BookingAnchor", () => ({
  BookingAnchor: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>,
}));

// The career timeline needs browser observers jsdom lacks, and has its own test.
vi.mock("@/components/ui/Timeline", () => ({ Timeline: () => null }));

const AboutPage = (await import("@/app/about/page")).default;

afterEach(cleanup);

const CORY =
  "“The group feedback regarding his code was always very positive, and while he's fantastic for big projects, he's not ‘too good’ for small ones.”Cory R., CEO of an education software company when I worked there. Written in 2016.";

describe("About page quote", () => {
  it("shows word for word with its credit", () => {
    const { container } = render(<AboutPage />);
    expect(
      within(container)
        .getAllByTestId("quote")
        .map((el) => el.textContent),
    ).toEqual([CORY]);
    for (const figure of container.querySelectorAll('[data-testid="quote"]')) {
      expect(figure.querySelector("blockquote")).not.toBeNull();
      expect(figure.querySelector("figcaption")).not.toBeNull();
      expect(figure.querySelector("a")).toBeNull();
    }
    for (const script of container.querySelectorAll('script[type="application/ld+json"]')) {
      expect(script.textContent).not.toMatch(/"(Review|AggregateRating|Rating)"/);
    }
  });
});
