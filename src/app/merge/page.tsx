import Link from "next/link";
import Shell from "@/components/Shell";
import StatusBadge from "@/components/StatusBadge";
import { requireRole } from "@/lib/session";
import { CHANGES } from "@/lib/changes";
export const metadata = { title: "Ready to merge" };
export default async function Merge() {
  await requireRole("maintainer", "/merge");
  const rows = CHANGES.filter((c) => c.status === "approved");
  return (
    <Shell current="merge">
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="row between"><div><p className="eyebrow">Maintainers</p><h1>Ready to merge</h1></div><Link href="/review/raise" className="btn">Raise a change</Link></div>
        <p className="muted">Approved by a reviewer. Merging puts the new wording on the reading page.</p>
        {rows.map((c) => <Link key={c.id} href={`/review/${c.id}`} className="list-row"><span><b>{c.title}</b><br /><span className="muted small">{c.lang} · {c.passage} · approved by {c.approvedBy}, {c.approvedAt}</span></span><StatusBadge status={c.status} /></Link>)}
        {!rows.length ? <p className="muted">Nothing is waiting to be merged.</p> : null}
      </div>
    </Shell>
  );
}
