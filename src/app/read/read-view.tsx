"use client"
import * as React from "react"
import { ChevronLeft, ChevronRight, Pencil } from "lucide-react"
import { AyahBlock } from "@/components/tafsir/ayah-block"
import { TafsirColumns } from "@/components/tafsir/tafsir-columns"
import { AddNoteSheet } from "@/components/tafsir/add-note-sheet"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { TextAction } from "@/components/ui/text-action"
import { Toast } from "@/components/ui/toast"
import { AYAT, TAFSIR } from "@/lib/data"
import { useChanges, useOverrides } from "@/lib/changes"

export function ReadView() {
  const [overrides] = useOverrides()
  const { changes } = useChanges()
  const mine = changes.filter((c) => c.by === "You")
  const notice = mine.find((c) => c.status === "approved" || c.status === "merged")
  const [dismissed, setDismissed] = React.useState(false)
  return (
    <div className="min-w-0">
      <header className="flex flex-col gap-2 pb-12">
        <p className="t-overline">Read and reflect</p>
        <h1 className="t-display-l">Al-Fatihah, ayahs 1 and 2</h1>
        <p className="t-body text-muted-foreground">Tafsir Ibn Kathir in English, beside the scholar’s Arabic</p>
      </header>
      {AYAT.slice(0, 2).map((a, i) => {
        const t = TAFSIR[a.ref]; const ov = overrides[a.ref]
        return (
          <section key={a.ref} id={`ayah-${a.ref.replace(":", "-")}`} className={`flex scroll-mt-8 flex-col gap-6 pb-16 ${i ? "border-t border-border pt-16" : ""}`}>
            <AyahBlock ayah={a} />
            <div className="flex items-center gap-4 pt-4"><span className="h-px flex-1 bg-ochre-fill/70" /><h2 className="t-heading text-ochre">Tafsir</h2><span className="h-px flex-1 bg-ochre-fill/70" /></div>
            <TafsirColumns tafsir={t} text={ov?.text} reviewedBy={ov ? ov.by : undefined} reviewedOn={ov ? ov.on : undefined} />
            <div><TextAction href={`/suggest-fix?ref=${a.ref}`} icon={<Pencil size={18} strokeWidth={1.75} />}>Suggest a fix</TextAction></div>
          </section>
        )
      })}
      <div className="flex items-center gap-4 border-t border-border pt-8">
        <IconButton label="Previous: Introduction" disabled><ChevronLeft size={20} /></IconButton>
        <div className="hidden sm:block"><p className="t-caption text-muted-foreground">Previous</p><p className="t-body-strong">Introduction</p></div>
        <div className="flex flex-1 justify-center">
          <AddNoteSheet refLabel="Al-Fatihah 1:2 · Ibn Kathir" quote={TAFSIR["1:2"].english.split(". ")[0] + "."} trigger={<Button variant="secondary">Add a note</Button>} />
        </div>
        <div className="hidden text-end sm:block"><p className="t-caption text-muted-foreground">Next</p><p className="t-body-strong">Ayahs 3 and 4</p></div>
        <IconButton label="Next: ayahs 3 and 4" disabled><ChevronRight size={20} /></IconButton>
      </div>
      {notice && !dismissed && (
        <Toast onClose={() => setDismissed(true)} message={notice.status === "merged" ? `Your suggestion on ${notice.ref} was merged. Thank you.` : `Your suggestion on ${notice.ref} was approved by ${notice.approvedBy ?? "a reviewer"}. It goes live once a maintainer merges it.`} action={{ label: "See it", href: "/notes?tab=suggestions" }} />
      )}
    </div>
  )
}
