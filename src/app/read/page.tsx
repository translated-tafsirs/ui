import { SectionOpener } from "@/components/tafsir/section-opener"
import { AyahBlock } from "@/components/tafsir/ayah-block"
import { NoteMargin } from "@/components/tafsir/note-margin"
import { Button } from "@/components/ui/button"
import { sampleSection } from "@/lib/data"
import { Menu, ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

// Reading view: S2 (index) + S3 (reading) + S4 (notes) in one route.
// Laptop (D51, D66): three columns, all at once. Mobile: sequential, bottom bar, no tab bar (D59).
export default function Read() {
  const { surah, title, ayat } = sampleSection
  const refs = ayat.map((a) => a.ref)

  return (
    <div className="flex-1 flex flex-col">
      {/* Top bar — shared, hides on scroll on mobile in the real build */}
      <header className="h-14 border-b border-border flex items-center gap-4 px-4 lg:px-5 shrink-0">
        <button className="lg:hidden" aria-label="Open section index">
          <Menu size={20} />
        </button>
        <span className="tafsir font-semibold text-sm hidden lg:inline">Translated Tafsirs</span>
        <span className="text-sm text-muted-foreground flex-1 truncate">
          {surah} › {title}
        </span>
        <span className="text-xs border border-input px-2 py-1 rounded-[var(--radius)]">
          English
        </span>
      </header>

      <div className="flex-1 grid lg:grid-cols-[240px_minmax(0,1fr)_300px]">
        {/* S2: section index — laptop only, becomes a sheet on mobile (not wired in this prototype) */}
        <nav className="hidden lg:block border-e border-border p-4 text-sm">
          <p className="text-xs font-semibold text-muted-foreground mb-2">AL-FATIHA</p>
          <a className="flex justify-between py-1.5 px-2 border-s-2 border-[var(--ochre-fill)] text-foreground">
            {title} <span className="text-muted-foreground">1–7</span>
          </a>
          <p className="text-xs font-semibold text-muted-foreground mt-4 mb-2">AL-BAQARAH</p>
          <a className="flex justify-between py-1.5 px-2 text-muted-foreground">
            Opening <span>1–20</span>
          </a>
          <a className="flex justify-between py-1.5 px-2 text-muted-foreground">
            Adam <span>30–39</span>
          </a>
        </nav>

        {/* S3: reading column */}
        <main className="min-w-0 px-4 lg:px-10 pb-24 lg:pb-10">
          <SectionOpener />
          {ayat.map((ayah, i) => (
            <AyahBlock key={ayah.ref} ayah={ayah} current={i === 0} />
          ))}
        </main>

        {/* S4: notes margin — laptop only here; mobile reaches notes via the bottom bar sheet */}
        <div className="hidden lg:block">
          <NoteMargin refs={refs} />
        </div>
      </div>

      {/* Mobile sticky reading bar (D59) — replaces a tab bar */}
      <div className="lg:hidden sticky bottom-0 border-t border-border bg-[var(--paper-raised)] flex items-center justify-between px-2">
        <Button variant="ghost" size="icon" aria-label="Previous ayah">
          <ChevronLeft size={20} />
        </Button>
        <Button variant="accent" size="sm" className="gap-1.5">
          ✎ Note (0)
        </Button>
        <Button variant="ghost" size="icon" aria-label="Next ayah">
          <ChevronRight size={20} />
        </Button>
        <Button variant="ghost" size="icon" aria-label="More">
          <MoreHorizontal size={20} />
        </Button>
      </div>
    </div>
  )
}
