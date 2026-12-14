/**
 * @vitest-environment jsdom
 * Tests for app/writing/page.tsx, app/writing/[slug]/page.tsx and the share images
 * app/writing/opengraph-image.tsx and app/writing/[slug]/opengraph-image.tsx.
 */
// Value: protects=the index lists every post, a post renders its approved body and links, and the worksheet link and one
//   booking CTA tagged with its source when the post asks for them, the share card carries the post's own title and summary, and unknown slugs 404 (pages and
//   images); fails_when=a post drops off the index, the CTA or worksheet link goes missing or untagged, openGraph falls
//   back to the layout's title, or a share image builds for a slug with no post; why_new=/writing is new (#131);
//   seam=next/link and next/navigation mocked; no_claim=the image renders (e2e covers serving)
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const { default: React } = await import("react");
const { render } = await import("@testing-library/react");
const { paragraphText, postSlugs, posts } = await import("@/lib/posts");
const { WORKSHEET } = await import("@/lib/talk");
const indexPage = await import("@/app/writing/page");
const postPage = await import("@/app/writing/[slug]/page");
const indexImage = await import("@/app/writing/opengraph-image");
const postImage = await import("@/app/writing/[slug]/opengraph-image");

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("/writing index", () => {
  it("links every post with its date and summary", () => {
    const { container } = render(React.createElement(indexPage.default));
    for (const slug of postSlugs) {
      const link = container.querySelector(`a[href='/writing/${slug}']`);
      expect(link?.textContent, slug).toBe(posts[slug].title);
      expect(container.querySelector(`time[datetime='${posts[slug].date}']`), slug).not.toBeNull();
      expect(container.textContent).toContain(posts[slug].summary);
    }
  });

  it("gives the share card its own title and description", () => {
    expect(indexPage.metadata.openGraph?.title).toBe("Writing");
    expect(indexPage.metadata.openGraph?.description).toBe(indexPage.metadata.description);
  });

  it("serves a 1200×630 share image", () => {
    expect(indexImage.size).toEqual({ width: 1200, height: 630 });
    expect(indexImage.contentType).toBe("image/png");
  });
});

describe("/writing/[slug]", () => {
  it("builds a page and a share image for every post, and nothing else", async () => {
    const expected = postSlugs.map((slug) => ({ slug }));
    expect(postPage.dynamicParams).toBe(false);
    expect(await postPage.generateStaticParams()).toEqual(expected);
    expect(await postImage.generateStaticParams()).toEqual(expected);
  });

  it.each(postSlugs)("%s renders its body, and the worksheet and tagged booking CTA when it asks for them", async (slug) => {
    const post = posts[slug];
    const { container } = render(await postPage.default(params(slug)));
    expect(container.querySelector("h1")?.textContent).toBe(post.title);
    const paragraphs = [...container.querySelectorAll("article p")].map((p) => p.textContent);
    for (const paragraph of post.body) expect(paragraphs).toContain(paragraphText(paragraph));

    // Every link in the body renders with its own href.
    for (const paragraph of post.body) {
      if (typeof paragraph === "string") continue;
      for (const span of paragraph) {
        if (typeof span === "string" || !("href" in span)) continue;
        const link = [...container.querySelectorAll(`article a[href='${span.href}']`)].find((a) => a.textContent === span.text);
        expect(link, `${slug}: ${span.text}`).toBeDefined();
      }
    }

    const worksheet = container.querySelector(`a[href='${WORKSHEET.href}']`);
    expect(worksheet !== null, `${slug}: worksheet`).toBe(post.worksheet);
    if (worksheet) expect(worksheet.hasAttribute("download")).toBe(true);

    // Booking on or off, the one CTA carries the post's source.
    const cta = [...container.querySelectorAll("a")].filter((a) => a.href.includes(`source=writing-${slug}`));
    expect(cta).toHaveLength(post.booking ? 1 : 0);
  });

  it.each(postSlugs)("%s shares as an article with its own title and summary", async (slug) => {
    const metadata = await postPage.generateMetadata(params(slug));
    expect(metadata.title).toBe(posts[slug].title);
    expect(metadata.description).toBe(posts[slug].summary);
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      title: posts[slug].title,
      description: posts[slug].summary,
      publishedTime: posts[slug].date,
      url: `https://www.jasonshultz.com/writing/${slug}`,
    });
  });

  // "constructor" and "toString" are inherited by every object, so a plain posts[slug] lookup finds them.
  it.each(["nope", "constructor", "toString"])(
    "404s %s in the page, its metadata and its share image",
    async (slug) => {
      await expect(postPage.default(params(slug))).rejects.toThrow("NEXT_NOT_FOUND");
      await expect(postPage.generateMetadata(params(slug))).rejects.toThrow("NEXT_NOT_FOUND");
      await expect(postImage.default(params(slug))).rejects.toThrow("NEXT_NOT_FOUND");
    },
  );
});
