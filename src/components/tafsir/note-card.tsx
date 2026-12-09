import type { Note } from "@/lib/notes"
export function NoteCard({ note }: { note: Note }) {
  return (
    <article className="flex flex-col gap-2.5 rounded-lg border border-border bg-card p-5">
      <h3 className="t-overline">{note.ref}</h3>
      <p className="t-translation text-muted-foreground">“{note.quote}”</p>
      <p className="t-body">{note.text}</p>
      <p className="t-caption text-muted-foreground">{note.date}</p>
    </article>
  )
}
