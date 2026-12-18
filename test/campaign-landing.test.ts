// Value: protects=a visit from a tagged link (Google Business Profile, a directory) is counted once in Web Analytics
//   with a clean source and campaign, since UTM reports need Web Analytics Plus;
//   fails_when=the event stops firing on utm_source, fires without one, fires twice in a session, or passes raw values;
//   why_new=no way to tell whether the Google profile sends anyone; seam=trackEvent (mocked);
//   no_claim=what Vercel or GA do with the event
// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

const { trackEvent } = vi.hoisted(() => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/analytics", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/analytics")>()),
  trackEvent,
}));

const { campaignFromSearch } = await import("@/lib/analytics");
const { reportCampaignLanding } = await import("@/components/layout/SiteAnalytics");

function memoryStorage() {
  const data = new Map<string, string>();
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
}

afterEach(() => trackEvent.mockClear());

describe("campaignFromSearch", () => {
  it("reads the Google Business Profile link", () => {
    expect(campaignFromSearch("?utm_source=google&utm_campaign=gbp")).toEqual({ source: "google", campaign: "gbp" });
  });

  it("returns null without a utm_source", () => {
    expect(campaignFromSearch("")).toBeNull();
    expect(campaignFromSearch("?utm_campaign=gbp")).toBeNull();
    expect(campaignFromSearch("?utm_source=%20%20")).toBeNull();
  });

  it("cleans values to short lowercase slugs and fills a missing campaign", () => {
    const long = "x".repeat(200);
    expect(campaignFromSearch(`?utm_source=Yelp%20Biz<script>&utm_campaign=${long}`)).toEqual({
      source: "yelp-biz-script",
      campaign: "x".repeat(40),
    });
    expect(campaignFromSearch("?utm_source=clutch")).toEqual({ source: "clutch", campaign: "none" });
  });
});

describe("reportCampaignLanding", () => {
  it("sends one event per session for a tagged visit", () => {
    const storage = memoryStorage();
    reportCampaignLanding("?utm_source=google&utm_campaign=gbp", storage);
    reportCampaignLanding("?utm_source=google&utm_campaign=gbp", storage);
    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith("campaign_landing", { source: "google", campaign: "gbp" });
  });

  it("sends nothing for an untagged visit", () => {
    reportCampaignLanding("?ref=foo", memoryStorage());
    expect(trackEvent).not.toHaveBeenCalled();
  });

  it("still counts the visit when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    reportCampaignLanding("?utm_source=alignable", blocked);
    reportCampaignLanding("?utm_source=alignable", null);
    expect(trackEvent).toHaveBeenCalledTimes(2);
  });
});
