/**
 * @vitest-environment jsdom
 */
// Value: protects=the published number is the same everywhere, dials on a tap, and leaves no trace when unset;
//   fails_when=a place formats or types its own number, the tel: link and the text disagree, or an empty setting
//   leaves "Rather call?" or an empty link behind; why_new=the site had no phone number; seam=the
//   environment variable is stubbed and analytics mocked; no_claim=that the number rings (call it)
import { fireEvent, render } from "@testing-library/react";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { parsePhone } from "../lib/phone";

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/analytics", () => ({ trackEvent }));
vi.mock("@/lib/actions", () => ({ submitContact: vi.fn() }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const { default: ContactPage } = await import("../app/contact/page");
const { Nav } = await import("../components/layout/Nav");
const { Footer } = await import("../components/layout/Footer");
const { PersonJsonLd } = await import("../components/layout/JsonLd");
const { LocationJsonLd } = await import("../components/layout/LocationJsonLd");
const { buildLlmsTxt } = await import("../lib/llms");
const { getLocation } = await import("../lib/locations");

const phoneLinks = (root: ParentNode) =>
  [...root.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"]')].map((a) => [a.textContent, a.getAttribute("href")]);

const jsonLd = (element: React.ReactElement) =>
  JSON.parse(render(element).container.querySelector("script")!.textContent!) as { telephone?: string };

const contactPage = async () => render(await ContactPage({ searchParams: Promise.resolve({}) })).container;

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_CONTACT_PHONE", "");
  trackEvent.mockClear();
});

afterAll(() => vi.unstubAllEnvs());

describe("parsePhone", () => {
  it.each(["209-555-0142", "(209) 555-0142", "209.555.0142", "+1 209 555 0142", "12095550142"])("reads %s", (value) => {
    expect(parsePhone(value)).toEqual({ display: "(209) 555-0142", e164: "+12095550142" });
  });

  it.each(["", " ", "209-555-014", "209-555-01422", "109-555-0142", "call me"])("refuses %j", (value) => {
    expect(parsePhone(value)).toBeNull();
  });
});

describe("the phone number on the site", () => {
  const LINK = ["(209) 555-0142", "tel:+12095550142"];

  it("shows the same tap-to-call number on /contact, in both menus and in the footer", async () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_PHONE", "209-555-0142");
    const contact = await contactPage();
    expect(phoneLinks(contact)).toEqual([LINK]);
    expect(contact.textContent).toContain("If you get voicemail, leave a message");
    expect(phoneLinks(render(<Footer />).container)).toEqual([LINK]);

    const nav = render(<Nav />);
    expect(phoneLinks(nav.container)).toEqual([LINK]);
    fireEvent.click(nav.getByRole("button", { name: "Open menu" }));
    expect(phoneLinks(nav.getByRole("navigation", { name: "Mobile navigation" }))).toEqual([LINK]);
  });

  it("gives search engines and assistants the number", () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_PHONE", "209-555-0142");
    expect(jsonLd(<PersonJsonLd />).telephone).toBe("+12095550142");
    expect(jsonLd(<LocationJsonLd location={getLocation("stockton")!} slug="stockton" />).telephone).toBe("+12095550142");
    expect(buildLlmsTxt()).toContain("- Phone: (209) 555-0142.");
  });

  it("counts a tap by where it was, without the number", () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_PHONE", "209-555-0142");
    const link = render(<Footer />).container.querySelector('a[href^="tel:"]')!;
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);
    expect(trackEvent.mock.calls).toEqual([["phone_click", { placement: "footer" }]]);
  });

  it("leaves nothing behind when the setting is empty", async () => {
    const contact = await contactPage();
    expect(contact.querySelector('[data-testid="contact-phone"]')).toBeNull();
    const nav = render(<Nav />);
    fireEvent.click(nav.getByRole("button", { name: "Open menu" }));
    for (const root of [contact, nav.container, render(<Footer />).container]) expect(phoneLinks(root)).toEqual([]);
    expect(jsonLd(<PersonJsonLd />)).not.toHaveProperty("telephone");
    expect(jsonLd(<LocationJsonLd location={getLocation("stockton")!} slug="stockton" />)).not.toHaveProperty("telephone");
    expect(buildLlmsTxt()).not.toContain("Phone");
  });
});
