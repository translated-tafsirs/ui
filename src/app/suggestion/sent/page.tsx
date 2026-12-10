import Link from "next/link";
import Shell from "@/components/Shell";
import { requireUser } from "@/lib/session";
export const metadata = { title: "Suggestion sent" };
export default async function Sent() {
  await requireUser("suggest-fix", "/suggestion/sent");
  return (<Shell><div className="narrow" style={{ paddingTop: 72 }}>
    <p className="eyebrow">Thank you</p><h1>Suggestion sent</h1>
    <p className="muted">A reviewer will check it against the Arabic. You can follow it here, and we&apos;ll mark it when it&apos;s approved or sent back.</p>
    <div className="row"><Link href="/suggestion/approved" className="btn btn-primary">View your suggestion</Link><Link href="/read?lang=ha&p=1:2-4" className="btn">Back to the passage</Link></div>
  </div></Shell>);
}
