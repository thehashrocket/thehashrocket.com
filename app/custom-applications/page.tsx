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
import { accentLink, eyebrow, heroFact, offerSummary, section, sectionHeading } from "@/components/ui/styles";
import { caseStudies } from "@/lib/case-studies";
import {
  CUSTOM_APPLICATIONS_SOURCE,
  applicationKinds,
  buildPaths,
  buildSteps,
  customApplicationsFaqs,
  customApplicationsHero,
} from "@/lib/custom-applications";
import { careRangeText } from "@/lib/offers";
import { getContactHref } from "@/lib/site";

const SOURCE = CUSTOM_APPLICATIONS_SOURCE;
const PAGE_URL = "https://www.jasonshultz.com/custom-applications";
const DESCRIPTION =
  "Custom web and mobile apps for owner-operated businesses: internal systems, customer portals and products, designed and built by one senior engineer.";

export const metadata: Metadata = {
  title: "Custom web and mobile app development",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function CustomApplicationsPage() {
  return (
    <div className="relative">
      {/* Only a starting price is known before the discovery, so the markup carries no offer. */}
      <ServiceJsonLd name="Custom web and mobile app development" description={DESCRIPTION} url={PAGE_URL} />
      <FAQJsonLd faqs={customApplicationsFaqs} />

      {/* Hero */}
      <section className="px-6 pt-32 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>Custom applications</p>
          <h1 className="max-w-4xl font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            {customApplicationsHero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-[var(--text-secondary)]">
            {customApplicationsHero.subline}
          </p>
          <p className={offerSummary}>{customApplicationsHero.priceLine}</p>
          <p className={`mt-2 ${heroFact}`}>{customApplicationsHero.priceNote}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <BookingLink source={SOURCE} />
            <Link href={getContactHref(SOURCE)} className={secondaryButton}>
              Send a message
            </Link>
          </div>
        </div>
      </section>
      <DimCanvasBelow />

      {/* What I build, each kind with the work behind it */}
      <section aria-labelledby="application-kinds" className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 id="application-kinds" className={sectionHeading}>
            What I build
          </h2>
          <ul className="mt-10 flex flex-col">
            {applicationKinds.map((item) => (
              <li key={item.kind} className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[1fr_2fr]">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">{item.kind}</h3>
                <div>
                  <p className="max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
                  {item.caseStudy ? (
                    <Link href={`/work/${item.caseStudy}`} className={`mt-4 ${accentLink}`}>
                      Read the {caseStudies[item.caseStudy].title} case study →
                    </Link>
                  ) : (
                    <Link href="/about" className={`mt-4 ${accentLink}`}>
                      See where I&apos;ve worked →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Link href="/work" className={`mt-4 ${accentLink}`}>
            See all case studies →
          </Link>
        </div>
      </section>

      {/* How a build works */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>How a build works</h2>
          <NumberedSteps steps={buildSteps} />
        </div>
      </section>

      {/* Buy, automate or build */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Buy it, automate it or build it?</h2>
          <p className="mt-4 max-w-[720px] text-lg text-[var(--text-secondary)]">
            A custom application is the biggest of the three answers, so we rule out the smaller ones first.
          </p>
          <div className="mt-10 flex flex-col">
            {buildPaths.map((row) => (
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
                      {row.cost} {row.thenCarePlan && <ThenCarePlan price={careRangeText()} />}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2">
            <Link href="/automation-sprint" className={accentLink}>
              See how the automation sprint works →
            </Link>
            <Link href="/spreadsheet-replacement" className={accentLink}>
              Replacing a spreadsheet? See your four options →
            </Link>
            <Link href="/print-shops" className={accentLink}>
              See software for print shops →
            </Link>
            <Link href="/app-rescue" className={accentLink}>
              Already have an app nobody can maintain? See app rescue →
            </Link>
          </div>
        </div>
      </section>

      <FAQSection faqs={customApplicationsFaqs} />

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="What should the software do for you?"
            body="Tell me who would use it, how the work gets done today and where it gets stuck. I'll tell you whether to buy, automate or build."
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
