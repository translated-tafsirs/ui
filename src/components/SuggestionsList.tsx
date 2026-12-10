"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
type Sg = { id: string; passage: string; lang: string; kind: string; comment: string; text: string; at: string };
/** The reader's own suggestions, kept on this device until server-backend exposes GET /v1/changes?mine=1. */
export default function SuggestionsList({ sub }: { sub: string }) {
  const [list, setList] = useState<Sg[] | null>(null);
  // localStorage is not readable on the server, so the list loads after mount.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { try { setList(JSON.parse(localStorage.getItem(`tt.suggestions.${sub}`) ?? "[]")); } catch { setList([]); } }, [sub]);
  if (!list) return <p className="muted" role="status">Loading your suggestions…</p>;
  if (!list.length) return <div className="card"><h2>No suggestions yet</h2><p className="muted">When you suggest a fix, you can follow it here until a reviewer approves it or sends it back.</p><Link href="/read?lang=ha&p=1:2-4" className="btn btn-primary">Find a passage to improve</Link></div>;
  return <>{list.map((x) => (
    <article key={x.id} className="note-item">
      <div className="row between"><b>{x.passage.split("|")[1] ?? x.passage}</b><span className="badge open">Waiting for a reviewer</span></div>
      <p className="muted small">{x.kind} fix · {new Date(x.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</p>
      <p>{x.text}</p>{x.comment ? <p className="muted small">Your comment: {x.comment}</p> : null}
    </article>))}</>;
}
