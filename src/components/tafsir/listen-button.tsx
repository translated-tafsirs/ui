"use client"
import { Pause, Volume2 } from "lucide-react"
import * as React from "react"
import { cn } from "@/lib/utils"

// Listen (D115). Speaker icon plus the word, placed beside the text it reads. Playing shows pause, progress and time.
// Uses the browser's speech synthesis when it can; the prototype has no recorded audio.
export function ListenButton({ text, lang = "en", label = "Listen", className }: { text: string; lang?: string; label?: string; className?: string }) {
  const [playing, setPlaying] = React.useState(false)
  const [secs, setSecs] = React.useState(0)
  React.useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    const stop = setTimeout(() => setPlaying(false), Math.max(6000, text.length * 55))
    return () => { clearInterval(t); clearTimeout(stop) }
  }, [playing, text.length])
  const toggle = () => {
    if (playing) { try { speechSynthesis.cancel() } catch {} setPlaying(false); setSecs(0); return }
    try { const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.onend = () => { setPlaying(false); setSecs(0) }; speechSynthesis.cancel(); speechSynthesis.speak(u) } catch {}
    setSecs(0); setPlaying(true)
  }
  return (
    <button type="button" onClick={toggle} aria-pressed={playing} aria-label={playing ? "Pause" : `${label}`}
      className={cn("inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 t-body-strong transition-colors duration-200 hover:bg-secondary", playing && "bg-muted", className)}>
      {playing ? <Pause size={18} strokeWidth={1.75} /> : <Volume2 size={18} strokeWidth={1.75} />}
      <span>{playing ? "Pause" : label}</span>
      {playing && (<>
        <span className="relative h-[3px] w-16 overflow-hidden rounded-sm bg-border" aria-hidden><span className="absolute inset-y-0 left-0 bg-ochre-fill transition-[width] duration-1000 ease-linear" style={{ width: `${Math.min(100, secs * 8)}%` }} /></span>
        <span className="t-caption text-muted-foreground tabular-nums">0:{String(secs).padStart(2, "0")}</span>
      </>)}
    </button>
  )
}
