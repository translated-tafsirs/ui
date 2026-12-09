"use client"
import * as React from "react"
import { StickyNote } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Field, Textarea } from "@/components/ui/field"
import { TextAction } from "@/components/ui/text-action"
import { useNotes } from "@/lib/notes"

// Add a note (D122): a side sheet quoting the passage. Notes are saved on this device.
export function AddNoteSheet({ refLabel, quote, trigger }: { refLabel: string; quote: string; trigger: React.ReactNode }) {
  const { add } = useNotes()
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState("")
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent side title="Add a note" description={refLabel}>
        <div className="flex flex-col gap-6">
          <blockquote className="border-s-2 border-ochre-fill ps-4">
            <p className="t-overline mb-2">You’re noting</p>
            <p className="t-tafsir text-base">{quote}</p>
          </blockquote>
          <Field label="Your note" helper="Only you can see your notes. They’re saved on this device.">
            <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Owner, master, the one with authority to lead…" autoFocus />
          </Field>
          <div className="flex items-center gap-4">
            <Button disabled={!text.trim()} onClick={() => { add({ ref: refLabel, quote, text: text.trim() }); setText(""); setOpen(false) }}>Save note</Button>
            <TextAction href="/notes" icon={<StickyNote size={18} strokeWidth={1.75} />}>See all my notes</TextAction>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
