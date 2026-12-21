// Value: protects=the printed worksheet and its clickable link both send people to /next, and the link counts as the worksheet, not a talk;
//   fails_when=the PDF is replaced by one that prints another address, drops the link or loses or changes the utm tag;
//   why_new=the PDF is a binary with no source file, so nothing else notices an old copy; seam=none;
//   no_claim=how the page looks in print
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { campaignFromSearch } from "@/lib/analytics";
import { WORKSHEET, WORKSHEET_SOURCE, nextPageSource } from "@/lib/talk";

const pdf = readFileSync(join(process.cwd(), "public", WORKSHEET.href)).toString("latin1");

/** The drawing code of every Flate-compressed stream, where the printed text lives. */
const pageText = [...pdf.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)]
  .map(([, data]) => inflateSync(Buffer.from(data, "latin1")).toString("latin1"))
  .join("\n");

describe("worksheet PDF", () => {
  it("prints the /next address", () => {
    expect(pageText).toContain("jasonshultz.com/next)");
    expect(pageText).not.toContain("/contact");
  });

  it("links to /next with the tag that counts it as the worksheet", () => {
    const links = [...pdf.matchAll(/\/URI \((.*?)\)/g)].map(([, url]) => new URL(url));
    expect(links).toHaveLength(1);
    expect(links[0].origin + links[0].pathname).toBe("https://www.jasonshultz.com/next");
    expect(campaignFromSearch(links[0].search)).toEqual({ source: "worksheet", campaign: "none" });
    expect(nextPageSource(links[0].searchParams.get("utm_source")!)).toBe(WORKSHEET_SOURCE);
  });
});
