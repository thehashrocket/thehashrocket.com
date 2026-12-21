// Value: protects=the printed worksheet and its clickable link both send talk attendees to /next, tagged so visits count;
//   fails_when=the PDF is replaced by one that prints another address, drops the link or loses the utm tag;
//   why_new=the PDF is a binary with no source file, so nothing else notices an old copy; seam=none;
//   no_claim=how the page looks in print
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { campaignFromSearch } from "@/lib/analytics";
import { WORKSHEET } from "@/lib/talk";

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

  it("links to /next with a tag analytics can count", () => {
    const links = [...pdf.matchAll(/\/URI \((.*?)\)/g)].map(([, url]) => new URL(url));
    expect(links).toHaveLength(1);
    expect(links[0].origin + links[0].pathname).toBe("https://www.jasonshultz.com/next");
    expect(campaignFromSearch(links[0].search)).toEqual({ source: "talk", campaign: "worksheet" });
  });
});
