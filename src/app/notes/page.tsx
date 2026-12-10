import Shell from "@/components/Shell";
import NotesList from "@/components/NotesList";
import { requireUser } from "@/lib/session";
export const metadata = { title: "My notes" };
export default async function Notes() {
  const user = await requireUser("my-notes", "/notes");
  return (
    <Shell current="notes">
      <div className="narrow" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Kept on this device</p>
        <h1>My notes</h1>
        <NotesList sub={user.sub} />
      </div>
    </Shell>
  );
}
