import type { Metadata } from "next";
import Link from "next/link";
import { FAQJsonLd } from "@/components/layout/LocationJsonLd";
import { ServiceJsonLd } from "@/components/layout/JsonLd";
import { BookingLink, secondaryButton } from "@/components/ui/BookingLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { DimCanvasBelow } from "@/components/ui/DimCanvasBelow";
import { NumberedSteps } from "@/components/ui/NumberedSteps";
import { ThenCarePlan } from "@/components/ui/ThenCarePlan";
import { FAQSection } from "@/components/ui/geo/FAQSection";
import { accentLink, eyebrow, section, sectionHeading } from "@/components/ui/styles";
import { caseStudies } from "@/lib/case-studies";
import { getContactHref } from "@/lib/site";
import {
  SPREADSHEET_SOURCE,
  spreadsheetCosts,
  spreadsheetFaqs,
  spreadsheetHero,
  spreadsheetPaths,
  spreadsheetSteps,
  spreadsheetStories,
} from "@/lib/spreadsheet-replacement";

const SOURCE = SPREADSHEET_SOURCE;
const PAGE_URL = "https://www.jasonshultz.com/spreadsheet-replacement";
const DESCRIPTION =
  "When orders, jobs or inventory live in a spreadsheet only one person understands. Find out whether to keep it, automate around it, buy software or build a real system, from a consultant with 20+ years of production software.";

export const metadata: Metadata = {
  title: "Replace the spreadsheet that runs your business",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function SpreadsheetReplacementPage() {
  return (
    <div className="relative">
      {/* Priced after the review or a call, so the markup carries no offer. */}
      <ServiceJsonLd name="Spreadsheet replacement" description={DESCRIPTION} url={PAGE_URL} />
      <FAQJsonLd faqs={spreadsheetFaqs} />

      {/* Hero */}
      <section className="px-6 pt-32 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>Spreadsheet replacement</p>
          <h1 className="max-w-4xl font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            {spreadsheetHero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-[var(--text-secondary)]">
            {spreadsheetHero.subline}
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

      {/* The cost of an outgrown spreadsheet */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>What the spreadsheet is costing you</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {spreadsheetCosts.map((cost) => (
              <div key={cost.title} className="border-l-2 border-[var(--accent)] pl-4">
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">{cost.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">{cost.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section aria-labelledby="spreadsheet-proof" className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 id="spreadsheet-proof" className={sectionHeading}>
            Spreadsheets I&apos;ve replaced
          </h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            Different industries, same story: the spreadsheet had become the system, and the business had outgrown it.
          </p>
          <ul className="mt-10 flex flex-col">
            {spreadsheetStories.map((item) => (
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

      {/* How it works */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>How moving off it works</h2>
          <NumberedSteps steps={spreadsheetSteps} />
          <div className="mt-8 flex flex-col gap-2">
            <Link href="/writing/automate-the-boring-job-first" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              Why I run the old way and the new way side by side →
            </Link>
            <Link href="/writing/the-six-month-customer-test" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              Why the new system has to be where the work happens →
            </Link>
          </div>
        </div>
      </section>

      {/* Keep, automate, buy or build */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Keep it, automate it, buy or build?</h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            Not every spreadsheet needs replacing. These are the four answers you can get, and one of them is to leave
            it alone.
          </p>
          <div className="mt-10 flex flex-col">
            {spreadsheetPaths.map((row) => (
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
          <div className="mt-8 flex flex-col gap-2">
            <Link href="/automation-sprint" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              See how the automation sprint works →
            </Link>
            <Link href="/custom-applications" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              See how building a real system works →
            </Link>
            <Link href="/quickbooks-integration" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              Retyping orders into QuickBooks? See the QuickBooks page →
            </Link>
            <Link href="/app-rescue" className={`inline-flex min-h-11 items-center ${accentLink}`}>
              Already moved off the spreadsheet onto an app nobody can maintain? See app rescue →
            </Link>
          </div>
        </div>
      </section>

      <FAQSection faqs={spreadsheetFaqs} />

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="Which spreadsheet would hurt most if it broke tomorrow?"
            body="Tell me what it tracks, how many people touch it and who fixes it when it goes wrong. I'll tell you whether to keep it, automate around it or replace it."
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
