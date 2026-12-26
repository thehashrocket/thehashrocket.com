// Words other people wrote about working with Jason, from their recommendations of him.
// Rules (docs/DOMAIN.md, "Quotes rule"): each quote is word for word, and starts with an ellipsis if it
// starts mid-sentence; people appear by first name and last initial, never with a surname, employer or
// link; the year they wrote it always shows; and someone who wasn't a client is never labeled as one.
// No Review or rating markup: these are old recommendations, not ratings of today's offers.

export interface Quote {
  /** Word for word. Quotation marks inside it are single here, because Quote.tsx adds the outer pair. */
  text: string;
  /** First name and last initial, e.g. "Cory R." */
  name: string;
  /** How they knew Jason, honest about the kind of work. */
  who: string;
  /** The year they wrote it. */
  year: number;
  client: boolean;
}

/** /about: people Jason worked with in a job, not clients. */
export const coworkerQuotes: Quote[] = [
  {
    text: "…while he's fantastic for big projects, he's not ‘too good’ for small ones.",
    name: "Cory R.",
    who: "CEO of an education software company when I worked there",
    year: 2016,
    client: false,
  },
];

/** "Cory R., CEO of an education software company when I worked there. Written in 2016." */
export function quoteCredit(quote: Quote): string {
  return `${quote.name}, ${quote.who}. Written in ${quote.year}.`;
}
