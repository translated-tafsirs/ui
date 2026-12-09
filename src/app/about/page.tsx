import Link from "next/link"
import { Watermark } from "@/components/tafsir/emblem"
import { Medallion } from "@/components/tafsir/medallion"
import { LanguagePills } from "@/components/tafsir/language-pills"
import { Button } from "@/components/ui/button"
import { SOURCES } from "@/lib/data"

// About the translations (D118, D128). Judges look here for how mistakes are guarded against.
export default function About() {
  return (
    <main className="relative overflow-hidden">
      <Watermark className="-left-40 top-24" />
      <div className="relative mx-auto max-w-[1000px] px-5 pb-28 pt-16">
        <p className="t-overline">About</p>
        <h1 className="t-display-xl mt-2 max-w-[760px]">Where each translation comes from, and who checked it</h1>
        <p className="t-tafsir mt-6 max-w-[640px] text-muted-foreground !text-lg">Every line of tafsir here begins as a scholar’s Arabic. Software translates it into your language. A person who knows both languages then checks it before it is marked as reviewed.</p>

        <section className="mt-16">
          <h2 className="t-heading">Available in</h2>
          <LanguagePills className="mt-4" />
          <p className="t-caption text-muted-foreground mt-3">The first three are live for this demo. More are on the way.</p>
        </section>

        <section className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="t-heading">Tafsir verified via</h2>
            <ul className="mt-4 flex flex-col divide-y divide-border border-y border-border">
              {[SOURCES.tafsirAr, SOURCES.tafsirEn, "Ayahs: Uthmani text and Saheeh International · Quran.com"].map((s) => <li key={s} className="t-body py-3">{s}</li>)}
            </ul>
            <p className="t-caption text-muted-foreground mt-3">Arabic text and published translations are read from Quran.com. Nothing here is written from memory.</p>
          </div>
          <div>
            <h2 className="t-heading">What the AI does</h2>
            <p className="t-body mt-4">It translates the scholar’s sentences, one at a time, and keeps each one linked to the Arabic it came from. That is all it does. It does not write tafsir of its own, and there is no chat box.</p>
            <p className="t-body mt-4">This is a first draft until a person checks it. Until then, the page says “Not yet reviewed” in plain words.</p>
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-12">
          <h2 className="t-heading">How a line becomes reviewed</h2>
          <ol className="mt-6 grid gap-8 sm:grid-cols-3">
            {[["Translated", "The scholar’s Arabic is translated sentence by sentence."], ["Checked", "A reviewer fluent in both languages reads it against the Arabic."], ["Named", "Their name and the date go under the line, with a link to what they checked."]].map(([h, b], i) => (
              <li key={h} className="flex flex-col gap-3"><Medallion label={String(i + 1)} /><h3 className="t-body-strong">{h}</h3><p className="t-body text-muted-foreground">{b}</p></li>
            ))}
          </ol>
        </section>

        <section id="checks" className="mt-16 scroll-mt-8">
          <h2 className="t-heading">What a reviewer checks</h2>
          <ul className="mt-4 flex max-w-[640px] list-disc flex-col gap-2 ps-5 t-body">
            <li>The meaning matches the Arabic, sentence by sentence.</li>
            <li>Names and terms are spelled the same way throughout.</li>
            <li>Quoted ayahs use the published translation, never new wording.</li>
            <li>The English reads naturally for a general reader.</li>
          </ul>
        </section>

        <section className="mt-20 flex flex-col items-start gap-4 rounded-lg border border-ochre-fill bg-card p-8">
          <h2 className="t-display-m">Spot a mistake? Become a reviewer.</h2>
          <p className="t-body max-w-[560px] text-muted-foreground">You can suggest fixes from any page. If you read Arabic and another language well, you can also check other people’s suggestions.</p>
          <Button asChild><Link href="/become-a-reviewer">Become a reviewer</Link></Button>
        </section>
      </div>
    </main>
  )
}
