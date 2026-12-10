import Link from "next/link";
import Shell from "@/components/Shell";
import StatusBadge from "@/components/StatusBadge";
import { requireRole } from "@/lib/session";
import { CHANGES } from "@/lib/changes";
export const metadata = { title: "Review queue" };
const TABS = ["all", "open", "approved", "merged", "disputed"] as const;
export default async function Queue({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  await requireRole("reviewer", "/review");
  const s = (await searchParams).s ?? "all";
  const rows = CHANGES.filter((c) => s === "all" || c.status === s);
  return (
    <Shell current="review">
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="row between"><div><p className="eyebrow">Reviewers</p><h1>Review queue</h1></div><Link href="/review/raise" className="btn">Raise a change</Link></div>
        <nav className="tabs" aria-label="Filter by status">{TABS.map((t) => <Link key={t} href={`/review?s=${t}`} className="chip" aria-current={s === t ? "true" : undefined}>{t[0]!.toUpperCase() + t.slice(1)}</Link>)}</nav>
        {rows.map((c) => (
          <Link key={c.id} href={`/review/${c.id}`} className="list-row">
            <span><b>{c.title}</b><br /><span className="muted small">{c.kind === "flag" ? "Flag" : "Fix"} · {c.scholar} · {c.lang} · {c.passage} · by {c.suggestedBy}, {c.suggestedOn}</span></span>
            <StatusBadge status={c.status} />
          </Link>
        ))}
        {!rows.length ? <p className="muted">Nothing here. Changes appear when a reader suggests a fix or a reviewer raises a flag.</p> : null}
        <p className="muted small" style={{ marginTop: 24 }}>Demo data until server-backend exists (docs/BACKEND-CONTRACT.md).</p>
      </div>
    </Shell>
  );
}
