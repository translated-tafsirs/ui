import { go } from "@/lib/redirect";
import { clearSession, readStoredSession } from "@/lib/session";
import { revoke } from "@/lib/qf/auth";
export async function POST() {
  const s = await readStoredSession();
  if (s?.refreshToken) await revoke(s.refreshToken);
  await clearSession();
  return go("/signed-out");
}
