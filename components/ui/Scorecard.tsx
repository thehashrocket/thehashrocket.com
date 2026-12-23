"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { submitScorecard, type ScorecardFormState } from "@/lib/actions";
import { trackEvent } from "@/lib/analytics";
import { SCORECARD_NOT_SENT } from "@/lib/contact-email";
import { REVIEW_PROJECT_TYPE } from "@/lib/contact-options";
import {
  BAND_COPY,
  MAX_POINTS,
  SCORECARD_ANSWERS,
  SCORECARD_QUESTIONS,
  isScorecardAnswer,
  reviewLine,
  scoreScorecard,
  scorecardOrigin,
  type RiskBand,
  type ScorecardAnswers,
  unsureNote,
} from "@/lib/scorecard";
import { CONTACT_EMAIL, getContactHref } from "@/lib/site";
import { useFormSend } from "@/lib/use-form-send";
import { primaryButton } from "./BookingLink";
import { Button } from "./Button";
import { SpamTrap } from "./SpamTrap";
import { TrackedLink } from "./TrackedLink";
import { accentLink, heroFact } from "./styles";

const SOURCE = "scorecard";
const initialState: ScorecardFormState = { success: false, error: null, code: null };
/** The send never reached the server, or its answer never came back. Same shape as a failed email. */
const notSent = (): ScorecardFormState => ({ success: false, error: SCORECARD_NOT_SENT, code: "send_failed" });

const BAND_TONE: Record<RiskBand, string> = {
  low: "text-[var(--success)] border-[var(--success)]",
  medium: "text-[var(--warning)] border-[var(--warning)]",
  high: "text-[var(--error)] border-[var(--error)]",
};

const inputClass =
  "min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none";

/**
 * The scorecard. One form holds the questions and, once the result shows, the email
 * field, so "Email me the write-up" sends the same answers the visitor sees scored.
 *
 * The result is free and instant, computed here in the browser; nothing leaves the page
 * until the visitor asks for the write-up. After that, changing an answer re-scores the
 * result on screen, and a second send carries the new answers. The server scores the
 * answers again itself and never takes the band from the browser.
 *
 * Like ContactForm, submission goes through onSubmit + useFormSend so React doesn't reset
 * the form, and a visitor never loses their answers to an error or a dropped connection.
 */
