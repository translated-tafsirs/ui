import "server-only";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { QF, redirectUri } from "./config";
import { challengeFor, randomToken } from "./pkce";

/** Quran ID sign-in: OAuth2 authorization code with PKCE (S256), confidential client.
 *  We never see the user's password. Tokens stay on the server, inside an encrypted httpOnly cookie. */

export type OAuthTx = { state: string; nonce: string; verifier: string; next: string };
export function startAuth(next: string, uiLocale?: string): { url: string; tx: OAuthTx } {
  const tx: OAuthTx = { state: randomToken(16), nonce: randomToken(16), verifier: randomToken(32), next };
  const u = new URL(`${QF.authBase}/oauth2/auth`);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("client_id", QF.clientId);
  u.searchParams.set("redirect_uri", redirectUri());
  u.searchParams.set("scope", QF.userScopes);
  u.searchParams.set("state", tx.state);
  u.searchParams.set("nonce", tx.nonce);
  u.searchParams.set("code_challenge", challengeFor(tx.verifier));
  u.searchParams.set("code_challenge_method", "S256");
  // The hosted sign-in page supports en, ar, ur, id, tr, fr, ru. Hausa, Sindhi, Swahili, Chinese and Japanese fall back to English.
  if (uiLocale) u.searchParams.set("ui_locales", uiLocale);
  return { url: u.toString(), tx };
}

type TokenResponse = { access_token: string; refresh_token?: string; id_token?: string; expires_in: number; scope?: string };

const basic = () => "Basic " + Buffer.from(`${QF.clientId}:${QF.clientSecret}`).toString("base64");

export async function exchangeCode(code: string, verifier: string): Promise<TokenResponse> {
  const res = await fetch(`${QF.authBase}/oauth2/token`, {
    method: "POST",
    headers: { Authorization: basic(), "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirectUri(), code_verifier: verifier }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`token exchange failed (${res.status})`);
  return res.json();
}

/** Single-flight is the caller's job: refresh tokens rotate, so two refreshes at once make the second fail with invalid_grant. */
export async function refresh(refreshToken: string): Promise<TokenResponse> {
  const res = await fetch(`${QF.authBase}/oauth2/token`, {
    method: "POST",
    headers: { Authorization: basic(), "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`refresh failed (${res.status})`);
  return res.json();
}

export async function revoke(token: string): Promise<void> {
  await fetch(`${QF.authBase}/oauth2/revoke`, {
    method: "POST",
    headers: { Authorization: basic(), "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ token, token_type_hint: "refresh_token" }),
    cache: "no-store",
  }).catch(() => undefined);
}

export type IdClaims = { sub: string; email?: string; first_name?: string; last_name?: string };

/** Verify the ID token properly (signature, issuer, audience, nonce). Never just decode it. */
export async function verifyIdToken(idToken: string, nonce: string): Promise<IdClaims> {
  const jwks = createRemoteJWKSet(new URL(`${QF.authBase}/.well-known/jwks.json`));
  const { payload } = await jwtVerify(idToken, jwks, { issuer: QF.authBase.replace(/\/$/, "") + "/", audience: QF.clientId }).catch(async () =>
    // Some deployments publish the issuer without the trailing slash.
    jwtVerify(idToken, jwks, { issuer: QF.authBase.replace(/\/$/, ""), audience: QF.clientId }),
  );
  if (payload.nonce !== nonce) throw new Error("nonce mismatch");
  return payload as unknown as IdClaims;
}
