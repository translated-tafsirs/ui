/** The six content languages in the demo. Menus stay in English (D142); only content changes language.
 *  `translationId` is the Quran Foundation / Quran.com translation resource used for the ayah text (verified on api.quran.com v4, 10 Dec 2026).
 *  Sindhi is right to left, so every block that holds Sindhi sets dir="rtl". */
export type Lang = "en" | "ha" | "sd" | "sw" | "zh" | "ja";

export type LanguageInfo = {
  id: Lang;
  label: string;        // shown in the menu, in the language's own name
  english: string;      // English name, shown on the landing carousel on hover
  htmlLang: string;
  dir: "ltr" | "rtl";
  translationId: number;
  translationName: string; // credit line, shown with every ayah translation
};

export const LANGUAGES: Record<Lang, LanguageInfo> = {
  en: { id: "en", label: "English", english: "English", htmlLang: "en", dir: "ltr", translationId: 20, translationName: "Saheeh International" },
  ha: { id: "ha", label: "Hausa", english: "Hausa", htmlLang: "ha", dir: "ltr", translationId: 32, translationName: "Abubakar Mahmoud Gumi" },
  sd: { id: "sd", label: "سنڌي", english: "Sindhi", htmlLang: "sd", dir: "rtl", translationId: 238, translationName: "Taj Mehmood Amroti" },
  sw: { id: "sw", label: "Kiswahili", english: "Swahili", htmlLang: "sw", dir: "ltr", translationId: 49, translationName: "Ali Muhsin Al-Barwani" },
  zh: { id: "zh", label: "中文", english: "Chinese", htmlLang: "zh-Hans", dir: "ltr", translationId: 56, translationName: "Ma Jian" },
  ja: { id: "ja", label: "日本語", english: "Japanese", htmlLang: "ja", dir: "ltr", translationId: 35, translationName: "Ryoichi Mita" },
};
export const LANGUAGE_LIST = Object.values(LANGUAGES);
export const isLang = (v: unknown): v is Lang => typeof v === "string" && v in LANGUAGES;

/** Landing carousel: languages with no tafsir on the Quran Foundation API as of 10 Dec 2026 (62 of 67 translation languages). */
export const CAROUSEL: { native: string; english: string }[] = [
  { native: "Hausa", english: "Hausa" }, { native: "Kiswahili", english: "Swahili" }, { native: "中文", english: "Chinese" },
  { native: "日本語", english: "Japanese" }, { native: "سنڌي", english: "Sindhi" }, { native: "Yorùbá", english: "Yoruba" },
  { native: "Soomaali", english: "Somali" }, { native: "Bahasa Indonesia", english: "Indonesian" }, { native: "Türkçe", english: "Turkish" },
  { native: "Français", english: "French" }, { native: "Tiếng Việt", english: "Vietnamese" }, { native: "한국어", english: "Korean" },
  { native: "Español", english: "Spanish" }, { native: "Deutsch", english: "German" }, { native: "Bahasa Melayu", english: "Malay" },
  { native: "አማርኛ", english: "Amharic" },
];

/** Tafsir editions on the Quran Foundation API (10 Dec 2026). Only Ibn Kathir is wired in this build. */
export const TAFSIRS = {
  "ibn-kathir": { id: "ibn-kathir", name: "Ibn Kathir", englishResourceId: 169, arabicResourceId: 14, englishEdition: "Ibn Kathir (abridged), English" },
} as const;
export type TafsirId = keyof typeof TAFSIRS;