export function Scorecard() {
  const [answers, setAnswers] = useState<Partial<ScorecardAnswers>>({});
  const [revealed, setRevealed] = useState(false);
  const [missingNote, setMissingNote] = useState(false);
  // The first question left blank when "See my result" was pressed; its note shows right under it.
  const [missingId, setMissingId] = useState<string | null>(null);
  const [posted, formAction] = useActionState(submitScorecard, initialState);
  const { state, send, isPending } = useFormSend({ action: submitScorecard, posted, notSent, form: "scorecard" });
  const resultRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const answered = SCORECARD_QUESTIONS.filter((q) => answers[q.id]).length;
  const complete = answered === SCORECARD_QUESTIONS.length;
  const result = complete ? scoreScorecard(answers as ScorecardAnswers) : null;

  function handleChange(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.type === "radio") {
      const { name, value } = target;
      if (!isScorecardAnswer(value)) return;
      setAnswers((prev) => ({ ...prev, [name]: value }));
      setMissingNote(false);
      setMissingId(null);
    }
  }

  function reveal() {
    if (!result) {
      setMissingNote(true);
      // Move to the first unanswered question, so the visitor isn't left hunting.
      const first = SCORECARD_QUESTIONS.find((q) => !answers[q.id]);
      setMissingId(first?.id ?? null);
      const input = first && formRef.current?.querySelector<HTMLInputElement>(`input[name="${first.id}"]`);
      input?.focus();
      return;
    }
    setRevealed(true);
    trackEvent("scorecard_result", { band: result.band, source: scorecardOrigin(window.location.search) });
  }

  // Focus the result heading once it appears, so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (revealed) resultRef.current?.focus();
  }, [revealed]);

  // Only a write-up that really went out is a lead (see ScorecardFormState.leadSent).
  useEffect(() => {
    if (state.leadSent) {
      trackEvent("generate_lead", { method: "scorecard", source: SOURCE, offer: REVIEW_PROJECT_TYPE });
    }
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(new FormData(event.currentTarget));
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={handleSubmit} onChange={handleChange} className="flex flex-col">
      <SpamTrap />

      <ol className="flex flex-col gap-10">
        {SCORECARD_QUESTIONS.map((question, index) => (
          <li key={question.id}>
            <fieldset>
              <legend className="flex gap-4 text-lg leading-relaxed text-[var(--text-primary)]">
                <span aria-hidden="true" className="pt-1 font-mono text-sm text-[var(--accent)]">
                  {index + 1}
                </span>
                <span>{question.question}</span>
              </legend>
              {question.hint && (
                <p className="mt-2 pl-6 text-base leading-relaxed text-[var(--text-muted)]">{question.hint}</p>
              )}
              {missingId === question.id && (
                <p className="mt-2 pl-6 text-sm text-[var(--warning)]">
                  This one still needs an answer. &ldquo;Not sure&rdquo; is fine.
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-3 pl-6">
                {SCORECARD_ANSWERS.map((option) => (
                  <label
                    key={option.value}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-4 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] has-[:checked]:border-[var(--accent)] has-[:checked]:bg-[var(--accent-subtle)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent)]"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.value}
                      required
                      className="accent-[var(--accent)]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      {!revealed && (
        <div className="mt-12 flex flex-col gap-3">
          <p className="font-mono text-sm text-[var(--text-muted)] tabular-nums" aria-live="polite">
            {answered} of {SCORECARD_QUESTIONS.length} answered
          </p>
          {missingNote && (
            <p role="alert" className="text-sm text-[var(--warning)]">
              Answer every question first. &ldquo;Not sure&rdquo; is a fine answer.
            </p>
          )}
          <div>
            <Button type="button" onClick={reveal}>
              See my result
            </Button>
          </div>
        </div>
      )}

      {revealed && result && (
        <section aria-labelledby="scorecard-result" className="mt-16 border-t border-[var(--border)] pt-12">
          <p className={`inline-block border-l-2 pl-3 font-mono text-sm ${BAND_TONE[result.band]}`}>
            {BAND_COPY[result.band].label} &middot; {result.points} of {MAX_POINTS} points
          </p>
          <h2
            id="scorecard-result"
            ref={resultRef}
            tabIndex={-1}
            className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] focus:outline-none md:text-4xl"
          >
            {BAND_COPY[result.band].headline}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{BAND_COPY[result.band].body}</p>
          {unsureNote(result) && (
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{unsureNote(result)}</p>
          )}

          {result.flagged.length > 0 && (
            <>
              <h3 className="mt-10 font-mono text-sm text-[var(--accent)]">What raised it</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {result.flagged.map(({ question, answer }) => (
                  <li key={question.id} className="flex gap-3 text-[var(--text-secondary)]">
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      &ndash;
                    </span>
                    <span>
                      {question.short}
                      {answer === "unsure" && <span className="text-[var(--text-muted)]"> (you weren&apos;t sure)</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3 className="mt-10 font-mono text-sm text-[var(--accent)]">What to do next</h3>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{BAND_COPY[result.band].next}</p>
          {/* The review leads when something was flagged; a low score gets the quieter link. */}
          <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">{reviewLine()}</p>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <TrackedLink
              href="/ai-app-review"
              placement={`scorecard-${result.band}`}
              className={result.band === "low" ? accentLink : primaryButton}
            >
              {result.band === "low" ? "See what the review covers →" : "See the AI-built app review"}
            </TrackedLink>
            <Link href="/ai-app-review/sample-report" className={accentLink}>
              Read a sample report →
            </Link>
          </div>

          {/* The write-up */}
          <div className="mt-12 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">Get the full write-up</h3>
            <p className={`mt-3 ${heroFact}`}>
              {result.flagged.length > 0
                ? "For each item above: why it matters to the business, and one thing you can do about it this week. One email, no mailing list."
                : "A copy of this result and the two habits that keep it this low. One email, no mailing list."}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex flex-1 flex-col gap-1.5">
                <label htmlFor="scorecard-email" className="text-sm text-[var(--text-secondary)]">
                  Email
                </label>
                <input
                  id="scorecard-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  readOnly={isPending}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>
              <Button type="submit" variant={result.band === "low" ? "primary" : "secondary"} disabled={isPending}>
                {isPending ? "Sending…" : "Email me the write-up"}
              </Button>
            </div>

            {state.error && (
              <div
                role="alert"
                className="mt-4 rounded-[var(--radius-sm)] border border-[var(--error)]/20 bg-[var(--error)]/10 px-4 py-3 text-sm text-[var(--error)]"
              >
                {state.error}
                {state.code && (
                  <p className="mt-2">
                    You can also email me at{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                )}
              </div>
            )}
            {state.success && (
              <div
                role="status"
                className="mt-4 rounded-[var(--radius-sm)] border border-[var(--success)]/20 bg-[var(--success)]/10 px-4 py-3 text-sm text-[var(--success)]"
              >
                Sent to {state.sentTo}. It&apos;s from Jason Shultz; if it isn&apos;t there in a few minutes, check
                spam.
              </div>
            )}
          </div>

          <Link href={getContactHref(SOURCE)} className={`mt-8 ${accentLink}`}>
            Ask me a question about your answers →
          </Link>
          <p className="mt-4 text-base text-[var(--text-muted)]">
            Changed an answer? The result above updates as you go.
          </p>
        </section>
      )}
    </form>
  );
}
