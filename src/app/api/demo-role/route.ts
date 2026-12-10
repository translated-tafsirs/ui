import { cookies } from "next/headers";
import { go } from "@/lib/redirect";
import { DEMO_COOKIE, DEMO_MODE, demoCookieOpts } from "@/lib/session";
import { DEMO_PERSONAS } from "@/lib/roles";
import { safeNext } from "@/lib/gates";
/** Judges can switch role without signing in. Only works when NEXT_PUBLIC_DEMO_MODE=1. Demo users never touch Quran Foundation. */
export async function POST(req: Request) {
  if (!DEMO_MODE) return new Response("Demo mode is off", { status: 404 });
  const fd = await req.formData(); const role = String(fd.get("role") ?? ""); const next = safeNext(String(fd.get("next") ?? ""), "/read");
  if (role in DEMO_PERSONAS) (await cookies()).set(DEMO_COOKIE, role, demoCookieOpts);
  return go(next);
}
