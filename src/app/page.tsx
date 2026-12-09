import Link from "next/link"
import { ArchLattice, Arches } from "@/components/tafsir/emblem"
import { Medallion } from "@/components/tafsir/medallion"
import { LanguagePills } from "@/components/tafsir/language-pills"
import { HomeCard } from "./home-card"
import { TextAction } from "@/components/ui/text-action"
import { ArrowRight } from "lucide-react"

// Home (D123): arch card over a fading arch lattice, title apart from the card, languages strip, asymmetric "how it works" band.
export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden px-5 pb-24 pt-16 lg:pt-20">
        <ArchLattice />
        <div className="relative mx-auto flex max-w-[1344px] flex-col items-center stagger">
          <h1 className="t-display-xl max-w-[900px] text-center">Tafsir in your language</h1>
          <p className="t-tafsir mt-5 max-w-[560px] text-center text-muted-foreground !text-base">Classical commentary on the Quran, translated sentence by sentence, with the scholar’s Arabic beside it and the name of the person who checked it.</p>
          <HomeCard />
        </div>
      </section>

      <section className="mx-auto flex max-w-[1344px] flex-col items-center gap-5 px-5 pb-24">
        <p className="t-overline">Available in</p>
        <LanguagePills />
        <p className="t-caption text-muted-foreground text-center">More languages and tafsirs are coming. About 60 languages with a Quran translation have no tafsir yet.</p>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-[1200px] gap-16 px-5 py-24 lg:grid-cols-[420px_1fr]">
          <div className="flex flex-col gap-4">
            <h2 className="t-display-m">How each passage reaches you</h2>
            <p className="t-tafsir text-muted-foreground !text-base">You always know what you’re reading: the scholar’s words, where they came from, and who checked the translation.</p>
            <TextAction href="/about" icon={<ArrowRight size={18} strokeWidth={1.75} />}>About the translations</TextAction>
          </div>
          <ol>
            {[["The scholar’s Arabic", "Every passage starts from the original tafsir text on Quran.com."], ["Translated sentence by sentence", "Each sentence keeps a link to the Arabic it came from. Quoted ayahs always use a published translation."], ["Checked by a named reviewer", "Someone fluent in both languages checks it line by line, and their name and the date go under it."]].map(([h, b], i) => (
              <li key={h} className="flex gap-6 border-b border-border py-6 first:pt-0 last:border-0">
                <Medallion label={String(i + 1)} /><div><h3 className="t-heading">{h}</h3><p className="t-body text-muted-foreground mt-1.5 max-w-[500px]">{b}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
