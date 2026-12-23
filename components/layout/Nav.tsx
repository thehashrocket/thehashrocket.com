import Link from "next/link";
import { PhoneLink } from "@/components/ui/PhoneLink";
import { getContactPhone } from "@/lib/phone";
import { MobileNav } from "./MobileNav";
import { NavAnchor } from "./NavAnchor";

const links = [
  // Lands on the homepage Services section, which links every offer page (#100).
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const phone = getContactPhone();
  return (
    <header role="banner" className="fixed top-0 left-0 right-0 z-50 isolate">
      {/* The page colour at 95%, so text scrolling under the fixed header doesn't show
          through. It sits on its own layer behind the nav (isolate keeps it inside the
          header). Never put backdrop-filter, filter or transform on the header itself: that
          makes the header the containing block for MobileNav's fixed overlay and shrinks
          the open menu to the header's height. No blur either: at 95% it is invisible and
          would re-render every frame over the animated 3D background. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--bg)]/95" />
      <nav
        className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
        >
          Jason Shultz
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <NavAnchor
                href={link.href}
                className="inline-flex min-h-11 items-center font-body text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </NavAnchor>
            </li>
          ))}
          {phone && (
            <li>
              <PhoneLink
                phone={phone}
                placement="menu"
                className="inline-flex min-h-11 items-center font-body text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              />
            </li>
          )}
          <li>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] bg-[var(--accent)] px-4 font-display text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              Let&apos;s Talk
            </Link>
          </li>
        </ul>

        {/* Mobile nav */}
        <MobileNav links={links} phone={phone} />
      </nav>
    </header>
  );
}
