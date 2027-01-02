/**
 * @vitest-environment jsdom
 */

import { describe, it, expect, beforeAll } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";

beforeAll(() => {
  // Mock matchMedia for useIsMobile hook
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
      addListener: () => {},
      removeListener: () => {},
    }),
  });

  // Mock IntersectionObserver for motion's useInView
  global.IntersectionObserver = class IntersectionObserver {
    readonly root = null;
    readonly rootMargin = "";
    readonly scrollMargin = "";
    readonly thresholds = [0];
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) {
      // Report the target as intersecting. A real IntersectionObserver never
      // calls back synchronously from observe(); it queues the callback.
      // motion 15's useInView relies on that: its callback calls the `stop`
      // returned by observe, which a synchronous call reaches before it is
      // assigned ("Cannot access 'stop' before initialization").
      queueMicrotask(() =>
        this.callback(
          [{ isIntersecting: true, target } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver
        )
      );
    }
    unobserve() {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
});
import { Timeline } from "@/components/ui/Timeline";
import type { CareerEntry } from "@/lib/experience";

const entries: CareerEntry[] = [
  {
    description: "EdTech SaaS platform",
    role: "Senior Software Engineer",
    startYear: 2021,
    endYear: null,
    location: "Remote",
    highlights: ["Built a CRM system", "19% efficiency improvement"],
    technologies: ["React", "Rails"],
  },
  {
    description: "Pharmaceutical distribution",
    role: "Software Engineer",
    startYear: 2018,
    endYear: 2020,
    location: "Sacramento, CA",
    locationSlug: "sacramento",
    highlights: ["Warehouse management system"],
    technologies: ["Rails", "PostgreSQL"],
  },
];

describe("Timeline", () => {
  it("renders career entries with descriptions and roles", () => {
    render(<Timeline entries={entries} />);
    expect(screen.getByText("EdTech SaaS platform")).toBeInTheDocument();
    expect(screen.getByText("Pharmaceutical distribution")).toBeInTheDocument();
    expect(screen.getByText("Senior Software Engineer")).toBeInTheDocument();
  });

  it("renders nothing when given empty array", () => {
    const { container } = render(<Timeline entries={[]} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders Tag components for technologies", () => {
    render(<Timeline entries={entries} />);
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getAllByText("Rails")).toHaveLength(2);
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
  });

  it("renders as a semantic ordered list", () => {
    render(<Timeline entries={entries} />);
    const list = document.querySelector("ol");
    expect(list).toBeInTheDocument();
    const items = document.querySelectorAll("li");
    expect(items.length).toBeGreaterThanOrEqual(entries.length);
  });

  it("renders date ranges", () => {
    render(<Timeline entries={entries} />);
    expect(screen.getByText("2021–Present")).toBeInTheDocument();
    expect(screen.getByText("2018–2020")).toBeInTheDocument();
  });

  // Value: protects=an older job's one-line summary shows on a phone and on a desktop, though its highlights don't;
  //   fails_when=the summary moves behind the expanded tier; why_new=highlights only show on the two newest jobs, so
  //   approved copy for older ones never reached the page; seam=matchMedia mocked; no_claim=how it lays out
  it.each([
    ["desktop", false],
    ["phone", true],
  ])("shows an older entry's summary and case study link on %s", (_size, isPhone) => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({ ...original(query), matches: isPhone })) as typeof window.matchMedia;
    try {
      const older = [2016, 2014, 2012, 2010, 2008].map((startYear) => ({
        ...entries[1],
        description: `Job ${startYear}`,
        startYear,
        endYear: startYear + 2,
        highlights: [`Highlight ${startYear}`],
        summary: `Summary ${startYear}`,
        caseStudy: `study-${startYear}`,
      }));
      render(<Timeline entries={older} />);
      for (const { summary } of older) expect(screen.getByText(summary)).toBeInTheDocument();
      const links = screen.getAllByRole("link", { name: /Read the case study/ });
      expect(links.map((link) => link.getAttribute("href"))).toEqual(older.map(({ caseStudy }) => `/work/${caseStudy}`));
      expect(screen.queryByText("Highlight 2012")).toBeNull();
    } finally {
      window.matchMedia = original;
    }
  });

  it("entries have aria-label with date range", () => {
    render(<Timeline entries={entries} />);
    const items = document.querySelectorAll("ol > li");
    expect(items[0]).toHaveAttribute(
      "aria-label",
      "EdTech SaaS platform, 2021–Present"
    );
  });
});
