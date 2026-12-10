import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { EncryptJWT, jwtDecrypt } from "jose";
import { createHash } from "node:crypto";
import { DEMO_PERSONAS, hasRole, roleForSub, type Role } from "./roles";
import type { Gate } from "./gates";
import type { OAuthTx } from "./qf/auth";

export const SESSION_COOKIE = "tt_session";
export const TX_COOKIE = "tt_oauth";
export const DEMO_COOKIE = "tt_demo_role";
/** On with NEXT_PUBLIC_DEMO_MODE=1, and by default under `npm run dev` so local testing needs no .env. Set NEXT_PUBLIC_DEMO_MODE=0 to turn it off. */
export const DEMO_MODE =
  process.env.NEXT_PUBLIC_DEMO_MODE === "1" ||
  (process.env.NEXT_PUBLIC_DEMO_MODE !== "0" && process.env.NODE_ENV === "development");

const secretKey = () => createHash("sha256").update(process.env.SESSION_SECRET ?? "dev-only-secret-change-me").digest();
const cookieOpts = (maxAge: number) => ({ httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge });

export type StoredSession = { sub: string; name: string; email?: string; refreshToken?: string };
export type User = { sub: string; name: string; initials: string; email?: string; role: Role; demo: boolean };

async function seal(payload: object, maxAgeS: number): Promise<string> {
  return new EncryptJWT(payload as Record<string, unknown>).setProtectedHeader({ alg: "dir", enc: "A256GCM" }).setExpirationTime(`${maxAgeS}s`).encrypt(secretKey());
}
async function unseal<T>(token?: string): Promise<T | null> {
  if (!token) return null;
  try { return (await jwtDecrypt(token, secretKey())).payload as unknown as T; } catch { return null; }
}

export async function saveSession(s: StoredSession) { (await cookies()).set(SESSION_COOKIE, await seal(s, 60 * 60 * 24 * 30), cookieOpts(60 * 60 * 24 * 30)); }
export async function clearSession() { const c = await cookies(); c.delete(SESSION_COOKIE); c.delete(DEMO_COOKIE); }
export async function readStoredSession() { return unseal<StoredSession>((await cookies()).get(SESSION_COOKIE)?.value); }
export async function saveTx(tx: OAuthTx) { (await cookies()).set(TX_COOKIE, await seal(tx, 600), cookieOpts(600)); }
export async function takeTx() { const c = await cookies(); const tx = await unseal<OAuthTx>(c.get(TX_COOKIE)?.value); c.delete(TX_COOKIE); return tx; }

const initialsOf = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("") || "?";

/** The signed-in user, or null. A real Quran ID session wins. With NEXT_PUBLIC_DEMO_MODE=1 a visitor can also pick a demo role
 *  (reader, reviewer, maintainer) without signing in, so judges can see every view. Demo users are labelled and never reach QF. */
export async function getUser(): Promise<User | null> {
  const s = await readStoredSession();
  if (s) return { sub: s.sub, name: s.name, initials: initialsOf(s.name), email: s.email, role: roleForSub(s.sub), demo: false };
  if (DEMO_MODE) {
    const r = (await cookies()).get(DEMO_COOKIE)?.value as Role | undefined;
    if (r && r in DEMO_PERSONAS) return { sub: `demo-${r}`, name: DEMO_PERSONAS[r].name, initials: DEMO_PERSONAS[r].name[0]!, email: DEMO_PERSONAS[r].email, role: r, demo: true };
  }
  return null;
}

/** Page guards. Signed out: go to the sign-in page for that action, and come back after. Wrong role: the "Reviewers only" page. */
export async function requireUser(gate: Gate, next: string): Promise<User> {
  const u = await getUser();
  if (!u) redirect(`/sign-in?gate=${gate}&next=${encodeURIComponent(next)}`);
  return u;
}
export async function requireRole(need: Role, next: string): Promise<User> {
  const u = await requireUser("generic", next);
  if (!hasRole(u.role, need)) redirect(`/not-allowed?need=${need}`);
  return u;
}
export const demoCookieOpts = cookieOpts(60 * 60 * 24);
