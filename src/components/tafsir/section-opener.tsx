import { Arches } from "./emblem"
// Section opener (D104): a hairline rule with the arches emblem centred above the title.
export function SectionOpener({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex w-full items-end gap-6">
        <span className="h-px flex-1 bg-ochre-fill/70 mb-2" />
        <Arches className="h-9 w-8" strokeWidth={2} />
        <span className="h-px flex-1 bg-ochre-fill/70 mb-2" />
      </div>
      <h1 className="t-display-m mt-4">{title}</h1>
      {subtitle && <p className="t-caption text-muted-foreground mt-1">{subtitle}</p>}
    </div>
  )
}
