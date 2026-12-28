import Link from "next/link";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { getContactPhone } from "@/lib/phone";
import { GITHUB_URL, JOB_TITLE, LINKEDIN_URL, SERVICE_AREA_SENTENCE } from "@/lib/site";

const internalLinks = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/lab", label: "Lab" },
  { href: "/start-with-ai", label: "Where to start with AI" },
  { href: "/automation-sprint", label: "Automation sprint" },
  { href: "/care-plan", label: "Care plan" },
  { href: "/custom-applications", label: "Custom applications" },
  { href: "/quickbooks-integration", label: "QuickBooks integration" },
  { href: "/spreadsheet-replacement", label: "Spreadsheet replacement" },
  { href: "/print-shops", label: "Print shops" },
  { href: "/ai-app-review", label: "App review" },
  { href: "/app-rescue", label: "App rescue" },
  { href: "/scorecard", label: "Free app scorecard" },
  { href: "/talks", label: "Talks" },
  { href: "/writing", label: "Writing" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

const externalLinks = [
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: GITHUB_URL, label: "GitHub" },
];

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]";

export function Footer() {
  const phone = getContactPhone();
  return (
    <footer
      role="contentinfo"
      className="border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            Jason Shultz
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {JOB_TITLE} &middot; 20+ years building systems
          </p>
          {/* Where I work, in plain text on every page, so search engines and assistants can quote it. */}
          <p className="mt-1 max-w-md text-sm text-[var(--text-muted)]">{SERVICE_AREA_SENTENCE}</p>
          {phone && <PhoneLink phone={phone} placement="footer" className={linkClass} />}
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {internalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            {externalLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} Jason Shultz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
