import type { Metadata } from "next";
import Link from "next/link";
import { DimCanvas } from "@/components/ui/DimCanvas";
import { Scorecard } from "@/components/ui/Scorecard";
import { eyebrow, heroFact, inlineLink } from "@/components/ui/styles";
import { SCORECARD_URL } from "@/lib/scorecard";

const DESCRIPTION = `Ten plain-language questions for owners whose business runs on an app built with AI tools. About two minutes, no tech knowledge needed, and your result shows right away.`;

export const metadata: Metadata = {
  title: "Is your AI-built app a risk? A free scorecard",
  description: DESCRIPTION,
  alternates: { canonical: SCORECARD_URL },
  openGraph: {
    url: SCORECARD_URL,
  },
};

export default function ScorecardPage() {
  return (
    <div className="relative">
      <DimCanvas />

      <section className="px-6 pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-[720px]">
          <p className={eyebrow}>Free scorecard</p>
          <h1 className="font-display text-[clamp(40px,5.5vw,64px)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            Is your AI-built app a risk?
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-[var(--text-secondary)]">
            Ten quick questions about the app someone built for your business with an AI
            tool. You don&apos;t need to read code to answer them, and your result shows as soon as you finish.
          </p>
          <p className={`mt-6 ${heroFact}`}>
            About two minutes. Your answers stay in your browser unless you ask me to email you the write-up.
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--border)] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[720px]">
          <Scorecard />
        </div>
      </section>

      <section className="border-t border-[var(--border)] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[720px]">
          <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
            I&apos;m Jason Shultz. I&apos;ve spent 20+ years building and fixing business software, and these days a
            lot of that is apps built quickly with AI tools that a business now depends on. These are the questions I
            ask first.{" "}
            <Link href="/about" className={inlineLink}>
              More about me →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
