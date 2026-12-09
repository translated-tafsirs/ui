// PLACEHOLDER DATA — not Quran text. This sandbox has no network access to
// Quran.com / QUL, so ayah text is shown as width-only bars, exactly as in
// the design mocks (style-tiles.html, illuminated-margin-v2.html). Wire up
// the real API before the demo: never replace these with invented Quran text.
export type Ayah = {
  ref: string
  arabicBars: number[] // relative widths 0-100, stands in for the ayah's Arabic
  translationSource: string
  translationPlaceholder: string
  scholar: string
  tafsirPlaceholder: string
  tafsirArabicBars: number[]
  reviewed: { by: string; date: string } | null
}

export const sampleSection: { title: string; surah: string; ayat: Ayah[] } = {
  surah: "Al-Fatiha",
  title: "Section 1",
  ayat: [
    {
      ref: "1:1",
      arabicBars: [88, 46],
      translationSource: "Placeholder — load the named published translation here",
      translationPlaceholder: "Named published English translation of the ayah appears here, with its translator credited.",
      scholar: "Ibn Kathir",
      tafsirPlaceholder:
        "Placeholder for the scholar's explanation, translated from the Arabic into the reader's chosen language. Replace with real tafsir text from QUL, with its source shown.",
      tafsirArabicBars: [92, 70, 38],
      reviewed: { by: "A. Reviewer", date: "8 Dec" },
    },
    {
      ref: "1:2",
      arabicBars: [92, 55],
      translationSource: "Placeholder — load the named published translation here",
      translationPlaceholder: "Named published English translation of the next ayah.",
      scholar: "Ibn Kathir",
      tafsirPlaceholder:
        "Placeholder paragraph for the next ayah's tafsir, translated into the chosen language.",
      tafsirArabicBars: [80, 40],
      reviewed: null,
    },
  ],
}
