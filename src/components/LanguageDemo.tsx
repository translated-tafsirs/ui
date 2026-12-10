"use client";
import { useState } from "react";
export type DemoItem = { id: string; label: string; english: string; dir: "ltr" | "rtl"; htmlLang: string; translation: string; credit: string };
/** Landing demo (Figma "Live language demo"): chips and the ayah on the left, the commentary arriving on the right.
 *  Ayah text is the published translation, verbatim from Quran.com. Only the commentary is AI. */
export default function LanguageDemo({ arabic, items }: { arabic: string; items: DemoItem[] }) {
  const [i, setI] = useState(0); const [n, setN] = useState(0); const it = items[i]!;
  return (
    <div className="card demo">
      <div>
        <p className="eyebrow" style={{ marginBottom: 10 }}>Al-Fatihah · ayah 2</p>
        <div className="toolbar" role="group" aria-label="Pick a language">
          {items.map((x, k) => <button key={x.id} className="chip" aria-pressed={k === i} onClick={() => { setI(k); setN((v) => v + 1); }} lang={x.htmlLang}>{x.label}</button>)}
        </div>
        <div key={n} className="float-in" style={{ marginTop: 18 }}>
          <p className="arabic-line" lang="ar" dir="rtl" style={{ fontSize: 40 }}>{arabic}</p>
          <p dir={it.dir} lang={it.htmlLang} style={{ fontFamily: it.dir === "rtl" ? "var(--font-sd)" : "var(--font-read)", fontSize: 22, lineHeight: 1.6, margin: "8px 0" }}>{it.translation}</p>
          <p className="small muted" style={{ margin: 0 }}>Ayah translation: {it.credit} · Quran.com</p>
        </div>
      </div>
      <div className="col-r">
        <b>Ibn Kathir&apos;s commentary, in {it.english}</b>
        <p role="status" className="muted small" style={{ margin: "10px 0 14px" }}>● ● ●  Translating from the Arabic</p>
        <div className="skeleton" aria-hidden="true"><i /><i style={{ width: "88%" }} /><i style={{ width: "64%" }} /></div>
        <p className="small muted" style={{ marginTop: 16 }}>Ayahs inside the commentary will use published translations, never AI.</p>
      </div>
      <p className="small muted caption" style={{ margin: 0, textAlign: "center" }}>Ayah translations come from Quran.com. The commentary is the scholar&apos;s Arabic, translated by AI and then checked by a person. Layout shown here is an example.</p>
    </div>
  );
}
