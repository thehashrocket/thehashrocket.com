/**
 * @vitest-environment jsdom
 */
// Value: protects=what people wrote about Jason stays word for word, credited by first name and last initial with
//   how they knew him and the year, and only real clients are called clients;
//   fails_when=a quote is reworded or trimmed, a surname slips in, a year or label is dropped, a coworker is called a
//   client, or someone adds Review/rating markup; why_new=first quotes on the site (2026-12-26); seam=none
//   (next/link, next/navigation and the booking link mocked as in the page tests); no_claim=that the person agreed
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

const Home = (await import("@/app/page")).default;
const SprintPage = (await import("@/app/automation-sprint/page")).default;
const AboutPage = (await import("@/app/about/page")).default;
const { confidenceQuote, coworkerQuotes, socialMediaQuote } = await import("@/lib/quotes");

afterEach(cleanup);

const ANNABEL =
  "“He helped me coordinate my social media, so that with one posting from my phone I am reaching out to numerous media outlets. This has saved me time and made me money.”Annabel S., a client from my earlier web work. Written in 2011.";
const BRAD =
  "“Jason doesn't exaggerate his capabilities which has given me the confidence to choose him for a project and move on without revisiting the issue.”Brad G., a client from my earlier web work. Written in 2006.";
const CORY =
  "“The group feedback regarding his code was always very positive, and while he's fantastic for big projects, he's not ‘too good’ for small ones.”Cory R., CEO of an education software company when I worked there. Written in 2016.";
const SEAN =
  "“In my short time working with Jason, he designed a ReactJS application to replace one of our larger legacy Ruby apps, learned GraphQL, and published an iOS application to the App Store.”Sean J., a former teammate. Written in 2016.";

const quotesOn = (page: React.ReactElement) => {
  const { container } = render(page);
  return {
    container,
    quotes: within(container)
      .getAllByTestId("quote")
      .map((el) => el.textContent),
  };
};

describe("quotes", () => {
  it.each([
    ["the homepage", <Home key="home" />, [ANNABEL]],
    ["the sprint page", <SprintPage key="sprint" />, [BRAD]],
    ["the About page", <AboutPage key="about" />, [CORY, SEAN]],
  ])("shows each one word for word with its credit on %s", (_name, page, expected) => {
    const { container, quotes } = quotesOn(page);
    expect(quotes).toEqual(expected);
    for (const figure of container.querySelectorAll('[data-testid="quote"]')) {
      expect(figure.querySelector("blockquote")).not.toBeNull();
      expect(figure.querySelector("figcaption")).not.toBeNull();
      expect(figure.querySelector("a")).toBeNull();
    }
    for (const script of container.querySelectorAll('script[type="application/ld+json"]')) {
      expect(script.textContent).not.toMatch(/"(Review|AggregateRating|Rating)"/);
    }
  });

  it("names people by first name and last initial, and calls only clients clients", () => {
    for (const quote of [socialMediaQuote, confidenceQuote, ...coworkerQuotes]) {
      expect(quote.name).toMatch(/^[A-Z][a-z]+ [A-Z]\.$/);
      expect(/\bclient\b/i.test(quote.who), quote.name).toBe(quote.client);
    }
  });
});
