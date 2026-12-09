import Link from "next/link"
import { Watermark } from "@/components/tafsir/emblem"
import { Medallion } from "@/components/tafsir/medallion"
import { Button } from "@/components/ui/button"

// A1: Become a reviewer. Laptop only (D100, D110).
export default function BecomeReviewer() {
  return (
    <main className="relative overflow-hidden">
      <Watermark className="-right-24 top-10" />
      <div className="relative mx-auto max-w-[900px] px-5 pb-28 pt-16">
        <p className="t-overline">Reviewers</p>
        <h1 className="t-display-xl mt-2">Help check the translations</h1>
        <p className="t-body mt-5 max-w-[600px] text-muted-foreground">Reviewers read a translated passage next to the scholar’s Arabic and either approve it or suggest a better wording. Each review takes a few minutes.</p>
        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {[["Pick your languages", "Arabic and at least one other."], ["Do a short check", "Fix two sample errors so we know the review is careful."], ["Start reviewing", "Your name goes under every line you approve."]].map(([h, b], i) => (
            <li key={h} className="flex flex-col gap-3"><Medallion label={String(i + 1)} /><h2 className="t-body-strong">{h}</h2><p className="t-body text-muted-foreground">{b}</p></li>
          ))}
        </ol>
        <div className="mt-12 flex gap-4"><Button asChild><Link href="/become-a-reviewer/languages">Get started</Link></Button><Button asChild variant="ghost"><Link href="/about">How review works</Link></Button></div>
        <p className="t-caption text-muted-foreground mt-6">Reviewing is on laptop only. Reading and suggesting fixes works everywhere.</p>
      </div>
    </main>
  )
}
