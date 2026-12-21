/**
 * @vitest-environment jsdom
 */

import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import React from "react";
import { BlogPostingJsonLd, PERSON_ID, PersonJsonLd, ServiceJsonLd, WEBSITE_ID, WebSiteJsonLd, type ServiceOffer } from "../components/layout/JsonLd";
import { LocationJsonLd, FAQJsonLd } from "../components/layout/LocationJsonLd";
import { getLocation } from "../lib/locations";
import { CONTACT_EMAIL, SERVICE_TOWNS } from "../lib/site";

function parseJsonLdScript(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  expect(script).not.toBeNull();
  return JSON.parse(script!.textContent!);
}

describe("PersonJsonLd rendering", () => {
  it("renders a script tag with valid JSON-LD", () => {
    const { container } = render(<PersonJsonLd />);
    const data = parseJsonLdScript(container);
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Jason Shultz");
    expect(data.url).toBe("https://www.jasonshultz.com");
    expect(data.jobTitle).toBe("Software & Automation Consultant");
    expect(data.sameAs).toContain("https://www.linkedin.com/in/jasonshultz/");
    expect(data.sameAs).toContain("https://github.com/thehashrocket");
  });

  // Value: protects=the site-wide Person carries the @id that ServiceJsonLd's provider points at, so the offer resolves to a provider;
  //   fails_when=the Person loses its @id or the Service provider stops referencing PERSON_ID;
  //   why_new=offer-pages checks the provider's literal @id only; nothing checks the Person node declares it;
  //   seam=none; no_claim=Google's structured-data validator accepting the graph
  it("declares the @id that ServiceJsonLd's provider references", () => {
    const person = parseJsonLdScript(render(<PersonJsonLd />).container);
    const service = parseJsonLdScript(
      render(<ServiceJsonLd name="x" description="y" url="https://www.jasonshultz.com/x" offer={{ kind: "fixed", price: 1 }} />).container,
    );
    expect(person["@id"]).toBe(PERSON_ID);
    expect(service.provider).toEqual({ "@id": person["@id"] });
  });
});

describe("ServiceJsonLd offers", () => {
  const service = (offer: ServiceOffer) =>
    parseJsonLdScript(
      render(<ServiceJsonLd name="x" description="y" url="https://www.jasonshultz.com/x" offer={offer} />).container,
    );

  // Value: protects=each pricing shape maps to valid schema.org markup and the fixed shape /ai-app-review ships is unchanged;
  //   fails_when=a branch swaps fields, drops USD, or the monthly unit leaks onto AggregateOffer;
  //   why_new=ServiceJsonLd took a single number before; seam=none; no_claim=Google rich-result eligibility
  it("renders fixed, range and monthly offers", () => {
    expect(service({ kind: "fixed", price: 1500 }).offers).toEqual({
      "@type": "Offer",
      price: 1500,
      priceCurrency: "USD",
    });
    expect(service({ kind: "range", low: 3500, high: 5000 }).offers).toEqual({
      "@type": "AggregateOffer",
      lowPrice: 3500,
      highPrice: 5000,
      priceCurrency: "USD",
    });
    expect(service({ kind: "monthly", low: 300, high: 600 }).offers).toEqual({
      "@type": "Offer",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        minPrice: 300,
        maxPrice: 600,
        priceCurrency: "USD",
        unitCode: "MON",
      },
    });
  });
});

describe("WebSiteJsonLd rendering", () => {
  it("renders a script tag with valid JSON-LD", () => {
    const { container } = render(<WebSiteJsonLd />);
    const data = parseJsonLdScript(container);
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("WebSite");
    expect(data.name).toBeTruthy();
    expect(data.url).toBe("https://www.jasonshultz.com");
  });
});

