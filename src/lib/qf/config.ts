import "server-only";
/** Quran Foundation settings. Server only: the client secret must never reach the browser.
 *  Create the app at https://dev-console.quran.foundation/ (Backend/server app), register the redirect URI below exactly,
 *  and start on prelive (only Al-Fatihah and Al-Baqarah exist there), then switch to production. */
export const QF = {
  authBase: process.env.QF_AUTH_BASE ?? "https://oauth2.quran.foundation",
  apiBase: process.env.QF_API_BASE ?? "https://apis.quran.foundation",
  clientId: process.env.QF_CLIENT_ID ?? "",
  clientSecret: process.env.QF_CLIENT_SECRET ?? "",
  appUrl: process.env.APP_URL ?? "http://localhost:3000",
  /** Content API scopes. New clients no longer get the legacy `content` scope, so ask only for these. */
  contentScopes: "content.quran.read content.translations.read content.tafsirs.read content.audio.read content.metadata.read",
  /** Sign-in asks for identity only. Add `note` later, and only if QF approved it for this client. */
  userScopes: "openid offline_access",
};
export const redirectUri = () => `${QF.appUrl.replace(/\/$/, "")}/api/auth/callback`;
export const qfConfigured = () => Boolean(QF.clientId && QF.clientSecret);
