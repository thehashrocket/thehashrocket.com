/**
 * @vitest-environment jsdom
 */
// Value: protects=the quotes on the homepage, the sprint page and the care plan page stay word for word, with the name, how they knew Jason and the year;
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

const Home = (await import("@/app/page")).default;
const SprintPage = (await import("@/app/automation-sprint/page")).default;
const CarePlanPage = (await import("@/app/care-plan/page")).default;

afterEach(cleanup);

const ANNABEL =
  "“He helped me coordinate my social media, so that with one posting from my phone I am reaching out to numerous media outlets. This has saved me time and made me money.”Annabel S., a client from my earlier web work. Written in 2011.";
const BRAD =
  "“Jason doesn't exaggerate his capabilities which has given me the confidence to choose him for a project and move on without revisiting the issue.”Brad G., a client from my earlier web work. Written in 2006.";
const KEVIN =
  "“Our company has worked with Jason on multiple projects over the years because we have found him to be not only talented but also reliable.”Kevin A., a client from my earlier web work. Written in 2013.";

describe("client quotes beside the offers", () => {
  it.each([
    ["the homepage", <Home key="home" />, ANNABEL],
    ["the sprint page", <SprintPage key="sprint" />, BRAD],
    ["the care plan page", <CarePlanPage key="care" />, KEVIN],
  ])("shows word for word with its credit on %s", (_name, page, expected) => {
    const { container } = render(page);
    expect(
      within(container)
        .getAllByTestId("quote")
        .map((el) => el.textContent),
    ).toEqual([expected]);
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
