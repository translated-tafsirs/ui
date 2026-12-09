// PLACEHOLDER DATA for the reviewer/maintainer demo — not real submissions.
export type ChangeStatus = "open" | "review" | "merged" | "closed"

export type Change = {
  id: string
  ref: string
  language: string
  summary: string
  tags: string[]
  age: string
  status: ChangeStatus
  kind: "flag" | "fix"
  reason: string
  author: string
  comments: { role: "reviewer" | "maintainer" | "author"; text: string }[]
  original: string
  current: string
  proposed: string | null
}

export const statusMeta: Record<ChangeStatus, { label: string; symbol: string }> = {
  open: { label: "Open", symbol: "●" },
  review: { label: "In review", symbol: "◐" },
  merged: { label: "Merged", symbol: "✓" },
  closed: { label: "Closed", symbol: "✕" },
}

export const sampleChanges: Change[] = [
  {
    id: "2-3",
    ref: "2:3",
    language: "中文",
    summary: 'Meaning error in "mercy"',
    tags: ["Manual", "Meaning"],
    age: "2h",
    status: "open",
    kind: "flag",
    reason: 'Meaning error — "mercy" reads as "patience" in the current text.',
    author: "L. Chen",
    comments: [
      { role: "reviewer", text: "Checked against Ibn Kathir's Arabic, agree this is wrong." },
    ],
    original: "placeholder-arabic",
    current: "Existing Chinese translation of the tafsir sentence (placeholder).",
    proposed: null,
  },
  {
    id: "2-7",
    ref: "2:7",
    language: "中文",
    summary: "Suggested clearer phrasing",
    tags: ["AI-assisted"],
    age: "5h",
    status: "open",
    kind: "fix",
    reason: "Unclear — current phrasing is grammatically correct but awkward.",
    author: "Contributor (AI-assisted)",
    comments: [],
    original: "placeholder-arabic",
    current: "Existing phrasing (placeholder).",
    proposed: "Proposed clearer phrasing (placeholder), tagged AI-assisted.",
  },
  {
    id: "1-2",
    ref: "1:2",
    language: "中文",
    summary: "Fix: wrong attribution of hadith",
    tags: ["Manual", "Meaning"],
    age: "1d",
    status: "review",
    kind: "fix",
    reason: "Meaning error — hadith attributed to the wrong narrator.",
    author: "A. Reviewer",
    comments: [
      { role: "reviewer", text: "Checked against Ibn Kathir's Arabic, agree this is wrong." },
      { role: "maintainer", text: "Approving once the fix text is added." },
    ],
    original: "placeholder-arabic",
    current: "Existing translation naming the wrong narrator (placeholder).",
    proposed: "Corrected attribution (placeholder).",
  },
  {
    id: "1-1",
    ref: "1:1",
    language: "中文",
    summary: "Clarified transliteration",
    tags: ["Manual", "Style"],
    age: "3d",
    status: "merged",
    kind: "fix",
    reason: "Style — transliteration of a name was inconsistent with the rest of the text.",
    author: "A. Reviewer",
    comments: [],
    original: "placeholder-arabic",
    current: "Merged translation (placeholder).",
    proposed: "Merged translation (placeholder).",
  },
  {
    id: "1-4",
    ref: "1:4",
    language: "中文",
    summary: "Flagged, maintainer found no error",
    tags: [],
    age: "1w",
    status: "closed",
    kind: "flag",
    reason: "Closed — maintainer checked against the source and found no error.",
    author: "Reader",
    comments: [],
    original: "placeholder-arabic",
    current: "Existing translation (placeholder).",
    proposed: null,
  },
]
