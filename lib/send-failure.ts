import * as Sentry from "@sentry/nextjs";

/** Which email failed. "scorecard-notice" is the note to Jason after a visitor's write-up went out. */
export type FailedSend = "contact" | "scorecard" | "scorecard-notice";

const FLUSH_MS = 2000;

/**
 * What went wrong, without what the visitor wrote: Resend's error code and status, or an
 * exception's type. Resend's own messages can repeat an address, so they stay out.
 */
export function failureReason(err: unknown): { reason: string; status?: number } {
  if (err instanceof Error) {
    // Our own two messages (see lib/actions.ts); anything else is named by type only.
    const known = err.message === "timeout" || err.message.startsWith("RESEND_API_KEY");
    return { reason: known ? err.message : err.name };
  }
  const { name, statusCode } = (err ?? {}) as { name?: unknown; statusCode?: unknown };
  return {
    reason: typeof name === "string" ? name : "unknown",
    ...(typeof statusCode === "number" && { status: statusCode }),
  };
}

/**
 * Logs a failed email and sends it to Sentry, so a lost message reaches Jason instead of
 * only the server log. All failures of one form group into one Sentry issue. The visitor's
 * name, address and message never go along: see failureReason here, and `dataCollection`
 * in sentry.server.config.ts, which keeps the request body and local variables out.
 */
export async function reportSendFailure(form: FailedSend, err: unknown): Promise<void> {
  const failure = failureReason(err);
  console.error("Email send failed", { form, ...failure });
  try {
    Sentry.captureMessage(`Email not sent: ${form}`, {
      level: "error",
      tags: { form, reason: failure.reason, ...(failure.status && { status: failure.status }) },
      fingerprint: ["email-not-sent", form],
    });
    // The function may be frozen once it answers, so wait for the event to leave.
    await Sentry.flush(FLUSH_MS);
  } catch {
    // Reporting must never turn a handled failure into an unhandled one.
  }
}
