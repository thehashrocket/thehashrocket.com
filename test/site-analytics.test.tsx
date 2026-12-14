// Value: protects=Web Analytics counts people, not crawlers hitting URLs that don't exist; fails_when=the 404
//   page stops dropping its page views, a real page's view is dropped, a custom event is dropped, or the 404
//   page loses the marker; why_new=bots on the 404 page were ~3/4 of "visitors"; seam=beforeSend; no_claim=GA
// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { dropNotFoundPageviews, NOT_FOUND_ATTR } from "../components/layout/SiteAnalytics";

const pageview = { type: "pageview" as const, url: "https://www.jasonshultz.com/pd.jsp" };
const event = { type: "event" as const, name: "generate_lead", url: "https://www.jasonshultz.com/pd.jsp" };

describe("dropNotFoundPageviews", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("sends page views of real pages", () => {
    document.body.innerHTML = "<main><h1>Work</h1></main>";
    expect(dropNotFoundPageviews(pageview)).toBe(pageview);
  });

  it("drops page views of the 404 page but keeps custom events there", () => {
    document.body.innerHTML = `<div ${NOT_FOUND_ATTR}=""><h1>Page not found</h1></div>`;
    expect(dropNotFoundPageviews(pageview)).toBeNull();
    expect(dropNotFoundPageviews(event)).toBe(event);
  });

  it("is wired to the 404 page and the layout", () => {
    expect(readFileSync("app/not-found.tsx", "utf8")).toContain(`${NOT_FOUND_ATTR}=""`);
    const layout = readFileSync("app/layout.tsx", "utf8");
    expect(layout).toContain("<SiteAnalytics />");
    expect(layout).not.toContain("<Analytics />");
  });
});
