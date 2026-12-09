"use client"
import { cn } from "@/lib/utils"
import { LANGUAGES } from "@/lib/data"

export function LanguagePills({ value, onChange, className }: { value?: string; onChange?: (code: string) => void; className?: string }) {
  return (
    <div role="radiogroup" aria-label="Language" className={cn("flex flex-wrap gap-3", className)}>
      {LANGUAGES.map((l) => {
        const on = value === l.code
        return (
          <button key={l.code} type="button" role="radio" aria-checked={on} disabled={!l.live || !onChange} onClick={() => onChange?.(l.code)}
            className={cn("inline-flex items-baseline gap-2 rounded-md border px-4 py-2 transition-colors duration-150", on ? "border-forest bg-muted" : "border-border bg-card", l.live && onChange && "hover:bg-secondary", !l.live && "opacity-55")}>
            <span className="t-body-strong">{l.native}</span><span className="t-caption text-muted-foreground">{l.english}</span>
          </button>
        )
      })}
    </div>
  )
}
