import Link from "next/link";
import type { Metadata } from "next";
import SignInFrame from "@/components/SignInFrame";
import QuranIdButton from "@/components/QuranIdButton";
import { GATES, isGate, safeNext } from "@/lib/gates";
export const metadata: Metadata = { title: "Sign in" };

export default async function SignIn({ searchParams }: { searchParams: Promise<{ gate?: string; next?: string }> }) {
  const sp = await searchParams;
  const gate = isGate(sp.gate) ? sp.gate : "generic";
  const next = safeNext(sp.next);
  const g = GATES[gate];
  return (
    <SignInFrame>
      <h1 style={{ fontSize: 30 }}>{g.title}</h1>
      <p className="muted">{g.body}</p>
      <p><QuranIdButton href={`/sign-in/redirect?next=${encodeURIComponent(next)}`} /></p>
      <p className="small muted">After signing in you come back to {g.returnLabel}.</p>
      <Link href="/read" className="btn" style={{ border: 0, background: "none" }}>Back to reading</Link>
    </SignInFrame>
  );
}
