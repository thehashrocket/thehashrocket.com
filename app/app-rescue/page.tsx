import type { Metadata } from "next";
import Link from "next/link";
import { FAQJsonLd } from "@/components/layout/LocationJsonLd";
import { ServiceJsonLd } from "@/components/layout/JsonLd";
import { BookingLink, secondaryButton } from "@/components/ui/BookingLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { DimCanvasBelow } from "@/components/ui/DimCanvasBelow";
import { NumberedSteps } from "@/components/ui/NumberedSteps";
import { FAQSection } from "@/components/ui/geo/FAQSection";
import { accentLink, eyebrow, section, sectionHeading } from "@/components/ui/styles";
import {
  APP_RESCUE_SOURCE,
  appRescueFaqs,
  appRescueHero,
  fragileAppCosts,
  rescuePaths,
  rescueSteps,
  rescueStories,
} from "@/lib/app-rescue";
import { caseStudies } from "@/lib/case-studies";
import { SAMPLE_REVIEW, sampleFindings } from "@/lib/sample-review";
import { getContactHref } from "@/lib/site";

const SOURCE = APP_RESCUE_SOURCE;
const PAGE_URL = "https://www.jasonshultz.com/app-rescue";
const fixedCount = sampleFindings.filter((finding) => finding.fixed).length;
const DESCRIPTION =
  "Your developer moved on, or the app was built with AI, and now the business depends on it. Find out what it really does and whether to fix, rebuild or replace it, from a consultant with 20+ years of production software.";

export const metadata: Metadata = {
  title: "Legacy and AI-built app rescue for small businesses",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function AppRescuePage() {
  return (
    <div className="relative">
      {/* Priced after the review or a call, so the markup carries no offer. */}
      <ServiceJsonLd name="App rescue" description={DESCRIPTION} url={PAGE_URL} />
      <FAQJsonLd faqs={appRescueFaqs} />

      {/* Hero */}
      <section className="px-6 pt-32 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>App rescue</p>
          <h1 className="max-w-4xl font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            {appRescueHero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-[var(--text-secondary)]">
            {appRescueHero.subline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <BookingLink source={SOURCE} />
            <Link href={getContactHref(SOURCE)} className={secondaryButton}>
              Send a message
            </Link>
          </div>
        </div>
      </section>
      <DimCanvasBelow />

      {/* The cost of a fragile app */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>What a fragile app is costing you</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {fragileAppCosts.map((cost) => (
              <div key={cost.title} className="border-l-2 border-[var(--accent)] pl-4">
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">{cost.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">{cost.body}</p>
              </div>
            ))}
          </div>
          <Link
            href="/writing/the-six-month-customer-test"
            className={`mt-8 inline-flex min-h-11 items-center ${accentLink}`}
          >
            Why recording the work can&apos;t be a second job →
          </Link>
        </div>
      </section>

      {/* Proof: rescues */}
      <section aria-labelledby="rescue-proof" className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 id="rescue-proof" className={sectionHeading}>
            Systems I&apos;ve taken over
          </h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            Each of these was already running the business, and showing its age, before I was asked to look at it.
          </p>
          <ul className="mt-10 flex flex-col">
            {rescueStories.map((item) => (
              <li key={item.business} className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[1fr_2fr]">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">{item.business}</h3>
                <div>
                  <p className="text-lg leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
                  <Link href={`/work/${item.caseStudy}`} className={`mt-4 inline-flex min-h-11 items-center ${accentLink}`}>
                    Read the {caseStudies[item.caseStudy].title} case study →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof: the published sample review */}
      <section aria-labelledby="rescue-sample" className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 id="rescue-sample" className={sectionHeading}>
            Read a real review before you book one
          </h2>
          <p className="mt-4 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">
            I reviewed {SAMPLE_REVIEW.app}, an app of mine built largely with an AI coding assistant, the same way I
            would review yours, and published the whole report. It found {sampleFindings.length} problems worth
            fixing. {fixedCount === sampleFindings.length ? "All of them were" : `${fixedCount} of them were`} fixed
            and retested, and the report still shows each one as I first wrote it.
          </p>
          <Link href="/ai-app-review/sample-report" className={`mt-8 inline-flex min-h-11 items-center ${accentLink}`}>
            Read the sample report →
          </Link>
        </div>
      </section>

      {/* How a rescue works */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>How a rescue works</h2>
          <NumberedSteps steps={rescueSteps} />
          <div className="mt-8 flex flex-col gap-2">
            <Link href="/ai-app-review" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              See what the review covers →
            </Link>
            <Link href="/care-plan" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              See the care plan →
            </Link>
          </div>
        </div>
      </section>

      {/* Fix, rebuild or replace */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Fix, rebuild or replace?</h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            The report ends with one of these three answers, and the reasons for it.
          </p>
          <div className="mt-10 flex flex-col">
            {rescuePaths.map((row) => (
              <div key={row.path} className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[1fr_3fr]">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">{row.path}</h3>
                <dl className="grid gap-4 md:grid-cols-2">
                  <div>
                    <dt className="font-mono text-xs text-[var(--text-muted)]">Best fit</dt>
                    <dd className="mt-1 text-[var(--text-secondary)]">{row.bestFit}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-[var(--text-muted)]">Cost</dt>
                    <dd className="mt-1 text-[var(--text-secondary)]">{row.cost}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <Link href="/custom-applications" className={`mt-8 inline-flex min-h-11 items-center ${accentLink}`}>
            See how a larger build works →
          </Link>
        </div>
      </section>

      {/* Soft entry */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Not ready for a call?</h2>
          <p className="mt-4 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">
            If someone built your app with AI, the free scorecard asks a few yes-or-no questions about it and tells you
            where the risk is. It takes about two minutes, and you see the result without leaving your email.
          </p>
          <Link href="/scorecard" className={`mt-8 inline-flex min-h-11 items-center ${accentLink}`}>
            Score your app for free →
          </Link>
        </div>
      </section>

      <FAQSection faqs={appRescueFaqs} />

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="Which app is everybody afraid to touch?"
            body="Tell me what it does for the business and what happened to the person who built it. I'll tell you what I'd look at first."
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
