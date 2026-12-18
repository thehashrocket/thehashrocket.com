"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { useEffect } from "react";
import { campaignFromSearch, trackEvent } from "@/lib/analytics";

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

const CAMPAIGN_SEEN_KEY = "campaign-landing-sent";

/**
 * Sends one `campaign_landing` event when a visit arrives on a tagged link, so Web Analytics can
 * say whether the Google Business Profile or a directory sent anyone (its UTM reports need
 * Web Analytics Plus). Once per browser tab session, so a reload doesn't count the visit twice.
 */
export function reportCampaignLanding(search: string, storage: Pick<Storage, "getItem" | "setItem"> | null): void {
  const campaign = campaignFromSearch(search);
  if (!campaign) return;
  try {
    if (storage?.getItem(CAMPAIGN_SEEN_KEY)) return;
    storage?.setItem(CAMPAIGN_SEEN_KEY, "1");
  } catch {
    // Storage can be blocked (private mode, strict settings). Counting the visit matters more than deduping it.
  }
  trackEvent("campaign_landing", campaign);
}

function sessionStorageOrNull(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function SiteAnalytics() {
  useEffect(() => {
    reportCampaignLanding(window.location.search, sessionStorageOrNull());
  }, []);
  return <Analytics beforeSend={dropNotFoundPageviews} />;
}
