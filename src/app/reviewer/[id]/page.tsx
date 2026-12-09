import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { sampleChanges, statusMeta } from "@/lib/changes-data"

// S10: Change detail. Role-gated actions shown together here for the demo (D55),
// so judges can see both a Reviewer's and a Maintainer's view without signing in.
export default function ChangeDetail({ params }: { params: { id: string } }) {
  const change = sampleChanges.find((c) => c.id === params.id)
  if (!change) notFound()

  return (
    <main className="flex-1 flex flex-col">
      <header className="border-b border-border px-4 lg:px-6 py-3 flex flex-wrap items-center gap-3">
        <Link href="/reviewer" aria-label="Back to Changes" className="shrink-0">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="tafsir font-semibold text-sm">
          #{change.ref} {change.summary} ({change.language})
        </h1>
        <Badge variant="neutral" className="ms-auto">
          {statusMeta[change.status].symbol} {statusMeta[change.status].label}
        </Badge>
        {change.tags.map((t) => (
          <Badge key={t} variant="neutral">{t}</Badge>
        ))}
      </header>

      <div className="flex-1 px-4 lg:px-6 py-5 max-w-4xl mx-auto w-full space-y-6">
        <div className="grid lg:grid-cols-3 gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">ORIGINAL ARABIC</p>
            <div className="border border-border rounded-[var(--radius)] p-3 bg-card" dir="rtl" lang="ar">
              <div className="h-4 bg-[var(--rule)] rounded-sm" style={{ width: "80%" }} />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">
              CURRENT ({change.language})
            </p>
            <p className="text-sm border border-border rounded-[var(--radius)] p-3 bg-card">{change.current}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-muted-foreground mb-1.5">PROPOSED</p>
            {change.proposed ? (
              <p className="text-sm border border-border rounded-[var(--radius)] p-3 bg-card">{change.proposed}</p>
            ) : (
              <div className="text-sm border border-dashed border-input rounded-[var(--radius)] p-3 text-muted-foreground">
                No fix proposed yet —{" "}
                <span className="text-[var(--ochre-text)] underline underline-offset-2">Propose a fix</span>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border pt-4 text-sm">
          <p><span className="font-semibold">Reason: </span>{change.reason}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Raised by {change.author}, {change.age} ago · Tag: {change.tags[0] ?? "—"}
          </p>
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground mb-2">
            COMMENTS ({change.comments.length})
          </p>
          <ul className="space-y-2 mb-3">
            {change.comments.map((c, i) => (
              <li key={i} className="text-sm">
                <span className="text-muted-foreground">[{c.role}]</span> {c.text}
              </li>
            ))}
            {change.comments.length === 0 && (
              <li className="text-sm text-muted-foreground">No comments yet.</li>
            )}
          </ul>
          <input
            className="w-full h-10 border border-input bg-card px-3 rounded-[var(--radius)] text-sm"
            placeholder="Add a comment"
          />
        </div>
      </div>

      <footer className="border-t border-border px-4 lg:px-6 py-3 flex flex-wrap gap-2 sticky bottom-0 bg-background">
        <span className="text-xs text-muted-foreground self-center me-2">Reviewer:</span>
        <Button variant="outline" size="sm">Request changes</Button>
        <Button size="sm">Approve</Button>
        <span className="text-xs text-muted-foreground self-center ms-4 me-2">Maintainer:</span>
        <Button size="sm">Merge</Button>
        <Button variant="outline" size="sm">Close</Button>
      </footer>
    </main>
  )
}
