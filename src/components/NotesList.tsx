"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { readNotes } from "./NoteComposer";
type Note = ReturnType<typeof readNotes>[number];
export default function NotesList({ sub }: { sub: string }) {
  const [notes, setNotes] = useState<Note[] | null>(null); const [filter, setFilter] = useState("all");
  // Notes live in localStorage, which the server cannot read, so they load after mount.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setNotes(readNotes(sub)); }, [sub]);
  if (!notes) return <p className="muted" role="status">Loading your notes…</p>;
  const label = (n: Note) => n.passage.split("|")[1] ?? n.passage;
  const surahs = [...new Set(notes.map((n) => label(n).split(" ")[0]!))];
  const shown = notes.filter((n) => filter === "all" || label(n).startsWith(filter));
  function remove(id: string) { const next = notes!.filter((n) => n.id !== id); localStorage.setItem(`tt.notes.${sub}`, JSON.stringify(next)); setNotes(next); }
  if (!notes.length) return (<div className="card"><h2>No notes yet</h2><p className="muted">Write a note under any passage and it appears here.</p><Link href="/read" className="btn btn-primary">Start reading Al-Fatihah</Link></div>);
  return (
    <>
      <div className="field" style={{ maxWidth: 260 }}><label htmlFor="f">Show notes from</label><select id="f" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All surahs</option>{surahs.map((s) => <option key={s}>{s}</option>)}</select></div>
      {shown.map((n) => (
        <article key={n.id} className="note-item">
          <div className="row between"><Link href={`/read?p=${n.passage.split("|")[0]}&lang=en`}><b>{label(n)}</b></Link><span className="muted small">{new Date(n.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></div>
          <p style={{ whiteSpace: "pre-wrap" }}>{n.text}</p>
          <button className="btn" onClick={() => remove(n.id)}>Delete note</button>
        </article>
      ))}
    </>
  );
}
