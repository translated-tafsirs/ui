import { ListenButton } from "./listen-button"
import { TrustLabel } from "./trust-label"
import { SOURCES, type Tafsir } from "@/lib/data"

// The translated tafsir and the scholar's Arabic side by side (Hammad's whiteboard, D115). Stacks on narrow screens.
export function TafsirColumns({ tafsir, text, reviewedBy, reviewedOn }: { tafsir: Tafsir; text?: string; reviewedBy?: string | null; reviewedOn?: string | null }) {
  const english = text ?? tafsir.english
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
      <section className="flex flex-col gap-4 rounded-lg border border-border bg-card px-7 py-6" aria-label="Translated tafsir">
        <div className="flex items-center gap-3">
          <h3 className="t-overline flex-1">English · Ibn Kathir (abridged)</h3>
          <ListenButton text={english} />
        </div>
        <p lang="en" className="t-tafsir">{english}</p>
        <TrustLabel className="mt-auto" reviewedBy={reviewedBy === undefined ? tafsir.reviewedBy : reviewedBy} reviewedOn={reviewedOn === undefined ? tafsir.reviewedOn : reviewedOn} />
      </section>
      <section className="flex flex-col gap-4 rounded-lg bg-muted px-7 py-6" aria-label="Original Arabic tafsir">
        <h3 className="t-overline">Original Arabic · Ibn Kathir</h3>
        <p lang="ar" dir="rtl" className="t-tafsir">{tafsir.arabic}</p>
        <p className="t-caption text-muted-foreground mt-auto">Source: {SOURCES.tafsirAr}</p>
      </section>
    </div>
  )
}
