// Posts for /writing. Typed data in the style of lib/case-studies.ts: one post
// doesn't justify a markdown pipeline, and copy in .ts stays under
// test/claims.test.ts. Revisit MDX at three or more posts.
//
// Every string here is published under Jason's name: use approved copy only,
// including the summary. The page adds the booking button after the body.

export interface Post {
  slug: string;
  title: string;
  /** Publish date, YYYY-MM-DD. Also the sitemap lastModified. */
  date: string;
  /** One line for the /writing index, meta description and share card. */
  summary: string;
  /** Body paragraphs, plain text, in order. */
  body: string[];
}

export const posts: Record<string, Post> = {
  "automate-the-boring-job-first": {
    slug: "automate-the-boring-job-first",
    title: "Automate the boring job first",
    date: "2026-11-30",
    summary: "The morning my own automation logged 1.9 hours for an 11.6-hour day, and the rules I build by now.",
    body: [
      "Part of my week is billed by the hour, so every morning I used to sit down and reconstruct the day before: which pull requests I merged, which meetings ran long, which support thread ate an hour at eleven at night. It took a while on a normal day and longer after a late one, and I was never sure I'd caught everything.",
      "That was the first thing I automated for myself. Every morning a scheduled job reads my code history, calendar, meeting notes and chat, and writes yesterday's timeline into a log I can check and bill from.",
      "It's a boring job, which is why it was the right one to start with.",
      "When owners think about automation they usually picture something bigger, like a chatbot for customers or a dashboard with everything on it. Those can be worth doing, but they're the projects that stall. They touch everybody, nobody owns them, and nobody can say what finished looks like.",
      "A good first job passes four checks. It runs on a schedule, so the payoff repeats. It follows rules you could write on an index card, and anything that needs judgment stays with a person. One person owns it, so one person can tell you when the automated version gets it wrong. And the data is already in a computer somewhere. My timesheet job passed all four: it ran every day, the rules were clear, I was the only owner, and every source was already digital.",
      "It still went wrong, and how it went wrong is the most useful part of this story.",
      "One morning the log said I'd worked 1.9 hours the day before. I had worked 11.6 and merged 13 pull requests. One of the sources had failed and handed back nothing, and the automation treated nothing as zero. There was no error and no alert. It just looked like a slow day. A few weeks later a blocked login did the same thing: 1.3 hours logged for a day closer to seven.",
      "Neither failure was loud, and that was the problem. A loud failure gets fixed. A quiet one gets believed, and in my case it would have under-billed me.",
      "The fix was boring too. Every source now has to prove it answered before its numbers count. A source that fails is marked as missing, never as zero, and the entry says how confident it is. When something upstream breaks, I find out that morning.",
      "That experience is why every automation I build for a client follows the same rules. For the first two weeks it runs next to the old way, and the person who owns the job compares the results before the manual version goes away. That person can switch it off without calling me. It keeps a log of every run. And when it can't get the data it needs, it says so plainly instead of guessing.",
      "It also helps to start where a mistake is cheap. A weekly report that goes out wrong gets a correction. Payroll that goes out wrong is a much worse week. Do the report first.",
      "That's how the Automation sprint works: one process, a fixed price, two to three weeks. If you have a job in mind and want a second opinion on whether it's a good first candidate, book a 20-minute call and bring the spreadsheet.",
    ],
  },
};

export const postSlugs = Object.keys(posts);

/** The post for a URL slug. Own keys only, so "constructor" or "toString" is not a post. */
export function getPost(slug: string): Post | undefined {
  return Object.hasOwn(posts, slug) ? posts[slug] : undefined;
}

/** Newest first, for the /writing index. */
export function getPostsByDate(): Post[] {
  return Object.values(posts).sort((a, b) => b.date.localeCompare(a.date));
}

/** "November 30, 2026". Formatted in UTC so a YYYY-MM-DD date never shifts a day. */
export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
