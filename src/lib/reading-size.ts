import type { Lang } from "./languages";
/** Reading sizes per language (px / line-height px). Same values as the Figma variables
 *  v5/translation/*, v5/tafsir/* (desktop) and v5m/* (mobile), raised on 10 Dec 2026 for accessibility.
 *  RTL and CJK scripts read larger at the same point size. The Aa menu lets readers go larger still. */
type Size = { size: number; lh: number };
export const READING: Record<"desktop" | "mobile", Record<"translation" | "tafsir", Record<Lang, Size>>> = {
  desktop: {
    translation: { en: { size: 21, lh: 34 }, ha: { size: 21, lh: 34 }, sd: { size: 27, lh: 50 }, sw: { size: 21, lh: 34 }, zh: { size: 22, lh: 38 }, ja: { size: 22, lh: 38 } },
    tafsir:      { en: { size: 21, lh: 36 }, ha: { size: 21, lh: 36 }, sd: { size: 26, lh: 48 }, sw: { size: 21, lh: 36 }, zh: { size: 21, lh: 38 }, ja: { size: 21, lh: 38 } },
  },
  mobile: {
    translation: { en: { size: 18, lh: 30 }, ha: { size: 18, lh: 30 }, sd: { size: 23, lh: 43 }, sw: { size: 18, lh: 30 }, zh: { size: 19, lh: 33 }, ja: { size: 19, lh: 33 } },
    tafsir:      { en: { size: 19, lh: 32 }, ha: { size: 19, lh: 32 }, sd: { size: 24, lh: 43 }, sw: { size: 19, lh: 32 }, zh: { size: 19, lh: 34 }, ja: { size: 19, lh: 34 } },
  },
};
/** CSS custom properties for one language, desktop and mobile. Applied on the reading container; globals.css picks mobile below 640px. */
export function readingVars(lang: Lang): Record<string, string> {
  const d = READING.desktop, m = READING.mobile;
  return {
    "--tr-size": `${d.translation[lang].size}px`, "--tr-lh": `${d.translation[lang].lh}px`,
    "--tf-size": `${d.tafsir[lang].size}px`, "--tf-lh": `${d.tafsir[lang].lh}px`,
    "--tr-size-m": `${m.translation[lang].size}px`, "--tr-lh-m": `${m.translation[lang].lh}px`,
    "--tf-size-m": `${m.tafsir[lang].size}px`, "--tf-lh-m": `${m.tafsir[lang].lh}px`,
  };
}
