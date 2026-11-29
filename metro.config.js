// Expo's default Metro config + Sentry (debug IDs on bundles so production crash reports map back to source lines).
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

module.exports = getSentryExpoConfig(__dirname);
