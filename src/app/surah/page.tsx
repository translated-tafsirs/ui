import Link from "next/link";
import Shell from "@/components/Shell";
import { SURAHS, SURAH_ORDER } from "@/data/surahs";
export const metadata = { title: "Surahs" };
export default function Surahs() {
  return (
    <Shell current="read">
      <div className="wrap" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Read</p><h1>Choose a surah</h1>
        <p className="muted">Six short surahs to start with, up to 30 ayahs each. Each opens as passages of one scholar&apos;s commentary.</p>
        <div className="grid3" style={{ marginTop: 24 }}>
          {SURAH_ORDER.map((id) => { const s = SURAHS[id]!; return (
            <Link key={id} href={`/surah/${id}`} className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <p className="eyebrow">Surah {s.id} · {s.place}</p><h2 style={{ fontSize: 22 }}>{s.name}</h2>
              <p className="muted" style={{ margin: 0 }}>{s.meaning} · {s.ayahs} ayahs · {s.passages.length} {s.passages.length === 1 ? "passage" : "passages"}</p>
            </Link>); })}
        </div>
      </div>
    </Shell>
  );
}
