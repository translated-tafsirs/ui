import { cn } from "@/lib/utils"
// Compare view: the Arabic, the current wording, and the proposed wording side by side (Figma Compare view).
export function CompareView({ arabic, current, proposed }: { arabic: string; current: string; proposed: string | null }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Pane title="Original Arabic" className="bg-muted border-transparent"><p lang="ar" dir="rtl" className="t-tafsir">{arabic}</p></Pane>
      <Pane title="Current wording"><p className="t-tafsir">{current}</p></Pane>
      <Pane title="Proposed wording" className={proposed ? "border-ochre-fill" : "border-dashed"}>{proposed ? <p className="t-tafsir">{proposed}</p> : <p className="t-body text-muted-foreground">No wording proposed yet. A reviewer can suggest one.</p>}</Pane>
    </div>
  )
}
function Pane({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return <section className={cn("flex flex-col gap-3 rounded-lg border border-border bg-card p-6", className)}><h3 className="t-overline">{title}</h3>{children}</section>
}
