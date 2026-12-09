import { ArabicBars } from "./arabic-bars"
import { Medallion } from "./medallion"
import { TrustStamp } from "./trust-stamp"
import { Button } from "@/components/ui/button"
import type { Ayah } from "@/lib/data"

// Reading order confirmed D52: ayah Arabic -> ayah translation -> tafsir in chosen
// language -> original Arabic tafsir underneath.
export function AyahBlock({ ayah, current = false }: { ayah: Ayah; current?: boolean }) {
  return (
    <div className="grid grid-cols-[2.5rem_1fr] lg:grid-cols-[2.75rem_1fr] gap-3 lg:gap-4 py-4 lg:py-5 border-b border-border" id={`ayah-${ayah.ref}`}>
      <Medallion label={ayah.ref} current={current} />
      <div className="min-w-0">
        <ArabicBars widths={ayah.arabicBars} />
        <p className="font-mono text-[11px] text-muted-foreground mt-1.5">
          Arabic: Quran.com API · Uthmani script (placeholder)
        </p>
        <p className="tafsir italic text-[15px] lg:text-base mt-2 text-foreground/90">
          {ayah.translationPlaceholder}
        </p>

        <div className="mt-3 border-s-[3px] ps-2.5 border-[var(--forest)]">
          <p className="font-sans text-xs font-semibold text-[var(--forest)]">
            Tafsir {ayah.scholar} · English
          </p>
        </div>
        <p className="tafsir mt-2 text-foreground">{ayah.tafsirPlaceholder}</p>

        <div className="mt-2 border-s border-dashed border-input ps-3 py-1">
          <ArabicBars widths={ayah.tafsirArabicBars} dim />
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-3 text-sm">
          <TrustStamp reviewed={ayah.reviewed} />
          <a className="text-[var(--forest)] underline underline-offset-2 cursor-pointer">
            How this was translated
          </a>
          <a className="text-[var(--forest)] underline underline-offset-2 cursor-pointer">
            Suggest a fix
          </a>
        </div>
      </div>
    </div>
  )
}
