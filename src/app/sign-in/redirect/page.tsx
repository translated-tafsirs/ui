import SignInFrame from "@/components/SignInFrame";
import TakingYou from "@/components/TakingYou";
import { safeNext } from "@/lib/gates";
import DemoShortcut from "@/components/DemoShortcut";
export const metadata = { title: "Signing in" };
export default async function Redirecting({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  return <SignInFrame><TakingYou next={next} /><DemoShortcut next={next} /></SignInFrame>;
}
