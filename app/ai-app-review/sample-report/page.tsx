import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { DimCanvas } from "@/components/ui/DimCanvas";
import { eyebrow, heroFact, inlineLink, listItem, section, sectionHeading } from "@/components/ui/styles";
import { formatReviewPrice } from "@/lib/offers";
import { formatPostDate } from "@/lib/posts";
import {
  SAMPLE_REVIEW,
  sampleAnswers,
  sampleFindings,
  sampleNotVerified,
  sampleStrengths,
} from "@/lib/sample-review";

// The offer page's source, so a lead from here gets the review's contact intro.
const SOURCE = "ai-app-review";
const PAGE_URL = "https://www.jasonshultz.com/ai-app-review/sample-report";
const DESCRIPTION = `A real AI-built app review of ${SAMPLE_REVIEW.app}, my own app: the verdict, the fixes in priority order, and what I couldn't verify. What a ${formatReviewPrice()} review gets you.`;

export const metadata: Metadata = {
  title: "Sample AI-built app review",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function SampleReportPage() {
  return (
    <div className="relative">
      <DimCanvas />

      {/* Report header */}
      <section className="px-6 pt-32 pb-16 md:pb-24">
        <div className="mx-auto max-w-[720px]">
          <Link
            href="/ai-app-review"
            className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            &larr; AI-built app review
          </Link>
          <p className={eyebrow}>Sample report</p>
          <h1 className="font-display text-5xl font-bold tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
            Review of {SAMPLE_REVIEW.app}
          </h1>
          <p className="mt-4 font-mono text-sm text-[var(--text-muted)]">
            <time dateTime={SAMPLE_REVIEW.date}>{formatPostDate(SAMPLE_REVIEW.date)}</time> &middot; code as of{" "}
            {SAMPLE_REVIEW.commit}
          </p>
          <p className={`mt-8 ${heroFact}`}>
            This is a real review, run on my own app with the same checklist a client&apos;s app gets, so you can see
            what the report looks like before you pay for one. A client&apos;s report is private; this one is public
            because the app is mine.{" "}
            <a href={SAMPLE_REVIEW.appUrl} className={inlineLink}>
              See {SAMPLE_REVIEW.app}
            </a>
            .
          </p>
          <p className="mt-8 text-lg leading-relaxed text-[var(--text-secondary)]">{SAMPLE_REVIEW.summary}</p>
        </div>
      </section>

      {/* Verdict */}
      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>The short answer</h2>
          {SAMPLE_REVIEW.followUp && (
            <p data-testid="sample-follow-up" className="mt-8 text-lg leading-relaxed text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">Update:</span> {SAMPLE_REVIEW.followUp}
            </p>
          )}
          <p className="mt-8 border-l-2 border-[var(--accent)] pl-4 text-xl leading-relaxed text-[var(--text-primary)]">
            {SAMPLE_REVIEW.verdict}
          </p>
        </div>
      </section>

      {/* The five questions */}
      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>The questions that matter</h2>
          <dl className="mt-10 flex flex-col gap-8">
            {sampleAnswers.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-display text-xl font-semibold text-[var(--text-primary)]">{question}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Findings */}
      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>Fixes, in priority order</h2>
          <ol className="mt-10 flex flex-col gap-6">
            {sampleFindings.map((finding, index) => (
              <li
                key={finding.title}
                className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8"
              >
                <p className="font-mono text-sm text-[var(--accent)]">
                  {index + 1}. {finding.priority}
                  {finding.fixed && (
                    <>
                      {" "}
                      &middot; Fixed <time dateTime={finding.fixed.date}>{formatPostDate(finding.fixed.date)}</time>
                    </>
                  )}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {finding.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{finding.problem}</p>
                <dl className="mt-6 flex flex-col gap-4 text-[var(--text-secondary)]">
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">What fixing it protects</dt>
                    <dd className="mt-1 leading-relaxed">{finding.protects}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">The fix</dt>
                    <dd className="mt-1 leading-relaxed">{finding.fix}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--text-primary)]">Effort</dt>
                    <dd className="mt-1 leading-relaxed">{finding.effort}</dd>
                  </div>
                  {finding.fixed && (
                    <div className="border-l-2 border-[var(--accent)] pl-4">
                      <dt className="font-semibold text-[var(--text-primary)]">What changed</dt>
                      <dd className="mt-1 leading-relaxed">{finding.fixed.change}</dd>
                    </div>
                  )}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Strengths and limits */}
      <section className={section}>
        <div className="mx-auto flex max-w-[720px] flex-col gap-16">
          <div>
            <h2 className={sectionHeading}>What&apos;s in good shape</h2>
            <ul className="mt-8 flex flex-col gap-4">
              {sampleStrengths.map((item) => (
                <li key={item} className={listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={sectionHeading}>Not verified</h2>
            <p className={`mt-8 ${heroFact}`}>Anything the access didn&apos;t reach is listed, never guessed at.</p>
            <ul className="mt-6 flex flex-col gap-4">
              {sampleNotVerified.map((item) => (
                <li key={item} className={listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="Want this for your app?"
            body={`${formatReviewPrice()}, a written report like this one, and a call to walk through it. Tell me what your app does and who built it.`}
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
