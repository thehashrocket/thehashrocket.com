import { TrackedLink } from "@/components/ui/TrackedLink";
import { accentLink } from "@/components/ui/styles";
import type { Location } from "@/lib/locations";
import { SPRINT_WEEKS, formatCarePrice, formatSprintPrice } from "@/lib/offers";

/** The homepage's path in short, sprint then care plan, with the AI page for owners who haven't picked a job yet. */
const offers = [
  {
    title: "Automation sprint",
    price: formatSprintPrice(),
    body: `Pick the one process that eats the most hours. I automate it in ${SPRINT_WEEKS} weeks, for a price fixed before work starts.`,
    href: "/automation-sprint",
    label: "See the sprint →",
  },
  {
    title: "Care plan",
    price: `${formatCarePrice()} a month`,
    body: "Then I keep it running, if you want it: monitoring, backups, updates and a same-business-day reply when something breaks.",
    href: "/care-plan",
    label: "See the care plan →",
  },
  {
    title: "Not sure where AI fits?",
    body: "Start by picking one job. I'll show you how, and what to leave alone.",
    href: "/start-with-ai",
    label: "Where to start with AI →",
  },
];

export function WhereToStartSection({ location }: { location: Location }) {
  return (
    <section className="border-t border-[var(--border)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <p className="mb-2 font-mono text-sm text-[var(--accent)]">Where to start</p>
        <h2 className="mb-12 font-display text-[32px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Fix one job first. Then keep it running.
        </h2>
        <ul className="flex max-w-[720px] flex-col" data-testid="where-to-start">
          {offers.map((offer) => (
            <li key={offer.href} className="border-t border-[var(--border)] py-6">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                {offer.title}
              </h3>
              {offer.price && (
                <p className="mt-2 font-mono text-lg text-[var(--accent)] tabular-nums">{offer.price}</p>
              )}
              <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{offer.body}</p>
              <TrackedLink href={offer.href} placement={`location-${location.slug}`} className={accentLink}>
                {offer.label}
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
