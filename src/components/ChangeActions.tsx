"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import StatusBadge from "./StatusBadge";
type S = "open" | "approved" | "merged" | "disputed";
type D = "dispute" | "merge" | "sendback";
/** Approve, dispute, merge and send back. The buttons change local state only: the real calls are PATCH /v1/changes/{id}
 *  (docs/BACKEND-CONTRACT.md). Maintainers can merge an approved change or send it back with a reason. */
export default function ChangeActions({ initial, kind, role }: { initial: S; kind: "fix" | "flag"; role: "reviewer" | "maintainer" }) {
  const [status, setStatus] = useState<S>(initial); const [open, setOpen] = useState<D | null>(null); const [reason, setReason] = useState(""); const [toast, setToast] = useState("");
  const ref = useRef<HTMLDialogElement>(null);
  const show = (d: D) => { setOpen(d); setReason(""); setTimeout(() => ref.current?.showModal(), 0); };
  const close = () => { ref.current?.close(); setOpen(null); };
  const done = (s: S, msg: string) => { setStatus(s); close(); setToast(msg); setTimeout(() => setToast(""), 3000); };
  return (
    <>
      <div className="row between"><StatusBadge status={status} /></div>
      <div className="row" style={{ marginTop: 16 }}>
        {status === "open" && kind === "fix" ? <><button className="btn btn-primary" onClick={() => done("approved", "Approved. A maintainer can merge it.")}>Approve</button><button className="btn btn-danger" onClick={() => show("dispute")}>Dispute</button></> : null}
        {status === "open" && kind === "flag" ? <><Link href="/suggest-fix?lang=ha&p=1:5-7" className="btn btn-primary">Propose a fix</Link><button className="btn btn-danger" onClick={() => show("dispute")}>Dispute the flag</button></> : null}
        {status === "approved" && role === "maintainer" ? <><button className="btn btn-primary" onClick={() => show("merge")}>Merge</button><button className="btn" onClick={() => show("sendback")}>Send back to reviewer</button></> : null}
        {status === "approved" && role !== "maintainer" ? <p className="muted">Waiting for a maintainer to merge.</p> : null}
        {status === "merged" ? <Link href="/read?lang=ha&p=1:2-4" className="btn btn-primary">See it on the reading page</Link> : null}
        <Link href="/review" className="btn">All changes</Link>
      </div>
      {open ? (
        <dialog ref={ref} onClose={() => setOpen(null)} aria-labelledby="dt">
          <h2 id="dt" style={{ fontSize: 24 }}>{open === "dispute" ? "Dispute this change" : open === "merge" ? "Merge this change?" : "Send back to reviewer"}</h2>
          <p className="muted">{open === "merge" ? "It replaces the current wording on the reading page and stays in the fix history." : open === "dispute" ? "Say what you disagree with. The reviewer and the person who suggested it are told." : "Tell the reviewer what to look at again. A reason is needed."}</p>
          {open !== "merge" ? <div className="field"><label htmlFor="r">Reason</label><textarea id="r" value={reason} onChange={(e) => setReason(e.target.value)} /></div> : null}
          <div className="row"><button className="btn" onClick={close}>Cancel</button>
            {open === "dispute" ? <button className="btn btn-danger" disabled={!reason.trim()} onClick={() => done("disputed", "Dispute sent.")}>Send dispute</button> : null}
            {open === "merge" ? <button className="btn btn-primary" onClick={() => done("merged", "Merged. It now shows on the reading page.")}>Merge</button> : null}
            {open === "sendback" ? <button className="btn btn-primary" disabled={!reason.trim()} onClick={() => done("open", "Sent back to the reviewer.")}>Send back</button> : null}</div>
        </dialog>
      ) : null}
      <div role="status" aria-live="polite">{toast ? <div className="toast">{toast}</div> : null}</div>
    </>
  );
}
