import Link from "next/link";
import SignInFrame from "@/components/SignInFrame";
export const metadata = { title: "Signed out" };
export default function SignedOut() {
  return (
    <SignInFrame>
      <h1 style={{ fontSize: 30 }}>You are signed out</h1>
      <p className="muted">You&apos;re signed out of Translated Tafsirs. You may still be signed in to Quran ID in this browser. Notes saved on this device stay here.</p>
      <div className="row" style={{ justifyContent: "center" }}>
        <Link href="/read" className="btn btn-primary">Keep reading</Link>
        <Link href="/sign-in?gate=generic&next=/read" className="btn">Sign in again</Link>
      </div>
    </SignInFrame>
  );
}
