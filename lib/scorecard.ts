// The "Is your AI-built app a risk?" scorecard: questions, scoring and the emailed
// write-up. A leaf module apart from lib/offers, so the page, the client form, the server
// action and the tests all score and word it the same way. The server action re-scores
// from the raw answers and never trusts a score sent by the browser.
//
// Written for owners, not engineers: each question is one an owner can answer without
// opening the code, and "Not sure" counts as half a risk, because a gap nobody can see
// is still a gap.

import { REVIEW_TURNAROUND, formatReviewPrice } from "@/lib/offers";
import { JOB_TITLE } from "@/lib/site";

export type ScorecardAnswer = "yes" | "no" | "unsure";

export const SCORECARD_ANSWERS: readonly { value: ScorecardAnswer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

export interface ScorecardQuestion {
  /** Form field name and email key. Stable: changing one breaks a half-filled form. */
  id: string;
  question: string;
  /** One short line under the question, when the question needs an example. */
  hint?: string;
  /** The answer that signals risk. "Not sure" always counts half. */
  riskyAnswer: Exclude<ScorecardAnswer, "unsure">;
  /** The flagged item on the page, in a few words. */
  short: string;
  /** Why it matters to the business, for the write-up. */
  why: string;
  /** One thing the owner can do this week, for the write-up. */
  firstStep: string;
  /**
   * A risky answer here makes the result high on its own, and "Not sure" makes it at least
   * medium: an owner who can't say whether the business owns its accounts has a real gap.
   */
  critical?: boolean;
}

export const SCORECARD_QUESTIONS: readonly ScorecardQuestion[] = [
  {
    id: "ownership",
    question: "Are the code, the hosting and the domain in accounts your business owns?",
    hint: "Not the builder's personal accounts, and not a login only they know.",
    riskyAnswer: "no",
    short: "The business doesn't own the accounts the app lives in",
    why: "If the builder leaves, gets sick or falls out with you, the app goes with them. You can't fix it, move it or even prove it's yours without their help.",
    firstStep:
      "List every account the app needs (code, hosting, domain, database, email sending) and who owns each. Move any that aren't in the business's name, starting with the domain.",
    critical: true,
  },
  {
    id: "backups",
    question: "Is the app's data backed up, and has anyone actually restored from a backup?",
    riskyAnswer: "no",
    short: "Backups aren't proven to work",
    why: "A backup nobody has restored is a hope, not a backup. A bad change or a deleted table can take years of customer records with it.",
    firstStep:
      "Ask whoever runs the app to restore last night's backup into a copy, not the live app, and show you the data is there. Write down how long it took.",
  },
  {
    id: "logins",
    question: "Does everyone who uses the app have their own login, and can you remove someone's access the day they leave?",
    riskyAnswer: "no",
    short: "Shared logins, or no clean way to cut off access",
    why: "Shared passwords mean you can't tell who did what, and a former employee may still be able to get in. That's how most small-business data leaks actually start.",
    firstStep:
      "Make a list of who can log in today. Anyone who has left gets removed this week, and any shared login gets split into one per person.",
  },
  {
    id: "sensitive",
    question: "Does the app hold customers' personal details, payment information, or anything you'd have to report if it leaked?",
    hint: "Addresses, birthdays, card numbers, health or financial records.",
    riskyAnswer: "yes",
    short: "It holds data you'd have to report if it leaked",
    why: "The same bug costs very different amounts depending on what's behind it. Leaked personal or payment data can mean notification letters, lost customers and, in some industries, fines.",
    firstStep:
      "Write down what personal or payment data the app keeps and why. Anything it doesn't need, stop collecting. Payments should go through a payment company, never stored in the app itself.",
  },
  {
    id: "secrets",
    question: "Have passwords or keys for other services ever been pasted into the code, a chat with the AI tool, or a shared doc?",
    hint: "The keys that let the app talk to your payment processor, email service or database.",
    riskyAnswer: "yes",
    short: "Keys and passwords may be exposed",
    why: "A key sitting in the code or a chat log works for anyone who finds it. Exposed keys are one of the most common ways AI-built apps get broken into, and the bill or the breach lands on you.",
    firstStep:
      "Assume any key that was ever pasted somewhere is public. Have each one replaced (\"rotated\") in the service that issued it, then stored in the hosting's settings instead of the code.",
    critical: true,
  },
  {
    id: "money",
    question: "Does the app move money or change records in other systems, like payments, invoices, QuickBooks or inventory?",
    riskyAnswer: "yes",
    short: "It touches money or other systems' records",
    why: "When an app only shows information, a bug is embarrassing. When it charges cards, sends invoices or edits your books, a bug costs real money and can be hard to unwind.",
    firstStep:
      "Pick one week and compare what the app says happened against what the bank, QuickBooks or the inventory count says. Any difference is worth chasing now, while it's small.",
  },
  {
    id: "testing",
    question: "Before a change goes live, does someone try it somewhere other than the live app your customers use?",
    riskyAnswer: "no",
    short: "Changes go straight to customers untested",
    why: "AI tools make changes fast, and a fast change that skips testing reaches your customers first. Every update becomes a gamble on a busy day.",
    firstStep:
      "Ask for a test copy of the app that customers never see. From now on, no change goes live until someone has clicked through it there.",
  },
  {
    id: "monitoring",
    question: "If the app broke at 2 a.m., would anyone find out before a customer did?",
    riskyAnswer: "no",
    short: "Nobody would know it broke until a customer said so",
    why: "Quiet failures are the expensive ones: orders that never arrive, forms that stop sending, a sync that stopped weeks ago. The longer it runs broken, the bigger the cleanup.",
    firstStep:
      "Set up a free uptime check that texts or emails you when the app stops answering. It takes about ten minutes and catches the worst kind of outage.",
  },
  {
    id: "understood",
    question: "Could anyone, the builder included, explain how the app works without asking the AI tool?",
    riskyAnswer: "no",
    short: "Nobody can explain how it works",
    why: "An app nobody understands can't be fixed quickly when it breaks, and every change risks breaking something else. That's when owners end up paying for a rebuild they didn't need.",
    firstStep:
      "Ask the builder for a one-page plain-English description: what the app does, where it runs, what it connects to and how to restart it. If they can't write it, that tells you something.",
  },
  {
    id: "updates",
    question: "Has anyone updated the app's building blocks (the tools and libraries it's made from) in the last six months?",
    riskyAnswer: "no",
    short: "Nobody keeps its building blocks up to date",
    why: "Security holes are found in common building blocks every month. An app nobody updates collects them, and the longer it waits, the harder the eventual update gets.",
    firstStep:
      "Ask the builder when the app's libraries were last updated and whether any have known security warnings. If the answer is \"never\" or \"I don't know,\" put it on the list.",
  },
];

export type RiskBand = "low" | "medium" | "high";

/** Points: the risky answer is 2, "Not sure" is 1, the safe answer is 0. */
export const RISKY_POINTS = 2;
export const UNSURE_POINTS = 1;
export const MAX_POINTS = SCORECARD_QUESTIONS.length * RISKY_POINTS;

/**
 * Up to LOW_MAX points is low; up to MEDIUM_MAX is medium; anything above is high. A risky
 * answer to a critical question overrides the points (see ScorecardQuestion.critical).
 */
export const LOW_MAX = 4;
export const MEDIUM_MAX = 10;

export type ScorecardAnswers = Record<string, ScorecardAnswer>;

export interface ScorecardFlag {
  question: ScorecardQuestion;
  answer: ScorecardAnswer;
}

export interface ScorecardResult {
  points: number;
  band: RiskBand;
  /** Risky answers first, then "Not sure", each in question order. */
  flagged: ScorecardFlag[];
}

export function isScorecardAnswer(value: unknown): value is ScorecardAnswer {
  return value === "yes" || value === "no" || value === "unsure";
}

/** Reads one answer per question from form data; null when any is missing or not an allowed value. */
export function readScorecardAnswers(formData: FormData): ScorecardAnswers | null {
  const answers: ScorecardAnswers = {};
  for (const { id } of SCORECARD_QUESTIONS) {
    const value = formData.get(id);
    if (!isScorecardAnswer(value)) return null;
    answers[id] = value;
  }
  return answers;
}

export function scoreScorecard(answers: ScorecardAnswers): ScorecardResult {
  const risky: ScorecardFlag[] = [];
  const unsure: ScorecardFlag[] = [];
  let points = 0;
  let criticalHit = false;
  let criticalUnsure = false;
  for (const question of SCORECARD_QUESTIONS) {
    const answer = answers[question.id];
    if (answer === question.riskyAnswer) {
      points += RISKY_POINTS;
      risky.push({ question, answer });
      if (question.critical) criticalHit = true;
    } else if (answer === "unsure") {
      points += UNSURE_POINTS;
      unsure.push({ question, answer });
      if (question.critical) criticalUnsure = true;
    }
  }
  let band: RiskBand = points <= LOW_MAX ? "low" : points <= MEDIUM_MAX ? "medium" : "high";
  if (criticalHit) band = "high";
  else if (band === "low" && criticalUnsure) band = "medium";
  return { points, band, flagged: [...risky, ...unsure] };
}

export interface BandCopy {
  label: string;
  headline: string;
  body: string;
  next: string;
}

export const BAND_COPY: Record<RiskBand, BandCopy> = {
  low: {
    label: "Low risk",
    headline: "Nothing here says your app is about to hurt you.",
    body: "The basics that protect a business are mostly in place. That's less common than you'd think for an app built quickly with AI tools.",
    next: "Keep it that way: restore a backup once a quarter and remove logins the day someone leaves. If the app is about to grow, a review before it does is cheaper than one after.",
  },
  medium: {
    label: "Medium risk",
    headline: "Some real gaps, and together they add up.",
    body: "Each gap here is the kind that turns a bad day into a bad month: a lost login, a failed update, a backup that doesn't restore.",
    next: "Work through the flagged items in the order the write-up gives. If nobody on your side can, that's exactly what the review is for.",
  },
  high: {
    label: "High risk",
    headline: "Something that protects the business is missing.",
    body: "At least one of them could cost you customers, money or the app itself if something goes wrong, and with an app nobody is watching, something usually does.",
    next: "Hold off on new features until the flagged items are handled. A review tells you which to fix first, and whether to fix the app or replace it.",
  },
};

/** From this many "Not sure" answers, the result says so: not knowing is the finding. */
export const UNSURE_NOTE_MIN = 5;

/** A line for a result where the owner couldn't answer much; null otherwise. */
export function unsureNote(result: ScorecardResult): string | null {
  const count = result.flagged.filter((f) => f.answer === "unsure").length;
  if (count < UNSURE_NOTE_MIN) return null;
  return `You weren't sure about ${count} of the ${SCORECARD_QUESTIONS.length}. That's a finding in itself: right now nobody on your side can see what's going on inside this app, and that's the first thing a review fixes.`;
}

/** The one line about the paid review. Kept soft: it is a next step, not a pitch. */
export function reviewLine(): string {
  return `If you'd like someone to go through the app itself, the AI-built app review is ${formatReviewPrice()} flat, with a written report in ${REVIEW_TURNAROUND}.`;
}

/** Pages that tag their scorecard link with ?source=, so finished scorecards can be counted by where they came from. */
export const SCORECARD_ORIGINS = ["talk-attendee", "worksheet", "start-with-ai"] as const;

/** The scorecard's ?source= when it's one the site emits, else "direct". Visitor-controlled, so allow-listed. */
export function scorecardOrigin(search: string): string {
  const source = new URLSearchParams(search).get("source");
  return SCORECARD_ORIGINS.find((origin) => origin === source) ?? "direct";
}

export const SCORECARD_PATH = "/scorecard";
export const SCORECARD_URL = `https://www.jasonshultz.com${SCORECARD_PATH}`;
export const REVIEW_URL = "https://www.jasonshultz.com/ai-app-review";

const ANSWER_LABEL: Record<ScorecardAnswer, string> = { yes: "Yes", no: "No", unsure: "Not sure" };

/** The emailed write-up, as plain text. Only fixed copy and the visitor's own answers: no free text goes in. */
export function scorecardEmailText(answers: ScorecardAnswers): string {
  const result = scoreScorecard(answers);
  const copy = BAND_COPY[result.band];
  const lines: string[] = [
    `Your result: ${copy.label} (${result.points} of ${MAX_POINTS} points)`,
    "",
    copy.headline,
    copy.body,
    "",
  ];
  const note = unsureNote(result);
  if (note) lines.push(note, "");

  if (result.flagged.length === 0) {
    lines.push("You didn't flag anything. Nice work.", "");
  } else {
    lines.push("WHAT TO LOOK AT, IN ORDER", "");
    result.flagged.forEach(({ question, answer }, index) => {
      lines.push(
        `${index + 1}. ${question.short}`,
        `   You answered "${ANSWER_LABEL[answer]}" to: ${question.question}`,
        `   Why it matters: ${question.why}`,
        `   This week: ${question.firstStep}`,
        "",
      );
    });
    lines.push(
      "A \"Not sure\" counts as half a risk. If you can't answer it, nobody is watching it, and finding out is the first step.",
      "",
    );
  }

  lines.push(
    "WHAT TO DO NEXT",
    copy.next,
    "",
    reviewLine(),
    REVIEW_URL,
    "",
    "Questions? Just reply to this email. It comes to me.",
    "",
    "Jason Shultz",
    JOB_TITLE,
    "",
    "---",
    `You're getting this because this address was entered at ${SCORECARD_URL}. This is a one-time email; you haven't been added to a mailing list.`,
  );
  return lines.join("\n");
}

export function scorecardEmailSubject(answers: ScorecardAnswers): string {
  return `Your AI-built app scorecard: ${BAND_COPY[scoreScorecard(answers).band].label}`;
}

/** The note to Jason: the band, the score and each answer, so a follow-up can be specific. */
export function scorecardNoticeText(email: string, answers: ScorecardAnswers): string {
  const result = scoreScorecard(answers);
  return [
    `Email: ${email}`,
    `Result: ${BAND_COPY[result.band].label} (${result.points}/${MAX_POINTS})`,
    "",
    ...SCORECARD_QUESTIONS.map((q) => `${ANSWER_LABEL[answers[q.id]]} — ${q.question}`),
  ].join("\n");
}
