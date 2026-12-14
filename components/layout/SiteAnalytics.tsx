"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/** The 404 page (app/not-found.tsx) carries this, so its views can be told apart from real ones. */
export const NOT_FOUND_ATTR = "data-not-found";

/**
 * Drops page views of the 404 page. Most of them are crawlers asking for URLs this site never
 * had (`/pd.jsp`, `/hainan/view-1564.html`), and they made up about three quarters of all
 * "visitors" in Web Analytics (Nov 14 to Dec 14, 2026), which hid how many real people came.
 * A crawler loads the URL directly, so the server-rendered 404 is in the DOM by the time the
 * page view is sent. Custom events always go through.
 */
export function dropNotFoundPageviews(event: BeforeSendEvent): BeforeSendEvent | null {
  if (event.type === "pageview" && document.querySelector(`[${NOT_FOUND_ATTR}]`)) return null;
  return event;
}

export function SiteAnalytics() {
  return <Analytics beforeSend={dropNotFoundPageviews} />;
}
