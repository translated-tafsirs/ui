import Link from "next/link";
import Shell from "@/components/Shell";
import { requireUser } from "@/lib/session";
export const metadata = { title: "Your suggestion was approved" };
export default async function Approved() {
  await requireUser("suggest-fix", "/suggestion/approved");
  return (<Shell><div className="narrow" style={{ paddingTop: 72 }}>
    <p className="eyebrow">Example of the approved state</p><h1>Your suggestion was approved</h1>
    <p className="muted">A Hausa reviewer checked it against the Arabic. The change is kept in the fix history of the passage.</p>
    <div className="row"><Link href="/read?lang=ha&p=1:2-4" className="btn btn-primary">Back to the passage</Link><Link href="/read" className="btn">Back to reading</Link></div>
  </div></Shell>);
}
