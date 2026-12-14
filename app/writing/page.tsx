import type { Metadata } from "next";
import Link from "next/link";
import { DimCanvas } from "@/components/ui/DimCanvas";
import { formatPostDate, getPostsByDate } from "@/lib/posts";

const DESCRIPTION = "What I've learned automating work for small businesses, including the parts that broke.";

export const metadata: Metadata = {
  title: "Writing",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jasonshultz.com/writing" },
  openGraph: {
    title: "Writing",
    description: DESCRIPTION,
    url: "https://www.jasonshultz.com/writing",
  },
};

export default function WritingPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <DimCanvas />
      <div className="mx-auto max-w-[720px]">
        <h1 className="font-display text-5xl font-bold tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          Writing
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">{DESCRIPTION}</p>

        <ul className="mt-16 border-t border-[var(--border)]">
          {getPostsByDate().map((post) => (
            <li key={post.slug} className="border-b border-[var(--border)] py-8">
              <time dateTime={post.date} className="font-mono text-sm text-[var(--text-muted)]">
                {formatPostDate(post.date)}
              </time>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.01em]">
                <Link
                  href={`/writing/${post.slug}`}
                  className="inline-flex min-h-11 items-center text-[var(--text-primary)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">{post.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
