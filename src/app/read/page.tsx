import { ArrowLeft } from "lucide-react"
import { TextAction } from "@/components/ui/text-action"
import { ReadView } from "./read-view"

// Read and reflect (D115), per the whiteboard: ayah, translation, Tafsir divider, translated tafsir beside the Arabic,
// Suggest a fix under it, then Previous / Add a note / Next.
export default function ReadPage() {
  return (
    <main className="mx-auto grid w-full max-w-[1200px] gap-16 px-5 pb-28 pt-14 lg:grid-cols-[200px_1fr]">
      <aside className="hidden lg:block">
        <TextAction href="/surah" icon={<ArrowLeft size={18} strokeWidth={1.75} />}>All of Al-Fatihah</TextAction>
        <p className="t-overline mb-2 mt-8">Ayahs</p>
        <ul className="flex flex-col">
          {["1:1", "1:2", "1:3", "1:4", "1:5", "1:6", "1:7"].map((r) => {
            const on = r === "1:1" || r === "1:2"
            return <li key={r}><a href={on ? `#ayah-${r.replace(":", "-")}` : "/surah"} className={`block border-s-2 px-3 py-2 ${on ? "border-ochre-fill bg-card t-body-strong" : "border-transparent t-body text-muted-foreground"}`}>Ayah {r.split(":")[1]}</a></li>
          })}
        </ul>
      </aside>
      <ReadView />
    </main>
  )
}
