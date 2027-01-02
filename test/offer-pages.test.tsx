/**
 * @vitest-environment jsdom
 * /automation-sprint, /ai-app-review, /care-plan, /print-shops and /talks: offer facts render from
 * lib/offers.ts and the case study, never from retyped copy.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

type AnchorProps = { href: string; children: React.ReactNode; className?: string; "data-testid"?: string };
vi.mock("next/link", () => ({
  default: ({ href, children, className, "data-testid": testId }: AnchorProps) => (
    <a href={href} className={className} data-testid={testId}>
      {children}
    </a>
  ),
}));
vi.mock("@/components/ui/BookingAnchor", () => ({
  BookingAnchor: ({ href, children, testId }: { href: string; children: React.ReactNode; testId?: string }) => (
    <a href={href} data-testid={testId}>
      {children}
    </a>
  ),
}));

const { default: React } = await import("react");
const { render } = await import("@testing-library/react");
const { caseStudies } = await import("@/lib/case-studies");
const offers = await import("@/lib/offers");
const content = await import("@/lib/offer-content");
const { startWithAiFaqs, startWithAiInboxStory } = await import("@/lib/start-with-ai");
const { quickbooksFaqs } = await import("@/lib/quickbooks");
const styles = await import("@/components/ui/styles");
const SprintPage = (await import("@/app/automation-sprint/page")).default;
const ReviewPage = (await import("@/app/ai-app-review/page")).default;
const PrintPage = (await import("@/app/print-shops/page")).default;
const RescuePage = (await import("@/app/app-rescue/page")).default;
const TalksPage = (await import("@/app/talks/page")).default;
const CarePage = (await import("@/app/care-plan/page")).default;
const talk = await import("@/lib/talk");

function jsonLd(container: HTMLElement) {
  return [...container.querySelectorAll('script[type="application/ld+json"]')].map((s) =>
    JSON.parse(s.textContent ?? "{}"),
  );
}

// Rendered per test: testing-library unmounts after each one.
function renderPage(Page: () => React.ReactElement) {
  const { container } = render(React.createElement(Page));
  return { container, text: container.textContent ?? "" };
}

describe("/ai-app-review", () => {
  it("shows the price, turnaround, cap and credit from lib/offers", () => {
    const { container, text } = renderPage(ReviewPage);
    expect(text).toContain(offers.formatReviewPrice());
    expect(text).toContain(offers.REVIEW_TURNAROUND);
    expect(text).toContain(`within ${offers.REVIEW_CREDIT_DAYS} days`);
    if (offers.REVIEW_MONTHLY_CAP !== null) {
      expect(text).toContain(offers.capLine(offers.REVIEW_MONTHLY_CAP, "review", "reviews", offers.HAS_ROOM_FOR_CLIENTS)!);
      expect(text).toContain(offers.REVIEW_CREDIT_TEXT);
    }
    expect(text).toContain(`up to ${offers.REVIEW_MAX_INTEGRATIONS} third-party integrations`);
    expect(container.innerHTML).not.toMatch(/undefined|NaN/);
  });

  it("has one h1 and plain links to the related case studies", () => {
    const { container } = renderPage(ReviewPage);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    for (const slug of ["fleet-security-audit", "automation-rescue"]) {
      expect(container.querySelector(`a[href="/work/${slug}"]`), slug).not.toBeNull();
    }
  });

  it("publishes the Service offer and the FAQ as JSON-LD", () => {
    const { container } = renderPage(ReviewPage);
    const blocks = jsonLd(container);
    const service = blocks.find((b) => b["@type"] === "Service");
    expect(service.offers).toEqual({ "@type": "Offer", price: offers.REVIEW_PRICE, priceCurrency: "USD" });
    expect(service.provider["@id"]).toBe("https://www.jasonshultz.com/#person");
    const faq = blocks.find((b) => b["@type"] === "FAQPage");
    expect(faq.mainEntity).toHaveLength(content.reviewFaqs.length);
    expect(JSON.stringify(faq.mainEntity)).toContain(offers.REVIEW_CREDIT_TEXT);
  });

  // Value: protects=the review page says when the fee is due, in the scope and as a question, and that all of it is credited;
  //   fails_when=either place drops half of the schedule, or the two amounts stop adding up to the fee;
  //   why_new=the page never said when to pay (buyer review, 2026-12-25); seam=none; no_claim=how he invoices
  it("says half is due to start and half when the report is delivered", () => {
    const { container, text } = renderPage(ReviewPage);
    expect(text).toContain("You pay half the fee to start and half when I deliver the report.");
    const faq = jsonLd(container).find((b) => b["@type"] === "FAQPage");
    const answer = faq.mainEntity.find((q: { name: string }) => /When do I pay/.test(q.name)).acceptedAnswer.text;
    expect(answer).toContain(`Half to start, and half when I deliver the report: ${offers.formatUsd(offers.REVIEW_PRICE / 2)} each time.`);
    expect(answer).toContain("a fix, a rebuild or an automation sprint, both halves count toward the credit");
  });

  // Value: protects=an owner handing over access reads that the report is private and the access ends, on the page that asks
  //   for it; fails_when=either half drops off; why_new=only the sample report said it (buyer review, 2026-12-31); seam=none;
  //   no_claim=how access is removed
  it("says the report is private and access ends when the work does", () => {
    expect(renderPage(ReviewPage).text).toContain("Your report is private, and my access to your code and hosting ends when the work does.");
  });

  // Value: protects=setting REVIEW_MONTHLY_CAP to null hides the capacity line instead of printing "null reviews";
  //   fails_when=the null gate is dropped or changed to a truthy check that still renders the sentence;
  //   why_new=the test above only runs with the shipped cap of 3, so the null branch never renders;
  //   seam=none; no_claim=any other offer constant being null-safe
  it("hides the monthly cap line when REVIEW_MONTHLY_CAP is null", async () => {
    vi.resetModules();
    vi.doMock("@/lib/offers", async (importOriginal) => ({
      ...(await importOriginal<typeof import("@/lib/offers")>()),
      REVIEW_MONTHLY_CAP: null,
    }));
    try {
      const UncappedPage = (await import("@/app/ai-app-review/page")).default;
      const { container } = render(React.createElement(UncappedPage));
      const text = container.textContent ?? "";
      expect(text).not.toMatch(/reviews a month/);
      expect(text).not.toMatch(/null/);
      expect(text).toContain(offers.REVIEW_CREDIT_TEXT);
    } finally {
      vi.doUnmock("@/lib/offers");
      vi.resetModules();
    }
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
});

// Value: protects=each offer hero has exactly one booking-cta whether or not Cal.com is set, with no duplicate contact links;
//   fails_when=BookingLink's fallback renders beside the message link, or the testid lands on ClosingCta too;
//   why_new=no test rendered a hero in both booking states; seam=testId/fallback props (used by production heroes);
//   no_claim=Cal.com availability (env stubbed)
describe.each([
  ["/automation-sprint", SprintPage, "automation-sprint"],
  ["/ai-app-review", ReviewPage, "ai-app-review"],
  ["/care-plan", CarePage, "care-plan"],
])("%s hero actions", (_path, Page, source) => {
  it("has one booking-cta with booking on and off", () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "https://example.com/me");
    const on = renderPage(Page).container;
    const ctaOn = on.querySelectorAll('[data-testid="booking-cta"]');
    expect(ctaOn).toHaveLength(1);
    expect(ctaOn[0].textContent).toBe("Book a free 20-minute call");

    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "");
    const off = renderPage(Page).container;
    const ctaOff = off.querySelectorAll('[data-testid="booking-cta"]');
    expect(ctaOff).toHaveLength(1);
    expect(ctaOff[0].textContent).toBe("Send a message");
    expect(ctaOff[0].getAttribute("href")).toBe(`/contact?source=${source}`);
    expect(off.querySelector('[data-testid="offer-summary"]')).not.toBeNull();
    expect(off.querySelector('[data-testid="offer-scope"]')).not.toBeNull();
  });
});

// Value: protects=each offer hero reads scope → price → facts → local line → buttons, and every buyer fact in
//   it is body text, not mono fine print (#108, #110, DD1, DD2); fails_when=a page drops its local line, uses
//   the other page's copy, moves the local line back under the buttons, or styles a fact with a mono/xs class;
//   why_new=#98 added the line; #108 moved it next to the price; seam=none;
//   no_claim=where the line falls on a phone screen (e2e)
describe("offer hero order and buyer facts", () => {
  const follows = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it.each([
    ["/automation-sprint", () => SprintPage, () => content.sprintLocalLine],
    ["/ai-app-review", () => ReviewPage, () => content.reviewLocalLine],
  ])("%s puts its own local line between the price and the buttons", (_path, page, line) => {
    const { container } = renderPage(page());
    const hero = container.querySelector("section")!;
    const [scope, summary, local, cta] = ["offer-scope", "offer-summary", "offer-local", "booking-cta"].map(
      (id) => hero.querySelector(`[data-testid="${id}"]`)!,
    );
    expect(local.textContent).toBe(line());
    expect(follows(scope, summary) && follows(summary, local) && follows(local, cta)).toBe(true);
    expect(local.className).toContain(styles.heroFact);
    expect(summary.className).toContain("text-lg");
    // No buyer fact in the hero is mono fine print (the eyebrow label and the price line are mono on purpose).
    for (const p of hero.querySelectorAll("p")) {
      if (p === summary || p.className === styles.eyebrow) continue;
      expect(p.className, p.textContent ?? "").not.toMatch(/font-mono|text-xs/);
    }
  });

  // Value: protects=the sprint's "Price depends…" condition stays body text, not mono fine print (#110);
  //   fails_when=the line goes back to font-mono text-xs muted; why_new=#110 named this exact line; seam=none;
  //   no_claim=how it reads on a phone (e2e first-screen check)
  it("sets the sprint's price condition as a buyer fact", () => {
    const { container } = renderPage(SprintPage);
    const fact = [...container.querySelectorAll("p")].find((p) => p.textContent?.startsWith("Price depends"))!;
    expect(fact.className).toContain(styles.heroFact);
  });
});

describe("/automation-sprint", () => {
  it("shows the price range, weeks, systems cap and capacity from lib/offers", () => {
    const { container, text } = renderPage(SprintPage);
    expect(text).toContain(offers.formatUsdRange(offers.SPRINT_PRICE_MIN, offers.SPRINT_PRICE_MAX));
    expect(text).toContain(`${offers.SPRINT_WEEKS} weeks`);
    expect(text).toContain(`up to ${offers.SPRINT_MAX_SYSTEMS}`);
    const cap = offers.capLine(offers.SPRINT_MONTHLY_CAP, "sprint", "sprints", offers.HAS_ROOM_FOR_CLIENTS);
    if (cap) expect(text).toContain(cap);
    for (const term of content.sprintTerms) expect(text).toContain(term);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.innerHTML).not.toMatch(/undefined|NaN/);
  });

  // Value: protects=the sprint page promises the same two weeks next to the old way as the pages that lead to it, and
  //   says they are the 14 days of free fixes, not a second window; fails_when=the step or the term drops either half;
  //   why_new=only the QuickBooks and AI pages said it (buyer review, 2026-12-22); seam=none;
  //   no_claim=how the comparison is run with a client
  it("runs next to the old way for the same 14 days as the free fixes", () => {
    const { text } = renderPage(SprintPage);
    expect(text).toContain("For the first two weeks after handoff it runs next to the old way");
    expect(text).toContain("For 14 days after handoff, the same two weeks it runs next to the old way");
  });

  // Value: protects=the sprint page says when the money is due, in the terms and as a question buyers ask;
  //   fails_when=any place drops half of the schedule, makes the second half due with the result unmet, or the free fixes
  //   stop surviving the second payment; why_new=the second half was due at go-live even if the result missed (buyer review,
  //   2026-12-31); seam=none; no_claim=how he invoices
  it("says half is due to start and half the day the result passes", () => {
    const { container, text } = renderPage(SprintPage);
    expect(text).toContain("You pay half the price to start and half on the day the result passes the success metric.");
    expect(container.querySelector("ol")!.textContent).toContain("The second half of the price is due the day it passes.");
    expect(content.sprintTerms.join(" ")).toContain("If it misses, the second half waits until it passes.");
    expect(text).not.toMatch(/half on the day it goes live/);
    // What happens if it never passes (owner decision, 2027-01-02): in the terms, the example scope and the FAQ below.
    expect(content.sprintTerms).toContain(offers.SPRINT_NEVER_PASSES_TEXT);
    expect(container.querySelector('[data-testid="sample-scope"]')!.textContent).toContain(offers.SPRINT_NEVER_PASSES_TEXT);
    const faq = jsonLd(container).find((b) => b["@type"] === "FAQPage");
    const answer = faq.mainEntity.find((q: { name: string }) => /When do I pay/.test(q.name)).acceptedAnswer.text;
    expect(answer).toMatch(/^Half to start, and half on the day the result passes the success metric in your scope\./);
    expect(answer).toContain("If it misses, the second half waits until it passes.");
    expect(answer).toContain(offers.SPRINT_NEVER_PASSES_TEXT);
    expect(answer).toContain("14 days of free fixes still apply");
  });

  // Value: protects=a buyer sees an example scope, labeled as made up, whose metric can be checked on the day the second
  //   payment depends on; fails_when=the label goes, a row drops out, or its price, weeks or payment drift from the terms;
  //   why_new=the page never showed a success metric (buyer review, 2027-01-01); seam=none; no_claim=what a real scope says
  it("shows an example scope with a metric that can be checked on handoff day", () => {
    const { container, text } = renderPage(SprintPage);
    expect(text).toContain("I made this job up to show you what you'd be signing. It isn't a client's project.");
    const scope = container.querySelector('[data-testid="sample-scope"]')!;
    expect(scope.querySelectorAll("dt")).toHaveLength(content.sampleScope.length);
    const row = (label: string) => [...scope.querySelectorAll("dt")].find((dt) => dt.textContent === label)!.nextElementSibling!.textContent;
    expect(row("Success metric")).toMatch(/^On handoff day, 20 complete orders/);
    expect(row("Price")).toContain(offers.formatSprintPrice());
    expect(row("Price")).toContain("Half to start, and half on the day all 20 orders pass.");
    expect(row("Time")).toContain(`${offers.SPRINT_WEEKS} weeks`);
    expect(row("After handoff")).toContain("For 14 days");
  });

  // Value: protects=every sprint example links the case study that backs it (claims rule);
  //   fails_when=an example's proofSlug stops matching a case study or the link is dropped;
  //   why_new=new page; seam=none; no_claim=the case study proves sprint-sized delivery
  it("links each example to the case study behind it", () => {
    const { container } = renderPage(SprintPage);
    for (const example of content.sprintExamples) {
      expect(caseStudies[example.proofSlug], example.title).toBeDefined();
      expect(container.querySelector(`a[href="/work/${example.proofSlug}"]`), example.title).not.toBeNull();
    }
  });

  // Value: protects=an owner sent here from /start-with-ai finds an AI job and what happens to customer data, as Jason's own
  //   product with a person approving replies; fails_when=the example goes, drifts from the story it retells or reads as a
  //   client's, or the scope step drops the data promise /start-with-ai makes; why_new=the main text never mentioned AI (buyer
  //   review, 2026-12-30); seam=none; no_claim=what a given AI job needs
  it("shows an AI job from his own product and settles customer data in the scope", () => {
    const { container } = renderPage(SprintPage);
    const example = [...container.querySelectorAll("h3")].find((h) => /with AI/.test(h.textContent ?? ""))!.parentElement!;
    expect(example.querySelector('a[href="/work/volunteerready"]')).not.toBeNull();
    expect(example.textContent).toContain("my own product");
    const story = startWithAiInboxStory.join(" ");
    for (const fact of ["twice a day", "a note on what each one needed", "No reply went out until I approved it."]) {
      expect(example.textContent, fact).toContain(fact);
      expect(story, fact).toContain(fact);
    }
    const promise = "before anything gets connected: which data the job needs, where it goes and what stays out.";
    expect(container.querySelector("ol")!.textContent).toContain(promise);
    expect(startWithAiFaqs.map((faq) => faq.answer).join(" ")).toContain(promise);
  });

  it("publishes the price range and FAQ as JSON-LD and mounts no scene", () => {
    const { container } = renderPage(SprintPage);
    const blocks = jsonLd(container);
    const service = blocks.find((b) => b["@type"] === "Service");
    expect(service.offers).toEqual({
      "@type": "AggregateOffer",
      lowPrice: offers.SPRINT_PRICE_MIN,
      highPrice: offers.SPRINT_PRICE_MAX,
      priceCurrency: "USD",
    });
    const faq = blocks.find((b) => b["@type"] === "FAQPage");
    expect(faq.mainEntity).toHaveLength(content.sprintFaqs.length);
    expect(container.querySelector('[data-testid="current-scene"]')).toBeNull();
  });
});

// Value: protects=both pages tell a buyer they own the code and what happens if Jason is away; fails_when=either page
//   drops the answer or hints at a backup person he doesn't have; why_new=the scorecard asks owners this and neither
//   page answered it (buyer review, 2026-12-25); seam=none; no_claim=how the code and logins are handed over
describe.each([
  ["/automation-sprint", SprintPage],
  ["/care-plan", CarePage],
])("%s code ownership", (_path, Page) => {
  it("says the client owns the code and any developer can pick it up", () => {
    const faq = jsonLd(renderPage(Page).container).find((b) => b["@type"] === "FAQPage");
    const answer = faq.mainEntity.find((q: { name: string }) => /Who owns the code/.test(q.name)).acceptedAnswer.text;
    expect(answer).toMatch(/^You own the code/);
    expect(answer).toMatch(/If I'm away, .*any developer can pick it up/);
    expect(answer).not.toMatch(/backup|partner|colleague|my team/i);
    expect(answer).toMatch(/accounts .*in your name/);
    expect(answer).toContain("you keep the main login");
  });
});

// Value: protects=the same-business-day reply names its exception wherever its hours are given, and in the FAQ;
//   fails_when=the exception drops out, or it promises notice of a sick day; why_new=the promise had no exception for
//   time off (owner decision, 2026-12-25); seam=none; no_claim=how clients are told
it("/care-plan says planned days off are the exception to the reply, told ahead of time", () => {
  expect(content.careReplyWindow).toContain("The exception is a planned day off, and I tell you about those ahead of time.");
  const { container, text } = renderPage(CarePage);
  expect(text.split(content.careReplyWindow)).toHaveLength(3);
  const faq = jsonLd(container).find((b) => b["@type"] === "FAQPage");
  expect(JSON.stringify(faq)).toContain("I tell you about planned days off ahead of time.");
});

// Value: protects=/care-plan renders its range, hours, coverage, terms and cap from lib/offers and lib/offer-content,
//   publishes a monthly price spec, keeps updates out of the hours, priced by how many it covers, and the two offer pages link to it (#89);
//   fails_when=a number is retyped, a coverage row or term drops, the cap line uses the monthly wording, or a link is lost;
//   why_new=/care-plan is new; seam=none; no_claim=whether the coverage promises are kept (owner sign-off)
describe("/care-plan", () => {
  it("renders the range, hours, coverage rows, terms and client cap", () => {
    const { container, text } = renderPage(CarePage);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelector('[data-testid="offer-summary"]')?.textContent).toBe(
      `${offers.formatCarePrice()}/month · ${offers.formatCareHours()} hours included`,
    );
    for (const row of content.careCoverage) {
      expect(text, row.title).toContain(row.title);
      expect(text, row.title).toContain(row.body);
    }
    expect(text).toContain(content.careReplyWindow);
    // #89: updates are part of the base price, and the price is scoped by how many sites, apps and automations it covers.
    expect(text).toContain("Updates are included and don't use your hours.");
    // The hours-out line must not promise that every update is free of hours (the terms say a breaking one isn't).
    expect(content.careHoursOut).toContain("Routine and security updates never count toward your hours");
    // Both tiers spelled out, so two apps is never a guess.
    const tiers = container.querySelector('[data-testid="care-tiers"]')?.textContent ?? "";
    expect(tiers).toContain(`1 site, app or automation${offers.formatUsd(offers.CARE_PLAN_MIN)} a month${offers.CARE_PLAN_HOURS} hours included`);
    expect(tiers).toContain(
      `2–${offers.CARE_PLAN_MAX_ITEMS} sites, apps or automations${offers.formatUsd(offers.CARE_PLAN_MAX)} a month${offers.CARE_PLAN_MAX_HOURS} hours included`,
    );
    expect(tiers).toContain(`More than ${offers.CARE_PLAN_MAX_ITEMS}Quoted`);
    // Every onboarding path names its cost, and the AI-built path links the review at its real price.
    for (const row of content.careOnboarding) expect(text, row.from).toContain(row.detail);
    expect(text).toContain(`The AI-built app review is the onboarding check: ${offers.formatReviewPrice()}.`);
    expect(text).toContain("quoted after a 20-minute call");
    const links = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(links).toContain("/ai-app-review");
    const terms = [...container.querySelectorAll('[data-testid="care-terms"] dt')].map((dt) => dt.textContent);
    expect(terms).toEqual(content.careTerms.map((t) => t.term));
    expect(text).toContain(offers.clientCapLine(offers.CARE_PLAN_MAX_CLIENTS, offers.HAS_ROOM_FOR_CLIENTS)!);
    expect(text).not.toContain("a month. Ask about the next available start.");
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/automation-sprint");
  });

  // Value: protects=an owner with an automation can see that wrong results are watched for, what the checks can't do,
  //   and that one automation costs the one-item price however many systems it connects, on both pages; fails_when=the row or its limit goes, it promises an answer
  //   outside office hours, or a page counts connected systems again; why_new=the plan only covered outages (buyer review,
  //   2026-12-23) and a sprint's upkeep went by the systems it connects until 2026-12-27; seam=none; no_claim=which checks a client gets
  it("covers bad or missing data and prices one automation as one, however many systems it connects", () => {
    const care = renderPage(CarePage).text;
    const row = content.careCoverage.find((r) => r.title === "Bad or missing data")!;
    expect(row.body).toContain("For one I built or fixed, monitoring also runs checks we agree on before coverage starts");
    expect(row.body).toContain("not every possible mistake");
    expect(row.note).toBe(content.careReplyWindow);
    const one = offers.formatUsd(offers.CARE_PLAN_MIN);
    const price = `An automation counts as one, however many systems it connects, so what one sprint builds is ${one} a month.`;
    expect(care).toContain(price);
    expect(content.careFaqs[0].answer).toContain(price);
    const sprint = renderPage(SprintPage).text;
    expect(sprint).toContain(`The care plan keeps it running: ${one} a month, ${offers.CARE_PLAN_HOURS} hours included.`);
    expect(sprint).toContain("can move the sprint's price, but not this one.");
    expect(sprint).toContain("I also watch for bad or missing data");
  });

  // Value: protects=an owner with a web and a mobile app sees they count as two, what the pair costs, and who does the app store
  //   releases; fails_when=the counting rule leaves the price section or the FAQ, or the releases go unmentioned; why_new=the
  //   plan never mentioned mobile (buyer review, 2026-12-28); seam=none; no_claim=how long a store's review takes
  it("counts a web app and its mobile app as two and says who handles app store releases", () => {
    const { text } = renderPage(CarePage);
    expect(content.carePriceLine).toContain("A web app and its mobile app count as two.");
    expect(text).toContain(content.carePriceLine);
    const updates = content.careCoverage.find((r) => r.title === "Updates")!;
    expect(updates.note).toContain("the app store accounts are yours and I handle the releases");
    expect(text).toContain(updates.note!);
    const answer = content.careFaqs.find((faq) => /mobile apps/.test(faq.question))!.answer;
    expect(answer).toContain(`${offers.formatUsd(offers.CARE_PLAN_MAX)} a month for the pair, with ${offers.CARE_PLAN_MAX_HOURS} hours included`);
  });

  it("publishes a monthly price range and the FAQ as JSON-LD", () => {
    const blocks = jsonLd(renderPage(CarePage).container);
    const service = blocks.find((b) => b["@type"] === "Service");
    expect(service.offers.priceSpecification).toEqual({
      "@type": "UnitPriceSpecification",
      minPrice: offers.CARE_PLAN_MIN,
      maxPrice: offers.CARE_PLAN_MAX,
      priceCurrency: "USD",
      unitCode: "MON",
    });
    expect(blocks.find((b) => b["@type"] === "FAQPage").mainEntity).toHaveLength(content.careFaqs.length);
  });

  // Value: protects=the review page names the one-app price on its care plan link; fails_when=the price drops out or becomes
  //   the range; why_new=the link had no price (buyer review, 2026-12-27); seam=none; no_claim=an app that is more than one system
  it("has its one-app price on the review page's link", () => {
    const link = renderPage(ReviewPage).container.querySelector('a[href="/care-plan"]')!;
    expect(link.textContent).toContain(`${offers.formatUsd(offers.CARE_PLAN_MIN)} a month for one app`);
  });

  it("is linked from both offer pages, and the sprint no longer says upkeep is on request", () => {
    for (const Page of [SprintPage, ReviewPage]) {
      const hrefs = [...renderPage(Page).container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      expect(hrefs).toContain("/care-plan");
    }
    const sprint = renderPage(SprintPage).text;
    expect(sprint).not.toContain("on request");
  });
});

describe("/print-shops", () => {
  const study = caseStudies["print-portal"];

  it("renders every Print Portal result and workflow step", () => {
    const { text } = renderPage(PrintPage);
    for (const result of study.results) expect(text).toContain(result);
    for (const step of study.diagram) expect(text).toContain(step);
    expect(text).toContain("One print shop, after rollout:");
  });

  // Value: protects=a print shop owner sees what connecting, building and upkeep cost, from lib/offers, beside each answer
  //   and in the FAQ; fails_when=a cost drops out, a build is priced like a sprint, or the care plan loses its link;
  //   why_new=the page had no price and no care plan (buyer review, 2026-12-27); seam=none; no_claim=what a given shop pays
  it("prices each answer, with the care plan after the sprint and the build", () => {
    const { container } = renderPage(PrintPage);
    const cost = (path: string) => {
      const row = [...container.querySelectorAll("h3")].find((h) => h.textContent === path)!.parentElement!;
      const dd = [...row.querySelectorAll("dt")].find((dt) => dt.textContent === "Cost")!.nextElementSibling!;
      return { text: dd.textContent!.trim(), hrefs: [...dd.querySelectorAll("a")].map((a) => a.getAttribute("href")) };
    };
    const buy = cost("Configure a packaged print MIS");
    expect(buy.text).not.toMatch(/\$/);
    expect(buy.hrefs).toEqual([]);
    const connect = cost("Connect what you already run");
    expect(connect.text).toContain(`one automation sprint: ${offers.formatSprintPrice()}, ${offers.SPRINT_WEEKS} weeks`);
    expect(connect.text).toContain(`Then I keep it running for ${offers.formatSingleCarePrice()} a month, if you want it.`);
    expect(connect.hrefs).toEqual(["/care-plan"]);
    const build = cost("Build custom");
    expect(build.text).toContain(`Larger builds start at ${offers.formatUsd(offers.BUILD_PRICE_FLOOR)}.`);
    expect(build.text).toContain(`Then I keep it running for ${offers.careRangeText()}, if you want it.`);
    expect(build.text).not.toContain(offers.formatSprintPrice());
    expect(build.hrefs).toEqual(["/care-plan"]);
    expect([...container.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toContain("/custom-applications");

    const faq = jsonLd(container).find((b) => b["@type"] === "FAQPage");
    const answer = faq.mainEntity.find((q: { name: string }) => q.name === "What does it cost?").acceptedAnswer.text;
    for (const price of [offers.formatSprintPrice(), offers.formatUsd(offers.BUILD_PRICE_FLOOR), offers.careTiersText()]) {
      expect(answer).toContain(price);
    }
  });

  // Value: protects=a print shop on QuickBooks Desktop reads that he works with it, in the words of the page it links;
  //   fails_when=either version drops out of the answer, the two pages disagree, or the link goes; why_new=the answer named
  //   only QuickBooks Online (buyer review, 2027-01-02); seam=none; no_claim=that a given shop's file can be connected
  it("says QuickBooks Online or Desktop, and links the QuickBooks page", () => {
    const { container } = renderPage(PrintPage);
    const row = [...container.querySelectorAll("details")].find((d) => /Will it work with QuickBooks\?/.test(d.textContent ?? ""))!;
    expect(row.textContent).toContain("Yes, Online or Desktop.");
    expect([...row.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/quickbooks-integration"]);
    const source = quickbooksFaqs.find((faq) => /Online or Desktop/.test(faq.question))!.answer;
    expect(source).toMatch(/^Both\./);
    const fact = "I built the print shop's integration on QuickBooks Desktop, then moved it to QuickBooks Online when the shop switched";
    expect(source).toContain(fact);
    expect(row.textContent).toContain(fact);
  });

  it("keeps the MIS comparison out of the FAQ JSON-LD and mounts no scene", () => {
    const { container, text } = renderPage(PrintPage);
    const faq = jsonLd(container).find((b) => b["@type"] === "FAQPage");
    expect(JSON.stringify(faq)).not.toMatch(/packaged print MIS/i);
    expect(text).toMatch(/packaged print MIS/i);
    expect(container.querySelector('[data-testid="current-scene"]')).toBeNull();
    expect(container.innerHTML).not.toMatch(/undefined|NaN/);
  });
});

// Value: protects=an owner with a troubled app sees when a fix is paid for, what happens if it doesn't hold, what upkeep
//   costs, and where a rebuild is explained; fails_when=the steps or the FAQ drop a term, the care plan loses its price, or
//   the build page loses its link; why_new=the page named none of them (buyer review, 2026-12-29); seam=none;
//   no_claim=what a given fix costs
describe("/app-rescue", () => {
  it("says how a fix is paid for and covered, prices one app's upkeep and links the build page", () => {
    const { container } = renderPage(RescuePage);
    expect(offers.RESCUE_FREE_FIX_DAYS).toBe(14);
    expect(offers.RESCUE_FIX_PAYMENT_TEXT).toMatch(/half to start and half when the fix is live/);
    expect(offers.RESCUE_FREE_FIX_TEXT).toMatch(/same problem comes back within 14 days of the fix going live, I fix it again at no charge/);
    const steps = container.querySelector("ol")!.textContent!;
    const faq = jsonLd(container).find((b) => b["@type"] === "FAQPage");
    const answer = faq.mainEntity.find((q: { name: string }) => /When do I pay for a fix/.test(q.name)).acceptedAnswer.text;
    for (const term of [offers.RESCUE_FIX_PAYMENT_TEXT, offers.RESCUE_FREE_FIX_TEXT]) {
      expect(steps).toContain(term);
      expect(answer).toContain(term);
    }
    expect(steps).toContain(`For one app, that's ${offers.formatSingleCarePrice()} a month.`);
    // The review's price sits in the steps, not only in a closed FAQ, and a rebuild earns the credit (2026-12-30).
    expect(steps).toContain(`For a single app, that's the review: a flat ${offers.formatReviewPrice()}`);
    expect(container.querySelector("dl")!.closest("section")!.textContent).toContain("the review fee is credited toward the rebuild");
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(expect.arrayContaining(["/care-plan", "/custom-applications"]));
    expect(container.innerHTML).not.toMatch(/undefined|NaN/);
  });
});

// Value: protects=/talks leads with the owner's title, asks for a date first, shows the takeaways and minutes
//   from their single sources, and carries no price or Service JSON-LD;
//   fails_when=the H1 drifts from TALK_TITLE, booking leads, the testid lands twice, or a price appears;
//   why_new=/talks is new; seam=none; no_claim=how the title reads to an organizer (owner sign-off)
describe("/talks", () => {
  it("renders the title, summary, takeaways and links", () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "");
    const { container, text } = renderPage(TalksPage);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelector("h1")?.textContent).toBe(talk.TALK_TITLE);
    expect(container.querySelector('[data-testid="offer-summary"]')?.textContent).toMatch(
      new RegExp(`Free · ${offers.TALK_MINUTES_MIN}–${offers.TALK_MINUTES_MAX} min · for chambers, SBDCs and business groups`),
    );
    expect(container.querySelector('[data-testid="offer-scope"]')?.textContent).toBe(content.talkScope);
    for (const takeaway of talk.TALK_TAKEAWAYS) expect(text).toContain(takeaway);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/work/automation-rescue");
    expect(hrefs).toContain("/automation-sprint");
    expect(hrefs.filter((h) => h === "/contact?source=talks").length).toBeGreaterThanOrEqual(2);
    expect(text).not.toMatch(/\$\d/);
    expect(jsonLd(container)).toEqual([]);
    expect(container.innerHTML).not.toMatch(/undefined|NaN/);
  });

  // Value: protects=an organizer sees who is speaking: photo, name, bio, a way to the full story, and the bio
  //   says it once; fails_when=the speaker block is dropped or the old one-liner comes back beside it;
  //   why_new=#99; seam=none; no_claim=how the photo looks (e2e/visual)
  it("introduces the speaker with a photo, a short bio and a link to /about", () => {
    const { container, text } = renderPage(TalksPage);
    const section = container.querySelector('section[aria-labelledby="speaker"]')!;
    expect(section.querySelector("h2#speaker")?.textContent).toBe("Your speaker");
    expect(section.querySelector('img[alt="Jason Shultz"]')).not.toBeNull();
    expect(section.textContent).toContain("20+ years building and fixing business software");
    const hrefs = [...section.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/work/automation-rescue", "/about"]);
    expect(text).not.toContain("I build and fix automations for small businesses.");
    const headings = [...container.querySelectorAll("h1, h2")].map((h) => h.tagName);
    expect(headings[0]).toBe("H1");
    expect(headings[1]).toBe("H2");
  });

  // Value: protects=/talks shows the program abstract organizers paste, and a download link to the worksheet PDF;
  //   fails_when=the abstract section or the worksheet link is dropped, or the link loses download or its href;
  //   why_new=#131 adds both and the /talks tests above assert neither; seam=none;
  //   no_claim=the PDF's content (routes.test.ts checks the file exists in public/)
  it("gives organizers the abstract and the worksheet download", () => {
    const { container, text } = renderPage(TalksPage);
    expect(text).toContain(`${talk.TALK_ABSTRACT.lead} ${talk.TALK_ABSTRACT.body}`);
    const worksheet = [...container.querySelectorAll("a")].filter((a) => a.getAttribute("href") === talk.WORKSHEET.href);
    expect(worksheet).toHaveLength(1);
    expect(worksheet[0].hasAttribute("download")).toBe(true);
    expect(worksheet[0].textContent).toBe(`${talk.WORKSHEET.label} (PDF)`);
  });

  it("asks about a date first, with booking as the secondary action", () => {
    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "https://example.com/me");
    const on = renderPage(TalksPage).container;
    const ctaOn = on.querySelectorAll('[data-testid="booking-cta"]');
    expect(ctaOn).toHaveLength(1);
    expect(ctaOn[0].textContent).toBe("Ask about a date");
    expect(on.textContent).toContain("Or book a call to plan it");

    vi.stubEnv("NEXT_PUBLIC_CALCOM_URL", "");
    const off = renderPage(TalksPage).container;
    const ctaOff = off.querySelectorAll('[data-testid="booking-cta"]');
    expect(ctaOff).toHaveLength(1);
    expect(ctaOff[0].textContent).toBe("Ask about a date");
    expect(off.textContent).not.toContain("Or book a call to plan it");
  });
});
