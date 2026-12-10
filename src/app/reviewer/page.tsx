import Link from "next/link";
import Shell from "@/components/Shell";
import ReviewerWizard from "@/components/ReviewerWizard";
import { requireUser } from "@/lib/session";
import { hasRole } from "@/lib/roles";
export const metadata = { title: "Become a reviewer" };
export default async function Reviewer() {
  const u = await requireUser("become-reviewer", "/reviewer");
  return (
    <Shell current="reviewer">
      <div className="narrow" style={{ paddingTop: 40 }}>
        {hasRole(u.role, "reviewer") ? (
          <div className="card"><h1>You&apos;re already a reviewer</h1><p className="muted">Open the review queue to see changes waiting for you.</p><Link href="/review" className="btn btn-primary">Open the review queue</Link></div>
        ) : <ReviewerWizard sub={u.sub} name={u.name} />}
      </div>
    </Shell>
  );
}
