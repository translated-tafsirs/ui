"use client";
import Link from "next/link";
import { useRef, useState } from "react";
/** Listening bar. Audio comes from the Quran Foundation audio URL when live data is on; with sample data there is no file, and we say so. */
export default function Player({ src, title, closeHref }: { src?: string; title: string; closeHref: string }) {
  const ref = useRef<HTMLAudioElement>(null); const [playing, setPlaying] = useState(false);
  return (
    <div className="player" role="region" aria-label="Audio player">
      <button className="btn" onClick={() => { const a = ref.current; if (!a) return; if (a.paused) { void a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); } }} disabled={!src}>{playing ? "Pause" : "Play"}</button>
      <span style={{ marginInlineEnd: "auto" }}>{src ? `Listening · ${title}` : `${title} · audio loads from Quran Foundation when it is connected`}</span>
      {src ? <audio ref={ref} src={src} onEnded={() => setPlaying(false)} /> : null}
      <Link href={closeHref} className="btn">Close player</Link>
    </div>
  );
}
