import Link from "next/link";
import Shell from "@/components/Shell";
import { requireRole } from "@/lib/session";
export const metadata = { title: "Raise a change" };
export default async function Raise() {
  await requireRole("reviewer", "/review/raise");
  return (
    <Shell current="review">
      <div className="narrow" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Step 1 of 2</p><h1>Raise a change</h1><p className="muted">What did you find in this passage?</p>
        <form action="/suggest-fix" method="get">
          <label className="option"><input type="radio" name="kind" value="fix" defaultChecked /><span><b>I know the fix</b><br /><span className="muted small">Write the better wording. A second reviewer checks it.</span></span></label>
          <label className="option"><input type="radio" name="kind" value="flag" /><span><b>Something is wrong, but I&apos;m not sure of the fix</b><br /><span className="muted small">Flag the line. Others can propose a fix.</span></span></label>
          <input type="hidden" name="lang" value="ha" /><input type="hidden" name="p" value="1:2-4" />
          <div className="row"><Link href="/review" className="btn">Back</Link><button className="btn btn-primary">Continue</button></div>
        </form>
      </div>
    </Shell>
  );
}
