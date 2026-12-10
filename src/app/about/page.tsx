import Link from "next/link";
import Shell from "@/components/Shell";
import { TRUST } from "@/lib/trust-copy";
export const metadata = { title: "About" };
export default function About() {
  return (
    <Shell current="about">
      <div className="wrap" style={{ paddingTop: 56 }}>
        <h1 style={{ maxWidth: "20ch" }}>Tafsir for the languages that don&apos;t have it.</h1>
        <p className="lead muted" style={{ fontSize: 20, maxWidth: "56ch" }}>Quran.com gives tafsir in 6 languages. We translate classical tafsir into more, and people who speak each language check it.</p>
        <div className="grid3" style={{ marginTop: 32 }}>
          {[["67", "languages with a Quran translation on Quran.com"], ["6", "of them also have tafsir there"], ["5", "new languages we're starting with"]].map(([n, t]) => <div className="card" key={n}><p style={{ fontFamily: "var(--font-read)", fontSize: 48, margin: 0 }}>{n}</p><p className="muted" style={{ margin: 0 }}>{t}</p></div>)}
        </div>
        <section className="section" id="video"><h2>See it in 40 seconds</h2>
          <div className="card" style={{ background: "var(--inverse)", color: "var(--text-inverse)" }}><p style={{ margin: 0 }}>Screen recording goes here: switching a passage into Hausa, turning on the Arabic, and suggesting a fix. Captions on. Doesn&apos;t autoplay.</p><p className="small" style={{ opacity: .7, marginBottom: 0 }}>Video not recorded yet. Add a captioned MP4 at public/demo.mp4 and an element here.</p></div></section>
        <section className="section" id="sources" style={{ paddingTop: 0 }}><h2>Where the words come from</h2>
          <div className="grid3">
            <div className="card"><h3>Ayahs and their translations</h3><p className="muted">Published translations from Quran.com, through the Quran Foundation API. Never changed by AI.</p></div>
            <div className="card"><h3>The scholar&apos;s Arabic</h3><p className="muted">Tafsir Ibn Kathir in Arabic, from Quran.com. Shown exactly as published.</p></div>
            <div className="card"><h3>Tafsir in your language</h3><p className="muted">Translated from that Arabic by AI and shown beside the original. A person who speaks the language then checks it, and each passage says whether they have.</p></div>
          </div></section>
        <section id="how" className="section" style={{ paddingTop: 0 }}><h2>How checking works</h2>
          <div className="grid2">{[TRUST.neverChanged, TRUST.translatedByAi].map((b) => <div key={b.title} className="card"><h3>{b.title}</h3><p className="eyebrow">{b.sub}</p><ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
          <p style={{ marginTop: 20 }}><Link href="/reviewer" className="btn btn-primary">Become a reviewer</Link></p></section>
      </div>
    </Shell>
  );
}
