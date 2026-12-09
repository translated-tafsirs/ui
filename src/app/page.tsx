import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionOpener } from "@/components/tafsir/section-opener"

// Home screen (S0/S1) from the whiteboard: surah + language, continue. No tab bar (D59).
export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <SectionOpener />
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <h1 className="tafsir text-2xl font-semibold mb-1">Translated Tafsirs</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Read original tafsir — classical Quran commentary — in your own language.
          </p>

          <label className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            SURAH
          </label>
          <select className="w-full h-12 border border-input bg-card px-3 mb-4 rounded-[var(--radius)]" defaultValue="al-fatiha">
            <option value="al-fatiha">Al-Fatiha</option>
            <option value="al-baqarah">Al-Baqarah</option>
          </select>

          <label className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            LANGUAGE
          </label>
          <select className="w-full h-12 border border-input bg-card px-3 mb-6 rounded-[var(--radius)]" defaultValue="en">
            <option value="en">English</option>
            <option value="zh">中文 (Chinese)</option>
            <option value="bn">বাংলা (Bengali)</option>
          </select>

          <Button asChild className="w-full">
            <Link href="/read">Continue</Link>
          </Button>

          <p className="text-xs text-muted-foreground mt-6">
            Every ayah and tafsir passage names its source. Nothing here is written or
            paraphrased by AI — it is translated, and labelled, from named texts.
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-6 text-xs">
            <Link href="/notes" className="underline underline-offset-2 text-muted-foreground">
              My notes
            </Link>
            <Link href="/reviewer" className="underline underline-offset-2 text-muted-foreground">
              View as reviewer (demo)
            </Link>
            <Link href="/about" className="underline underline-offset-2 text-muted-foreground">
              About the translations
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
