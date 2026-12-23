import { getContactPhone } from "@/lib/phone";
import { CONTACT_EMAIL, GITHUB_URL, HOME_BASE, JOB_TITLE, LINKEDIN_URL, SERVICE_TOWNS, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const SITE_URL = "https://www.jasonshultz.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * What the Person node says Jason does. Search engines use it to tell this Jason Shultz
 * from the others with the same name, so keep it to the services the site sells.
 */
export const KNOWS_ABOUT = [
  "Custom software development",
  "Business process automation",
  "Legacy application modernization",
  "AI-built app review and rescue",
  "Systems integration",
  "QuickBooks integration",
];

/**
 * Where the services are offered: each town the location pages cover, then the US for remote work.
 * Replaces a bare "US", which told search engines nothing about the Central Valley focus.
 */
export const SERVICE_AREA = [
  ...SERVICE_TOWNS.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: "California" },
  })),
  { "@type": "Country", name: "United States" },
];

export function PersonJsonLd() {
  const phone = getContactPhone();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Jason Shultz",
    url: SITE_URL,
    image: `${SITE_URL}/images/jason-shultz.jpg`,
    jobTitle: JOB_TITLE,
    description: SITE_DESCRIPTION,
    // The site already says Jason is based in Manteca (lib/locations.ts); naming it here helps
    // search engines tell him from the other Jason Shultzes, one of them a Modesto software firm partner.
    address: {
      "@type": "PostalAddress",
      addressLocality: HOME_BASE.city,
      addressRegion: HOME_BASE.region,
      addressCountry: "US",
    },
    // Already public on /contact and the scorecard; gives assistants one contact fact to quote.
    email: `mailto:${CONTACT_EMAIL}`,
    ...(phone && { telephone: phone.e164 }),
    areaServed: SERVICE_AREA,
    knowsAbout: KNOWS_ABOUT,
    sameAs: [
      LINKEDIN_URL,
      GITHUB_URL,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebSiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_TITLE,
    alternateName: "Jason Shultz",
    url: SITE_URL,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en-US",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/** How a service is priced. */
export type ServiceOffer =
  | { kind: "fixed"; price: number }
  | { kind: "range"; low: number; high: number }
  | { kind: "monthly"; low: number; high: number };

interface ServiceJsonLdProps {
  name: string;
  description: string;
  url: string;
  /** Leave out for work that is quoted after a call, so the markup never claims a price the page doesn't show. */
  offer?: ServiceOffer;
}

function offerJsonLd(offer: ServiceOffer) {
  switch (offer.kind) {
    case "fixed":
      return { "@type": "Offer", price: offer.price, priceCurrency: "USD" };
    case "range":
      return { "@type": "AggregateOffer", lowPrice: offer.low, highPrice: offer.high, priceCurrency: "USD" };
    case "monthly":
      return {
        "@type": "Offer",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: offer.low,
          maxPrice: offer.high,
          priceCurrency: "USD",
          unitCode: "MON",
        },
      };
  }
}

/** A priced service, attributed to the site-wide Person by @id. */
export function ServiceJsonLd({ name, description, url, offer }: ServiceJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: { "@id": PERSON_ID },
    areaServed: SERVICE_AREA,
    ...(offer ? { offers: offerJsonLd(offer) } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

interface BlogPostingJsonLdProps {
  title: string;
  description: string;
  url: string;
  /** YYYY-MM-DD */
  datePublished: string;
}

/** A /writing post, credited to the site-wide Person so posts build his name, not an anonymous byline. */
export function BlogPostingJsonLd({ title, description, url, datePublished }: BlogPostingJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    datePublished,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    image: `${url}/opengraph-image`,
    inLanguage: "en-US",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
