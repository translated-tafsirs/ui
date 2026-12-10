import Link from "next/link";
import SignInFrame from "@/components/SignInFrame";
export const metadata = { title: "Session ended" };
export default function Expired() {
  return (
    <SignInFrame>
      <h1 style={{ fontSize: 30 }}>Your session has ended</h1>
      <p className="muted">Sign in again to keep syncing your notes. The notes saved on this device are still here.</p>
      <div className="row" style={{ justifyContent: "center" }}>
        <Link href="/sign-in?gate=generic&next=/read" className="btn btn-primary">Sign in again</Link>
        <Link href="/read" className="btn">Keep reading</Link>
      </div>
    </SignInFrame>
  );
}
