// Width-only placeholder bars standing in for Arabic text (never fabricated Quran text).
export function ArabicBars({ widths, dim = false }: { widths: number[]; dim?: boolean }) {
  return (
    <div dir="rtl" lang="ar" className="flex flex-col items-end gap-1.5" aria-label="Placeholder for Arabic text — replace with Quran.com / QUL API data">
      {widths.map((w, i) => (
        <div
          key={i}
          className={`h-3 rounded-[1px] ${dim ? "bg-muted-foreground/60" : "bg-foreground"}`}
          style={{ width: `${w}%` }}
        />
      ))}
    </div>
  )
}
