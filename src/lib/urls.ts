import type { PassageRange } from "@/data/surahs";
import type { Lang } from "./languages";
export const pParam = (p: PassageRange) => (p.from === p.to ? `${p.surah}:${p.from}` : `${p.surah}:${p.from}-${p.to}`);
export function readHref(p: PassageRange, lang: Lang, extra: Record<string, string> = {}) {
  const q = new URLSearchParams({ p: pParam(p), lang, ...extra });
  return `/read?${q.toString()}`;
}
