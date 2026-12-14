// Value: protects=the scorecard's result and write-up say what the owner answered, and the free result never
//   needs the server; fails_when=a band boundary moves, a critical answer stops forcing high (or Not sure medium), a question
//   loses its write-up copy, or the email starts carrying anything but fixed copy and the answers;
//   why_new=the scorecard is new; seam=none; no_claim=whether the advice is right (Jason reads it before merge)
import { describe, expect, it } from "vitest";
import {
  LOW_MAX,
  MAX_POINTS,
  MEDIUM_MAX,
  SCORECARD_QUESTIONS,
  readScorecardAnswers,
  scoreScorecard,
  scorecardEmailText,
  scorecardNoticeText,
  unsureNote,
  UNSURE_NOTE_MIN,
  type ScorecardAnswer,
  type ScorecardAnswers,
} from "../lib/scorecard";

function allSafe(): ScorecardAnswers {
  return Object.fromEntries(SCORECARD_QUESTIONS.map((q) => [q.id, q.riskyAnswer === "yes" ? "no" : "yes"]));
}

function withRisky(ids: string[], base = allSafe()): ScorecardAnswers {
  const answers = { ...base };
  for (const id of ids) answers[id] = SCORECARD_QUESTIONS.find((q) => q.id === id)!.riskyAnswer;
  return answers;
}

function unsureFor(ids: string[]): ScorecardAnswers {
  return Object.fromEntries(ids.map((id) => [id, "unsure" as ScorecardAnswer]));
}

const nonCritical = SCORECARD_QUESTIONS.filter((q) => !q.critical).map((q) => q.id);

describe("scorecard", () => {
  it("has ten questions with unique ids and the copy the write-up needs", () => {
    expect(SCORECARD_QUESTIONS).toHaveLength(10);
    expect(new Set(SCORECARD_QUESTIONS.map((q) => q.id)).size).toBe(10);
    for (const q of SCORECARD_QUESTIONS) {
      expect(q.short.length, q.id).toBeGreaterThan(0);
      expect(q.why.length, q.id).toBeGreaterThan(40);
      expect(q.firstStep.length, q.id).toBeGreaterThan(40);
    }
    expect(MAX_POINTS).toBe(20);
  });

  it("scores all-safe answers as low with nothing flagged", () => {
    expect(scoreScorecard(allSafe())).toEqual({ points: 0, band: "low", flagged: [] });
  });

  it("puts the band boundaries at the published thresholds", () => {
    // Two non-critical risky answers = 4 points, still low; a third tips it to medium.
    expect(scoreScorecard(withRisky(nonCritical.slice(0, LOW_MAX / 2))).band).toBe("low");
    expect(scoreScorecard(withRisky(nonCritical.slice(0, LOW_MAX / 2 + 1))).band).toBe("medium");
    expect(scoreScorecard(withRisky(nonCritical.slice(0, MEDIUM_MAX / 2))).band).toBe("medium");
    expect(scoreScorecard(withRisky(nonCritical.slice(0, MEDIUM_MAX / 2 + 1))).band).toBe("high");
  });

  const critical = SCORECARD_QUESTIONS.filter((q) => q.critical).map((q) => q.id);

  it("makes a risky answer to any critical question high on its own", () => {
    expect(critical.length).toBeGreaterThan(0);
    for (const id of critical) {
      const result = scoreScorecard(withRisky([id]));
      expect(result.points, id).toBe(2);
      expect(result.band, id).toBe("high");
    }
    // The case that used to come out medium: neither owning the accounts nor keeping keys safe.
    expect(scoreScorecard(withRisky(critical)).band).toBe("high");
  });

  it("raises a low score to medium when a critical question is Not sure", () => {
    for (const id of critical) {
      const result = scoreScorecard({ ...allSafe(), ...unsureFor([id]) });
      expect(result.points, id).toBe(1);
      expect(result.band, id).toBe("medium");
    }
    // The case that used to come out low, with both critical gaps listed under it.
    const bothUnsure = unsureFor(critical);
    expect(scoreScorecard({ ...allSafe(), ...bothUnsure }).band).toBe("medium");
  });

  it("only says the result is a finding in itself once enough answers are Not sure", () => {
    const some = unsureFor(nonCritical.slice(0, UNSURE_NOTE_MIN - 1));
    expect(unsureNote(scoreScorecard({ ...allSafe(), ...some }))).toBeNull();
    const enough = unsureFor(nonCritical.slice(0, UNSURE_NOTE_MIN));
    const note = unsureNote(scoreScorecard({ ...allSafe(), ...enough }));
    expect(note).toContain(`${UNSURE_NOTE_MIN} of the 10`);
    const all = unsureFor(SCORECARD_QUESTIONS.map((q) => q.id));
    expect(scorecardEmailText(all)).toContain(unsureNote(scoreScorecard(all))!);
  });

  it("counts Not sure as half a risk and lists risky answers before unsure ones", () => {
    const answers = { ...allSafe(), [nonCritical[0]]: "unsure" as ScorecardAnswer };
    const both = withRisky([nonCritical[3]], answers);
    const result = scoreScorecard(both);
    expect(result.points).toBe(3);
    expect(result.flagged.map((f) => [f.question.id, f.answer])).toEqual([
      [nonCritical[3], SCORECARD_QUESTIONS.find((q) => q.id === nonCritical[3])!.riskyAnswer],
      [nonCritical[0], "unsure"],
    ]);
  });

  it("all Not sure is medium, all risky is high", () => {
    const unsure = Object.fromEntries(SCORECARD_QUESTIONS.map((q) => [q.id, "unsure"])) as ScorecardAnswers;
    expect(scoreScorecard(unsure).band).toBe("medium");
    expect(scoreScorecard(withRisky(SCORECARD_QUESTIONS.map((q) => q.id)))).toMatchObject({ points: 20, band: "high" });
  });

  it("reads answers from form data only when every question has an allowed value", () => {
    const fd = new FormData();
    for (const q of SCORECARD_QUESTIONS) fd.set(q.id, "unsure");
    expect(readScorecardAnswers(fd)).not.toBeNull();
    fd.set(SCORECARD_QUESTIONS[0].id, "maybe");
    expect(readScorecardAnswers(fd)).toBeNull();
    fd.delete(SCORECARD_QUESTIONS[0].id);
    expect(readScorecardAnswers(fd)).toBeNull();
  });

  it("writes up each flagged item with why and a first step, and says it isn't a mailing list", () => {
    const answers = withRisky(["ownership", "backups"]);
    const text = scorecardEmailText(answers);
    expect(text).toContain("Your result: High risk (4 of 20 points)");
    for (const id of ["ownership", "backups"]) {
      const q = SCORECARD_QUESTIONS.find((question) => question.id === id)!;
      expect(text).toContain(q.why);
      expect(text).toContain(q.firstStep);
    }
    expect(text).toContain("https://www.jasonshultz.com/ai-app-review");
    expect(text).toContain("haven't been added to a mailing list");
    expect(text).not.toMatch(/hashrocket/i);
  });

  it("gives Jason every answer in the notice", () => {
    const text = scorecardNoticeText("pat@example.com", withRisky(["secrets"]));
    expect(text).toContain("Email: pat@example.com");
    expect(text).toContain("Result: High risk (2/20)");
    expect(text.split("\n").filter((line) => line.includes(" — "))).toHaveLength(10);
  });
});
