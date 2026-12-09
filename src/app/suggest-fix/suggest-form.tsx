"use client"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Watermark } from "@/components/tafsir/emblem"
import { Button } from "@/components/ui/button"
import { Field, Select, Textarea } from "@/components/ui/field"
import { TextAction } from "@/components/ui/text-action"
import { Toast } from "@/components/ui/toast"
import { TAFSIR } from "@/lib/data"
import { useChanges, type Change } from "@/lib/changes"

// Suggest a fix (D114). Arabic and current translation for reference, your wording, a type, and a reason. Sent to the reviewers' queue.
export function SuggestForm() {
  const params = useSearchParams(); const router = useRouter()
  const ref = params.get("ref") === "1:1" ? "1:1" : "1:2"
  const t = TAFSIR[ref]
  const { add } = useChanges()
  const [text, setText] = React.useState(t.english)
  const [type, setType] = React.useState<Change["type"]>("Style")
  const [reason, setReason] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    add({ id: `u${Date.now()}`, ref, kind: "fix", summary: reason.trim() || `Suggested wording for ${ref}`, type, by: "You", age: "now", status: "open", proposed: text, reason: reason || type, comments: [] })
    setSent(true); setTimeout(() => router.push("/read"), 1600)
  }
  return (
    <main className="relative mx-auto w-full max-w-[1000px] overflow-hidden px-5 pb-28 pt-14">
      <Watermark className="-right-32 top-0" />
      <div className="relative">
        <TextAction href="/read" icon={<ArrowLeft size={18} strokeWidth={1.75} />}>Back to reading</TextAction>
        <h1 className="t-display-xl mt-6">Suggest a fix</h1>
        <p className="t-body text-muted-foreground mt-2">Al-Fatihah {ref} · Ibn Kathir. A reviewer will check your suggestion against the Arabic.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-lg bg-muted p-6"><h2 className="t-overline mb-3">Original Arabic</h2><p lang="ar" dir="rtl" className="t-tafsir">{t.arabic}</p></section>
          <section className="rounded-lg border border-border bg-card p-6"><h2 className="t-overline mb-3">Current English</h2><p className="t-tafsir">{t.english}</p></section>
        </div>
        <form onSubmit={submit} className="mt-8 flex flex-col gap-6">
          <Field label="Your wording" helper="Change only the English. Quoted ayahs always use a published translation, so they aren’t editable here."><Textarea required rows={6} className="t-tafsir !text-base" value={text} onChange={(e) => setText(e.target.value)} /></Field>
          <div className="grid gap-6 sm:grid-cols-[240px_1fr]">
            <Field label="Type of fix"><Select value={type} onChange={(e) => setType(e.target.value as Change["type"])}><option>Style</option><option>Meaning</option><option>Name or term</option><option>Other</option></Select></Field>
            <Field label="What’s wrong with the current wording?"><Textarea className="min-h-11" rows={2} placeholder="Say it in a sentence" value={reason} onChange={(e) => setReason(e.target.value)} /></Field>
          </div>
          <div className="flex items-center gap-4"><Button type="submit" disabled={sent}>Send suggestion</Button><span className="t-caption text-muted-foreground">Your name is shown to reviewers. You can follow it under My notes.</span></div>
        </form>
      </div>
      {sent && <Toast message="Suggestion sent to the reviewers." />}
    </main>
  )
}
