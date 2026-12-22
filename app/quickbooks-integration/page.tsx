import type { Metadata } from "next";
import Link from "next/link";
import { FAQJsonLd } from "@/components/layout/LocationJsonLd";
import { ServiceJsonLd } from "@/components/layout/JsonLd";
import { BookingLink, secondaryButton } from "@/components/ui/BookingLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { DimCanvasBelow } from "@/components/ui/DimCanvasBelow";
import { ThenCarePlan } from "@/components/ui/ThenCarePlan";
import { FAQSection } from "@/components/ui/geo/FAQSection";
import { accentLink, eyebrow, section, sectionHeading } from "@/components/ui/styles";
import { caseStudies } from "@/lib/case-studies";
import {
  QUICKBOOKS_SOURCE,
  doubleEntryCosts,
  quickbooksFaqs,
  quickbooksHero,
  quickbooksIntegrations,
  quickbooksPaths,
  quickbooksSafeguards,
  quickbooksSyncs,
} from "@/lib/quickbooks";
import { SPRINT_PRICE_MAX, SPRINT_PRICE_MIN } from "@/lib/offers";
import { getContactHref } from "@/lib/site";

const SOURCE = QUICKBOOKS_SOURCE;
const PAGE_URL = "https://www.jasonshultz.com/quickbooks-integration";
const DESCRIPTION =
  "Stop paying someone to re-key orders and invoices into QuickBooks. QuickBooks integrations built for a pharmaceutical wholesaler, a manufacturer and a commercial printer, at a fixed price.";

export const metadata: Metadata = {
  title: "QuickBooks integration for small businesses",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function QuickbooksPage() {
  return (
    <div className="relative">
      {/* Most integrations fit one automation sprint (quickbooksFaqs), so the offer is the sprint's range. */}
      <ServiceJsonLd
        name="QuickBooks integration"
        description={DESCRIPTION}
        url={PAGE_URL}
        offer={{ kind: "range", low: SPRINT_PRICE_MIN, high: SPRINT_PRICE_MAX }}
      />
      <FAQJsonLd faqs={quickbooksFaqs} />

      {/* Hero */}
      <section className="px-6 pt-32 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>QuickBooks integration</p>
          <h1 className="max-w-4xl font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            {quickbooksHero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-[var(--text-secondary)]">
            {quickbooksHero.subline}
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

      {/* The cost of double entry */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>What retyping is costing you</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {doubleEntryCosts.map((cost) => (
              <div key={cost.title} className="border-l-2 border-[var(--accent)] pl-4">
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">{cost.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">{cost.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section aria-labelledby="qb-proof" className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 id="qb-proof" className={sectionHeading}>
            Three businesses, the same problem
          </h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            Different industries, different software, and in each one somebody was typing the same records into
            QuickBooks a second time.
          </p>
          <ul className="mt-10 flex flex-col">
            {quickbooksIntegrations.map((item) => (
              <li key={item.business} className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[1fr_2fr]">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">{item.business}</h3>
                <div>
                  <p className="text-lg leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
                  {item.caseStudy && (
                    <Link href={`/work/${item.caseStudy}`} className={`mt-4 inline-flex min-h-11 items-center ${accentLink}`}>
                      Read the {caseStudies[item.caseStudy].title} case study →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What can sync */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>What usually gets connected</h2>
          <ul className="mt-10 flex max-w-[720px] flex-col gap-4">
            {quickbooksSyncs.map((item) => (
              <li
                key={item}
                className="border-l-2 border-[var(--accent)] pl-4 text-lg leading-relaxed text-[var(--text-secondary)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Safeguards */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Your books stay safe while it beds in</h2>
          <ul className="mt-10 flex max-w-[720px] flex-col gap-4">
            {quickbooksSafeguards.map((item) => (
              <li
                key={item}
                className="border-l-2 border-[var(--accent)] pl-4 text-lg leading-relaxed text-[var(--text-secondary)]"
              >
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/writing/automate-the-boring-job-first"
            className={`mt-8 inline-flex min-h-11 items-center ${accentLink}`}
          >
            Why I build it this way →
          </Link>
        </div>
      </section>

      {/* Connector or custom */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Connector or custom?</h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            A ready-made connector is often the right answer. On a call I&apos;ll tell you which one fits, including
            when it isn&apos;t me.
          </p>
          <div className="mt-10 flex flex-col">
            {quickbooksPaths.map((row) => (
              <div key={row.path} className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[1fr_3fr]">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">{row.path}</h3>
                <dl className="grid gap-4 md:grid-cols-2">
                  <div>
                    <dt className="font-mono text-xs text-[var(--text-muted)]">Best fit</dt>
                    <dd className="mt-1 text-[var(--text-secondary)]">{row.bestFit}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-[var(--text-muted)]">Cost</dt>
                    <dd className="mt-1 text-[var(--text-secondary)]">
                      {row.cost} {row.thenCarePlan && <ThenCarePlan />}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <Link href="/automation-sprint" className={`mt-8 inline-flex min-h-11 items-center ${accentLink}`}>
            See how the automation sprint works →
          </Link>
        </div>
      </section>

      <FAQSection faqs={quickbooksFaqs} />

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="What gets typed into QuickBooks twice at your place?"
            body="Tell me which system your orders or jobs live in and what your bookkeeper retypes. I'll tell you whether a connector covers it or it needs a custom build."
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
