import { Medallion } from "./medallion"
import { ListenButton } from "./listen-button"
import { TextAction } from "@/components/ui/text-action"
import { BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Ayah } from "@/lib/data"

// Ayah/Plain (reading page) and Ayah/Card (surah page). Arabic is the largest thing, translation second (D115).
export function AyahBlock({ ayah, variant = "plain", tafsirHref }: { ayah: Ayah; variant?: "plain" | "card"; tafsirHref?: string }) {
  const card = variant === "card"
  return (
    <article className={cn("flex flex-col gap-4", card && "rounded-lg border border-border bg-card px-6 py-5 sm:px-8 transition-colors duration-200 hover:border-input")} aria-label={`Ayah ${ayah.ref}`}>
      <div className="flex items-center gap-5">
        <Medallion label={ayah.ref} />
        <p lang="ar" dir="rtl" className={cn(card ? "t-ayah" : "t-ayah-l", "flex-1")}>{ayah.arabic}</p>
      </div>
      <p className="t-translation">{ayah.translation}</p>
      <div className="flex flex-wrap items-center gap-4">
        <span className="t-caption text-muted-foreground flex-1">{ayah.translationSource}</span>
        <ListenButton text={ayah.translation} />
        {card && tafsirHref && <TextAction href={tafsirHref} icon={<BookOpen size={18} strokeWidth={1.75} />}>Show tafsir</TextAction>}
      </div>
    </article>
  )
}
