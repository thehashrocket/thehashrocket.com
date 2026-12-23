import { vi } from "vitest";

// No test may report to the real Sentry project; tests that care assert on these mocks.
vi.mock("@sentry/nextjs", () => ({
  captureException: vi.fn(),
  captureMessage: vi.fn(),
  flush: vi.fn(async () => true),
}));
