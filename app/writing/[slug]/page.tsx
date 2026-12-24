import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookingLink } from "@/components/ui/BookingLink";
import { BlogPostingJsonLd } from "@/components/layout/JsonLd";
import { DimCanvas } from "@/components/ui/DimCanvas";
import { inlineLink } from "@/components/ui/styles";
import { formatPostDate, getPost, paragraphText, postSlugs, type Paragraph } from "@/lib/posts";
import { WORKSHEET } from "@/lib/talk";

type PageParams = { slug: string };

export const dynamicParams = false;

export async function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  // A page's openGraph replaces the layout's whole object, so the share card needs its own title and description.
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `https://www.jasonshultz.com/writing/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      url: `https://www.jasonshultz.com/writing/${slug}`,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="px-6 pt-32 pb-24">
      <DimCanvas />
      <BlogPostingJsonLd
        title={post.title}
        description={post.summary}
        url={`https://www.jasonshultz.com/writing/${slug}`}
        datePublished={post.date}
      />
      <article className="mx-auto max-w-[720px]">
        <Link
          href="/writing"
          className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          &larr; All writing
        </Link>
        <h1 className="font-display text-5xl font-bold tracking-[-0.02em] text-[var(--text-primary)] md:text-6xl">
          {post.title}
        </h1>
        <time dateTime={post.date} className="mt-4 block font-mono text-sm text-[var(--text-muted)]">
          {formatPostDate(post.date)}
        </time>

        <div className="mt-12 space-y-6 wrap-break-word text-lg leading-relaxed text-[var(--text-secondary)]">
          {post.body.map((paragraph) => (
            <p key={paragraphText(paragraph)}>
              <ParagraphSpans paragraph={paragraph} />
            </p>
          ))}
        </div>

        {post.worksheet && (
          <p className="mt-8 text-lg leading-relaxed">
            <a href={WORKSHEET.href} download className={inlineLink}>
              {WORKSHEET.label} (PDF)
            </a>
          </p>
        )}

        {/* The post's one CTA. Its last paragraph already asks for the call, so no heading. */}
        {post.booking && (
          <div className="mt-12 border-t border-[var(--border)] pt-12">
            <BookingLink source={`writing-${slug}`} />
          </div>
        )}
      </article>
    </div>
  );
}

function ParagraphSpans({ paragraph }: { paragraph: Paragraph }) {
  if (typeof paragraph === "string") return paragraph;
  return paragraph.map((span, i) => {
    if (typeof span === "string") return span;
    if ("href" in span) {
      return (
        <a key={i} href={span.href} className={inlineLink}>
          {span.text}
        </a>
      );
    }
    return (
      <strong key={i} className="font-semibold text-[var(--text-primary)]">
        {span.text}
      </strong>
    );
  });
}
