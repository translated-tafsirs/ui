/** Word-level diff for Suggest a fix and the change screens: added = green underline, removed = red strike, changed = orange underline (team call, D152). */
export type Seg = { op: "same" | "add" | "remove" | "change"; text: string; was?: string };
const split = (s: string) => s.match(/\S+|\s+/g) ?? [];
export function diffWords(a: string, b: string): Seg[] {
  const A = split(a).filter((t) => /\S/.test(t)), B = split(b).filter((t) => /\S/.test(t));
  const n = A.length, m = B.length;
  const L: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i]![j] = A[i] === B[j] ? L[i + 1]![j + 1]! + 1 : Math.max(L[i + 1]![j]!, L[i]![j + 1]!);
  const raw: Seg[] = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { raw.push({ op: "same", text: A[i]! }); i++; j++; }
    else if (L[i + 1]![j]! >= L[i]![j + 1]!) raw.push({ op: "remove", text: A[i++]! });
    else raw.push({ op: "add", text: B[j++]! });
  }
  while (i < n) raw.push({ op: "remove", text: A[i++]! });
  while (j < m) raw.push({ op: "add", text: B[j++]! });
  // A single removed word directly followed by a single added word is a "change".
  const out: Seg[] = [];
  for (let k = 0; k < raw.length; k++) {
    const cur = raw[k]!, nxt = raw[k + 1], prev = raw[k - 1], after = raw[k + 2];
    if (cur.op === "remove" && nxt?.op === "add" && prev?.op !== "remove" && after?.op !== "add") { out.push({ op: "change", text: nxt.text, was: cur.text }); k++; }
    else out.push(cur);
  }
  return out;
}
