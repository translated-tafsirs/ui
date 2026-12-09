import { Volume2 } from "lucide-react"
import { AyahBlock } from "@/components/tafsir/ayah-block"
import { AYAT } from "@/lib/data"
import { SurahPanel } from "./panel"

// Surah page (D124): the seven ayahs as cards with Listen and Show tafsir, beside a panel about the surah.
export default function SurahPage() {
  return (
    <main className="mx-auto grid w-full max-w-[1200px] gap-16 px-5 pb-28 pt-16 lg:grid-cols-[340px_1fr]">
      <aside className="flex flex-col gap-5 lg:sticky lg:top-8 lg:self-start">
        <p className="t-overline">Surah 1</p>
        <h1 className="t-display-xl">Al-Fatihah</h1>
        <p className="t-body text-muted-foreground">The Opener · 7 ayahs · revealed in Makkah</p>
        <SurahPanel />
      </aside>
      <div className="flex flex-col gap-4 stagger">
        {AYAT.map((a) => <AyahBlock key={a.ref} ayah={a} variant="card" tafsirHref={`/read#ayah-${a.ref.replace(":", "-")}`} />)}
      </div>
    </main>
  )
}
