/** Roles (team call, 9 Dec): a reader reads and suggests; a reviewer also reviews; a maintainer can do everything.
 *  Readers see the reader views only. Reviewers see reader and reviewer views. Maintainers see all.
 *  Until server-backend stores roles, they come from two environment lists of Quran ID `sub` values. */
export type Role = "reader" | "reviewer" | "maintainer";
export const ROLE_RANK: Record<Role, number> = { reader: 0, reviewer: 1, maintainer: 2 };
export const hasRole = (have: Role, need: Role) => ROLE_RANK[have] >= ROLE_RANK[need];
const list = (v?: string) => (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);
export function roleForSub(sub: string): Role {
  if (list(process.env.TT_MAINTAINER_SUBS).includes(sub)) return "maintainer";
  if (list(process.env.TT_REVIEWER_SUBS).includes(sub)) return "reviewer";
  return "reader";
}
export const DEMO_PERSONAS: Record<Role, { name: string; email: string }> = {
  reader: { name: "Aisha", email: "aisha@example.com" },
  reviewer: { name: "Yusuf", email: "yusuf@example.com" },
  maintainer: { name: "Mariam", email: "mariam@example.com" },
};
