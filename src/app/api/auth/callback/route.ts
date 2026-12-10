import { go } from "@/lib/redirect";
import { exchangeCode, verifyIdToken } from "@/lib/qf/auth";
import { saveSession, takeTx } from "@/lib/session";
import { safeNext } from "@/lib/gates";

/** Quran ID sends the person back here with ?code&state, or ?error=access_denied if they cancelled (shown quietly, nothing was lost). */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const tx = await takeTx();
  if (q.get("error")) return go("/sign-in/failed?reason=" + (q.get("error") === "access_denied" ? "cancelled" : "error"));
  const code = q.get("code");
  if (!tx || !code || q.get("state") !== tx.state) return go("/sign-in/failed?reason=expired");
  try {
    const tokens = await exchangeCode(code, tx.verifier);
    if (!tokens.id_token) throw new Error("no id_token");
    const claims = await verifyIdToken(tokens.id_token, tx.nonce);
    const name = [claims.first_name, claims.last_name].filter(Boolean).join(" ") || claims.email?.split("@")[0] || "Reader";
    await saveSession({ sub: claims.sub, name, email: claims.email, refreshToken: tokens.refresh_token });
    return go(safeNext(tx.next));
  } catch {
    return go("/sign-in/failed?reason=error");
  }
}
