import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink } from "@/components/ui/BookingLink";
import { DimCanvas } from "@/components/ui/DimCanvas";
import { accentLink, eyebrow, listItem, offerScope, section, sectionHeading } from "@/components/ui/styles";
import { AFTER_TALK_BRING, AFTER_TALK_SOURCE, WORKSHEET } from "@/lib/talk";

// The page a speaker can say out loud: jasonshultz.com/next. One button on purpose, and no
// prices (talk visitors never see them before a call). Tag the link per talk with
// ?utm_source=talk&utm_campaign=<group> and arrivals show up as `campaign_landing`.
const PAGE_URL = "https://www.jasonshultz.com/next";

export const metadata: Metadata = {
  title: "Your next step after the talk",
  description:
    "Heard Jason Shultz speak? Bring the job you picked to a 20-minute call and find out whether it's worth automating.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
  },
};

export default function AfterTheTalkPage() {
  return (
    <div className="relative">
      <DimCanvas />

      <section className="px-6 pt-20 pb-16 sm:pt-24 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-[720px]">
          <p className={eyebrow}>After the talk</p>
          <h1 className="font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            Bring me the job you picked.
          </h1>
          <p className={offerScope}>
            Thanks for coming. Book a 20-minute call and I&apos;ll tell you whether that job is worth automating,
            what it would take, and when you should leave it alone.
          </p>
          <div className="mt-6 sm:mt-10">
            <BookingLink source={AFTER_TALK_SOURCE} testId="booking-cta" />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className={sectionHeading}>What to have handy</h2>
          <ul className="mt-8 flex flex-col gap-4">
            {AFTER_TALK_BRING.map((line) => (
              <li key={line} className={listItem}>
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-lg leading-relaxed text-[var(--text-secondary)]">
            If the job fits, you get a one-page scope with a fixed price. If it doesn&apos;t, I&apos;ll tell you what I&apos;d
            do instead.
          </p>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-[720px]">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            Not ready to talk yet?
          </h2>
          <div className="mt-4 flex flex-col gap-2 md:gap-0">
            <a href={WORKSHEET.href} download className={accentLink}>
              Haven&apos;t picked a job? Print the worksheet (PDF) →
            </a>
            <Link href={`/scorecard?source=${AFTER_TALK_SOURCE}`} className={accentLink}>
              Already running an app built with AI? Check it in two minutes →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
