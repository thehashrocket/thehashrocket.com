/**
 * @vitest-environment jsdom
 * Value: protects=the Stockton page leads with the sprint price and links the sprint, care plan and AI pages in its body;
 *   fails_when=the hero goes back to the lowest price, a link drops, or a price is retyped;
 *   why_new=the page sold a "fixed-price start" and linked no offer (buyer review, 2026-12-25);
 *   seam=next/link mocked; no_claim=how the section looks
 */
import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";

vi.mock("@next/third-parties/google", () => ({ sendGAEvent: vi.fn() }));
vi.mock("next/link", () => ({
  default: ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

const { default: LocationPage } = await import("@/app/locations/[slug]/page");
const { formatCarePrice, formatSprintPrice } = await import("@/lib/offers");

async function renderCity(slug: string) {
  return render(await LocationPage({ params: Promise.resolve({ slug }) })).container;
}

describe("a sprint-first city page", () => {
  it("shows the sprint price in the hero and links the three pages in order", async () => {
    const container = await renderCity("stockton");
    const hero = container.querySelector("section")!.textContent;
    expect(hero).toContain(`${formatSprintPrice()} AUTOMATION SPRINT`);
    expect(hero).not.toContain("FIXED-PRICE START");
    const start = container.querySelector('[data-testid="where-to-start"]')!;
    expect([...start.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
      "/automation-sprint",
      "/care-plan",
      "/start-with-ai",
    ]);
    expect(start.textContent).toContain(formatSprintPrice());
    expect(start.textContent).toContain(`${formatCarePrice()} a month`);
  });

  it("leaves the other cities as they are", async () => {
    const container = await renderCity("sacramento");
    expect(container.querySelector("section")!.textContent).toContain("FIXED-PRICE START");
    expect(container.querySelector('[data-testid="where-to-start"]')).toBeNull();
  });
});
