// Value: protects=About quotes only the words Taylor P. was asked about, with an honest credit; fails_when=the excerpt grows or
//   is reworded, or the credit changes; why_new=second quote on About (2026-12-26); seam=none; no_claim=that the person agreed
import { describe, expect, it } from "vitest";
import { coworkerQuotes, quoteCredit } from "@/lib/quotes";

describe("Taylor P.'s quote on About", () => {
  it("is word for word, with its credit", () => {
    const quote = coworkerQuotes.find((entry) => entry.name === "Taylor P.");
    expect(quote && `“${quote.text}”${quoteCredit(quote)}`).toBe(
      "“…I knew I could count on him to complete projects accurately and on time.”Taylor P., a former coworker. Written in 2016.",
    );
  });
});
