import Link from "next/link";
import Shell from "@/components/Shell";
export default function NotFound() {
  return (<Shell><div className="narrow" style={{ paddingTop: 72 }}><p className="eyebrow">404</p><h1>We can&apos;t find that page</h1><p className="muted">It may have moved. You can read everything without an account.</p><Link href="/read" className="btn btn-primary">Back to reading</Link></div></Shell>);
}
