import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { SURAHS, passageTitle } from "@/data/surahs";
import { getPassage } from "@/lib/passage";
import { readHref } from "@/lib/urls";
export const metadata = { title: "Surah" };
export default async function Surah({ params }: { params: Promise<{ id: string }> }) {
  const s = SURAHS[Number((await params).id)];
  if (!s) notFound();
  const cards = await Promise.all(s.passages.map(async (p) => ({ p, d: await getPassage(p, "en") })));
  return (
    <Shell current="read">
      <div className="wrap" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Surah {s.id} · {s.place}</p>
        <h1>{s.name} · {s.meaning}</h1>
        <p className="muted">{s.ayahs} ayahs in {s.passages.length} passages. Each passage is one stretch of commentary.</p>
        <div className="grid3" style={{ marginTop: 24 }}>
          {cards.map(({ p, d }) => (
            <article className="card" key={p.from}>
              <h2 style={{ fontSize: 20 }}>{passageTitle(p)}</h2>
              <p className="ayah-ar" lang="ar" dir="rtl" style={{ fontSize: 26 }}>{d.ayahs[0]?.arabic}</p>
              <p className="muted small">{d.ayahs[0]?.translation}</p>
              <Link href={readHref(p, "en")} className="btn btn-primary">Read this passage</Link>
            </article>
          ))}
        </div>
        <p className="muted small" style={{ marginTop: 24 }}>Only Al-Fatihah is in this prototype. Other surahs load from the Quran Foundation API once passages are grouped (docs/QF-API-WIRING.md).</p>
      </div>
    </Shell>
  );
}
