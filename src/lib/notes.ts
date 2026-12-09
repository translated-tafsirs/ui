"use client"
import { useLocalState } from "@/hooks/use-local-state"
export type Note = { id: string; ref: string; quote: string; text: string; date: string }
const SEED: Note[] = [
  { id: "n1", ref: "Al-Fatihah 1:2", quote: "Ar-Rabb is the owner who has full authority over his property.", text: "Owner, master, the one with authority to lead. Look up the other meanings.", date: "9 Dec" },
]
export function useNotes() {
  const [notes, setNotes, ready] = useLocalState<Note[]>("tt-notes", SEED)
  const add = (n: Omit<Note, "id" | "date">) => setNotes((ns) => [{ ...n, id: "n" + Date.now(), date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" }) }, ...ns])
  return { notes, add, ready }
}
