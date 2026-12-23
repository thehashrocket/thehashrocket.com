// Value: protects=a visitor who skips a question is told which one, right where the page jumps to, and a clean
//   result never promises a write-up of items that aren't there; fails_when=the skipped question's note goes away
//   or shows on the wrong question, or the all-clear write-up copy points at "each item above"; why_new=the note
//   sat off-screen by the button while focus jumped to the question; seam=none; no_claim=the email itself
// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SCORECARD_QUESTIONS } from "../lib/scorecard";

const { submitScorecard } = vi.hoisted(() => ({ submitScorecard: vi.fn() }));
vi.mock("@/lib/actions", () => ({ submitScorecard }));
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

  // Value: protects=answers and address survive a send that never reaches the server; fails_when=the rejection escapes
  //   to the error boundary and unmounts the scorecard; why_new=useActionState throws a rejected action there;
  //   seam=submitScorecard mocked; no_claim=what Next rejects with
  it("keeps the answers and the address when the send never reaches the server", async () => {
    submitScorecard.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    const { container } = render(<Scorecard />);
    for (const q of SCORECARD_QUESTIONS) answer(container, q.id, q.riskyAnswer);
    fireEvent.click(screen.getByRole("button", { name: "See my result" }));
    const email = container.querySelector<HTMLInputElement>("#scorecard-email")!;
    fireEvent.change(email, { target: { value: "pat@example.com" } });
    await act(async () => {
      container.querySelector("form")!.requestSubmit();
    });

    const alert = container.querySelector('[role="alert"]')!;
    expect(alert.textContent).toContain("The write-up wasn't sent.");
    expect(alert.querySelector("a")!.getAttribute("href")).toBe("mailto:jason@jasonshultz.com");
    expect(email.value).toBe("pat@example.com");
    expect(container.querySelectorAll("input[type=radio]:checked")).toHaveLength(SCORECARD_QUESTIONS.length);
  });
});
