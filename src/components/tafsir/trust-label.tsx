import Link from "next/link"
import { cn } from "@/lib/utils"

// Trust label (D104/D108): a 2px coloured rule, one plain line, how it was checked, a link. No icon, no slant, no box.
export function TrustLabel({ reviewedBy, reviewedOn, className }: { reviewedBy: string | null; reviewedOn?: string | null; className?: string }) {
  const ok = !!reviewedBy
  return (
    <div className={cn("border-s-2 ps-3", ok ? "border-reviewed" : "border-unreviewed", className)}>
      <p className={cn("t-body-strong", ok ? "text-reviewed" : "text-unreviewed")}>
        {ok ? `Reviewed by ${reviewedBy}${reviewedOn ? `, ${reviewedOn}` : ""}` : "Not yet reviewed"}
      </p>
      <p className="t-caption text-muted-foreground">
        {ok ? "Translated from Arabic by AI, then checked line by line by a person." : "Translated from Arabic by AI. No person has checked it yet."}
      </p>
      <Link href="/about#checks" className="t-caption text-forest underline underline-offset-2">What was checked</Link>
    </div>
  )
}
