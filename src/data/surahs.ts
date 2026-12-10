/** Passages are the unit (team call, 9 Dec): one tafsir passage explains a range of ayahs, so the ayahs of a range show together.
 *  Only Al-Fatihah is mapped by hand in this build. For other surahs, group by tafsir text: when consecutive ayahs return identical
 *  tafsir text (or a pointer, as in the QUL JSON "1:2": "1:1"), they are one passage. See docs/QF-API-WIRING.md. */
export type PassageRange = { surah: number; from: number; to: number };
export const SURAHS: Record<number, { id: number; name: string; meaning: string; ayahs: number; place: "Makkah" | "Madinah"; passages: PassageRange[] }> = {
  1: { id: 1, name: "Al-Fatihah", meaning: "The Opening", ayahs: 7, place: "Makkah",
       passages: [{ surah: 1, from: 1, to: 1 }, { surah: 1, from: 2, to: 4 }, { surah: 1, from: 5, to: 7 }] },
  // Added 10 Dec 2026. Passage groups come from the Quran.com English Ibn Kathir (resource 169): consecutive ayahs with identical text are one passage.
  // Chosen because they are short (max 45 ayahs), widely recited and widely studied; Al-Mulk gives six passages to exercise grouping.
  112: { id: 112, name: "Al-Ikhlas", meaning: "Sincerity", ayahs: 4, place: "Makkah", passages: [{ surah: 112, from: 1, to: 4 }] },
  113: { id: 113, name: "Al-Falaq", meaning: "The Daybreak", ayahs: 5, place: "Makkah", passages: [{ surah: 113, from: 1, to: 5 }] },
  114: { id: 114, name: "An-Nas", meaning: "Mankind", ayahs: 6, place: "Makkah", passages: [{ surah: 114, from: 1, to: 6 }] },
  109: { id: 109, name: "Al-Kafirun", meaning: "The Disbelievers", ayahs: 6, place: "Makkah", passages: [{ surah: 109, from: 1, to: 6 }] },
  67: { id: 67, name: "Al-Mulk", meaning: "The Sovereignty", ayahs: 30, place: "Makkah",
        passages: [[1, 5], [6, 11], [12, 15], [16, 19], [20, 27], [28, 30]].map(([from, to]) => ({ surah: 67, from: from!, to: to! })) },
};
export const SURAH_ORDER = [1, 112, 113, 114, 109, 67];
export const passageKey = (p: PassageRange) => `${p.surah}:${p.from}-${p.to}`;
export const passageTitle = (p: PassageRange) => (p.from === p.to ? `Ayah ${p.from}` : `Ayahs ${p.from} to ${p.to}`);
export function parsePassage(s: string | undefined): PassageRange | null {
  const m = /^(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?$/.exec(s ?? "");
  if (!m) return null;
  const surah = +m[1]!, from = +m[2]!, to = m[3] ? +m[3] : from;
  const known = SURAHS[surah]?.passages.find((p) => p.from === from && p.to === to);
  return known ?? (to >= from && to - from < 30 ? { surah, from, to } : null);
}
export function neighbours(p: PassageRange) {
  const list = SURAHS[p.surah]?.passages ?? [];
  const i = list.findIndex((x) => x.from === p.from && x.to === p.to);
  return { prev: i > 0 ? list[i - 1]! : null, next: i >= 0 && i < list.length - 1 ? list[i + 1]! : null };
}
