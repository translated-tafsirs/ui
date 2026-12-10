import "server-only";
import sanitizeHtml from "sanitize-html";
import { QF, qfConfigured } from "./config";

/** Quran Foundation Content API client (server side only).
 *  STATUS: written from the QF docs and the api.quran.com v4 shape. It has NOT been run against the live API from this build
 *  environment (the QF hosts were blocked), so the first thing to do with real credentials is run `GET /api/health/qf`.
 *  Auth: client credentials -> token (3600 s, no refresh), sent as `x-auth-token` plus `x-client-id` (NOT Authorization: Bearer). */

let cached: { token: string; exp: number } | null = null;

async function appToken(force = false): Promise<string> {
  if (!force && cached && cached.exp - 60_000 > Date.now()) return cached.token;
  const res = await fetch(`${QF.authBase}/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${QF.clientId}:${QF.clientSecret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "client_credentials", scope: QF.contentScopes }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`QF token request failed (${res.status})`);
  const json = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: json.access_token, exp: Date.now() + json.expires_in * 1000 };
  return cached.token;
}

/** Development fallback: Quran.com's public API (run by the same foundation) when no QF credentials are set, so every surah loads on a laptop.
 *  The hackathon rule is to use the Quran Foundation Content API, so set the QF_* variables for the real build. Turn this off with QF_PUBLIC_FALLBACK=0. */
export const publicFallback = () => !qfConfigured() && process.env.QF_PUBLIC_FALLBACK !== "0";
export const contentAvailable = () => qfConfigured() || publicFallback();

export async function qfGet<T>(path: string, params: Record<string, string | number> = {}, retry = true): Promise<T> {
  if (!qfConfigured()) {
    if (!publicFallback()) throw new Error("QF credentials are not set");
    const u = new URL(`https://api.quran.com/api/v4${path}`);
    for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
    const r = await fetch(u, { headers: { Accept: "application/json" }, next: { revalidate: 3600 } });
    if (!r.ok) throw new Error(`Quran.com ${path} failed (${r.status})`);
    return r.json() as Promise<T>;
  }
  const url = new URL(`${QF.apiBase}/content/api/v4${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, {
    headers: { "x-auth-token": await appToken(), "x-client-id": QF.clientId, Accept: "application/json" },
    // Licence note: QF allows short caching only. Keep this at one hour at most and never persist content in our own database.
    next: { revalidate: 3600 },
  });
  if (res.status === 401 && retry) { await appToken(true); return qfGet<T>(path, params, false); }
  if (res.status === 429 && retry) { await new Promise((r) => setTimeout(r, 400 + Math.random() * 600)); return qfGet<T>(path, params, false); }
  if (!res.ok) throw new Error(`QF ${path} failed (${res.status})`);
  return res.json() as Promise<T>;
}

/** Translation text can carry HTML and footnote markers. Strip everything; we show plain text. */
export const plain = (html: string) => sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();

/** Tafsir text is HTML. Allow only structure, never scripts, styles or links. */
export const cleanTafsirHtml = (html: string) =>
  sanitizeHtml(html, { allowedTags: ["p", "br", "b", "strong", "i", "em", "ul", "ol", "li", "blockquote", "h2", "h3", "h4", "span"], allowedAttributes: {} });

export type LiveAyah = { key: string; arabic: string; translation: string; audioUrl?: string };

type VersesResponse = { verses: { verse_key: string; verse_number: number; text_uthmani?: string; translations?: { text: string }[]; audio?: { url: string } }[] };

/** Ayahs from..to of one chapter: Uthmani Arabic from Quran.com plus one named translation. */
export async function getAyahs(chapter: number, from: number, to: number, translationId: number): Promise<LiveAyah[]> {
  const data = await qfGet<VersesResponse>(`/verses/by_chapter/${chapter}`, { fields: "text_uthmani", translations: translationId, per_page: 50, page: 1 });
  return data.verses
    .filter((v) => v.verse_number >= from && v.verse_number <= to)
    .map((v) => ({ key: v.verse_key, arabic: v.text_uthmani ?? "", translation: plain(v.translations?.[0]?.text ?? ""), audioUrl: v.audio?.url }));
}

type TafsirResponse = { tafsir?: { text?: string; resource_name?: string; verses?: Record<string, { text?: string }> }; tafsirs?: { text?: string; resource_name?: string }[] };

/** Published tafsir for one ayah (English or Arabic edition). Shape handled both ways because the by_ayah wrapper is not confirmed (see docs/QF-API-WIRING.md). */
export async function getTafsir(resourceId: number, ayahKey: string): Promise<{ html: string; resourceName: string } | null> {
  const data = await qfGet<TafsirResponse>(`/tafsirs/${resourceId}/by_ayah/${ayahKey}`);
  const t = data.tafsir ?? data.tafsirs?.[0];
  const text = t?.text ?? (data.tafsir?.verses ? Object.values(data.tafsir.verses)[0]?.text : undefined);
  if (!text) return null;
  return { html: cleanTafsirHtml(text), resourceName: t && "resource_name" in t && t.resource_name ? t.resource_name : "" };
}

export const listTafsirResources = () => qfGet<unknown>("/resources/tafsirs");
export const listTranslationResources = () => qfGet<unknown>("/resources/translations");
export const listLanguages = () => qfGet<unknown>("/resources/languages");
