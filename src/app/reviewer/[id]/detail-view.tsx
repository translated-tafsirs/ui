"use client"
import * as React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog"
import { Field, Input, Textarea } from "@/components/ui/field"
import { Status, Tag } from "@/components/ui/status"
import { TextAction } from "@/components/ui/text-action"
import { Toast } from "@/components/ui/toast"
import { CompareView } from "@/components/tafsir/compare-view"
import { RoleSwitch } from "@/components/tafsir/role-switch"
import { TAFSIR } from "@/lib/data"
import { useChanges, useOverrides, useRole } from "@/lib/changes"

// Change detail (Figma 19:664 to 27:1975). Reviewer: Approve or Dispute. Maintainer: Merge, or Send back to reviewer with a reason.
// No Close or Cancel for the maintainer (D100). Dialogs close with X.
export function DetailView({ id }: { id: string }) {
  const { changes, update } = useChanges(); const [role] = useRole(); const [, setOverrides] = useOverrides()
  const [toast, setToast] = React.useState<string | null>(null)
  const [dispute, setDispute] = React.useState(""); const [back, setBack] = React.useState(""); const [comment, setComment] = React.useState("")
  const [dOpen, setDOpen] = React.useState(false); const [mOpen, setMOpen] = React.useState(false); const [bOpen, setBOpen] = React.useState(false)
  const c = changes.find((x) => x.id === id)
  if (!c) return <main className="mx-auto max-w-[800px] px-5 py-24 text-center"><h1 className="t-display-m">That change isn’t here</h1><p className="t-body text-muted-foreground mt-2">It may have been reset. <Link className="text-forest underline" href="/reviewer">Back to Changes</Link></p></main>
  const t = TAFSIR[c.ref] ?? TAFSIR["1:2"]
  const say = (m: string) => { setToast(m); setTimeout(() => setToast(null), 5000) }
  const approve = () => { update(c.id, { status: "approved", approvedBy: "A. Reviewer" }); say("Approved. A maintainer can now merge it.") }
  const doDispute = () => { update(c.id, { status: "disputed", disputeReason: dispute }); setDOpen(false); say("Disputed. The author has been told why.") }
  const merge = () => { if (c.proposed) setOverrides((o) => ({ ...o, [c.ref]: { text: c.proposed!, by: c.approvedBy ?? "A. Reviewer", on: "9 Dec 2026" } })); update(c.id, { status: "merged" }); setMOpen(false); say("Merged. The reading page now shows this wording.") }
  const sendBack = () => { update(c.id, { status: "open", approvedBy: undefined, sentBackReason: back }); setBOpen(false); say("Sent back to the reviewer with your reason.") }
  const addComment = (e: React.FormEvent) => { e.preventDefault(); if (!comment.trim()) return; update(c.id, { comments: [...c.comments, { who: role === "maintainer" ? "Maintainer" : "A. Reviewer", text: comment }] }); setComment("") }

  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 pb-28 pt-10">
      <div className="mb-4 flex items-center gap-4"><TextAction href="/reviewer" icon={<ArrowLeft size={18} strokeWidth={1.75} />}>Changes</TextAction><span className="flex-1" /><RoleSwitch /></div>
      <header className="flex flex-wrap items-center gap-4 border-b border-border pb-6">
        <div className="flex-1"><p className="t-overline">Al-Fatihah {c.ref}</p><h1 className="t-display-m mt-1">{c.summary}</h1><p className="t-caption text-muted-foreground mt-1">{c.kind === "fix" ? "Suggested fix" : "Flag"} by {c.by} · {c.age === "now" ? "just now" : `${c.age} ago`}</p></div>
        <Tag>{c.type}</Tag><Status status={c.status} />
      </header>

      <div className="mt-8"><CompareView arabic={t.arabic} current={t.english} proposed={c.proposed} /></div>
      <p className="t-body mt-6"><span className="t-body-strong">Reason: </span>{c.reason}</p>
      {c.disputeReason && <p className="t-body border-s-2 border-unreviewed ps-3 mt-4"><span className="t-body-strong">Disputed: </span>{c.disputeReason}</p>}
      {c.sentBackReason && <p className="t-body border-s-2 border-ochre-fill ps-3 mt-4"><span className="t-body-strong">Sent back: </span>{c.sentBackReason}</p>}
      {c.approvedBy && c.status !== "open" && <p className="t-caption text-muted-foreground mt-3">Approved by {c.approvedBy}</p>}

      <section className="mt-10 border-t border-border pt-8">
        <h2 className="t-heading">Comments ({c.comments.length})</h2>
        <ul className="mt-4 flex flex-col gap-4">{c.comments.map((m, i) => <li key={i} className="max-w-[720px]"><p className="t-body-strong">{m.who}</p><p className="t-body">{m.text}</p></li>)}{!c.comments.length && <li className="t-body text-muted-foreground">No comments yet.</li>}</ul>
        <form onSubmit={addComment} className="mt-5 flex max-w-[720px] gap-3"><Input aria-label="Add a comment" placeholder="Add a comment" value={comment} onChange={(e) => setComment(e.target.value)} /><Button type="submit" variant="secondary">Comment</Button></form>
      </section>

      <footer className="sticky bottom-0 mt-10 flex flex-wrap items-center gap-3 border-t border-border bg-background/95 py-5 backdrop-blur-sm">
        {c.status === "merged" ? <p className="t-body-strong">Merged. This is now live on the reading page.</p>
          : role === "reviewer" ? (<>
            <Button onClick={approve} disabled={c.status === "approved" || !c.proposed} title={!c.proposed ? "Add a proposed wording first" : undefined}>Approve</Button>
            <Button variant="secondary" onClick={() => setDOpen(true)} disabled={c.status === "approved"}>Dispute</Button>
            {!c.proposed && <span className="t-caption text-muted-foreground">This is a flag with no wording yet, so there’s nothing to approve.</span>}
          </>) : (<>
            <Button onClick={() => setMOpen(true)} disabled={c.status !== "approved"}>Merge</Button>
            <Button variant="secondary" onClick={() => setBOpen(true)} disabled={c.status !== "approved"}>Send back to reviewer</Button>
            {c.status !== "approved" && <span className="t-caption text-muted-foreground">Waiting for a reviewer to approve before it can be merged.</span>}
          </>)}
      </footer>

      <Dialog open={dOpen} onOpenChange={setDOpen}><DialogContent title="Dispute this change" description="Say what’s wrong. The author sees this.">
        <Field label="Reason"><Textarea value={dispute} onChange={(e) => setDispute(e.target.value)} /></Field><div className="mt-5"><Button onClick={doDispute} disabled={!dispute.trim()}>Dispute</Button></div></DialogContent></Dialog>
      <Dialog open={mOpen} onOpenChange={setMOpen}><DialogContent title="Merge this change?" description="The reading page will show the new wording straight away.">
        <div className="mt-2"><Button onClick={merge}>Merge</Button></div></DialogContent></Dialog>
      <Dialog open={bOpen} onOpenChange={setBOpen}><DialogContent title="Send back to reviewer" description="The reviewer will see your reason and can approve again or dispute.">
        <Field label="Reason"><Textarea value={back} onChange={(e) => setBack(e.target.value)} /></Field><div className="mt-5"><Button onClick={sendBack} disabled={!back.trim()}>Send back</Button></div></DialogContent></Dialog>
      {toast && <Toast message={toast} />}
    </main>
  )
}
