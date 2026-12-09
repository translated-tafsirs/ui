"use client"
import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Field, Textarea } from "@/components/ui/field"
import { TAFSIR } from "@/lib/data"

// A3: A short check. The reviewer fixes a sample sentence that has a planted error.
const SAMPLE = TAFSIR["1:2"]
export default function Check() {
  const [text, setText] = React.useState(SAMPLE.english)
  const [failed, setFailed] = React.useState(false)
  const changed = text.trim() !== SAMPLE.english.trim()
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!changed) { setFailed(true); return } window.location.href = "/become-a-reviewer/done" }
  return (
    <main className="mx-auto max-w-[900px] px-5 pb-28 pt-16">
      <p className="t-overline">Step 2 of 3</p>
      <h1 className="t-display-l mt-2">A short check</h1>
      <p className="t-body text-muted-foreground mt-3">This sentence has a style problem. Read it against the Arabic and fix it.</p>
      <section className="mt-8 rounded-lg bg-muted p-6"><p lang="ar" dir="rtl" className="t-tafsir">{SAMPLE.arabic}</p></section>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-5">
        <Field label="Your corrected wording"><Textarea rows={5} className="t-tafsir !text-base" value={text} onChange={(e) => { setText(e.target.value); setFailed(false) }} /></Field>
        {failed && <p role="alert" className="t-body border-s-2 border-unreviewed ps-3 text-unreviewed">Nothing has changed yet. Look for a punctuation problem and try again. You can retry straight away.</p>}
        <div className="flex gap-4"><Button type="submit">Submit check</Button><Button asChild variant="ghost"><Link href="/become-a-reviewer/languages">Back</Link></Button></div>
      </form>
    </main>
  )
}
