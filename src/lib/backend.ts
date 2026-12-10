import "server-only";
import type { ChangeStatus } from "./trust-copy";
import type { Lang } from "./languages";

/** Contract with server-backend (Sifat's repo, still empty on 10 Dec). We design against this shape, so the backend can match it.
 *  Set TT_BACKEND_URL to switch from demo data to the real service. See docs/BACKEND-CONTRACT.md. */
export type HistoryItem = { kind: "translated" | "suggested" | "approved" | "reviewed"; by: string; on: string };
export type TafsirTranslation = {
  status: ChangeStatus;            // needs_review | in_review | approved | published | disputed | outdated | translating | queued | failed
  text: string;                     // plain Markdown-free text for the prototype; the real pipeline returns Markdown
  reviewedBy?: string; reviewedOn?: string;
  history?: HistoryItem[];
  model?: string;
};

const base = () => process.env.TT_BACKEND_URL?.replace(/\/$/, "");

export async function getTranslation(passage: string, lang: Lang, tafsir: string): Promise<{ data: TafsirTranslation | null; demo: boolean }> {
  const url = base();
  if (url) {
    try {
      const r = await fetch(`${url}/v1/passages/${encodeURIComponent(passage)}/translations/${lang}?tafsir=${tafsir}`, { cache: "no-store" });
      if (r.status === 404) return { data: null, demo: false };
      if (r.ok) return { data: (await r.json()) as TafsirTranslation, demo: false };
    } catch { /* fall through to demo data so the page never breaks */ }
  }
  return { data: demoTranslation(passage, lang), demo: true };
}

/** Demo states, matching the Figma states: Hausa 1:2-1:4 is Reviewed with a fix history, Swahili is Translating, Sindhi has no translation yet. */
function demoTranslation(passage: string, lang: Lang): TafsirTranslation | null {
  const label = { ha: "Hausa", sd: "Sindhi", sw: "Swahili", zh: "Chinese", ja: "Japanese", en: "English" }[lang];
  const text = `Demo text. The ${label} translation of this passage appears here once the pipeline has translated it from the Arabic.`;
  if (lang === "ha" && passage === "1:2-4") return { status: "published", text, reviewedBy: "Yusuf", reviewedOn: "9 Dec 2026", model: "demo",
    history: [{ kind: "translated", by: "AI", on: "8 Dec" }, { kind: "suggested", by: "Aisha", on: "10 Dec" }, { kind: "approved", by: "Yusuf", on: "10 Dec" }, { kind: "reviewed", by: "Yusuf", on: "10 Dec" }] };
  if (lang === "sw" && passage === "1:2-4") return { status: "translating", text: "" };
  if (lang === "sd" && passage === "1:5-7") return null; // "Not translated yet"
  return { status: "needs_review", text, model: "demo" };
}
