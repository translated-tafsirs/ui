"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { diffWords } from "@/lib/diff";
const KINDS = [["meaning", "Meaning"], ["grammar", "Grammar"], ["spelling", "Spelling"], ["style", "Style"]] as const;
/** Live diff as you type: added = green, removed = red struck, changed = orange (team call). Sending stores the suggestion on this device
 *  until server-backend exposes POST /v1/changes (docs/BACKEND-CONTRACT.md). */
export default function SuggestForm({ sub, current, arabic, passage, lang, back }: { sub: string; current: string; arabic: string | null; passage: string; lang: string; back: string }) {
  const router = useRouter();
  const [text, setText] = useState(current); const [kind, setKind] = useState<string>("meaning"); const [comment, setComment] = useState(""); const [showAr, setShowAr] = useState(false);
  const segs = useMemo(() => diffWords(current, text), [current, text]);
  const changed = text.trim() !== current.trim();
  function send() {
    const k = `tt.suggestions.${sub}`; const all = JSON.parse(localStorage.getItem(k) ?? "[]");
    all.unshift({ id: crypto.randomUUID(), passage, lang, kind, comment, text, at: new Date().toISOString() });
    localStorage.setItem(k, JSON.stringify(all)); router.push("/suggestion/sent");
  }
  return (
    <div className="stack">
      <section className="card"><div className="row between"><h2 style={{ fontSize: 20, margin: 0 }}>1 · Current version</h2>{arabic ? <button className="chip" aria-pressed={showAr} onClick={() => setShowAr(!showAr)}>{showAr ? "Hide Arabic" : "Show Arabic"}</button> : null}</div><p>{current}</p>{showAr && arabic ? <p lang="ar" dir="rtl" style={{ fontFamily: "var(--font-ar)", fontSize: 24, lineHeight: 2 }}>{arabic}</p> : null}</section>
      <section className="card field"><label htmlFor="v"><b>2 · Your version</b></label><textarea id="v" value={text} onChange={(e) => setText(e.target.value.slice(0, 2000))} /><p className="small muted">{text.length} / 2,000</p></section>
      <section className="card" aria-live="polite"><h2 style={{ fontSize: 20 }}>3 · What changes</h2>
        {changed ? <p>{segs.map((s, i) => s.op === "same" ? <span key={i}>{s.text} </span> : s.op === "add" ? <span key={i} className="diff-add">{s.text} </span> : s.op === "remove" ? <span key={i} className="diff-rem">{s.text} </span> : <span key={i}><span className="diff-rem">{s.was}</span> <span className="diff-chg">{s.text}</span> </span>)}</p> : <p className="muted">Updates as you type.</p>}
        <p className="small muted"><span className="diff-add">Added</span> · <span className="diff-rem">Removed</span> · <span className="diff-chg">Changed</span></p></section>
      <fieldset><legend><b>What kind of fix is it?</b></legend><div className="row">{KINDS.map(([v, l]) => <label key={v} className="chip" style={{ cursor: "pointer" }} aria-pressed={kind === v}><input type="radio" name="kind" value={v} checked={kind === v} onChange={() => setKind(v)} className="sr-only" />{l}</label>)}</div></fieldset>
      <div className="field"><label htmlFor="c"><b>Add a comment</b> <span className="muted">Optional. Reviewers read it first.</span></label><textarea id="c" value={comment} onChange={(e) => setComment(e.target.value.slice(0, 500))} placeholder="Why this fix? For example, what the Arabic says here." /><p className="small muted">{comment.length} / 500</p></div>
      <div className="row"><button className="btn btn-primary" onClick={send} disabled={!changed}>Send suggestion</button><a className="btn" href={back}>Back to the passage</a></div>
      <p className="small muted">A reviewer checks every suggestion before it changes the passage.</p>
    </div>
  );
}
