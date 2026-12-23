// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://a9f0e81db96fafb9bfbfaca3f5e85f87@o4511061592834048.ingest.us.sentry.io/4511210683629568",

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,

  // v11 collects every category unless told otherwise. Two of them hold what a visitor
  // typed into the contact form or scorecard, so they stay off: request bodies (and server
  // action results), and the values of local variables in stack traces.
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#dataCollection
  dataCollection: { httpBodies: [], stackFrameVariables: false },
});
