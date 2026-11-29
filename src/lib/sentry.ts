// Crash reports — Sentry. Errors and native crashes only: no performance tracing, session replay or user data.
// Off in dev builds and whenever EXPO_PUBLIC_SENTRY_DSN is empty (.env / EAS env).
import * as Sentry from '@sentry/react-native';

const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN;

export function initCrashReports() {
  if (__DEV__ || !dsn) return;
  Sentry.init({
    dsn,
    sendDefaultPii: false, // no IP address, no user, no request bodies
    tracesSampleRate: 0,
  });
}

export const withCrashReports = Sentry.wrap;
