// Value: protects=About quotes only the words Sean J. was asked about, with an honest credit; fails_when=the excerpt grows or
//   is reworded, or the credit changes; why_new=second quote on About (2026-12-26); seam=none; no_claim=that the person agreed
import { describe, expect, it } from "vitest";
import { coworkerQuotes, quoteCredit } from "@/lib/quotes";

describe("Sean J.'s quote on About", () => {
  it("is word for word, with its credit", () => {
    const quote = coworkerQuotes.find((entry) => entry.name === "Sean J.");
    expect(quote && `“${quote.text}”${quoteCredit(quote)}`).toBe(
      "“…he designed a ReactJS application to replace one of our larger legacy Ruby apps…”Sean J., a former teammate. Written in 2016.",
    );
  });
});
