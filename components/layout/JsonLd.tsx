import { GITHUB_URL, JOB_TITLE, LINKEDIN_URL, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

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

export function PersonJsonLd() {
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
      addressLocality: "Manteca",
      addressRegion: "CA",
      addressCountry: "US",
    },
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
  offer: ServiceOffer;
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
    areaServed: "US",
    offers: offerJsonLd(offer),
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
