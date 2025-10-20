import * as Sentry from "@sentry/react-router";

Sentry.init({
  dsn: "https://5585e77f097e4251b3a27f9d770467ff@o433167.ingest.us.sentry.io/4505352491827200",
  // Adds request headers and IP for users, for more info visit:
  // https://docs.sentry.io/platforms/javascript/guides/react-router/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
  environment: "development",
  debug: true
});
