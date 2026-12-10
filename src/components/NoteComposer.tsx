"use client";
import { useEffect, useState } from "react";
/** Notes stay on this device (localStorage), keyed by Quran ID sub, as agreed on the 9 Dec call. Writing needs sign-in; the page decides that. */
type Note = { id: string; passage: string; text: string; at: string };
const key = (sub: string) => `tt.notes.${sub}`;
export const readNotes = (sub: string): Note[] => { try { return JSON.parse(localStorage.getItem(key(sub)) ?? "[]"); } catch { return []; } };
export default function NoteComposer({ sub, passage, label }: { sub: string; passage: string; label: string }) {
  const [open, setOpen] = useState(false); const [text, setText] = useState(""); const [saved, setSaved] = useState(false);
  useEffect(() => { if (saved) { const t = setTimeout(() => setSaved(false), 2500); return () => clearTimeout(t); } }, [saved]);
  function save() {
    if (!text.trim()) return;
    const all = readNotes(sub); all.unshift({ id: crypto.randomUUID(), passage: `${passage}|${label}`, text: text.trim(), at: new Date().toISOString() });
    localStorage.setItem(key(sub), JSON.stringify(all)); setText(""); setOpen(false); setSaved(true);
  }
  return (
    <section aria-label="Add note" className="note-box" style={{ marginTop: 28 }}>
      {!open ? (
        <div className="row" style={{ gap: 16 }}><button className="btn" onClick={() => setOpen(true)}>Add note</button><span className="muted small">Write what stays with you from this passage. Kept on this device.</span></div>
      ) : (
        <div className="card float-in">
          <label htmlFor="note" style={{ fontWeight: 500 }}>Add note</label>
          <p className="muted small">Write what stays with you from this passage. Kept on this device.</p>
          <textarea id="note" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
          <div className="row" style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={save} disabled={!text.trim()}>Save note</button><button className="btn" onClick={() => setOpen(false)}>Cancel</button></div>
        </div>
      )}
      <p role="status" className="small muted" style={{ minHeight: 22 }}>{saved ? "Note saved on this device." : ""}</p>
    </section>
  );
}
