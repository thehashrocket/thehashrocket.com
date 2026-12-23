// Value: protects=a failed email reaches Sentry and the log with a usable reason and nothing the visitor wrote, and
//   the Sentry server config keeps form contents out of every event; fails_when=a provider message, an exception
//   message or the request body gets through, or a Sentry outage breaks the form's answer; why_new=failed sends were
//   only logged, with the provider's whole error; seam=Sentry mocked in test/setup.ts; no_claim=the alert email,
//   which is a rule in Sentry
import { readFileSync } from "node:fs";
import * as Sentry from "@sentry/nextjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { reportSendFailure } from "../lib/send-failure";

describe("reportSendFailure", () => {
  beforeEach(() => {
    vi.mocked(Sentry.captureMessage).mockClear();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it.each([
    [
      "a Resend error",
      { name: "validation_error", statusCode: 422, message: "Invalid address pat@example.com" },
      { reason: "validation_error", status: 422 },
    ],
    ["an exception", new TypeError("could not send to pat@example.com"), { reason: "TypeError" }],
    ["our own timeout", new Error("timeout"), { reason: "timeout" }],
    ["something else entirely", null, { reason: "unknown" }],
  ])("reports %s without the visitor's details", async (_label, err, expected) => {
    await reportSendFailure("contact", err);

    expect(Sentry.captureMessage).toHaveBeenCalledWith("Email not sent: contact", {
      level: "error",
      tags: { form: "contact", ...expected },
      fingerprint: ["email-not-sent", "contact"],
    });
    expect(console.error).toHaveBeenCalledWith("Email send failed", { form: "contact", ...expected });
    const everything = JSON.stringify([
      vi.mocked(Sentry.captureMessage).mock.calls,
      vi.mocked(console.error).mock.calls,
    ]);
    expect(everything).not.toContain("pat@example.com");
  });

  it("never throws when Sentry does", async () => {
    vi.mocked(Sentry.captureMessage).mockImplementationOnce(() => {
      throw new Error("sentry down");
    });
    await expect(reportSendFailure("scorecard", new Error("timeout"))).resolves.toBeUndefined();
  });

  it.each(["sentry.server.config.ts", "sentry.edge.config.ts"])("%s keeps form contents out of events", (file) => {
    expect(readFileSync(file, "utf8")).toContain("dataCollection: { httpBodies: [], stackFrameVariables: false }");
  });
});
