"use client";
import { useEffect, useState } from "react";
import { diffWords } from "@/lib/diff";
const STEPS = [
  { t: "The scholar's Arabic", b: "Ibn Kathir's own words, taken from Quran.com and shown exactly as published. AI never changes them." },
  { t: "An AI draft, labelled", b: "The Arabic is translated into your language and labelled as AI, beside the original." },
  { t: "A person checks every line", b: "A reviewer who speaks the language fixes what is wrong. Every change is kept." },
  { t: "Published with a tick", b: "A tick means a person checked it. If nobody has checked a passage yet, it shows an exclamation mark instead." },
];
/** Four steps, auto-advancing every 3.5 s until you click one. Right side shows what that step looks like. */
export default function StepsCard({ arabic, current, proposed }: { arabic: string; current: string; proposed: string }) {
  const [a, setA] = useState(0); const [auto, setAuto] = useState(true);
  useEffect(() => { if (!auto) return; const t = setInterval(() => setA((v) => (v + 1) % 4), 3500); return () => clearInterval(t); }, [auto]);
  const segs = diffWords(current, proposed);
  return (
    <div className="steps-card">
      <ol className="steps-list">
        {STEPS.map((s, k) => (
          <li key={s.t} className={k === a ? "active" : ""}>
            <button onClick={() => { setAuto(false); setA(k); }} aria-current={k === a ? "step" : undefined}>
              <span className="n">{k + 1}</span><span><b>{s.t}</b>{k === a ? <span className="muted small" style={{ display: "block", marginTop: 4 }}>{s.b}</span> : null}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="steps-detail float-in" key={a} role="status" aria-live="polite">
        {a === 0 ? (<><span className="tag">Original · never changed by AI</span><p lang="ar" dir="rtl" style={{ fontFamily: "var(--font-ar)", fontSize: 26, lineHeight: 2, margin: 0 }}>{arabic}</p><p className="small muted">Tafsir Ibn Kathir · Quran.com</p></>) : null}
        {a === 1 ? (<><span className="tag">Hausa draft, made by AI</span><p style={{ fontFamily: "var(--font-read)", fontSize: 19, lineHeight: 1.7 }}>{current}</p><p className="small muted" style={{ marginBottom: 0 }}><b style={{ color: "var(--unreviewed)" }}>!</b> Not reviewed yet · example wording in English</p></>) : null}
        {a === 2 ? (<><span className="tag">A reviewer&apos;s fix</span><p style={{ fontFamily: "var(--font-read)", fontSize: 19, lineHeight: 1.7 }}>{segs.map((s, i) => s.op === "same" ? <span key={i}>{s.text} </span> : s.op === "add" ? <span key={i} className="diff-add">{s.text} </span> : s.op === "remove" ? <span key={i} className="diff-rem">{s.text} </span> : <span key={i}><span className="diff-rem">{s.was}</span> <span className="diff-chg">{s.text}</span> </span>)}</p><p className="small muted"><span className="diff-add">Added</span> · <span className="diff-rem">Removed</span> · <span className="diff-chg">Changed</span></p></>) : null}
        {a === 3 ? (<><span className="tag" style={{ background: "var(--primary)", color: "var(--text-inverse)" }}>✓ Reviewed</span><p style={{ fontFamily: "var(--font-read)", fontSize: 19, lineHeight: 1.7 }}>{proposed}</p><p className="small muted" style={{ marginBottom: 0 }}>Checked line by line by a Hausa reviewer</p></>) : null}
      </div>
    </div>
  );
}
