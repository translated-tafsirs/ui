"use client"
import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LanguagePills } from "@/components/tafsir/language-pills"
import { LANGUAGES } from "@/lib/data"

// A2: Pick your languages.
export default function Languages() {
  const [picked, setPicked] = React.useState<string[]>(["en"])
  const toggle = (c: string) => setPicked((p) => p.includes(c) ? p.filter((x) => x !== c) : [...p, c])
  return (
    <main className="mx-auto max-w-[800px] px-5 pb-28 pt-16">
      <p className="t-overline">Step 1 of 3</p>
      <h1 className="t-display-l mt-2">Which languages can you review?</h1>
      <p className="t-body text-muted-foreground mt-3">Pick every language you read well. Arabic is needed for all of them.</p>
      <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Languages you can review">
        {LANGUAGES.filter((l) => l.live).map((l) => {
          const on = picked.includes(l.code)
          return <button key={l.code} type="button" aria-pressed={on} onClick={() => toggle(l.code)} className={`inline-flex items-baseline gap-2 rounded-md border px-4 py-2 transition-colors ${on ? "border-forest bg-muted" : "border-border bg-card hover:bg-secondary"}`}><span className="t-body-strong">{l.native}</span><span className="t-caption text-muted-foreground">{l.english}</span></button>
        })}
      </div>
      <div className="mt-10"><Button asChild disabled={!picked.length}><Link href="/become-a-reviewer/check">Continue</Link></Button></div>
    </main>
  )
}
