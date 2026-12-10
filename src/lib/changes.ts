import "server-only";
import fixtures from "@/data/fixtures.generated.json";

/** Change = one object for a flag or a fix (D71). Status vocabulary matches the Figma status label: open, approved, merged, disputed.
 *  Demo data until server-backend exists. See docs/BACKEND-CONTRACT.md for the endpoints we expect. */
export type ChangeStatus2 = "open" | "approved" | "merged" | "disputed";
export type Comment = { by: string; role?: string; at: string; text: string };
export type Change = {
  id: string; title: string; kind: "fix" | "flag"; status: ChangeStatus2;
  scholar: string; lang: string; passage: string; suggestedBy: string; suggestedOn: string;
  current: string; proposed: string | null; arabic: string;
  comments: Comment[]; approvedBy?: string; approvedAt?: string; mergedBy?: string;
};
const FX = fixtures as unknown as { tafsir: Record<string, string> };
const current = FX.tafsir["1:2:en"]!;
const arabic = FX.tafsir["1:2:ar"]!;

export const CHANGES: Change[] = [
  { id: "c1", title: "Clearer wording for “Ar-Rabb”", kind: "fix", status: "open", scholar: "Ibn Kathir", lang: "Hausa", passage: "Al-Fatihah 1:2 to 1:4", suggestedBy: "Aisha", suggestedOn: "10 Dec",
    current, proposed: "Ar-Rabb is the Master, the one who sets things right, with full authority over what He owns.", arabic,
    comments: [{ by: "Yusuf", role: "reviewer", at: "10 Dec, 14:02", text: "“Sets things right” matches the Arabic better. Approving the meaning." }, { by: "Aisha", at: "10 Dec, 14:20", text: "Thanks. I kept “full authority” because the Arabic has the same idea." }] },
  { id: "c2", title: "Spelling in the second line", kind: "flag", status: "open", scholar: "Ibn Kathir", lang: "Hausa", passage: "Al-Fatihah 1:5 to 1:7", suggestedBy: "Aisha", suggestedOn: "10 Dec",
    current, proposed: null, arabic, comments: [{ by: "Yusuf", role: "reviewer", at: "10 Dec, 14:02", text: "Agreed, it reads like a list. I'm not sure of the best wording yet." }] },
  { id: "c3", title: "Meaning of “Ad-Din”", kind: "fix", status: "disputed", scholar: "Ibn Kathir", lang: "Hausa", passage: "Al-Fatihah 1:4", suggestedBy: "Sifat", suggestedOn: "9 Dec",
    current, proposed: "Ar-Rabb is the Master, the one who sets things right.", arabic, comments: [] },
  { id: "c4", title: "Grammar fix", kind: "fix", status: "approved", scholar: "Ibn Kathir", lang: "Hausa", passage: "Al-Fatihah 1:1", suggestedBy: "Mohammad", suggestedOn: "8 Dec",
    current, proposed: "Ar-Rabb is the owner who has full authority over his property. Ar-Rabb linguistically means the master or the one who has the authority to lead.", arabic,
    comments: [], approvedBy: "Yusuf", approvedAt: "2 hours ago" },
];
export const getChange = (id: string) => CHANGES.find((c) => c.id === id) ?? null;
