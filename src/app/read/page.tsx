import Shell from "@/components/Shell";
import ReadView from "@/components/ReadView";
import { isLang, type Lang } from "@/lib/languages";
import { parsePassage, SURAHS } from "@/data/surahs";
import { getUser } from "@/lib/session";
export const metadata = { title: "Read" };
type SP = { p?: string; lang?: string; ar?: string; listen?: string };
export default async function Read({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const range = parsePassage(sp.p) ?? SURAHS[1]!.passages[1]!;
  const lang: Lang = isLang(sp.lang) ? sp.lang : "en";
  return <Shell current="read"><ReadView range={range} lang={lang} showArabic={sp.ar === "1"} listening={sp.listen === "1"} user={await getUser()} /></Shell>;
}
