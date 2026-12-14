// The sample report on /ai-app-review/sample-report: a real review of ModelChef,
// Jason's own app (lib/side-projects.ts), so nothing here needs anonymizing.
//
// Every string here is published under Jason's name: use approved copy only.
// The findings are real and were checked against ModelChef's repository at the
// commit below. If ModelChef changes, re-check before editing a finding, and
// mark a finding fixed rather than deleting it: a report that shows what got
// fixed is better proof than one that quietly shrinks.

export const SAMPLE_REVIEW = {
  app: "ModelChef",
  appUrl: "https://www.modelchef.tv/",
  /** Date of the review, YYYY-MM-DD. Also the sitemap lastModified. */
  date: "2026-12-13",
  /** Last change to the page, YYYY-MM-DD. The sitemap lastModified. */
  updated: "2026-12-14",
  commit: "3bc7f13",
  summary:
    "A weekly cooking competition for language models: every week a script asks several AI models to build a small web app, has other AI models judge the results, and publishes the scores and the apps to a public website. It was built in about three weeks, largely with an AI coding assistant, with me directing and reviewing the work.",
  /** What happened after the report. Shown above the original verdict, which stays as written. */
  followUp:
    "All three fixes shipped the same day as the report, and I retested each one: the test app from finding 1 can no longer get out, the live site now seals the AI-written pages, and the weekly job's building blocks are pinned. The findings below stay as I first wrote them, with what changed under each.",
  verdict:
    "Safe to keep running. The code is in better shape than most AI-built apps I see: no leaked keys, no vulnerable libraries, real tests, and a written plan for when a weekly run fails. Two fixes matter, they're both small, and together they're about half a day of work. Fix it; don't rebuild it.",
};

export interface SampleAnswer {
  question: string;
  answer: string;
}

/** The five questions from the offer page (scannerQuestions), answered for this app. */
export const sampleAnswers: SampleAnswer[] = [
  {
    question: "Can the business depend on this app day to day?",
    answer:
      "Yes, for what it is: a show that runs once a week. Every run saves its results to the code repository, and the instructions for a failed run are written down step by step, including the one mistake that would publish an extra episode.",
  },
  {
    question: "What breaks first as more people use it?",
    answer:
      "Not the website. It's plain files, so more visitors cost nothing. What breaks first is the free AI services it depends on: they rename or retire models without warning, and that has already happened more than once this season. The app copes by letting a model sit out a week, but someone has to swap in a replacement by hand.",
  },
  {
    question: "Who owns the data, and is anything backing it up?",
    answer:
      "The owner does. Every score, app and screenshot is saved to the code repository on GitHub after each run, and the repository keeps every past version. No customer data is collected.",
  },
  {
    question: "Could another engineer pick it up and maintain it?",
    answer:
      "Yes. There is a setup guide, a recovery guide, 110 automated tests that pass, and a list of known issues with priorities. That's rare for a three-week project.",
  },
  {
    question: "Should you fix it, rebuild it, or replace it with off-the-shelf software?",
    answer: "Fix it. Nothing off the shelf does this, and the foundation is sound.",
  },
];

export interface SampleFinding {
  /** Plain-language priority, never color alone. */
  priority: "Fix first" | "Fix soon" | "When convenient";
  title: string;
  /** What's wrong, in plain words. */
  problem: string;
  /** What fixing it protects. */
  protects: string;
  fix: string;
  effort: string;
  /** Set once the fix has shipped and been retested. The finding stays on the page. */
  fixed?: {
    /** YYYY-MM-DD the fix shipped. */
    date: string;
    /** What changed and how it was checked, in plain words. */
    change: string;
  };
}

/** Fixes in priority order. */
export const sampleFindings: SampleFinding[] = [
  {
    priority: "Fix first",
    title: "The \"no internet\" test has a gap",
    problem:
      "Before the judges see an app, ModelChef opens it in a test browser with the internet cut off and records anything it tries to reach. That block misses one kind of connection (WebSockets): I wrote a test app that used one, and the connection went straight out, with nothing recorded. The test browser also starts with the app's account keys in its surroundings, which it never needs.",
    protects:
      "The fairness of the scores, and the paid AI accounts. Code no person has reviewed should run with nothing it could misuse.",
    fix: "Block that kind of connection too, record it like the others, and start the test browser with none of the keys.",
    effort: "About 2 hours, including a test that proves the block holds.",
    fixed: {
      date: "2026-12-13",
      change:
        "Fixed and retested. The test browser now blocks WebSockets and the other ways past the old block: live-call connections (WebRTC), address lookups (DNS) and background helpers (service workers). Each try is recorded. It starts with a short list of harmless settings and none of the keys. I reran the same test app against the fix: nothing reached the server, and the attempt showed up in the record.",
    },
  },
  {
    priority: "Fix soon",
    title: "The AI-written apps can act like the site if opened directly",
    problem:
      "On the site, each AI-written app plays inside a sealed frame, which is the right call. But the same app is also published as its own page, and anyone who opens that page directly runs it as part of the site itself. From there it could change a visitor's saved cookie choice or send them to another website.",
    protects: "Visitors, and the site's cookie consent, which the law expects to reflect what the visitor chose.",
    fix: "Tell the web host to seal those pages too, with one setting, so they behave the same opened directly or in the frame.",
    effort: "About 1 hour.",
    fixed: {
      date: "2026-12-13",
      change:
        "Fixed and checked on the live site. Those pages now arrive with the sealing setting, and an app opened directly can no longer read or change anything the site saves, the cookie choice included.",
    },
  },
  {
    priority: "When convenient",
    title: "The weekly job trusts outside tools by name, not by exact version",
    problem:
      "The weekly run uses a few standard building blocks published by others. It asks for them by name and major version, so if one of them were ever tampered with, the next run would use the tampered copy. That run holds the keys to every AI account and permission to publish.",
    protects: "The AI accounts and the published site, against a rare but real kind of attack.",
    fix: "Pin each building block to an exact version, and turn on an automatic tool that proposes upgrades.",
    effort: "About 30 minutes.",
    fixed: {
      date: "2026-12-13",
      change:
        "Fixed. Every building block is pinned to an exact version, and an update tool now proposes upgrades once a month for a person to approve.",
    },
  },
];

/** What the review found in good shape. Owners need to hear this too. */
export const sampleStrengths: string[] = [
  "No passwords or account keys anywhere in the code or its full history (69 saved changes checked).",
  "No known security problems in the libraries it uses.",
  "Every piece of text an AI wrote is made safe before it appears on the site.",
  "The weekly job can only do what it needs to, and the checks that run on proposed changes have no access to the keys.",
  "Results are saved after every run, with a written recovery plan if a run fails partway.",
];

/** Anything the review's access didn't reach, listed rather than guessed at. */
export const sampleNotVerified: string[] = [
  "Spending limits on the paid AI accounts. Those live in each provider's dashboard, not the code.",
  "Who else has access to the GitHub repository and the hosting account.",
  "The hosting account's settings beyond what the code configures.",
];
