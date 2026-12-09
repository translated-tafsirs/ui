"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

// Reader notes, local-storage only for this prototype (S4/S6). No backend wired yet —
// the real API contract (D67) will replace this once the devs expose a notes endpoint.
type NoteMap = Record<string, string>
const KEY = "tt_notes_v1"

function loadNotes(): NoteMap {
  if (typeof window === "undefined") return {}
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}")
  } catch {
    return {}
  }
}

export function NoteMargin({ refs }: { refs: string[] }) {
  const [notes, setNotes] = useState<NoteMap>({})
  const [draftRef, setDraftRef] = useState<string | null>(null)
  const [draft, setDraft] = useState("")

  useEffect(() => setNotes(loadNotes()), [])

  function save(ref: string, text: string) {
    const next = { ...notes, [ref]: text }
    setNotes(next)
    window.localStorage.setItem(KEY, JSON.stringify(next))
    setDraftRef(null)
  }

  return (
    <aside className="border-s border-border bg-[var(--paper-raised)] p-4 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
      <h3 className="font-sans text-xs font-semibold text-muted-foreground tracking-wide mb-3">
        YOUR NOTES
      </h3>
      {refs.map((ref) => (
        <div key={ref} className="relative mb-3.5 ps-2">
          <span
            className="absolute -start-[1.05rem] top-3.5 w-2.5 h-2.5 border-[1.5px] border-[var(--ochre-fill)] rotate-45"
            aria-hidden="true"
          />
          {notes[ref] ? (
            <div className="border border-input bg-[var(--paper)] p-2.5">
              <p className="font-mono text-[11px] text-muted-foreground mb-1">{ref}</p>
              <p className="tafsir text-[15px]">{notes[ref]}</p>
            </div>
          ) : draftRef === ref ? (
            <div className="border border-input bg-[var(--paper)] p-2.5">
              <p className="font-mono text-[11px] text-muted-foreground mb-1">{ref}</p>
              <textarea
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full bg-transparent tafsir text-[15px] outline-none resize-none"
                rows={3}
                placeholder="Your reflection, in your own words"
              />
              <Button size="sm" onClick={() => save(ref, draft)} className="mt-1">
                Save
              </Button>
            </div>
          ) : (
            <button
              onClick={() => {
                setDraftRef(ref)
                setDraft("")
              }}
              className="w-full text-start border border-dashed border-input p-2.5 text-sm text-[var(--forest)]"
            >
              + Add a note to {ref}
            </button>
          )}
        </div>
      ))}
      <a className="text-sm text-[var(--forest)] underline underline-offset-2 cursor-pointer block mt-2">
        Review all notes in this section →
      </a>
    </aside>
  )
}
