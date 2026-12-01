// Value: protects=every post has the fields the index, share card and sitemap read, and dates render as written;
//   fails_when=a post is added with a mistyped or future date, a slug that drifts from its key, an empty summary or body,
//   or the date formatter shifts a day in a US time zone; why_new=lib/posts.ts is new (#131); seam=none;
//   no_claim=the copy is approved (a person checks that)
import { describe, expect, it } from "vitest";
import { formatPostDate, getPostsByDate, postSlugs, posts } from "../lib/posts";

describe("posts", () => {
  it("every post is complete and keyed by its own slug", () => {
    expect(postSlugs.length).toBeGreaterThan(0);
    // One day of slack: dates are written in Pacific time, and CI clocks run in UTC.
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    for (const slug of postSlugs) {
      const post = posts[slug];
      expect(post.slug, slug).toBe(slug);
      expect(post.date, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(post.date)), slug).toBe(false);
      expect(post.date <= tomorrow, `${slug}: ${post.date} is in the future`).toBe(true);
      expect(post.summary, slug).toBeTruthy();
      expect(post.body.length, slug).toBeGreaterThan(0);
    }
  });

  it("lists newest first", () => {
    const dates = getPostsByDate().map((post) => post.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("formats the date as written, whatever the local time zone", () => {
    expect(formatPostDate("2026-11-30")).toBe("November 30, 2026");
    expect(formatPostDate("2026-01-01")).toBe("January 1, 2026");
  });
});
