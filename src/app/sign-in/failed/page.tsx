import Link from "next/link";
import SignInFrame from "@/components/SignInFrame";
import { DEMO_MODE } from "@/lib/session";
import DemoShortcut from "@/components/DemoShortcut";
export const metadata = { title: "Sign-in didn't finish" };
export default async function Failed({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  const reason = (await searchParams).reason;
  const text = reason === "not-configured"
    ? "Quran ID isn't set up on this copy of the site yet. The Quran Foundation client ID and secret are missing."
    : "You may have cancelled on Quran.com, or it took too long. Nothing was lost.";
  return (
    <SignInFrame>
      <h1 style={{ fontSize: 30 }}>Sign-in didn&apos;t finish</h1>
      <p className="muted">{text}</p>
      <div className="row" style={{ justifyContent: "center" }}>
        <Link href="/sign-in?gate=generic&next=/read" className="btn btn-primary">Try again</Link>
        <Link href="/read" className="btn">Back to reading</Link>
      </div>
      {DEMO_MODE ? <DemoShortcut next="/read" /> : null}
    </SignInFrame>
  );
}
