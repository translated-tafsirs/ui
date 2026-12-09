import Link from "next/link"
import { Arches } from "./emblem"

// Footer (D119): dark ground, sources, the arches as a low-opacity watermark.
const cols = [
  { h: "Read", items: [["Al-Fatihah", "/surah"], ["All surahs", "/surah"], ["Languages", "/about#languages"]] },
  { h: "Trust", items: [["How passages are checked", "/about#checks"], ["Sources", "/about#sources"], ["Become a reviewer", "/become-a-reviewer"]] },
  { h: "Help", items: [["Help and questions", "/about"], ["Suggest a fix", "/suggest-fix"], ["Changes (reviewers)", "/reviewer"]] },
]
export function Footer() {
  return (
    <footer className="relative z-[1] mt-auto overflow-hidden bg-forest-deep text-primary-foreground">
      <Arches className="pointer-events-none absolute -bottom-10 right-8 hidden w-[320px] opacity-20 lg:block" />
      <div className="relative mx-auto max-w-[1344px] px-5 pb-10 pt-16 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[360px_repeat(3,1fr)]">
          <div>
            <p className="t-display-m">Translated Tafsirs</p>
            <p className="t-body mt-3 max-w-[340px] opacity-80">Classical tafsir in your own language, with the scholar’s Arabic beside every passage and a named person who checked it.</p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <p className="t-overline !text-primary-foreground mb-4">{c.h}</p>
              <ul className="space-y-3">{c.items.map(([l, h]) => <li key={l}><Link href={h} className="t-body opacity-80 hover:opacity-100">{l}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="t-caption mt-14 border-t border-white/15 pt-6 opacity-70">Arabic text, ayah translations and tafsir from Quran.com and QUL by Tarteel. Built for BuildGood 2026.</p>
      </div>
    </footer>
  )
}
