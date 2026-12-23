import type { Location, FAQ } from "@/lib/locations";
import { getContactPhone } from "@/lib/phone";
import { JOB_TITLE } from "@/lib/site";
import { PERSON_ID } from "@/components/layout/JsonLd";

function city(name: string) {
  return {
    "@type": "City",
    name,
    containedInPlace: {
      "@type": "State",
      name: "California",
    },
  };
}

export function LocationJsonLd({ location, slug }: { location: Location; slug: string }) {
  const phone = getContactPhone();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Jason Shultz — Software & Automation Consulting",
    description: location.metaDescription,
    url: `https://www.jasonshultz.com/locations/${slug}`,
    ...(phone && { telephone: phone.e164 }),
    areaServed: location.cities?.map(city) ?? city(location.name),
    provider: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Jason Shultz",
      jobTitle: JOB_TITLE,
      url: "https://www.jasonshultz.com",
    },
    serviceType: "Custom software and automation",
    priceRange: "$$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function FAQJsonLd({ faqs }: { faqs: FAQ[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
