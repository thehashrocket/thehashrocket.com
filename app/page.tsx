import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AtlasCard } from "@/components/ui/AtlasCard";
import { BookingLink, primaryButton, secondaryButton } from "@/components/ui/BookingLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { FocusOnHash } from "@/components/ui/FocusOnHash";
import { Quote } from "@/components/ui/Quote";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { accentLink, eyebrow, inlineLink, sectionHeading } from "@/components/ui/styles";
import { getCaseStudySummaries } from "@/lib/case-studies";
import { sprintStartingPoints, sprintTooBig } from "@/lib/offer-content";
import {
  BUILD_BOTH_PLATFORMS_TEXT,
  BUILD_PRICE_FLOOR,
  REVIEW_TURNAROUND,
  SPRINT_WEEKS,
  formatCarePrice,
  formatReviewPrice,
  formatSprintPrice,
  formatUsd,
  offerLadderParts,
} from "@/lib/offers";
import { socialMediaQuote } from "@/lib/quotes";
import { SITE_TITLE } from "@/lib/site";
import { WORKSHEET } from "@/lib/talk";

export const metadata: Metadata = {
  // Absolute so the layout's "%s | Jason Shultz" template doesn't repeat the name. Says where, for local search.
  title: { absolute: `${SITE_TITLE}, Manteca CA` },
  alternates: { canonical: "https://www.jasonshultz.com" },
  openGraph: {
    url: "https://www.jasonshultz.com",
  },
};

const FEATURED_SLUGS = [
  "print-portal",
  "pharma-wms",
  "storefront-consolidation",
  "fleet-security-audit",
  "volunteerready",
];

const summaries = new Map(getCaseStudySummaries().map((study) => [study.slug, study]));
const featuredStudies = FEATURED_SLUGS.flatMap((slug) => summaries.get(slug) ?? []);

const proofPoints = [
  { value: "$200M+", label: "a year in pharma distribution runs on a system I built" },
  { value: "125", label: "sites audited, servers hardened" },
  { value: "9 → 1", label: "storefronts moved onto one platform" },
  { value: "20+", label: "years shipping production software" },
];

/**
 * The Services section is one path: the sprint, then the care plan. The QuickBooks,
 * spreadsheet and print-shop pages sit inside the sprint card as places to start. A
 * custom application is not a third step: its block sits right under the path, for a job
 * one sprint can't cover. Visitors who aren't at the sprint yet get one of two side doors below. Every
 * OFFER_ROUTES page except /talks has a link here (test/home-services.test.tsx);
 * /talks is for organizers and stays in the footer and on /about.
 */
const pathCard =
  "flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8";
const pathCardTitle = "font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]";
const pathPrice = "mt-2 font-mono text-lg text-[var(--accent)] tabular-nums";

const sideDoors: { title: string; body: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Not sure where AI fits?",
    body: "You're hearing that you should be doing something with AI, and nobody can say what. Start by picking one job. I'll show you how, and what to leave alone.",
    links: [{ href: "/start-with-ai", label: "Where to start with AI →" }],
  },
  {
    title: "Already depend on an app nobody understands?",
    body: `Maybe someone built it with AI, or the person who wrote it is long gone. A fixed-fee review tells you what's risky and what to fix first: ${formatReviewPrice()}, in a written report within ${REVIEW_TURNAROUND}.`,
    links: [
      { href: "/ai-app-review", label: "Get an AI-built app reviewed →" },
      { href: "/app-rescue", label: "See how an app rescue works →" },
      { href: "/scorecard", label: "Or check it yourself with the free two-minute scorecard →" },
    ],
  },
];


const steps: { title: string; body: ReactNode }[] = [
  {
    title: "A free 20-minute call.",
    body: "You tell me what's broken or what you need. I tell you honestly whether I'm the right fit.",
  },
  {
    title: "A fixed scope and price.",
    body: (
      <>
        One process to automate gets a one-page scope for an{" "}
        <Link href="/automation-sprint" className={inlineLink}>
          automation sprint
        </Link>
        . An app someone built with AI gets a{" "}
        <Link href="/ai-app-review" className={inlineLink}>
          fixed-fee review
        </Link>
        . Larger work, like a{" "}
        <Link href="/custom-applications" className={inlineLink}>
          custom application
        </Link>
        , starts with a paid discovery: I map what exists, find the real problems, and give you a written
        plan with estimates. You own the written result either way.
      </>
    ),
  },
  {
    title: "Build, hand off, look after.",
    body: (
      <>
        The work ships, you get a handoff you can follow, and{" "}
        <Link href="/care-plan" className={inlineLink}>
          the care plan
        </Link>{" "}
        keeps it running if you want it.
      </>
    ),
  },
];


