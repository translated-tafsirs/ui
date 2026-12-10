/** One source for trust wording. Every page imports from here so the text is identical everywhere (D193).
 *  Quran Foundation Connected Apps rule: AI never rewrites or replaces Quranic Arabic, named translations,
 *  tafsir quotations or sourced hadith. AI only translates the scholar's commentary, and says so. */
export const TRUST = {
  neverChanged: {
    title: "Never changed by AI",
    sub: "Shown exactly as published",
    items: [
      "The Arabic of the Quran, from Quran.com.",
      "Ayah translations, each credited to its translator.",
      "The scholar's original Arabic commentary.",
      "Sourced hadith quotations.",
    ],
  },
  translatedByAi: {
    title: "Translated by AI, then checked",
    sub: "Always labelled, always beside the original",
    items: [
      "The scholar's commentary, translated into your language.",
      "A tick means a person checked it. An exclamation mark means nobody has yet.",
      "The scholar's Arabic is one tap away, so you can check it yourself.",
      "Never a ruling. It helps you read, it does not issue fatwas.",
    ],
  },
  status: {
    published: { label: "Published translation", body: (scholar: string, lang: string) => `${scholar} in ${lang}, as published on Quran.com. Not translated by AI.` },
    unreviewed: { label: "Not reviewed yet", body: "Translated from the Arabic by AI and shown beside the original. A person hasn't checked it yet." },
    reviewed: { label: "Reviewed", body: "Translated from the Arabic by AI, then checked line by line by a person who speaks the language." },
  },
  arabicOriginal: "The scholar's Arabic · shown exactly as published, never changed by AI",
  attribution: "Quran data provided by Quran Foundation. Ayah translations and tafsir editions from Quran.com, each credited to its source. Tafsir translations are AI, and say whether a person has checked them.",
  demo: "Demo text. The translation of this passage appears here once the pipeline has translated it from the Arabic.",
  sampleData: "Sample data copied from Quran.com on 9 and 10 December 2026. Live Quran Foundation data loads when the API credentials are set.",
} as const;

/** Status vocabulary from the dev repo review (the pipeline's needs_review boolean is too thin). */
export type ChangeStatus = "queued" | "translating" | "failed" | "needs_review" | "in_review" | "approved" | "published" | "disputed" | "outdated";
export const STATUS_LABEL: Record<ChangeStatus, string> = {
  queued: "Waiting", translating: "Translating", failed: "Failed", needs_review: "Not reviewed yet", in_review: "Being checked",
  approved: "Approved", published: "Reviewed", disputed: "Disputed", outdated: "Out of date",
};
