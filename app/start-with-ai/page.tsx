import type { Metadata } from "next";
import Link from "next/link";
import { FAQJsonLd } from "@/components/layout/LocationJsonLd";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { DimCanvasBelow } from "@/components/ui/DimCanvasBelow";
import { NumberedSteps } from "@/components/ui/NumberedSteps";
import { OfferHeroActions } from "@/components/ui/OfferHeroActions";
import { FAQSection } from "@/components/ui/geo/FAQSection";
import {
  accentLink,
  eyebrow,
  listItem,
  offerActionsSpacing,
  offerScope,
  section,
  sectionHeading,
} from "@/components/ui/styles";
import {
  START_WITH_AI_SOURCE,
  aiGoodAt,
  aiLeaveAlone,
  firstJobChecks,
  firstJobIntro,
  startWithAiFaqs,
  startWithAiHero,
  startWithAiInboxStory,
  startWithAiRunningCost,
  startWithAiSteps,
  startWithAiStory,
  startingPoints,
} from "@/lib/start-with-ai";

const SOURCE = START_WITH_AI_SOURCE;
const PAGE_URL = "https://www.jasonshultz.com/start-with-ai";
const DESCRIPTION =
  "For owners being told to do something with AI: how to pick the first job, what to leave alone, when you don't need AI, and a fixed-price way to start.";

export const metadata: Metadata = {
  title: "Where do I start with AI?",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function StartWithAiPage() {
  return (
    <div className="relative">
      <FAQJsonLd faqs={startWithAiFaqs} />

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 sm:pt-24 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-[720px]">
          <p className={eyebrow}>For owners</p>
          <h1 className="font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            {startWithAiHero.headline}
          </h1>
          <p className={offerScope}>{startWithAiHero.subline}</p>
          <OfferHeroActions source={SOURCE} spacing={offerActionsSpacing} />
        </div>
      </section>
      <DimCanvasBelow />

      {/* The four checks */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Pick the job before the tool</h2>
          <p className="mt-4 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">{firstJobIntro}</p>
          <ol className="mt-10 flex max-w-[960px] flex-col">
            {firstJobChecks.map((check, i) => (
              <li
                key={check.title}
                className="grid gap-2 border-t border-[var(--border)] py-6 md:grid-cols-[2fr_3fr] md:gap-8"
              >
                <h3 className="flex gap-4 font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  <span aria-hidden="true" className="pt-1.5 font-mono text-sm font-normal text-[var(--accent)]">
                    {i + 1}
                  </span>
                  {check.title}
                </h3>
                <p className="pl-6 text-lg leading-relaxed text-[var(--text-secondary)] md:pl-0">{check.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What to hand it, what to keep */}
      <section className={section}>
        <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-[3fr_2fr]">
          <div>
            <h2 className={sectionHeading}>What AI is good at</h2>
            <ul className="mt-8 flex max-w-[720px] flex-col gap-4">
              {aiGoodAt.map((line) => (
                <li key={line} className={listItem}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              What to leave alone for now
            </h2>
            <ul className="mt-4 flex flex-col gap-4 leading-relaxed text-[var(--text-secondary)]">
              {aiLeaveAlone.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Where you stand today */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>Which one sounds like you?</h2>
          <div className="mt-10 flex flex-col">
            {startingPoints.map((point) => (
              <div
                key={point.situation}
                className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[2fr_3fr] md:gap-8"
              >
                <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {point.situation}
                </h3>
                <div>
                  <p className="max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">{point.body}</p>
                  <div className="mt-4 flex flex-col gap-2 md:gap-0">
                    {point.links.map((link) =>
                      link.href.endsWith(".pdf") ? (
                        <a key={link.href} href={link.href} download className={accentLink}>
                          {link.label} →
                        </a>
                      ) : (
                        <Link key={link.href} href={link.href} className={accentLink}>
                          {link.label} →
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof: his own automation, and how it failed */}
      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>I made the first mistake on myself</h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">{startWithAiStory}</p>
          <Link href="/writing/automate-the-boring-job-first" className={`mt-4 ${accentLink}`}>
            Read the whole story →
          </Link>
        </div>
      </section>

      {/* Proof: an AI job that worked, on his own product */}
      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>The AI job that worked was sorting email</h2>
          <div className="mt-6 flex flex-col gap-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            {startWithAiInboxStory.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link href="/work/volunteerready" className={`mt-4 ${accentLink}`}>
            See VolunteerReady →
          </Link>
        </div>
      </section>

      {/* The path: sprint, then care plan */}
      <section className={section}>
        <div className="mx-auto max-w-[1280px]">
          <h2 className={sectionHeading}>From one job to one that runs itself</h2>
          <NumberedSteps steps={startWithAiSteps} />
          <div className="mt-8 flex flex-col">
            <Link href="/automation-sprint" className={accentLink}>
              See the automation sprint →
            </Link>
            <Link href="/care-plan" className={accentLink}>
              See the care plan →
            </Link>
          </div>
          <h3 className="mt-16 font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            What the tools cost to run
          </h3>
          <p className="mt-4 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">
            {startWithAiRunningCost}
          </p>
          <Link href="/writing/four-dashboards-one-question" className={`mt-4 ${accentLink}`}>
            Read how the agency&apos;s setup works →
          </Link>
        </div>
      </section>

      <FAQSection faqs={startWithAiFaqs} />

      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta
            heading="Which job would you hand off first?"
            body="Tell me what it is, how often it happens and who does it today. I'll tell you whether it needs AI, plain automation or nothing at all."
            source={SOURCE}
          />
        </div>
      </section>
    </div>
  );
}
