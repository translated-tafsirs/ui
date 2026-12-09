import Link from "next/link"
import { sampleChanges, statusMeta } from "@/lib/changes-data"

// S9: Changes list (demo mode, D55). One combined "Change" object (D71), not
// separate issues/PRs. Status is shape-coded as well as coloured — never colour alone.
export default function ChangesList() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="border-b border-border px-4 lg:px-6 py-3 flex flex-wrap items-center gap-3">
        <h1 className="tafsir font-semibold text-sm">Changes</h1>
        <span className="text-xs border border-[var(--ochre-fill)] text-[var(--ochre-text)] px-2 py-0.5 rounded-sm font-mono uppercase tracking-wide">
          Demo: viewing as Reviewer
        </span>
        <div className="ms-auto flex gap-2 text-xs">
          <select className="h-8 border border-input bg-card px-2 rounded-[var(--radius)]" defaultValue="zh">
            <option value="zh">中文</option>
            <option value="all">All languages</option>
          </select>
          <select className="h-8 border border-input bg-card px-2 rounded-[var(--radius)]" defaultValue="open">
            <option value="open">Open + In review</option>
            <option value="all">All statuses</option>
          </select>
        </div>
      </header>

      {/* Laptop: table */}
      <div className="hidden lg:block flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground border-b border-border">
              <th className="text-start font-semibold px-4 py-2">Status</th>
              <th className="text-start font-semibold px-2 py-2">Ref</th>
              <th className="text-start font-semibold px-2 py-2">Summary</th>
              <th className="text-start font-semibold px-2 py-2">Tags</th>
              <th className="text-start font-semibold px-4 py-2">Age</th>
            </tr>
          </thead>
          <tbody>
            {sampleChanges.map((c) => (
              <tr key={c.id} className="border-b border-border hover:bg-card">
                <td className="px-4 py-2.5">
                  <Link href={`/reviewer/${c.id}`} className="flex items-center gap-1.5">
                    <span aria-hidden>{statusMeta[c.status].symbol}</span>
                    {statusMeta[c.status].label}
                  </Link>
                </td>
                <td className="px-2 py-2.5 font-mono text-xs">
                  <Link href={`/reviewer/${c.id}`}>{c.ref}</Link>
                </td>
                <td className="px-2 py-2.5">
                  <Link href={`/reviewer/${c.id}`}>{c.summary}</Link>
                </td>
                <td className="px-2 py-2.5 text-xs text-muted-foreground">
                  {c.tags.join(" · ") || "—"}
                </td>
                <td className="px-4 py-2.5 text-xs text-muted-foreground">{c.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: cards */}
      <ul className="lg:hidden flex-1 overflow-auto divide-y divide-border">
        {sampleChanges.map((c) => (
          <li key={c.id}>
            <Link href={`/reviewer/${c.id}`} className="flex flex-col gap-1 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm">
                  <span aria-hidden>{statusMeta[c.status].symbol}</span>
                  {statusMeta[c.status].label} · {c.ref}
                </span>
                <span className="text-xs text-muted-foreground">{c.age}</span>
              </div>
              <span className="text-sm">{c.summary}</span>
              <span className="text-xs text-muted-foreground">{c.tags.join(" · ") || "—"}</span>
            </Link>
          </li>
        ))}
      </ul>

      <footer className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
        Showing Changes for 中文 · Open and In review
      </footer>
    </main>
  )
}
