import Link from "next/link"
import { Arches } from "@/components/tafsir/emblem"
import { Button } from "@/components/ui/button"
// A4: You’re a reviewer.
export default function Done() {
  return (
    <main className="mx-auto flex max-w-[640px] flex-col items-center px-5 pb-28 pt-24 text-center">
      <Arches className="motion-rise h-20 w-16" strokeWidth={2.5} />
      <h1 className="t-display-l mt-6">You’re a reviewer</h1>
      <p className="t-body text-muted-foreground mt-3">Thank you. Your name will appear under the lines you approve. The queue below has suggestions waiting for a check.</p>
      <Button asChild className="mt-8"><Link href="/reviewer">Open the queue</Link></Button>
    </main>
  )
}
