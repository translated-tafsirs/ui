/** Sign-in rules (D191, D200, D201). My notes, adding a note, Suggest a fix and Become a reviewer all need Quran ID.
 *  Reading never does. */
export type Gate = "add-note" | "my-notes" | "suggest-fix" | "become-reviewer" | "generic";
export const GATES: Record<Gate, { title: string; body: string; returnLabel: string }> = {
  "add-note":        { title: "Sign in to add a note", body: "Your notes are private to you. Sign in with your Quran.com account, called Quran ID, to write one.", returnLabel: "this passage so you can add your note" },
  "my-notes":        { title: "Sign in to see My notes", body: "Notes belong to your account. Sign in with Quran ID to see and edit yours.", returnLabel: "My notes" },
  "suggest-fix":     { title: "Sign in to suggest a fix", body: "Reviewers credit and follow up on suggestions, so we ask who you are. Sign in with Quran ID.", returnLabel: "your suggestion" },
  "become-reviewer": { title: "Sign in to become a reviewer", body: "Reviewers are linked to a Quran ID so each checked passage has a named person behind it.", returnLabel: "becoming a reviewer" },
  "generic":         { title: "Sign in to Translated Tafsirs", body: "Use your Quran.com account, called Quran ID. We never see your password.", returnLabel: "this passage" },
};
export const isGate = (v: unknown): v is Gate => typeof v === "string" && v in GATES;
export const TAKING_YOU_DELAY_MS = 2500;

/** Only allow same-site return paths, so the sign-in flow can't be used as an open redirect. */
export function safeNext(next: string | null | undefined, fallback = "/read"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  return next;
}
