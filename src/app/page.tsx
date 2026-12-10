import Link from "next/link";
import Shell from "@/components/Shell";
import LanguageDemo, { type DemoItem } from "@/components/LanguageDemo";
import StepsCard from "@/components/StepsCard";
import { getPassage } from "@/lib/passage";
import { CAROUSEL, LANGUAGES, type Lang } from "@/lib/languages";
import { TRUST } from "@/lib/trust-copy";

const DEMO: Lang[] = ["ha", "sd", "sw", "zh", "ja"];
export default async function Landing() {
  const range = { surah: 1, from: 2, to: 2 };
  const ds = await Promise.all(DEMO.map((l) => getPassage(range, l)));
  const items: DemoItem[] = ds.map((d, k) => { const L = LANGUAGES[DEMO[k]!]; return { id: L.id, label: L.label, english: L.english, dir: L.dir, htmlLang: L.htmlLang, translation: d.ayahs[0]?.translation ?? "", credit: L.translationName }; });
  const en = await getPassage(range, "en");
  const current = (en.tafsir.text ?? "").split(". ")[0]!.replace(/\.?$/, "."); const arabicTafsir = en.tafsir.arabic ?? "";
  const proposed = "Ar-Rabb is the Master, the one who sets things right, with full authority over what He owns.";
  const strip = [...CAROUSEL, ...CAROUSEL];
  return (
    <Shell>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/arches-hero.svg" alt="" className="hero-arches" />
        <div className="wrap">
          <h1>Read the scholars in your own language.</h1>
          <div className="row"><Link href="/read?lang=ha&p=1:2-4" className="btn btn-primary">Start reading Al-Fatihah</Link><Link href="/about#how" className="btn">See how checking works</Link></div>
          <p className="muted small" style={{ marginTop: 22 }}>Free to read. Sign in only to keep notes and suggest fixes.</p>
        </div>
      </section>

      <section className="section demo-sec">
        <p className="eyebrow">See it work</p><h2>Pick a language. Watch a passage arrive.</h2>
        <LanguageDemo arabic={ds[0]!.ayahs[0]?.arabic ?? ""} items={items} />
      </section>

      <section className="section how">
        <p className="eyebrow">How a passage reaches you</p><h2>From the scholar&apos;s Arabic to your language, with a person in the middle.</h2>
        <StepsCard arabic={arabicTafsir} current={current} proposed={proposed} />
      </section>

      <section className="section trust-sec">
        <p className="eyebrow">What AI does, and what it never touches</p>
        <h2>The scholar&apos;s words stay exactly as published. AI only helps you read them.</h2>
        <div className="trust-cols">
          <div className="card"><h3>{TRUST.neverChanged.title}</h3><p className="eyebrow">{TRUST.neverChanged.sub}</p><ul>{TRUST.neverChanged.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="card tint"><h3>{TRUST.translatedByAi.title}</h3><p className="eyebrow">{TRUST.translatedByAi.sub}</p><ul>{TRUST.translatedByAi.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <p className="muted small">Quran data provided by Quran Foundation. The AI translation sits beside the original and never replaces it.</p>
      </section>

      <section className="section langs">
        <p className="eyebrow">Languages</p>
        <div className="carousel" tabIndex={0} aria-label="Languages that have no tafsir on Quran.com yet"><div className="carousel-track">{strip.map((c, k) => <span className="item" key={k} aria-hidden={k >= CAROUSEL.length}>{c.native}<small>{c.english}</small></span>)}</div></div>
        <p className="muted small" style={{ marginTop: 12 }}>More languages coming soon.</p>
      </section>

      <section className="section take"><div className="wrap">
        <div><h2>Speak one of these languages? Help check a passage.</h2><p className="muted">Reviewers read the AI draft beside the Arabic and fix what&apos;s wrong. You don&apos;t need to read Arabic to fix grammar and style.</p><Link href="/reviewer" className="btn btn-primary">Become a reviewer</Link></div>
        <div className="card"><p className="eyebrow">Suggested fix · Hausa · Al-Fatihah 1:2</p><p className="small muted" style={{ margin: 0 }}>Current</p><div className="box"><span className="diff-rem">the owner who has authority</span></div><p className="small muted" style={{ margin: 0 }}>Suggested</p><div className="box"><span className="diff-add">the Master, who sets things right</span></div><p className="small muted" style={{ margin: 0 }}>A reviewer checks every suggestion before it changes the passage. Example wording for illustration only.</p></div>
      </div></section>
    </Shell>
  );
}
