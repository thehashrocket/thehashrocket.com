import type { MetadataRoute } from "next";
import { locationSlugs } from "@/lib/locations";
import { caseStudySlugs } from "@/lib/case-studies";
import { getPostsByDate } from "@/lib/posts";
import { OFFER_ROUTES, OFFER_ROUTE_UPDATED } from "@/lib/site";
import { SAMPLE_REVIEW } from "@/lib/sample-review";

/** The /writing index changes when a post is added, so it takes the newest post's date. */
function latestPostDate(): string {
  return getPostsByDate()[0].date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.jasonshultz.com";

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudySlugs.map((slug) => ({
    url: `${baseUrl}/work/${slug}`,
    lastModified: "2024-06-01",
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const locationEntries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/locations`, lastModified: "2025-01-01", changeFrequency: "monthly", priority: 0.8 },
    ...locationSlugs.map((slug) => ({
      url: `${baseUrl}/locations/${slug}`,
      lastModified: "2025-01-01",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const writingEntries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/writing`, lastModified: latestPostDate(), changeFrequency: "monthly", priority: 0.6 },
    ...getPostsByDate().map((post) => ({
      url: `${baseUrl}/writing/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];

  const offerEntries: MetadataRoute.Sitemap = OFFER_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: OFFER_ROUTE_UPDATED[route],
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    { url: baseUrl, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/work`, lastModified: "2025-01-01", changeFrequency: "monthly", priority: 0.8 },
    ...caseStudyEntries,
    ...locationEntries,
    { url: `${baseUrl}/about`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.6 },
    ...offerEntries,
    { url: `${baseUrl}/ai-app-review/sample-report`, lastModified: SAMPLE_REVIEW.updated, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/scorecard`, lastModified: "2026-12-14", changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/next`, lastModified: "2026-12-21", changeFrequency: "yearly", priority: 0.4 },
    ...writingEntries,
    { url: `${baseUrl}/lab`, lastModified: "2026-11-04", changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/contact`, lastModified: "2026-12-24", changeFrequency: "yearly", priority: 0.5 },
  ];
}
