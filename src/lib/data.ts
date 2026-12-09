// Verbatim content from Quran.com (read 9 Dec 2026). Do not edit or paraphrase Quran text.
// Ayah text: Uthmani script. Translation: Saheeh International (Quran.com). Tafsir: Ibn Kathir, abridged
// (English) and Arabic, excerpts for 1:1 and 1:2 only. Replace with the Quran Foundation / QUL APIs
// before the demo. The English tafsir below is the published human translation, standing in for
// the pipeline's output until the pipeline is wired in.
export type Ayah = {
  ref: string
  arabic: string
  translation: string
  translationSource: string
}

export const AYAT: Ayah[] = [
  { ref: "1:1", arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", translation: "In the name of Allāh, the Entirely Merciful, the Especially Merciful.", translationSource: "Saheeh International · Quran.com" },
  { ref: "1:2", arabic: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ", translation: "[All] praise is [due] to Allāh, Lord of the worlds -", translationSource: "Saheeh International · Quran.com" },
  { ref: "1:3", arabic: "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful,", translationSource: "Saheeh International · Quran.com" },
  { ref: "1:4", arabic: "مَـٰلِكِ يَوْمِ ٱلدِّينِ", translation: "Sovereign of the Day of Recompense.", translationSource: "Saheeh International · Quran.com" },
  { ref: "1:5", arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help.", translationSource: "Saheeh International · Quran.com" },
  { ref: "1:6", arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", translation: "Guide us to the straight path -", translationSource: "Saheeh International · Quran.com" },
  { ref: "1:7", arabic: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have earned [Your] anger or of those who are astray.", translationSource: "Saheeh International · Quran.com" },
]

export type Tafsir = { ref: string; english: string; arabic: string; reviewedBy: string | null; reviewedOn: string | null }

export const TAFSIR: Record<string, Tafsir> = {
  "1:1": {
    ref: "1:1",
    english: "The Companions started the Book of Allah with Bismillah: The scholars also agree that Bismillah is a part of an Ayah in Surat An-Naml (chapter 27).",
    arabic: "\" بسم الله الرحمن الرحيم \" افتتح بها الصحابة كتاب الله ، واتفق العلماء على أنها بعض آية من سورة النمل",
    reviewedBy: null, reviewedOn: null,
  },
  "1:2": {
    ref: "1:2",
    english: "Ar-Rabb is the owner who has full authority over his property. Ar-Rabb, linguistically means, the master or the one who has the authority to lead. All of these meanings are correct for Allah.",
    arabic: "والرب هو : المالك المتصرف ، ويطلق في اللغة على السيد ، وعلى المتصرف للإصلاح ، وكل ذلك صحيح في حق الله تعالى .",
    reviewedBy: "A. Reviewer", reviewedOn: "9 Dec 2026",
  },
}

export const SOURCES = {
  tafsirEn: "Tafsir Ibn Kathir (Abridged, English) · Quran.com",
  tafsirAr: "Tafsir Ibn Kathir (Arabic) · Quran.com",
}

export const LANGUAGES = [
  { code: "en", native: "English", english: "Default", live: true },
  { code: "bn", native: "বাংলা", english: "Bengali", live: true },
  { code: "zh", native: "中文", english: "Chinese", live: true },
  { code: "ms", native: "Bahasa Melayu", english: "Soon", live: false },
  { code: "sw", native: "Kiswahili", english: "Soon", live: false },
]
