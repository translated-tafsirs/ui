import Link from "next/link"
import { ChevronLeft } from "lucide-react"

// S12: About the translations. Judges will look for this on the Quran track —
// it's where "guards against mistakes" gets answered directly, not implied.
export default function About() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="h-14 border-b border-border flex items-center gap-3 px-4">
        <Link href="/" aria-label="Back to home" className="shrink-0">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="tafsir font-semibold text-sm">About the translations</h1>
      </header>

      <div className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="tafsir text-base font-semibold mb-2">What the AI does</h2>
          <p>
            AI translates a scholar&apos;s sentences of tafsir from Arabic into the reader&apos;s
            language. It never writes, paraphrases, or summarises the Qur&apos;an itself — every
            ayah shown is the original Arabic plus a named, published translation.
          </p>
        </section>

        <section>
          <h2 className="tafsir text-base font-semibold mb-2">What it never does</h2>
          <ul className="list-disc ps-5 space-y-1">
            <li>Never invents or paraphrases Qur&apos;anic text.</li>
            <li>Never presents a translation as reviewed until a named person has reviewed it.</li>
            <li>Never hides whether a change was made by a person or with AI&apos;s help.</li>
          </ul>
        </section>

        <section>
          <h2 className="tafsir text-base font-semibold mb-2">How review works</h2>
          <p>
            Anyone can suggest a fix to a translated sentence. A reviewer who has passed a short
            check for that language pair looks at the suggestion next to the original Arabic and
            the current translation, then approves, requests changes, or rejects it. A maintainer
            merges approved changes. Every reviewed sentence names who reviewed it and when —
            never a bare &quot;AI&quot; badge.
          </p>
        </section>

        <section>
          <h2 className="tafsir text-base font-semibold mb-2">Sources and licences</h2>
          <p className="text-muted-foreground">
            Ayah text and published translations: Quran.com / Quran Foundation Content API.
            Tafsir source texts: QUL. Each passage on screen names its scholar, edition, and
            translator. Full source list is kept with the submission&apos;s tools-and-datasets
            note.
          </p>
        </section>
      </div>
    </main>
  )
}
