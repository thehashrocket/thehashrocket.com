import Link from "next/link";
import { Tag } from "./Tag";

interface AtlasCardProps {
  slug: string;
  title: string;
  subtitle: string;
  accent: string;
  tags: string[];
  status?: string;
}

/**
 * A homepage case-study card. A plain link on purpose: the click opens the page at once,
 * with or without WebGL, and SceneSync on the case study sets the scene on arrival.
 */
export function AtlasCard({ slug, title, subtitle, accent, tags, status }: AtlasCardProps) {
  return (
    <Link
      href={`/work/${slug}`}
      className="group block rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)] md:p-8"
      style={{ borderTopColor: accent, borderTopWidth: 2 }}
    >
      <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
        {title}
      </h3>
      <p className="mt-2 text-[var(--text-secondary)]">{subtitle}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {status === "In progress" && <Tag>In progress</Tag>}
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </Link>
  );
}
