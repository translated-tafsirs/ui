import Link from "next/link";
import { TRUST } from "@/lib/trust-copy";
/** Dark green footer on every page, as in Figma "Footer v5". */
export default function Footer() {
  return (
    <footer className="footer">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/arches-footer.svg" alt="" className="arch-orn" />
      <div className="wrap" style={{ position: "relative" }}>
        <div className="cols">
          <div><h2>Translated Tafsirs</h2><p className="muted small" style={{ maxWidth: 360 }}>Classical tafsir in languages that have none yet. Translated from the scholar&apos;s Arabic by AI, with a named person who speaks the language checking it.</p></div>
          <div><h2>Read</h2><Link href="/read">Start reading</Link><Link href="/surah/1">Al-Fatihah</Link><Link href="/notes">My notes</Link></div>
          <div><h2>Trust</h2><Link href="/about#how">How checking works</Link><Link href="/about#sources">Sources</Link><Link href="/suggest-fix">Suggest a fix</Link></div>
          <div><h2>Help</h2><Link href="/about">About the project</Link><Link href="/reviewer">Become a reviewer</Link></div>
        </div>
        <div className="credit">
          <p className="muted small">{TRUST.attribution}</p>
          <p className="muted small">Built by Hammad Akhtar, Mohammad Nael and Sifat Miah for LaunchGood&apos;s BuildGood 2026.</p>
        </div>
      </div>
    </footer>
  );
}
