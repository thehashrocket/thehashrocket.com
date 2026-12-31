import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { Quote } from "@/components/ui/Quote";
import { SprintThenCare } from "@/components/ui/SprintThenCare";
import { Timeline } from "@/components/ui/Timeline";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { careerEntries, coreStack, domains } from "@/lib/experience";
import { BUILD_BOTH_PLATFORMS_TEXT, BUILD_PRICE_FLOOR, TALK_MINUTES_MAX, TALK_MINUTES_MIN, formatUsd } from "@/lib/offers";
import { coworkerQuotes } from "@/lib/quotes";
import { inlineLink } from "@/components/ui/styles";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "20+ years building, rescuing, and running the software businesses depend on. The person who designs your system is the person who gets the call when it breaks.",
  alternates: { canonical: "https://www.jasonshultz.com/about" },
  openGraph: {
    url: "https://www.jasonshultz.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="mx-auto max-w-[720px]">
        <div className="relative mb-10 aspect-[4/5] w-48 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src="/images/jason-shultz.jpg"
            alt="Jason Shultz"
            fill
            priority
            sizes="192px"
            className="object-cover"
          />
        </div>
        <p className="mb-2 font-mono text-sm text-[var(--accent)]">About</p>
        <h1 className="mb-8 font-display text-5xl font-bold tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          Jason Shultz
        </h1>

        <div className="space-y-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          <p>
            I&apos;m a software engineer and consultant with over 20 years
            of experience building web applications and the systems behind
            them.
            I&apos;ve worked across pharmaceutical logistics, nonprofit
            technology, EdTech, e-commerce, and print production, the kind of
            domains where software failures have real consequences.
          </p>
          <p>
            These days I split my time between leading infrastructure and
            engineering for a fleet of production sites and writing the code
            myself. I&apos;ve built warehouse management systems handling
            $200M+ in distribution and multi-tenant platforms on Next.js and
            Postgres. I&apos;ve also run the security audits, legacy
            migrations, and incident calls that keep everything else alive.
          </p>
          <p>
            When you hire me, the person who designs your system is the same
            person who knows what happens when it breaks. I help teams make
            architectural decisions they won&apos;t regret in two years.
          </p>
          {/* The first sentence is the owner's wording (2026-12-31); the exception is careReplyWindow's (lib/offer-content.ts). */}
          <p data-testid="about-client-work">
            I do client work alongside my engineering job, and clients hear back the same business day. Planned days
            off are the exception, and I tell clients about those ahead of time.
          </p>
          <p>
            I work with AI too. I built a pipeline that{" "}
            <Link href="/work/grant-discovery" className={inlineLink}>
              matches applicants with grants
            </Link>{" "}
            they would otherwise miss. On my own product, VolunteerReady, I had AI{" "}
            <Link href="/work/volunteerready" className={inlineLink}>
              sort the email coming in
            </Link>
            , and no reply went out until I approved it.{" "}
            <Link href="/start-with-ai" className={inlineLink}>
              See where to start with AI →
            </Link>
          </p>
          <p data-testid="about-offers">
            You can start small. <SprintThenCare placement="about" />
          </p>
          <p data-testid="about-builds">
            When a business needs software of its own, I design and build that too, for web and mobile.{" "}
            <TrackedLink href="/custom-applications" placement="about" className={inlineLink}>
              Custom applications
            </TrackedLink>{" "}
            start at {formatUsd(BUILD_PRICE_FLOOR)}, after a paid discovery. {BUILD_BOTH_PLATFORMS_TEXT}
          </p>
          <p>
            I give a free {TALK_MINUTES_MIN}–{TALK_MINUTES_MAX} minute talk for chambers and business groups.{" "}
            <Link href="/talks" className={inlineLink}>
              Ask about a date →
            </Link>
          </p>
        </div>

        <section aria-labelledby="coworker-quotes" className="mt-16">
          <h2 id="coworker-quotes" className="mb-8 font-display text-xl font-semibold text-[var(--text-primary)]">
            From people I&apos;ve worked with
          </h2>
          <div className="flex flex-col gap-10">
            {coworkerQuotes.map((quote) => (
              <Quote key={quote.name} quote={quote} />
            ))}
          </div>
        </section>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-semibold text-[var(--text-primary)]">
              Core Stack
            </h2>
            <ul className="space-y-2 font-mono text-sm text-[var(--text-secondary)]">
              {coreStack.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-semibold text-[var(--text-primary)]">
              Domains
            </h2>
            <ul className="space-y-2 font-mono text-sm text-[var(--text-secondary)]">
              {domains.map((domain) => (
                <li key={domain}>{domain}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 flex gap-6">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            LinkedIn →
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            GitHub →
          </a>
        </div>

        {/* Career Timeline */}
        <div className="mt-24">
          <p className="mb-2 font-mono text-sm text-[var(--accent)]">Career</p>
          <h2 className="mb-12 font-display text-[32px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Where I&apos;ve been
          </h2>
          <Timeline entries={careerEntries} />
        </div>

        {/* Lab teaser */}
        <div className="mt-16">
          <p className="mb-2 font-mono text-sm text-[var(--accent)]">Outside work</p>
          <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
            I still build things nobody asked for: side projects, tools I use
            every day, and whatever I&apos;m curious about this month.{" "}
            <Link href="/lab" className="text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]">
              See the Lab →
            </Link>
          </p>
        </div>

        <div className="mt-24 border-t border-[var(--border)] pt-16">
          <ClosingCta source="about" />
        </div>
      </div>
    </div>
  );
}
