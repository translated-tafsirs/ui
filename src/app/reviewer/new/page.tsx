"use client"
import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, Select, Textarea } from "@/components/ui/field"
import { TextAction } from "@/components/ui/text-action"
import { TAFSIR } from "@/lib/data"
import { useChanges, type Change } from "@/lib/changes"

// Raise a change (Figma 19:644): pick the passage, say what's wrong. Reviewers can add a proposed wording.
export default function RaiseChange() {
  const router = useRouter(); const { add } = useChanges()
  const [ref, setRef] = React.useState("1:2")
  const [type, setType] = React.useState<Change["type"]>("Style")
  const [reason, setReason] = React.useState("")
  const [proposed, setProposed] = React.useState("")
  const submit = (e: React.FormEvent) => { e.preventDefault(); add({ id: `r${Date.now()}`, ref, kind: proposed ? "fix" : "flag", summary: reason, type, by: "A. Reviewer", age: "now", status: "open", proposed: proposed || null, reason, comments: [] }); router.push("/reviewer") }
  return (
    <main className="mx-auto w-full max-w-[800px] px-5 pb-28 pt-12">
      <TextAction href="/reviewer" icon={<ArrowLeft size={18} strokeWidth={1.75} />}>Changes</TextAction>
      <h1 className="t-display-l mt-6">Raise a change</h1>
      <p className="t-body text-muted-foreground mt-2">Flag a problem, or flag it and propose the wording that fixes it.</p>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Passage"><Select value={ref} onChange={(e) => setRef(e.target.value)}><option value="1:1">Al-Fatihah 1:1</option><option value="1:2">Al-Fatihah 1:2</option></Select></Field>
          <Field label="Type of problem"><Select value={type} onChange={(e) => setType(e.target.value as Change["type"])}><option>Style</option><option>Meaning</option><option>Name or term</option><option>Other</option></Select></Field>
        </div>
        <section className="rounded-lg border border-border bg-card p-6"><h2 className="t-overline mb-2">Current wording</h2><p className="t-tafsir">{TAFSIR[ref].english}</p></section>
        <Field label="What’s wrong?"><Textarea required rows={3} value={reason} onChange={(e) => setReason(e.target.value)} /></Field>
        <Field label="Proposed wording (optional)"><Textarea rows={5} className="t-tafsir !text-base" value={proposed} onChange={(e) => setProposed(e.target.value)} /></Field>
        <div><Button type="submit">Raise change</Button></div>
      </form>
    </main>
  )
}
