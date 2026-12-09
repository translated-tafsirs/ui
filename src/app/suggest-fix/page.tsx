"use client"

import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

// S7: Suggest a fix. Three stacked panes (original Arabic, current translation, your edit),
// a reason, and a required "did you use AI" tag — never silent about how the edit was made.
export default function SuggestFix() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="h-14 border-b border-border flex items-center gap-3 px-4">
        <Link href="/read" aria-label="Back to reading" className="shrink-0">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="tafsir font-semibold text-sm">Suggest a fix · 1:2</h1>
      </header>

      <form className="flex-1 px-4 py-6 max-w-xl mx-auto w-full space-y-5">
        <div>
          <label className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            ORIGINAL ARABIC
          </label>
          <div className="border border-border rounded-[var(--radius)] p-3 bg-card" dir="rtl" lang="ar">
            <div className="h-4 bg-[var(--rule)] rounded-sm" style={{ width: "72%" }} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            CURRENT TRANSLATION
          </label>
          <p className="text-sm border border-border rounded-[var(--radius)] p-3 bg-card text-muted-foreground">
            Named published English translation of the next ayah.
          </p>
        </div>

        <div>
          <label htmlFor="edit" className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            YOUR EDIT
          </label>
          <textarea
            id="edit"
            rows={4}
            className="w-full border border-input rounded-[var(--radius)] p-3 bg-card text-sm"
            placeholder="Write the corrected sentence here"
          />
        </div>

        <div>
          <label htmlFor="reason" className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            REASON
          </label>
          <select id="reason" className="w-full h-11 border border-input bg-card px-3 rounded-[var(--radius)]">
            <option>Meaning error</option>
            <option>Unclear</option>
            <option>Style</option>
          </select>
        </div>

        <fieldset>
          <legend className="block text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
            HOW WAS THIS EDIT MADE? (required — shown on the change, never hidden)
          </legend>
          <label className="flex items-center gap-2 text-sm mb-1.5">
            <input type="radio" name="how" value="manual" defaultChecked /> I reviewed this myself
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" name="how" value="ai-assisted" /> I used AI to help
          </label>
        </fieldset>

        <Button type="submit" className="w-full">Submit change</Button>
      </form>
    </main>
  )
}
