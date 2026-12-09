import Link from "next/link"
import { ChevronLeft } from "lucide-react"

// S6: My notes. Grouped by section, newest first (export is stretch, not built here).
export default function MyNotes() {
  const notesSeed = [
    { ref: "1:1", section: "Al-Fatiha · Section 1", text: "This is the opening — worth memorising the tone, not just the words.", date: "9 Dec" },
    { ref: "1:2", section: "Al-Fatiha · Section 1", text: "Ibn Kathir's point about \"Rabb\" covering more than \"Lord\" in English is one I keep forgetting.", date: "8 Dec" },
  ]

  return (
    <main className="flex-1 flex flex-col">
      <header className="h-14 border-b border-border flex items-center gap-3 px-4">
        <Link href="/read" aria-label="Back to reading" className="shrink-0">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="tafsir font-semibold text-sm">My notes</h1>
      </header>

      <div className="flex-1 px-4 py-6 max-w-xl mx-auto w-full">
        {notesSeed.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Notes you add while reading will show up here, grouped by section.
          </p>
        ) : (
          <ul className="space-y-4">
            {notesSeed.map((n) => (
              <li key={n.ref} className="border border-border rounded-[var(--radius)] p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-muted-foreground">{n.section} · {n.ref}</span>
                  <span className="text-xs text-muted-foreground">{n.date}</span>
                </div>
                <p className="text-sm">{n.text}</p>
                <Link href="/read" className="text-xs text-[var(--ochre-text)] underline underline-offset-2 mt-2 inline-block">
                  Open in reading view
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
