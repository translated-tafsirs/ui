"use client"
import { useLocalState } from "@/hooks/use-local-state"
import type { ChangeStatus } from "@/components/ui/status"

// Demo data. The first two rows use the real Ibn Kathir 1:2 passage; the others are design placeholders.
export type Change = {
  id: string; ref: string; kind: "fix" | "flag"; summary: string; type: "Style" | "Meaning" | "Name or term" | "Other"
  by: string; age: string; status: ChangeStatus; proposed: string | null; reason: string
  approvedBy?: string; disputeReason?: string; sentBackReason?: string
  comments: { who: string; text: string }[]; placeholder?: boolean
}

export const SEED: Change[] = [
  { id: "c1", ref: "1:2", kind: "fix", summary: "Two stray commas in “linguistically means”", type: "Style", by: "S. Miah", age: "1d", status: "open",
    proposed: "Ar-Rabb is the owner who has full authority over his property. Ar-Rabb linguistically means the master or the one who has the authority to lead. All of these meanings are correct for Allah.",
    reason: "Style. Two commas break the sentence up.", comments: [{ who: "S. Miah", text: "The Arabic has no break here, so the commas only slow the English down." }] },
  { id: "c2", ref: "1:2", kind: "flag", summary: "Flag: “linguistically means” reads awkwardly", type: "Style", by: "M. Nael", age: "3h", status: "open",
    proposed: null, reason: "Unclear. The phrase reads awkwardly in English.", comments: [{ who: "M. Nael", text: "Agreed, it reads like a list. I’m not sure of the best wording yet." }] },
  { id: "c3", ref: "1:1", kind: "flag", summary: "Keep “Bismillah” spelled the same in every sentence", type: "Name or term", by: "L. Chen", age: "5h", status: "open", proposed: null, reason: "Name or term.", comments: [], placeholder: true },
  { id: "c4", ref: "1:1", kind: "flag", summary: "Is “part of an Ayah” clear for a general reader?", type: "Meaning", by: "A. Reviewer", age: "2d", status: "open", proposed: null, reason: "Meaning.", comments: [], placeholder: true },
]

export function useChanges() {
  const [changes, setChanges, ready] = useLocalState<Change[]>("tt-changes", SEED)
  const update = (id: string, patch: Partial<Change>) => setChanges((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  const add = (c: Change) => setChanges((cs) => [c, ...cs])
  const reset = () => setChanges(SEED)
  return { changes, update, add, reset, ready }
}

// After a merge the reading page shows the merged wording (ref -> text).
export function useOverrides() { return useLocalState<Record<string, { text: string; by: string; on: string }>>("tt-overrides", {}) }
export function useRole() { return useLocalState<"reader" | "reviewer" | "maintainer">("tt-role", "reviewer") }
