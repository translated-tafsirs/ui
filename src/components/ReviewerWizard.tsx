"use client";
import Link from "next/link";
import { useState } from "react";
const LANGS = [["Hausa", "Hausa"], ["Sindhi", "سنڌي"], ["Swahili", "Kiswahili"], ["Chinese", "中文"], ["Japanese", "日本語"]] as const;
/** Become a reviewer, 3 steps. Applications are stored on this device in the prototype; with server-backend they POST /v1/reviewer-applications. */
export default function ReviewerWizard({ sub, name }: { sub: string; name: string }) {
  const [step, setStep] = useState(1); const [langs, setLangs] = useState<string[]>([]); const [arabic, setArabic] = useState<"yes" | "no">("yes"); const [pick, setPick] = useState<Record<string, string>>({}); const [showName, setShowName] = useState(false);
  const toggle = (l: string) => setLangs((x) => (x.includes(l) ? x.filter((y) => y !== l) : [...x, l]));
  function finish() { localStorage.setItem(`tt.reviewer.${sub}`, JSON.stringify({ langs, arabic, showName, at: new Date().toISOString() })); setStep(4); }
  if (step === 4) return (<div className="card float-in"><h1 style={{ fontSize: 32 }}>You&apos;re a {langs.join(" and ")} reviewer</h1><p className="muted">Open the review queue to see changes waiting for you. You can also check a passage from the reader.</p><div className="row"><Link href="/review" className="btn btn-primary">Open the review queue</Link><Link href="/read" className="btn">Back to reading</Link></div><p className="small muted">Prototype note: your reviewer role is saved on this device. Real roles come from the back end (TT_REVIEWER_SUBS until then).</p></div>);
  return (
    <div className="card">
      <p className="eyebrow">Step {step} of 3 · Signed in as {name} with Quran ID</p>
      {step === 1 ? (<>
        <h1 style={{ fontSize: 30 }}>Which languages can you review?</h1><p className="muted">Pick every language you read well. Next, there&apos;s a short check for each one.</p>
        <fieldset><legend className="sr-only">Languages</legend><div className="row">{LANGS.map(([en, nat]) => <label key={en} className="chip" aria-pressed={langs.includes(en)}><input type="checkbox" className="sr-only" checked={langs.includes(en)} onChange={() => toggle(en)} />{en} · {nat}</label>)}</div></fieldset>
        <fieldset><legend><b>Can you read the scholar&apos;s Arabic?</b></legend>
          <label className="option"><input type="radio" name="ar" checked={arabic === "yes"} onChange={() => setArabic("yes")} /><span><b>Yes</b><br /><span className="muted small">You can check meaning against Ibn Kathir&apos;s Arabic, and approve fixes to meaning.</span></span></label>
          <label className="option"><input type="radio" name="ar" checked={arabic === "no"} onChange={() => setArabic("no")} /><span><b>No</b><br /><span className="muted small">You&apos;ll review grammar, spelling and style. Meaning changes go to someone who reads Arabic.</span></span></label></fieldset>
        <button className="btn btn-primary" disabled={!langs.length} onClick={() => setStep(2)}>Continue</button>
      </>) : null}
      {step === 2 ? (<>
        <h1 style={{ fontSize: 30 }}>A short check</h1><p className="muted">One quick question for each language. Example wording in English so the layout can be judged; the real check uses the language itself.</p>
        {langs.map((l) => (<fieldset key={l}><legend><b>{l}</b> · which line reads better?</legend>
          {[["a", "Ar-Rabb is the owner who has full authority over his property."], ["b", "Ar-Rabb is the Master, the one who sets things right, with full authority over what He owns."]].map(([v, t]) => <label className="option" key={v}><input type="radio" name={l} checked={pick[l] === v} onChange={() => setPick({ ...pick, [l]: v! })} /><span>{t}</span></label>)}</fieldset>))}
        <div className="row"><button className="btn" onClick={() => setStep(1)}>Back</button><button className="btn btn-primary" disabled={langs.some((l) => !pick[l])} onClick={() => setStep(3)}>Continue</button></div>
      </>) : null}
      {step === 3 ? (<>
        <h1 style={{ fontSize: 30 }}>Check and confirm</h1><p className="muted">This is what you&apos;re signing up for.</p>
        <dl><dt><b>Languages</b></dt><dd>{langs.join(", ")}</dd><dt><b>Reads Arabic</b></dt><dd>{arabic === "yes" ? "Yes. You'll compare each line with the scholar's Arabic." : "No. You'll review grammar, spelling and style."}</dd><dt><b>Account</b></dt><dd>Signed in as {name} with Quran ID</dd></dl>
        <p><b>When you review, you agree to</b></p><ul><li>Check each line against the scholar&apos;s Arabic or the draft&apos;s context.</li><li>Never treat AI text as a ruling. It only helps people read.</li><li>Leave a reason when you send a passage back.</li></ul>
        <label className="option"><input type="checkbox" checked={showName} onChange={(e) => setShowName(e.target.checked)} /><span><b>Show my first name on passages I&apos;ve checked</b><br /><span className="muted small">Off by default. Passages say “checked by a Hausa reviewer” either way.</span></span></label>
        <div className="row"><button className="btn" onClick={() => setStep(2)}>Back</button><button className="btn btn-primary" onClick={finish}>Become a reviewer</button></div>
      </>) : null}
    </div>
  );
}
