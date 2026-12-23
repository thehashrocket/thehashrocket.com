// Value: protects=the scorecard write-up reaches the visitor with replies going to Jason, Jason hears who took it,
//   and the scorecard counts under its own limiter keys; fails_when=the write-up goes to the wrong inbox, a bad
//   answer set or address sends anyway, a failed notice hides a sent write-up, or it spends contact-form slots;
//   why_new=submitScorecard is new; seam=Resend and Upstash are mocked; no_claim=live delivery (send test before merge)
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ScorecardFormState } from "../lib/actions";
import { SCORECARD_QUESTIONS } from "../lib/scorecard";

vi.stubEnv("RESEND_API_KEY", "re_test_key");

const mockSend = vi.fn();
vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(function () {
    return { emails: { send: mockSend } };
  }),
}));

const prefixes: string[] = [];
vi.mock("@upstash/ratelimit", () => ({
  Ratelimit: Object.assign(
    vi.fn().mockImplementation(function (options: { prefix: string }) {
      prefixes.push(options.prefix);
      return {
        getRemaining: async () => ({ remaining: 5 }),
        limit: async () => ({ success: true }),
      };
    }),
    { slidingWindow: vi.fn() },
  ),
}));
vi.mock("@upstash/redis", () => ({ Redis: { fromEnv: vi.fn() } }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-real-ip": "203.0.113.9" }) }));

const idle: ScorecardFormState = { success: false, error: null, code: null };

function form(overrides: Record<string, string> = {}): FormData {
  const fd = new FormData();
  for (const q of SCORECARD_QUESTIONS) fd.set(q.id, q.riskyAnswer);
  fd.set("email", "pat@example.com");
  fd.set("leave_empty", "");
  for (const [key, value] of Object.entries(overrides)) fd.set(key, value);
  return fd;
}

describe("submitScorecard", () => {
  let submitScorecard: (prev: ScorecardFormState, fd: FormData) => Promise<ScorecardFormState>;

  beforeEach(async () => {
    mockSend.mockReset().mockResolvedValue({ data: { id: "id" }, error: null });
    prefixes.length = 0;
    vi.stubEnv("RESEND_FROM_EMAIL", "");
    vi.resetModules();
    submitScorecard = (await import("../lib/actions")).submitScorecard;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    vi.stubEnv("TEST_EMAIL_ENABLED", "");
  });

  it("emails the visitor the write-up, replies to Jason, then notifies Jason", async () => {
    const result = await submitScorecard(idle, form({ email: " pat@example.com " }));
    expect(result).toEqual({
      success: true,
      error: null,
      code: null,
      sentTo: "pat@example.com",
      band: "high",
      leadSent: true,
    });
    expect(mockSend).toHaveBeenCalledTimes(2);
    const [visitor, notice] = mockSend.mock.calls.map((call) => call[0]);
    expect(visitor).toMatchObject({
      from: "Jason Shultz <contact@mail.jasonshultz.com>",
      to: "pat@example.com",
      replyTo: "jason@jasonshultz.com",
      subject: "Your AI-built app scorecard: High risk",
    });
    expect(visitor.text).toContain("Your result: High risk (20 of 20 points)");
    expect(notice).toMatchObject({ to: "jason@jasonshultz.com", replyTo: "pat@example.com" });
    expect(notice.text).toContain("Email: pat@example.com");
  });

  it("refuses a missing or unknown answer and a bad address without sending", async () => {
    const missing = form();
    missing.delete(SCORECARD_QUESTIONS[3].id);
    expect(await submitScorecard(idle, missing)).toMatchObject({ success: false, code: null });
    expect(await submitScorecard(idle, form({ ownership: "maybe" }))).toMatchObject({ success: false });
    expect(await submitScorecard(idle, form({ email: "a@x.com, b@y.com" }))).toMatchObject({
      success: false,
      error: "Please enter a valid email address.",
    });
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("answers a honeypot like a send, without sending or counting a lead", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const result = await submitScorecard(idle, form({ leave_empty: "spam" }));
    expect(result.success).toBe(true);
    expect(result.leadSent).toBeUndefined();
    expect(warn.mock.calls).toEqual([["Spam trap caught a submission", { form: "scorecard" }]]);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("reports a failed write-up as not sent, with the way through", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    mockSend.mockResolvedValueOnce({ data: null, error: { message: "nope" } });
    const result = await submitScorecard(idle, form());
    expect(result).toMatchObject({ success: false, code: "send_failed" });
    expect(mockSend).toHaveBeenCalledTimes(1);
  });

  it("still tells the visitor it sent when only Jason's notice fails", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    mockSend.mockResolvedValueOnce({ data: { id: "id" }, error: null }).mockRejectedValueOnce(new Error("down"));
    const result = await submitScorecard(idle, form());
    expect(result).toMatchObject({ success: true, leadSent: true });
    expect(error).toHaveBeenCalledWith("Email send failed", { form: "scorecard-notice", reason: "Error" });
  });

  it("counts under its own scorecard: limiter keys, never the contact form's", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://upstash.example");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "token");
    await submitScorecard(idle, form());
    expect(prefixes).toEqual(["scorecard:ip-day", "scorecard:ip", "scorecard:email", "scorecard:burst"]);
  });

  it("sends nothing in test runs", async () => {
    vi.stubEnv("TEST_EMAIL_ENABLED", "true");
    const result = await submitScorecard(idle, form());
    expect(result).toMatchObject({ success: true, leadSent: false });
    expect(mockSend).not.toHaveBeenCalled();
  });
});
