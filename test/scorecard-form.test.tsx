// Value: protects=a visitor who skips a question is told which one, right where the page jumps to, and a clean
//   result never promises a write-up of items that aren't there; fails_when=the skipped question's note goes away
//   or shows on the wrong question, or the all-clear write-up copy points at "each item above"; why_new=the note
//   sat off-screen by the button while focus jumped to the question; seam=none; no_claim=the email itself
// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SCORECARD_QUESTIONS } from "../lib/scorecard";

vi.mock("@/lib/actions", () => ({ submitScorecard: vi.fn() }));
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { Scorecard } from "../components/ui/Scorecard";

function answer(container: HTMLElement, id: string, value: string) {
  fireEvent.click(container.querySelector(`input[name="${id}"][value="${value}"]`)!);
}

function safe(id: string) {
  return SCORECARD_QUESTIONS.find((q) => q.id === id)!.riskyAnswer === "yes" ? "no" : "yes";
}

describe("Scorecard form", () => {
  it("names the first skipped question right under it, and clears the note once it's answered", () => {
    const { container } = render(<Scorecard />);
    const [first, second, ...rest] = SCORECARD_QUESTIONS;
    answer(container, first.id, safe(first.id));
    for (const q of rest) answer(container, q.id, safe(q.id));
    fireEvent.click(screen.getByRole("button", { name: "See my result" }));

    const fieldsets = container.querySelectorAll("fieldset");
    expect(fieldsets[1].textContent).toContain("This one still needs an answer");
    expect(fieldsets[0].textContent).not.toContain("This one still needs an answer");
    expect(document.activeElement).toBe(container.querySelector(`input[name="${second.id}"]`));

    answer(container, second.id, "unsure");
    expect(container.textContent).not.toContain("This one still needs an answer");
  });

  it("offers a clean result a copy of the result, not a write-up of items that aren't there", () => {
    const { container } = render(<Scorecard />);
    for (const q of SCORECARD_QUESTIONS) answer(container, q.id, safe(q.id));
    fireEvent.click(screen.getByRole("button", { name: "See my result" }));
    expect(container.textContent).toContain("A copy of this result and the two habits");
    expect(container.textContent).not.toContain("For each item above");
  });
});
