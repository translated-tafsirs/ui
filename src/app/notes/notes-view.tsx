"use client"
import * as React from "react"
import Link from "next/link"
import { Search, StickyNote } from "lucide-react"
import { NoteCard } from "@/components/tafsir/note-card"
import { AddNoteSheet } from "@/components/tafsir/add-note-sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/field"
import { Status } from "@/components/ui/status"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useNotes } from "@/lib/notes"
import { useChanges } from "@/lib/changes"

// My notes (D122): notes and my suggestions as two tabs, a search, and a grid of cards.
export function NotesView() {
  const { notes } = useNotes(); const { changes } = useChanges()
  const [q, setQ] = React.useState("")
  const mine = changes.filter((c) => c.by === "You")
  const shown = notes.filter((n) => (n.text + n.quote + n.ref).toLowerCase().includes(q.toLowerCase()))
  const initial = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("tab") === "suggestions" ? "suggestions" : "notes"
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 pb-28 pt-14">
      <header className="flex items-end gap-6 pb-6">
        <div className="flex-1"><h1 className="t-display-xl">My notes</h1><p className="t-body text-muted-foreground mt-2">Saved on this device. {notes.length} {notes.length === 1 ? "note" : "notes"} across Al-Fatihah.</p></div>
        <AddNoteSheet refLabel="Al-Fatihah 1:2 · Ibn Kathir" quote={"Ar-Rabb is the owner who has full authority over his property."} trigger={<Button>Add a note</Button>} />
      </header>
      <Tabs defaultValue={initial}>
        <div className="flex items-end gap-4">
          <TabsList className="flex-1 border-0"><TabsTrigger value="notes" count={notes.length}>Notes</TabsTrigger><TabsTrigger value="suggestions" count={mine.length}>My suggestions</TabsTrigger></TabsList>
          <div className="relative mb-2 w-[320px] max-w-full"><Search size={18} strokeWidth={1.75} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search your notes" className="ps-10" placeholder="Search your notes" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        </div>
        <div className="h-px bg-border" />
        <TabsContent value="notes" className="pt-8">
          {shown.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 stagger">{shown.map((n) => <NoteCard key={n.id} note={n} />)}</div>
            : <Empty title={q ? "No notes match that search" : "No notes yet"} body="Add a note while you read and it will show up here." />}
        </TabsContent>
        <TabsContent value="suggestions" className="pt-8">
          {mine.length ? <ul className="flex flex-col gap-3">{mine.map((c) => (
            <li key={c.id} className="flex items-center gap-4 rounded-lg border border-border bg-card px-6 py-4"><div className="flex-1"><p className="t-body-strong">{c.summary}</p><p className="t-caption text-muted-foreground">Al-Fatihah {c.ref} · sent {c.age} ago</p></div><Status status={c.status} /></li>))}</ul>
            : <Empty title="No suggestions yet" body="When you suggest a fix, you can follow what happens to it here." action={<Link href="/suggest-fix" className="t-body-strong text-forest underline underline-offset-4">Suggest a fix</Link>} />}
        </TabsContent>
      </Tabs>
    </main>
  )
}
function Empty({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-input py-16 text-center"><StickyNote size={22} strokeWidth={1.5} className="text-muted-foreground" /><p className="t-heading">{title}</p><p className="t-body text-muted-foreground">{body}</p>{action}</div>
}
