// Copy for /start-with-ai: owners who are being told to do something with AI and don't know
// what to do first. It ends at the automation sprint, then the care plan.
// The four checks are the worksheet's (public/pick-your-first-automation.pdf) and the "Automate
// the boring job first" post's: change them there too. The timesheet story is Jason's own,
// already told in that post. The inbox story is his own product too, checked against his mail on
// 2026-12-22: it claims how fast a reply reached him, never a customer won or hours saved, and it
// names nobody. Don't add a client result here without a case study behind it.
import type { FAQ } from "@/lib/locations";
import { AGENCY_SERVER_MONTHLY } from "@/lib/posts";
import { REVIEW_TURNAROUND, SPRINT_WEEKS, careTiersText, formatReviewPrice, formatSprintPrice } from "@/lib/offers";

export const START_WITH_AI_SOURCE = "start-with-ai";

export const startWithAiHero = {
  headline: "Where do I start with AI?",
  subline:
    "Start with one job your team already does every week, and pick the tool last. I'll help you choose the job, set it up with a person checking the work, and tell you when you don't need AI at all.",
};

export const firstJobIntro =
  "A chatbot for customers or a dashboard with everything on it touches everybody and belongs to nobody. Those are the projects that stall. A good first job is smaller, and it passes four checks.";

export const firstJobChecks = [
  { title: "It repeats", body: "It happens every day or every week, so the payoff does too." },
  {
    title: "It follows clear rules",
    body: "You could write them on an index card. Anything that needs judgment stays with a person.",
  },
  { title: "One person owns it", body: "So one person can tell you when the automated version gets it wrong." },
  {
    title: "The data is already in a computer",
    body: "If it lives on paper or in someone's head, getting it out is its own project.",
  },
];

export const aiGoodAt = [
  "Reading messy input, like pulling the order out of an email or a PDF.",
  "Sorting what comes in, with a person handling the odd ones.",
  "Writing a first draft that someone reads before it goes out.",
];

export const aiLeaveAlone = [
  "Copying the same fields from one system to another. Ordinary automation does that the same way every time.",
  "Anything with one right answer, like totals, tax or stock counts.",
  "Payroll and payments. Start where a mistake means a correction, not real money.",
];

export interface StartingPoint {
  situation: string;
  body: string;
  links: { href: string; label: string }[];
}

/** Where owners stand today, and the one thing each should do next. */
export const startingPoints: StartingPoint[] = [
  {
    situation: "We haven't started, and I'm hearing about it",
    body: "Bring one job to a 20-minute call. If it passes the four checks, it can become an automation sprint: one process, a fixed price and one result we agree on up front. If it doesn't, I'll tell you that.",
    links: [{ href: "/automation-sprint", label: "See how the sprint works" }],
  },
  {
    situation: "My team already pastes things into ChatGPT",
    body: "Then they've started for you. Ask each person which task they use it for and what they paste in. The task that comes up most is a good candidate for your first job, and the second answer tells you whether customer details are going somewhere they shouldn't.",
    links: [{ href: "/pick-your-first-automation.pdf", label: "Print the one-page worksheet (PDF)" }],
  },
  {
    situation: "Someone built us an app with AI, and now we depend on it",
    body: "Your first question is whether it's safe to rely on. The free scorecard takes about two minutes and needs no tech knowledge. If the answers worry you, I can review the app itself.",
    links: [
      { href: `/scorecard?source=${START_WITH_AI_SOURCE}`, label: "Take the free scorecard" },
      { href: "/ai-app-review", label: "See the AI-built app review" },
    ],
  },
  {
    // The first step and its price are /app-rescue's: the flat review for a single app, a quote for anything
    // else. An automation with no code of its own falls outside the review's scope, so it never gets the flat price.
    situation: "We automated something, and it gives us wrong answers",
    body: `Put a person back on checking it, and save a few of the wrong answers. Bring those to a 20-minute call. Before I change anything, I map what it does and what it connects to. For an app with its own code, that's the app review: a flat ${formatReviewPrice()}, with a written report within ${REVIEW_TURNAROUND}. If it runs in a workflow tool with no code of its own, I quote that step after the call. Either way, you get a price for the fix before I start it.`,
    links: [
      { href: "/work/automation-rescue", label: "Read how I got a failing automation working again" },
      { href: "/app-rescue", label: "See how a rescue works" },
    ],
  },
];

export const startWithAiStory =
  "The first thing I automated for myself was my timesheet. One morning it logged 1.9 hours for an 11.6-hour day. One source had failed, and the automation counted nothing as zero. There was no error and no alert. Now every source has to prove it answered before its numbers count, and the automations I build for clients say so when data is missing instead of guessing.";

/** The job that worked, one paragraph for before and one for after. */
export const startWithAiInboxStory = [
  "VolunteerReady is my own product, and replies to its outreach emails were piling up in my email service's dashboard instead of reaching my inbox. When I caught up in November, three were from real people. One wanted a demo, and the oldest had waited more than three weeks.",
  "For the next few weeks, AI read everything that came in, twice a day. It skipped the junk, sent real replies to my inbox with a note on what each one needed, and stopped the automatic follow-ups to anyone who had written back. The next two reached me the same day, one in about four hours and the other in about seven. It never answered anyone on its own. No reply went out until I approved it.",
];

export const startWithAiSteps = [
  "A 20-minute call about the job you'd hand off first.",
  `A one-page scope with a fixed price and one success metric. Sprints run ${formatSprintPrice()}.`,
  `The build takes ${SPRINT_WEEKS} weeks.`,
  "For the first two weeks it runs next to the old way, and the person who owns the job compares the two.",
  `The care plan keeps it running after that and watches for bad or missing data, month to month: ${careTiersText()}.`,
];

/**
 * A real running cost, from "Four dashboards, one question" (lib/posts.ts): change them together. The figure is the server
 * alone. The model runs on that server, so it covers the AI, but not the data warehouse (a separate service) or upkeep.
 */
export const startWithAiRunningCost = `The tools are billed to you directly, apart from my price, and the amount depends on what you run. Here's one real figure: a marketing agency I worked with pays about ${AGENCY_SERVER_MONTHLY} a month for the server that runs its automations and its AI model. The AI runs on that same server, so the figure covers it. It doesn't cover the separate database that holds the agency's data, or someone's time to look after the server. If your job uses a paid AI service instead, that service sends its own bill.`;

export const startWithAiFaqs: FAQ[] = [
  {
    question: "Do I need AI at all?",
    answer:
      "Often not. Sometimes a feature in software you already pay for does the job. Sometimes the job is moving data between two tools, and ordinary automation handles that without any AI in it. I'll tell you which one you have on the first call.",
  },
  {
    question: "Is it safe to put our customers' information into an AI tool?",
    answer:
      "It depends on the tool, the plan you're on and what goes in, so we settle it in the scope before anything gets connected: which data the job needs, where it goes and what stays out. Until then, ask your team to keep customer details out of personal AI accounts.",
  },
  {
    question: "Will this replace someone on my team?",
    answer:
      "A good first job is one piece of someone's week, like retyping invoices. The person who does it today is the one who checks the automated version, and they can switch it off without calling me.",
  },
  {
    question: "What does it cost to start?",
    answer: `It starts with a 20-minute call. If the job fits, an automation sprint is ${formatSprintPrice()}, fixed before work starts. Subscriptions for any tools it uses are yours and billed to you directly. Keeping it running afterward is optional, on the care plan: ${careTiersText()}.`,
  },
];
