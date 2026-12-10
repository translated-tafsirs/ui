import "server-only";
import fixtures from "@/data/fixtures.generated.json";
import { LANGUAGES, TAFSIRS, type Lang, type TafsirId } from "./languages";
import { getAyahs, getTafsir, type LiveAyah } from "./qf/content";
import { qfConfigured } from "./qf/config";
import { contentAvailable } from "./qf/content";
import { getTranslation, type TafsirTranslation } from "./backend";
import { passageKey, type PassageRange } from "@/data/surahs";

type Fx = { arabic: Record<string, string>; translations: Record<string, { name: string; ayahs: Record<string, string> }>; tafsir: Record<string, string> };
const FX = fixtures as unknown as Fx;

export type PassageAyah = { key: string; arabic: string; translation: string | null; audioUrl?: string };
export type PassageData = {
  range: PassageRange;
  ayahs: PassageAyah[];
  translationCredit: string;
  /** "live" = Quran Foundation Content API. "sample" = copied from Quran.com on 9-10 Dec, used when credentials are not set or the call fails. */
  source: "live" | "public" | "sample";
  tafsir: {
    /** published = a named English edition from Quran.com (not AI). translation = AI translation from the pipeline. unavailable = nothing to show. */
    kind: "published" | "translation" | "unavailable";
    scholar: string;
    edition: string;
    html?: string;            // sanitised HTML (live published tafsir)
    text?: string;            // plain text (sample or pipeline)
    translation?: TafsirTranslation | null;
    demo: boolean;
    arabic: string | null;    // the scholar's Arabic, shown exactly as published
  };
};

function sampleAyahs(range: PassageRange, lang: Lang): PassageAyah[] {
  const out: PassageAyah[] = [];
  for (let n = range.from; n <= range.to; n++) {
    const key = `${range.surah}:${n}`;
    out.push({ key, arabic: FX.arabic[key] ?? "", translation: FX.translations[lang]?.ayahs[key] ?? null });
  }
  return out;
}

export async function getPassage(range: PassageRange, lang: Lang, tafsirId: TafsirId = "ibn-kathir"): Promise<PassageData> {
  const info = LANGUAGES[lang], tafsir = TAFSIRS[tafsirId];
  let ayahs: PassageAyah[] | null = null; let source: "live" | "public" | "sample" = "sample";
  let liveEn: { html: string } | null = null; let liveAr: { html: string } | null = null;
  if (contentAvailable()) {
    try {
      const live: LiveAyah[] = await getAyahs(range.surah, range.from, range.to, info.translationId);
      if (live.length) { ayahs = live.map((a) => ({ key: a.key, arabic: a.arabic, translation: a.translation || null, audioUrl: a.audioUrl })); source = qfConfigured() ? "live" : "public"; }
      const first = `${range.surah}:${range.from}`;
      if (lang === "en") liveEn = await getTafsir(tafsir.englishResourceId, first);
      liveAr = await getTafsir(tafsir.arabicResourceId, first);
    } catch { /* The page must never break: fall back to the sample content below. */ }
  }
  ayahs ??= sampleAyahs(range, lang);

  const first = `${range.surah}:${range.from}`;
  const arabicText = FX.tafsir[`${first}:ar`] ?? null;
  const base = { scholar: tafsir.name, edition: tafsir.englishEdition };
  let tafsirBlock: PassageData["tafsir"];
  if (lang === "en") {
    const text = FX.tafsir[`${first}:en`];
    if (liveEn) tafsirBlock = { kind: "published", ...base, html: liveEn.html, demo: false, arabic: liveAr?.html ? stripTags(liveAr.html) : arabicText };
    else if (text) tafsirBlock = { kind: "published", ...base, text, demo: false, arabic: arabicText };
    else tafsirBlock = { kind: "unavailable", ...base, demo: false, arabic: arabicText };
  } else {
    const { data, demo } = await getTranslation(passageKey(range), lang, tafsirId);
    tafsirBlock = data ? { kind: "translation", ...base, text: data.text, translation: data, demo, arabic: liveAr?.html ? stripTags(liveAr.html) : arabicText }
                       : { kind: "unavailable", ...base, demo, arabic: arabicText };
  }
  return { range, ayahs, translationCredit: `${info.translationName} · Quran.com`, source, tafsir: tafsirBlock };
}
const stripTags = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
