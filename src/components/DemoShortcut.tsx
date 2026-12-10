import { DEMO_MODE } from "@/lib/session";
import { DEMO_PERSONAS, type Role } from "@/lib/roles";
/** Testing shortcut for loading and failed sign-in pages. Only renders when NEXT_PUBLIC_DEMO_MODE=1, so the real build never shows it. */
export default function DemoShortcut({ next }: { next: string }) {
  if (!DEMO_MODE) return null;
  return (
    <form action="/api/demo-role" method="post" className="card flat" style={{ marginTop: 20, textAlign: "start", borderStyle: "dashed" }}>
      <p className="small muted" style={{ marginTop: 0 }}><b>Demo only.</b> Skip Quran ID and continue as:</p>
      <input type="hidden" name="next" value={next} />
      <div className="row">{(Object.keys(DEMO_PERSONAS) as Role[]).map((r) => <button key={r} name="role" value={r} className="chip">{r[0]!.toUpperCase() + r.slice(1)}</button>)}</div>
    </form>
  );
}
