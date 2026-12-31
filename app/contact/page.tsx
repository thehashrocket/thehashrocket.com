import type { Metadata } from "next";
import { BookingLink } from "@/components/ui/BookingLink";
import { ContactForm } from "@/components/ui/ContactForm";
import { DimCanvas } from "@/components/ui/DimCanvas";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { heroFact } from "@/components/ui/styles";
import { CONTACT_EMAIL, PHONE_NOTE, getBookingUrl } from "@/lib/site";
import { getContactPhone } from "@/lib/phone";
import { projectTypeForSource } from "@/lib/contact-options";
import { offerLadderText } from "@/lib/offers";
import { contactIntro } from "@/lib/contact-intro";
import { normalizeSource } from "@/lib/sources";

export const metadata: Metadata = {
  title: "Contact",
  description:
    `Running on spreadsheets, duct tape, or software nobody wants to touch? Book a free 20-minute call or send a message. ${offerLadderText()} Reply within one business day.`,
  alternates: { canonical: "https://www.jasonshultz.com/contact" },
  openGraph: {
    url: "https://www.jasonshultz.com/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string | string[] }>;
}) {
  const source = normalizeSource((await searchParams).source);
  const intro = contactIntro(source);
  const phone = getContactPhone();

  return (
    <div className="px-6 pt-32 pb-24">
      <DimCanvas />
      <div className="mx-auto max-w-[720px]">
        <p className="mb-2 font-mono text-sm text-[var(--accent)]">Contact</p>
        <h1 className="mb-4 font-display text-5xl font-bold tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          Let&apos;s talk
        </h1>
        <p data-testid="contact-intro" className="mb-8 text-lg text-[var(--text-secondary)]">
          {intro.text}
        </p>
        {intro.context && (
          <p className="-mt-4 mb-8 text-lg text-[var(--text-primary)]">{intro.context}</p>
        )}

        {/* Without Cal.com this link would point back at this page */}
        {getBookingUrl(source) && (
          <div className={phone ? "mb-6" : "mb-12"}>
            {/* "Let's Talk" opens this page with no source; "contact" is the tag ContactForm's booking link uses too. */}
            <BookingLink source={source ?? "contact"} />
          </div>
        )}

        {phone && (
          <div data-testid="contact-phone" className={`mb-12 ${heroFact}`}>
            <p>
              Rather call?{" "}
              <PhoneLink
                phone={phone}
                placement="contact"
                className="inline-flex min-h-11 items-center text-[var(--text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
              />
            </p>
            <p>{PHONE_NOTE}</p>
          </div>
        )}

        <ContactForm
          key={source ?? "direct"}
          source={source}
          defaultProjectType={projectTypeForSource(source)}
          terms={intro.terms}
        />

        <p className={`mt-8 ${heroFact}`}>
          Prefer email?{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-11 items-center text-[var(--text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
