"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Globe, HelpCircle } from "lucide-react"
import { Arches } from "./emblem"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Top nav (D119): emblem and name, three primary links with an active underline, language, help, reviewer entry.
const links = [
  { href: "/", label: "Read", match: (p: string) => p === "/" || p.startsWith("/surah") || p.startsWith("/read") || p.startsWith("/suggest") },
  { href: "/notes", label: "My notes", match: (p: string) => p.startsWith("/notes") },
  { href: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
]

export function TopNav() {
  const path = usePathname()
  const reviewerArea = path.startsWith("/reviewer")
  return (
    <header className="relative z-20 border-b border-border bg-background/95 backdrop-blur-sm">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1344px] items-end gap-6 px-5 lg:gap-10 lg:px-12">
        <Link href="/" className="flex items-center gap-3 self-center">
          <Arches className="h-7 w-6" strokeWidth={3} /><span className="t-heading">Translated Tafsirs</span>
        </Link>
        <ul className="hidden flex-1 gap-7 md:flex">
          {links.map((l) => {
            const on = !reviewerArea && l.match(path)
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={on ? "page" : undefined} className={cn("block border-b-2 pb-[18px] pt-6 t-body-strong transition-colors duration-150", on ? "border-ochre-fill text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>{l.label}</Link>
              </li>
            )
          })}
          {reviewerArea && <li><span className="block border-b-2 border-ochre-fill pb-[18px] pt-6 t-body-strong">Changes</span></li>}
        </ul>
        <div className="ms-auto flex items-center gap-3 self-center md:ms-0">
          <span className="hidden items-center gap-2 rounded-full border border-border px-3.5 py-2 t-body-strong sm:inline-flex"><Globe size={18} strokeWidth={1.75} />English</span>
          <Link href="/about" aria-label="Help" className="inline-flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"><HelpCircle size={18} strokeWidth={1.75} /></Link>
          <Button asChild variant="secondary" className="hidden sm:inline-flex"><Link href={reviewerArea ? "/reviewer" : "/become-a-reviewer"}>{reviewerArea ? "Changes" : "Become a reviewer"}</Link></Button>
        </div>
      </nav>
    </header>
  )
}
