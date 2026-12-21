// The /talks title and takeaways. A leaf module (no imports) so the e2e spec and
// unit tests can import the exact strings the page renders.
//
// The owner writes TALK_TITLE and checks it with one organizer before merge.
// It is the page's H1, so keep it to 60 characters (test/talk.test.ts) and
// re-check the 375×560 first screen after changing it.

export const TALK_TITLE = "Automate one admin job without breaking things";

/** The program abstract organizers paste into their event listing. The lead is the title-case talk name. */
export const TALK_ABSTRACT = {
  lead: "Automate One Admin Job Without Breaking Things.",
  body: "A practical talk for small business owners on choosing the first job worth automating, running it next to the old process before trusting it, and making sure it fails loudly when something upstream breaks.",
};

/** The one-page leave-behind, linked from /talks and the end of the post. The file lives in public/. */
export const WORKSHEET = {
  href: "/pick-your-first-automation.pdf",
  label: "Pick your first automation",
};

/** "What attendees leave with", in order. */
export const TALK_TAKEAWAYS = [
  "Which admin job to hand off first, and which ones to leave alone for now.",
  "How to set it up with a person checking the work before anything reaches a customer.",
  "How to tell when an automation is quietly failing, before your customers notice.",
];

/**
 * /next, the page for people who were in the room. Its call bookings, contact messages and
 * scorecards all carry this source, so they can be counted apart from other visitors.
 */
export const AFTER_TALK_SOURCE = "talk-attendee";

export const AFTER_TALK_BRING = [
  "The job, and how often it happens.",
  "Who does it today.",
  "The tools, spreadsheets or paper it touches.",
];