export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="flex min-h-screen flex-col justify-center px-6 pt-20 pb-12 md:pt-24">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 md:grid-cols-[3fr_2fr]">
          <div>
            {/* On phones the photo column falls below the fold, so the face sits next to the eyebrow instead. */}
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/jason-shultz.jpg"
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-[var(--radius-full)] border border-[var(--border)] object-cover md:hidden"
              />
              <p className="font-mono text-sm text-[var(--accent)]">
                Software and automation consultant &middot; Central Valley and remote
              </p>
            </div>
            <h1 className="font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
              Your business runs on spreadsheets and duct tape. I can fix that.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] md:mt-6 md:text-xl">
              {/* The name in the first screen's text, not only the nav wordmark, so a search for "Jason Shultz" lands here. */}
              I&apos;m Jason Shultz. I&apos;ve spent 20+ years replacing paper job tickets, rescuing
              legacy platforms, and keeping production servers alive. You get
              one senior engineer who designs it, builds it, and still calls
              you back when something goes sideways.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-10">
              <BookingLink source="home" testId="home-hero-cta" />
              {/* The entry offer above the fold (#100); the work stays one click away under Selected work. */}
              <TrackedLink href="/automation-sprint" placement="home-hero" className={secondaryButton}>
                Automation sprint &middot; {formatSprintPrice()}
              </TrackedLink>
            </div>
            <TrackedLink href="/start-with-ai" placement="home-hero" className={`mt-4 ${accentLink}`}>
              Being told to do something with AI? Start here →
            </TrackedLink>
          </div>
          <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] md:block">
            <Image
              src="/images/jason-shultz.jpg"
              alt="Jason Shultz"
              fill
              priority
              sizes="384px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="Track record" className="border-y border-[var(--border)] bg-[var(--bg)] px-6 py-12">
        <dl className="mx-auto grid max-w-[1280px] grid-cols-2 gap-8 md:grid-cols-4">
          {proofPoints.map((point) => (
            <div key={point.value}>
              <dt className="font-mono text-2xl text-[var(--accent)]">{point.value}</dt>
              <dd className="mt-2 text-sm text-[var(--text-secondary)]">{point.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services: the nav's Services link lands here (html's scroll-padding clears the fixed header). */}
      <section id="services" aria-labelledby="services-heading" className="px-6 py-24 md:py-32">
        <FocusOnHash hash="services" target="services-heading" />
        <div className="mx-auto max-w-[1280px]">
          {/* A focus target, not a control: FocusOnHash moves focus here so the next Tab
              continues from this section. Chrome draws its ring even after a mouse click,
              so the outline is always off; after keyboard activation (NavAnchor sets
              data-nav-input on <html>) a thin accent underline shows where focus landed. */}
          <h2
            id="services-heading"
            tabIndex={-1}
            className={`${eyebrow} focus:outline-none in-data-[nav-input=keyboard]:focus:underline in-data-[nav-input=keyboard]:focus:decoration-2 in-data-[nav-input=keyboard]:focus:underline-offset-4`}
          >
            Services
          </h2>
          <p className={`max-w-3xl ${sectionHeading}`}>Fix the job that eats the week. Then keep it running.</p>

          <div data-testid="service-choices">
            <ol data-testid="offer-path" className="mt-12 grid gap-4 lg:grid-cols-12">
              <li className="lg:col-span-7">
                <div className={pathCard}>
                  <p className={eyebrow}>Step 1</p>
                  <h3 className={pathCardTitle}>Automation sprint</h3>
                  <p className={pathPrice}>{formatSprintPrice()}</p>
                  <p className="mt-3 max-w-[640px] leading-relaxed text-[var(--text-secondary)]">
                    The one process that eats the most hours, automated in {SPRINT_WEEKS} weeks for a price fixed
                    before work starts.
                  </p>
                  <div className="mt-6">
                    <TrackedLink href="/automation-sprint" placement="home-services" className={primaryButton}>
                      See the sprint
                    </TrackedLink>
                  </div>
                  <h4 className="mt-8 border-t border-[var(--border)] pt-6 text-[var(--text-primary)]">
                    Good places to start
                  </h4>
                  <ul className="mt-2 flex flex-col gap-2 md:gap-0">
                    {sprintStartingPoints.map((point) => (
                      <li key={point.href}>
                        <TrackedLink href={point.href} placement="home-services" className={accentLink}>
                          {point.label} →
                        </TrackedLink>
                        {point.note && (
                          <p className="max-w-[640px] text-sm leading-relaxed text-[var(--text-secondary)] md:mb-2">
                            {point.note}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[var(--text-secondary)]">{sprintTooBig}</p>
                </div>
              </li>
              <li className="lg:col-span-5">
                <div className={pathCard}>
                  <p className={eyebrow}>Step 2</p>
                  <h3 className={pathCardTitle}>Care plan</h3>
                  <p className={pathPrice}>{formatCarePrice()} a month</p>
                  <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">
                    Monitoring, backups, updates and a same-business-day reply, so what we built keeps working after
                    I hand it over.
                  </p>
                  <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">
                    Coverage can start the day your sprint is handed off. It&apos;s month to month, so you can stop
                    with 30 days&apos; notice.
                  </p>
                  <div className="mt-6">
                    <TrackedLink href="/care-plan" placement="home-services" className={secondaryButton}>
                      See the care plan
                    </TrackedLink>
                  </div>
                </div>
              </li>
            </ol>

            <div
              data-testid="custom-applications"
              className="mt-4 grid gap-6 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 lg:grid-cols-[5fr_7fr] lg:gap-8"
            >
              <div>
                <p className={eyebrow}>When you need more than a sprint</p>
                <h3 className={pathCardTitle}>Custom applications</h3>
                <p className={pathPrice}>From {formatUsd(BUILD_PRICE_FLOOR)}</p>
              </div>
              <div>
                <p className="max-w-[640px] leading-relaxed text-[var(--text-secondary)]">
                  I also design and build whole applications, for web and mobile: the system your team works in all
                  day, a portal your customers log in to, or a product of your own. I built the warehouse system behind $200M+ a
                  year in pharma distribution, and the portal a print shop runs 200 jobs a week through.
                </p>
                <p className="mt-3 max-w-[640px] leading-relaxed text-[var(--text-secondary)]">
                  It starts with a paid discovery, so you have a written plan with estimates before you commit to the
                  build. {BUILD_BOTH_PLATFORMS_TEXT} You own the plan and the code.
                </p>
                <div className="mt-6">
                  <TrackedLink href="/custom-applications" placement="home-services" className={secondaryButton}>
                    See what I build
                  </TrackedLink>
                </div>
              </div>
            </div>

            <Quote quote={socialMediaQuote} className="mt-16" />

            <div className="mt-16 flex flex-col">
              {sideDoors.map((door) => (
                <div
                  key={door.title}
                  className="grid gap-4 border-t border-[var(--border)] py-10 md:grid-cols-[2fr_3fr] md:gap-8"
                >
                  <h3 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] md:text-[32px]">
                    {door.title}
                  </h3>
                  <div>
                    <p className="max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">{door.body}</p>
                    <div className="mt-4 flex flex-col gap-2 md:gap-0">
                      {door.links.map((link) => (
                        <TrackedLink key={link.href} href={link.href} placement="home-services" className={accentLink}>
                          {link.label}
                        </TrackedLink>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>Selected work</p>
          <h2 className={`mb-4 ${sectionHeading}`}>Systems businesses run on</h2>
          <p className="mb-16 max-w-xl text-lg text-[var(--text-secondary)]">
            Client names stay private; the problems and the work are real. VolunteerReady is my own product, so you
            can open that one and look around.
          </p>

          {/* Staggered layout per docs/DESIGN.md anti-slop rules */}
          <div className="flex flex-col gap-8">
            {featuredStudies.map((study, i) => (
              <div
                key={study.slug}
                className={i % 2 === 0 ? "md:w-2/3" : "md:ml-auto md:w-2/3"}
              >
                <AtlasCard {...study} subtitle={study.outcome} />
              </div>
            ))}
          </div>

          <Link href="/work" className={`mt-12 ${accentLink}`}>
            See all case studies →
          </Link>
        </div>
      </section>

      {/* Why me */}
      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <p className={eyebrow}>Why me</p>
          <h2 className={`max-w-4xl ${sectionHeading}`}>
            The person who designs your system is the person who gets the call
            when it breaks.
          </h2>
          <p className="mt-8 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">
            On a lot of software projects, the people who design the system
            never see what happens after launch. I&apos;ve spent years on both
            sides of that handoff, running infrastructure for a fleet of
            production sites while still writing the code. So I build things
            the way you do when you&apos;re the one who&apos;ll have to fix
            them: boring where it should be, documented, and easy for the next
            engineer to read.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <h2 className={eyebrow}>How it works</h2>
          <ol className="mt-10 flex max-w-[720px] flex-col gap-10">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-6">
                <span aria-hidden="true" className="font-mono text-sm text-[var(--accent)]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p data-testid="offer-ladder" className="mt-12 text-lg text-[var(--text-primary)]">
            {offerLadderParts().map((part, i) =>
              part.href ? (
                <Link key={i} href={part.href} className={inlineLink}>
                  {part.text}
                </Link>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <ClosingCta source="home" />
          <div data-testid="not-ready">
            <p className="mt-10 text-lg text-[var(--text-primary)]">Not ready to talk?</p>
            <div className="mt-2 flex flex-col items-start gap-2 md:gap-0">
              <a href={WORKSHEET.href} download className={accentLink}>
                Pick your first job to automate with the one-page worksheet (PDF) →
              </a>
              <Link href="/scorecard" className={accentLink}>
                Check whether your AI-built app is a risk in two minutes →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
