import { go } from "@/lib/redirect";
import { qfConfigured } from "@/lib/qf/config";
import { startAuth } from "@/lib/qf/auth";
import { saveTx } from "@/lib/session";
import { safeNext } from "@/lib/gates";

/** Starts Quran ID sign-in: PKCE + state + nonce, then redirects the tab to Quran Foundation. */
export async function GET(req: Request) {
  const next = safeNext(new URL(req.url).searchParams.get("next"));
  if (!qfConfigured()) return go("/sign-in/failed?reason=not-configured");
  const { url, tx } = startAuth(next);
  await saveTx(tx);
  return Response.redirect(url, 302);
}
