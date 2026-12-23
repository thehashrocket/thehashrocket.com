"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { BookingLink, primaryButton } from "@/components/ui/BookingLink";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Shown in place of a page that crashed, inside the normal layout, so a visitor still has
 * the menu and a way to reach Jason. global-error.tsx covers a crash in the layout itself.
 */
export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 font-mono text-sm text-[var(--accent)]">Error</p>
      <h1 className="mb-4 font-display text-5xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
        This page didn&apos;t load
      </h1>
      <p className="mb-8 max-w-xl text-lg text-[var(--text-secondary)]">
        Something broke on my side. Try again, or email me at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[var(--accent)] underline underline-offset-2">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <button type="button" onClick={reset} className={primaryButton}>
          Try again
        </button>
        <BookingLink variant="secondary" fallback="hide" />
      </div>
    </div>
  );
}