describe("LocationJsonLd rendering", () => {
  const location = getLocation("sacramento")!;

  it("renders valid ProfessionalService JSON-LD", () => {
    const { container } = render(
      <LocationJsonLd location={location} slug="sacramento" />
    );
    const data = parseJsonLdScript(container);
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("ProfessionalService");
    expect(data.url).toBe("https://www.jasonshultz.com/locations/sacramento");
    expect(data.description).toBe(location.metaDescription);
  });

  it("lists each city when a page covers several", () => {
    const location = getLocation("manteca-tracy-lathrop")!;
    const { container } = render(
      React.createElement(LocationJsonLd, { location, slug: location.slug }),
    );
    const script = container.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script!.innerHTML);
    expect(data.areaServed.map((c: { name: string }) => c.name)).toEqual(["Manteca", "Tracy", "Lathrop"]);
  });

  it("includes areaServed with city and state", () => {
    const { container } = render(
      <LocationJsonLd location={location} slug="sacramento" />
    );
    const data = parseJsonLdScript(container);
    expect(data.areaServed["@type"]).toBe("City");
    expect(data.areaServed.name).toBe(location.name);
    expect(data.areaServed.containedInPlace["@type"]).toBe("State");
    expect(data.areaServed.containedInPlace.name).toBe("California");
  });

  it("includes provider, serviceType, and priceRange", () => {
    const { container } = render(
      <LocationJsonLd location={location} slug="sacramento" />
    );
    const data = parseJsonLdScript(container);
    expect(data.provider["@type"]).toBe("Person");
    expect(data.provider.name).toBe("Jason Shultz");
    expect(data.serviceType).toBe("Custom software and automation");
    expect(data.provider["@id"]).toBe(PERSON_ID);
    expect(data.priceRange).toBeTruthy();
  });
});

describe("FAQJsonLd rendering", () => {
  const location = getLocation("sacramento")!;

  it("renders valid FAQPage JSON-LD", () => {
    const { container } = render(<FAQJsonLd faqs={location.faqs} />);
    const data = parseJsonLdScript(container);
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity.length).toBeGreaterThan(0);
  });

  it("each question has correct structure", () => {
    const { container } = render(<FAQJsonLd faqs={location.faqs} />);
    const data = parseJsonLdScript(container);
    for (const entity of data.mainEntity) {
      expect(entity["@type"]).toBe("Question");
      expect(entity.name).toBeTruthy();
      expect(entity.acceptedAnswer["@type"]).toBe("Answer");
      expect(entity.acceptedAnswer.text).toBeTruthy();
    }
  });
});

// Value: protects=the entity signals that separate this Jason Shultz from the others in brand search (photo, Manteca, services)
//   and tie posts and the WebSite back to him by @id;
//   fails_when=the Person loses image/address/knowsAbout, or posts stop crediting PERSON_ID;
//   why_new=Person carried only name, title and two links before; seam=none; no_claim=Google building a knowledge panel
describe("entity graph", () => {
  it("Person carries a photo, home town and services", () => {
    const person = parseJsonLdScript(render(<PersonJsonLd />).container);
    expect(person.image).toBe("https://www.jasonshultz.com/images/jason-shultz.jpg");
    expect(person.address.addressLocality).toBe("Manteca");
    expect(person.knowsAbout.length).toBeGreaterThan(0);
  });

  // Value: protects=the Person and every Service name the same towns the location pages cover, plus the public contact email;
  //   fails_when=areaServed falls back to a bare "US", a town drops out of SERVICE_TOWNS, or the email leaves the Person;
  //   why_new=Service said areaServed "US" and the Person had no email or service area (Dec 2026 search audit);
  //   seam=none; no_claim=how search engines weigh areaServed
  it("Person and Service name the service towns, and the Person carries the public email", () => {
    const person = parseJsonLdScript(render(<PersonJsonLd />).container);
    const service = parseJsonLdScript(
      render(<ServiceJsonLd name="x" description="y" url="https://www.jasonshultz.com/x" />).container,
    );
    expect(person.email).toBe(`mailto:${CONTACT_EMAIL}`);
    for (const node of [person, service]) {
      const towns = node.areaServed.filter((a: { "@type": string }) => a["@type"] === "City").map((a: { name: string }) => a.name);
      expect(towns).toEqual([...SERVICE_TOWNS]);
      expect(node.areaServed.at(-1)).toEqual({ "@type": "Country", name: "United States" });
    }
    // A Service priced after a call carries no offer rather than a made-up one.
    expect(service.offers).toBeUndefined();
  });

  it("WebSite is published by the Person", () => {
    const site = parseJsonLdScript(render(<WebSiteJsonLd />).container);
    expect(site["@id"]).toBe(WEBSITE_ID);
    expect(site.publisher).toEqual({ "@id": PERSON_ID });
  });

  it("BlogPosting credits the Person as author", () => {
    const post = parseJsonLdScript(
      render(<BlogPostingJsonLd title="t" description="d" url="https://www.jasonshultz.com/writing/x" datePublished="2026-11-30" />).container,
    );
    expect(post["@type"]).toBe("BlogPosting");
    expect(post.author).toEqual({ "@id": PERSON_ID });
    expect(post.isPartOf).toEqual({ "@id": WEBSITE_ID });
    expect(post.datePublished).toBe("2026-11-30");
  });
});
