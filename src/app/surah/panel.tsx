"use client"
import { Globe } from "lucide-react"
import { TextAction } from "@/components/ui/text-action"
import { ListenButton } from "@/components/tafsir/listen-button"
import { AYAT } from "@/lib/data"

export function SurahPanel() {
  return (
    <>
      <ListenButton className="self-start" label="Listen to the surah" text={AYAT.map((a) => a.translation).join(" ")} />
      <dl className="flex flex-col gap-3.5 rounded-lg border border-border bg-card p-6">
        {[["Language", "English"], ["Tafsir", "Ibn Kathir (abridged)"], ["Reviewed", "1 of 7 ayahs"]].map(([k, v]) => (
          <div key={k} className="flex gap-3"><dt className="t-body flex-1 text-muted-foreground">{k}</dt><dd className="t-body-strong">{v}</dd></div>
        ))}
        <div className="h-1 overflow-hidden rounded-sm bg-border" role="img" aria-label="1 of 7 ayahs reviewed"><div className="h-full w-[14%] bg-ochre-fill" /></div>
        <TextAction href="/#top" icon={<Globe size={18} strokeWidth={1.75} />}>Change language or tafsir</TextAction>
      </dl>
    </>
  )
}
