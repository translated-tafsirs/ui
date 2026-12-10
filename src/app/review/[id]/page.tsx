import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import ChangeActions from "@/components/ChangeActions";
import { requireRole } from "@/lib/session";
import { getChange } from "@/lib/changes";
import { diffWords } from "@/lib/diff";
import { hasRole } from "@/lib/roles";
export const metadata = { title: "Change" };
export default async function ChangePage({ params }: { params: Promise<{ id: string }> }) {
  const c = getChange((await params).id); if (!c) notFound();
  const u = await requireRole("reviewer", `/review/${c.id}`);
  const segs = c.proposed ? diffWords(c.current, c.proposed) : null;
  return (
    <Shell current="review">
      <div className="narrow" style={{ paddingTop: 40 }}>
        <Link href="/review">← All changes</Link>
        <h1 style={{ marginTop: 12 }}>{c.title}</h1>
        <p className="muted">{c.kind === "flag" ? "Flag" : "Fix"} · {c.scholar} · {c.lang} · {c.passage} · by {c.suggestedBy}, {c.suggestedOn}</p>
        <ChangeActions initial={c.status} kind={c.kind} role={hasRole(u.role, "maintainer") ? "maintainer" : "reviewer"} />
        {c.approvedBy ? <p className="muted small">Approved by {c.approvedBy}, {c.approvedAt}.</p> : null}
        <section className="card" style={{ marginTop: 24 }}><h2 style={{ fontSize: 20 }}>{c.proposed ? "What changes" : "What was flagged"}</h2>
          {segs ? <p>{segs.map((s, i) => s.op === "same" ? <span key={i}>{s.text} </span> : s.op === "add" ? <span key={i} className="diff-add">{s.text} </span> : s.op === "remove" ? <span key={i} className="diff-rem">{s.text} </span> : <span key={i}><span className="diff-rem">{s.was}</span> <span className="diff-chg">{s.text}</span> </span>)}</p> : <p>{c.current}</p>}
          <details><summary>The scholar&apos;s Arabic</summary><p lang="ar" dir="rtl" style={{ fontFamily: "var(--font-ar)", fontSize: 24, lineHeight: 2 }}>{c.arabic}</p></details></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: 20 }}>Comments</h2>
          {c.comments.map((m, i) => <article key={i} className="note-item"><b>{m.by}</b> <span className="muted small">{m.role ? `${m.role} · ` : ""}{m.at}</span><p style={{ margin: "4px 0 0" }}>{m.text}</p></article>)}
          {!c.comments.length ? <p className="muted">No comments yet.</p> : null}
          <form className="field" style={{ marginTop: 12 }}><label htmlFor="cm">Add a comment</label><textarea id="cm" /><div style={{ marginTop: 8 }}><button type="button" className="btn">Send</button></div></form></section>
      </div>
    </Shell>
  );
}
