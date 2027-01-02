import type { Metadata } from "next";
import Link from "next/link";
import { FAQJsonLd } from "@/components/layout/LocationJsonLd";
import { ServiceJsonLd } from "@/components/layout/JsonLd";
import { FAQSection } from "@/components/ui/geo/FAQSection";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { DimCanvasBelow } from "@/components/ui/DimCanvasBelow";
import { OfferHeroActions } from "@/components/ui/OfferHeroActions";
import { NumberedSteps } from "@/components/ui/NumberedSteps";
import { Quote } from "@/components/ui/Quote";
import {
  accentLink,
  eyebrow,
  heroFact,
  listItem,
  offerActionsSpacing,
  offerScope,
  offerSummary,
  section,
  sectionHeading,
} from "@/components/ui/styles";
import { caseStudies } from "@/lib/case-studies";
import {
  sampleScope,
  sampleScopeIntro,
  sprintExamples,
  sprintExclusion,
  sprintFaqs,
  sprintLocalLine,
  sprintPrerequisites,
  sprintStartingPoints,
  sprintSteps,
  sprintTerms,
  sprintTooBig,
} from "@/lib/offer-content";
import {
  CARE_PLAN_HOURS,
  HAS_ROOM_FOR_CLIENTS,
  SPRINT_MAX_SYSTEMS,
  SPRINT_MONTHLY_CAP,
  SPRINT_PRICE_MAX,
  SPRINT_PRICE_MIN,
  SPRINT_WEEKS,
  capLine,
  formatSingleCarePrice,
  formatSprintPrice,
} from "@/lib/offers";
import { confidenceQuote } from "@/lib/quotes";

const SOURCE = "automation-sprint";
const PAGE_URL = "https://www.jasonshultz.com/automation-sprint";
const PRICE = formatSprintPrice();
const DESCRIPTION = `One painful process in your business, automated in ${SPRINT_WEEKS} weeks for a fixed price set before work starts: ${PRICE}.`;

export const metadata: Metadata = {
  title: "Automate one business process, fixed price",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};


export default function AutomationSprintPage() {
  const cap = capLine(SPRINT_MONTHLY_CAP, "sprint", "sprints", HAS_ROOM_FOR_CLIENTS);
  return (
    <div className="relative">
      <ServiceJsonLd
        name="Automation sprint"
        description={DESCRIPTION}
        url={PAGE_URL}
        offer={{ kind: "range", low: SPRINT_PRICE_MIN, high: SPRINT_PRICE_MAX }}
      />
      <FAQJsonLd faqs={sprintFaqs} />

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 sm:pt-24 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-[720px]">
          <p className={eyebrow}>Automation sprint</p>
          <h1 className="font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            One process, automated.
          </h1>
          <p data-testid="offer-scope" className={offerScope}>
            Pick the one process that eats the most hours. I automate it, and we agree up front on the one result
            that means it&apos;s done.
          </p>
          <p data-testid="offer-summary" className={offerSummary}>
            <span className="text-[var(--accent)]">{PRICE}</span> &middot; fixed before work starts &middot;{" "}
            {SPRINT_WEEKS} weeks
          </p>
          <p className={`mt-2 ${heroFact}`}>
            Price depends on how many systems the process touches, up to {SPRINT_MAX_SYSTEMS}.
          </p>
          <p data-testid="offer-local" className={`mt-2 ${heroFact}`}>
            {sprintLocalLine}
          </p>
          <OfferHeroActions source={SOURCE} spacing={offerActionsSpacing} />
        </div>
      </section>
      <DimCanvasBelow />

      {/* Examples, each next to the work that backs it */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>The kind of process</p>
          <h2 className={`max-w-3xl ${sectionHeading}`}>Work I&apos;ve already done</h2>
          <ul className="mt-10 flex max-w-[720px] flex-col gap-10">
            {sprintExamples.map((example) => {
              const study = caseStudies[example.proofSlug];
              return (
                <li key={example.title} className="flex flex-col">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">{example.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{example.body}</p>
                  {study && (
                    <Link href={`/work/${study.slug}`} className={accentLink}>
                      {study.title} →
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <h3 className="mt-16 font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            Good places to start
          </h3>
          <ul className="mt-4 flex flex-col gap-2 md:gap-0">
            {sprintStartingPoints.map((point) => (
              <li key={point.href}>
                <Link href={point.href} className={accentLink}>
                  {point.label} →
                </Link>
                {point.note && (
                  <p className="max-w-[640px] text-sm leading-relaxed text-[var(--text-secondary)] md:mb-2">
                    {point.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <p className={`mt-4 ${heroFact}`}>{sprintTooBig}</p>
          <Link href="/custom-applications" className={`mt-2 ${accentLink}`}>
            Need a whole application? See what I build →
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>How it works</h2>
          <NumberedSteps steps={sprintSteps} />
        </div>
      </section>

      {/* What the client signs in step 2, on a made-up job */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>Example</p>
          <h2 className={sectionHeading}>What a one-page scope looks like</h2>
          <p className="mt-6 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">{sampleScopeIntro}</p>
          <dl
            data-testid="sample-scope"
            className="mt-10 max-w-[960px] rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-6 md:px-8"
          >
            {sampleScope.map((row) => (
              <div
                key={row.label}
                className="grid gap-2 border-t border-[var(--border)] py-5 first:border-t-0 md:grid-cols-[1fr_3fr] md:gap-8"
              >
                <dt className="font-display text-lg font-semibold text-[var(--text-primary)]">{row.label}</dt>
                <dd className="leading-relaxed text-[var(--text-secondary)]">{row.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Terms */}
      <section className={section}>
        <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-2">
          <div>
            <h2 className={sectionHeading}>What I need from you</h2>
            <ul className="mt-8 flex flex-col gap-4">
              {sprintPrerequisites.map((line) => (
                <li key={line} className={listItem}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">Terms</h2>
            <ul className="mt-4 flex flex-col gap-3 text-[var(--text-secondary)]">
              {sprintTerms.map((line) => (
                <li key={line}>{line}</li>
              ))}
              {cap && <li>{cap}</li>}
            </ul>
            <p className="mt-6 border-l-2 border-[var(--accent)] pl-4 text-[var(--text-primary)]">
              {sprintExclusion}
            </p>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-[1280px]">
          <Quote quote={confidenceQuote} />
        </div>
      </section>

      {/* The upkeep the exclusions line points at */}
      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>After handoff</h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">
            The care plan keeps it running: {formatSingleCarePrice()} a month, {CARE_PLAN_HOURS} hours included. How many
            systems it connects can move the sprint&apos;s price, but not this one. I also watch for bad or missing
            data, using checks we agree on first.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            Because I built or fixed it, there&apos;s no onboarding check, and coverage can start the day it&apos;s handed off.
          </p>
          <Link href="/care-plan" className={`mt-4 ${accentLink}`}>
            See the care plan →
          </Link>
        </div>
      </section>

      <FAQSection faqs={sprintFaqs} />

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="Which process would you hand off first?"
            body="Tell me what it is and which tools it touches. I'll tell you whether it fits a sprint, or what would fit better."
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
