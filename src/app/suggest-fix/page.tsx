import Shell from "@/components/Shell";
import SuggestForm from "@/components/SuggestForm";
import { requireUser } from "@/lib/session";
import { isLang, LANGUAGES, type Lang } from "@/lib/languages";
import { getPassage } from "@/lib/passage";
import { parsePassage, passageTitle, SURAHS } from "@/data/surahs";
import { readHref } from "@/lib/urls";
export const metadata = { title: "Suggest a fix" };
export default async function Suggest({ searchParams }: { searchParams: Promise<{ p?: string; lang?: string }> }) {
  const sp = await searchParams;
  const range = parsePassage(sp.p) ?? SURAHS[1]!.passages[1]!;
  const lang: Lang = isLang(sp.lang) ? sp.lang : "ha";
  await requireUser("suggest-fix", `/suggest-fix?p=${sp.p ?? ""}&lang=${lang}`);
  const d = await getPassage(range, lang);
  const current = d.tafsir.translation?.text ?? d.tafsir.text ?? "";
  const user = (await import("@/lib/session")).getUser;
  const u = (await user())!;
  return (
    <Shell>
      <div className="narrow" style={{ paddingTop: 40 }}>
        <a href={readHref(range, lang)}>← Back to the passage</a>
        <h1 style={{ marginTop: 12 }}>Suggest a fix</h1>
        <p className="muted">{d.tafsir.scholar} · {LANGUAGES[lang].english} · {SURAHS[range.surah]?.name} {range.surah}:{range.from} to {range.surah}:{range.to}</p>
        {d.tafsir.demo ? <p className="muted small">Example wording so the layout can be judged. The real screen shows the {LANGUAGES[lang].english} draft from the pipeline.</p> : null}
        <SuggestForm sub={u.sub} current={current} arabic={d.tafsir.arabic} passage={`${range.surah}:${range.from}-${range.to}|${SURAHS[range.surah]?.name} ${passageTitle(range)}`} lang={lang} back={readHref(range, lang)} />
      </div>
    </Shell>
  );
}
