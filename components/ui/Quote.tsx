import { quoteCredit, type Quote as QuoteData } from "@/lib/quotes";

/** One person's words with who they are and when they wrote it. Margins come from the page. */
export function Quote({ quote, className = "" }: { quote: QuoteData; className?: string }) {
  return (
    <figure data-testid="quote" className={`max-w-[720px] border-l-2 border-[var(--accent)] pl-6 ${className}`}>
      <blockquote>
        <p className="text-xl leading-relaxed text-[var(--text-primary)]">“{quote.text}”</p>
      </blockquote>
      <figcaption className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
        {quoteCredit(quote)}
      </figcaption>
    </figure>
  );
}
