/**
 * @vitest-environment jsdom
 */
// Value: protects=a crashed page still offers a retry and Jason's email, and reports the crash;
//   fails_when=app/error.tsx loses the email or the retry, or stops reporting; why_new=a crash used to show Next's
//   bare error page with no way to reach anyone; seam=Sentry mocked in test/setup.ts; no_claim=Next choosing this
//   page for a given crash
import * as Sentry from "@sentry/nextjs";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import PageError from "../app/error";

it("offers a retry and an email address, and reports the error", () => {
  const error = new Error("boom");
  const reset = vi.fn();
  render(<PageError error={error} reset={reset} />);

  expect(screen.getByRole("link", { name: "jason@jasonshultz.com" }).getAttribute("href")).toBe(
    "mailto:jason@jasonshultz.com",
  );
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(reset).toHaveBeenCalledTimes(1);
  expect(Sentry.captureException).toHaveBeenCalledWith(error);
});
