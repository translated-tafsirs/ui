import { NextResponse } from "next/server";
import { qfConfigured, QF } from "@/lib/qf/config";
import { getAyahs, getTafsir } from "@/lib/qf/content";
/** Open /api/health/qf after setting the QF_* variables. It makes the three real Quran Foundation calls this app depends on and
 *  reports what came back, never any secret. This is the first live test: the sandbox this was written in could not reach the API. */
export const dynamic = "force-dynamic";
export async function GET() {
  if (!qfConfigured()) return NextResponse.json({ configured: false, hint: "Set QF_CLIENT_ID and QF_CLIENT_SECRET (see .env.example)." });
  const out: Record<string, unknown> = { configured: true, apiBase: QF.apiBase, authBase: QF.authBase };
  for (const [name, fn] of [
    ["ayahs_1_1_to_1_3_saheeh", () => getAyahs(1, 1, 3, 20)],
    ["tafsir_ibn_kathir_en_1_2", () => getTafsir(169, "1:2")],
    ["tafsir_ibn_kathir_ar_1_2", () => getTafsir(14, "1:2")],
  ] as const) {
    try { const r = await fn(); out[name] = Array.isArray(r) ? { ok: r.length > 0, count: r.length } : { ok: Boolean(r), chars: r?.html?.length ?? 0 }; }
    catch (e) { out[name] = { ok: false, error: e instanceof Error ? e.message : "failed" }; }
  }
  return NextResponse.json(out);
}
