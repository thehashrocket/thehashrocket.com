// Words other people wrote about working with Jason, from their recommendations of him.
// Rules (docs/DOMAIN.md, "Quotes rule"): each quote is word for word, whole sentences only; people appear by
// first name and last initial, never with a surname, employer or link; the year they wrote it always
// shows; and someone who wasn't a client is never labeled as one. No Review or rating markup: these
// are old recommendations, not ratings of today's offers.

export interface Quote {
  /** Word for word. Quotation marks inside it are single here, because Quote.tsx adds the outer pair. */
  text: string;
  /** First name and last initial, e.g. "Annabel S." */
  name: string;
  /** How they knew Jason, honest about the kind of work. */
  who: string;
  /** The year they wrote it. */
  year: number;
  client: boolean;
}

/** Homepage, under the two offers. */
export const socialMediaQuote: Quote = {
  text: "He helped me coordinate my social media, so that with one posting from my phone I am reaching out to numerous media outlets. This has saved me time and made me money.",
  name: "Annabel S.",
  who: "a client from my earlier web work",
  year: 2011,
  client: true,
};

/** /automation-sprint, under the terms. */
export const confidenceQuote: Quote = {
  text: "Jason doesn't exaggerate his capabilities which has given me the confidence to choose him for a project and move on without revisiting the issue.",
  name: "Brad G.",
  who: "a client from my earlier web work",
  year: 2006,
  client: true,
};

/** /about: people Jason worked with in a job, not clients. */
export const coworkerQuotes: Quote[] = [
  {
    text: "The group feedback regarding his code was always very positive, and while he's fantastic for big projects, he's not ‘too good’ for small ones.",
    name: "Cory R.",
    who: "CEO of an education software company when I worked there",
    year: 2016,
    client: false,
  },
  {
    text: "In my short time working with Jason, he designed a ReactJS application to replace one of our larger legacy Ruby apps, learned GraphQL, and published an iOS application to the App Store.",
    name: "Sean J.",
    who: "a former teammate",
    year: 2016,
    client: false,
  },
];

/** "Annabel S., a client from my earlier web work. Written in 2011." */
export function quoteCredit(quote: Quote): string {
  return `${quote.name}, ${quote.who}. Written in ${quote.year}.`;
}
