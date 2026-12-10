import Link from "next/link";
import { LANGUAGES, LANGUAGE_LIST, type Lang } from "@/lib/languages";
import { getPassage } from "@/lib/passage";
import { neighbours, passageTitle, SURAHS, type PassageRange } from "@/data/surahs";
import { readingVars } from "@/lib/reading-size";
import { readHref } from "@/lib/urls";
import { STATUS_LABEL, TRUST } from "@/lib/trust-copy";
import type { User } from "@/lib/session";
import NoteComposer from "./NoteComposer";
import Player from "./Player";

/** The reading page for one passage. Order matters (QF rule): ayahs and named translations first, then the commentary with a clear
 *  label of what it is, then the scholar's Arabic one tap away. AI never touches the first or last of those. */
export default async function ReadView({ range, lang, showArabic, listening, user }: { range: PassageRange; lang: Lang; showArabic: boolean; listening: boolean; user: User | null }) {
  const data = await getPassage(range, lang);
  const info = LANGUAGES[lang], s = SURAHS[range.surah], { prev, next } = neighbours(range);
  const t = data.tafsir; const tr = t.translation;
  const here = readHref(range, lang);
  const arabicVisible = showArabic || t.kind === "unavailable";
  const status = t.kind === "translation" ? (tr?.status ?? "needs_review") : null;
  const reviewed = status === "published" || status === "approved";
  return (
    <div className="reader" style={readingVars(lang) as React.CSSProperties}>
      <div className="passage-head">
        <p className="eyebrow" style={{ margin: 0 }}><Link href={`/surah/${range.surah}`} style={{ color: "inherit", textDecoration: "none", fontWeight: 600 }}>Surah {range.surah} · {s?.name} · {s?.meaning}</Link> <span className="muted small" style={{ fontWeight: 400 }}>· <Link href="/surah" style={{ color: "inherit" }}>All surahs</Link></span></p>
        <h1 style={{ margin: "8px 0 6px" }}>{passageTitle(range)}</h1>
        <p className="muted small" style={{ margin: 0 }}>{range.from === range.to ? "One ayah." : `One passage of ${t.scholar} explains these ${range.to - range.from + 1} ayahs, so you read them together.`}</p>
      </div>

      <section aria-label="Ayahs">
        {data.ayahs.every((a) => !a.arabic) ? <div role="alert" className="card"><b>The ayahs can&apos;t load right now</b><p className="muted">Quran.com didn&apos;t answer. Check your internet connection, or set the Quran Foundation credentials, then try again.</p><Link href={here} className="btn">Try again</Link></div> : null}
        {data.ayahs.map((a) => (
          <article key={a.key} className="ayah">
            <span className="medal" aria-label={`Ayah ${a.key}`}>{a.key}</span>
            <p className="ayah-ar" lang="ar" dir="rtl">{a.arabic}</p>
            {a.translation ? <p className="tr" dir={info.dir} lang={info.htmlLang}>{a.translation}</p> : <p className="tr muted">No {info.english} translation for this ayah on Quran.com.</p>}
          </article>
        ))}
        <p className="muted small" style={{ marginTop: 14 }}>Translation: {data.translationCredit}</p>
        {data.source === "sample" ? <p className="muted small">{TRUST.sampleData}</p> : null}
        {data.source === "public" ? <p className="muted small">Loaded from the public Quran.com API (development fallback). The submitted build must use the Quran Foundation Content API: set the QF_* variables.</p> : null}
      </section>

      <section className="tafsir-card" aria-label={`${t.scholar} commentary`} dir={info.dir} lang={info.htmlLang}>
        <div className="card-bar" dir="ltr">
          <div className="row" style={{ gap: 10 }}>
            <details className="dd"><summary className="select">{info.label}</summary>
              <div className="dd-panel">{LANGUAGE_LIST.map((l) => <Link key={l.id} href={readHref(range, l.id, showArabic ? { ar: "1" } : {})} aria-current={l.id === lang ? "true" : undefined} lang={l.htmlLang}>{l.label}</Link>)}</div></details>
            <span className="select" aria-label="Tafsir">{t.scholar}</span>
          </div>
          <div className="row" style={{ gap: 14 }}>
            <Link href={readHref(range, lang, showArabic ? {} : { ar: "1" })} className="switch-row" role="switch" aria-checked={showArabic}><span className="muted small">Arabic</span><span className="switch" data-on={showArabic} /></Link>
            <Link href={readHref(range, lang, { ...(showArabic ? { ar: "1" } : {}), listen: "1" })} className="icon-btn" aria-label="Listen to this passage">♪</Link>
          </div>
        </div>
        <p className="small muted" dir="ltr" style={{ margin: "18px 0 10px" }}>{passageTitle(range)}{status ? <> · <span style={{ color: reviewed ? "var(--primary)" : "var(--unreviewed)" }}>{reviewed ? "Reviewed" : STATUS_LABEL[status]}</span></> : null}</p>

        {t.kind === "published" ? (
          <>
            {t.html ? <div className="tafsir-body" dangerouslySetInnerHTML={{ __html: t.html }} /> : <p className="tafsir-body">{t.text}</p>}
            <div className="trust-foot" dir="ltr"><span className="ico" aria-hidden="true">✓</span><span><b className="small">{TRUST.status.published.label}</b><br /><span className="small muted">{TRUST.status.published.body(t.scholar, "English")}</span></span></div>
          </>
        ) : null}

        {t.kind === "translation" && status === "translating" ? (
          <>
            <p role="status" style={{ marginTop: 16 }}>Translating from the Arabic into {info.english}</p>
            <div className="skeleton" aria-hidden="true"><i /><i style={{ width: "92%" }} /><i style={{ width: "70%" }} /></div>
            <p className="muted small">The ayahs above are published translations. Only the commentary is being translated.</p>
          </>
        ) : null}

        {t.kind === "translation" && status !== "translating" && tr ? (
          <>
            <div className={`trust ${reviewed ? "reviewed" : "unreviewed"}`} dir="ltr">
              <span className="ico" aria-hidden="true">{reviewed ? "✓" : "!"}</span>
              <span className="small"><b>{reviewed ? TRUST.status.reviewed.label : TRUST.status.unreviewed.label}.</b>{" "}{reviewed ? `Checked line by line by a ${info.english} reviewer${tr.reviewedOn ? ` on ${tr.reviewedOn}` : ""}. Translated from the Arabic by AI and shown beside the original.` : TRUST.status.unreviewed.body}</span>
            </div>
            <p className="tafsir-body">{tr.text}</p>
                        {tr.history?.length ? (
              <details className="history" dir="ltr">
                <summary>Fix history · {tr.history.length} changes</summary>
                <ol>{tr.history.map((h, i) => <li key={i}><b>{h.on}</b> · {{ translated: "Translated from the Arabic by AI", suggested: "A reader suggested a fix", approved: "A reviewer approved the fix", reviewed: "Reviewed line by line" }[h.kind]} <span className="muted">({h.by})</span></li>)}</ol>
              </details>
            ) : null}
          </>
        ) : null}

        {t.kind === "unavailable" ? (
          lang === "en" ? (
            <div role="alert" style={{ marginTop: 16 }}><b>Commentary is temporarily unavailable</b><p className="muted">The ayahs above are still here. Quran.com didn&apos;t answer, so we can&apos;t show {t.scholar} right now.</p><Link href={here} className="btn">Try again</Link></div>
          ) : (
            <p style={{ marginTop: 16 }}>Not translated into {info.english} yet. It is waiting in the queue.</p>
          )
        ) : null}

        {arabicVisible && t.arabic ? (
          <div className="arabic-original float-in" dir="ltr">
            <p className="small muted">{TRUST.arabicOriginal}</p>
            <p className="ar-text" lang="ar" dir="rtl">{t.arabic}</p>
          </div>
        ) : null}
        <div className="row" style={{ marginTop: 6 }} dir="ltr">
          {user ? <Link href={`/suggest-fix?p=${range.surah}:${range.from}-${range.to}&lang=${lang}`} className="plain-link">✎ Suggest a fix</Link> : <Link href={`/sign-in?gate=suggest-fix&next=${encodeURIComponent(`/suggest-fix?p=${range.surah}:${range.from}-${range.to}&lang=${lang}`)}`} className="plain-link">✎ Suggest a fix</Link>}
        </div>
      </section>

      {user ? <NoteComposer sub={user.sub} passage={`${range.surah}:${range.from}-${range.to}`} label={`${s?.name} ${passageTitle(range)}`} />
            : <section style={{ marginTop: 28 }} className="row"><Link href={`/sign-in?gate=add-note&next=${encodeURIComponent(here)}`} className="btn">Add note</Link><span className="muted small">Write what stays with you from this passage. Kept on this device.</span></section>}

      <nav className="pager" aria-label="Passages">
        {prev ? <Link href={readHref(prev, lang)} className="pg">←<span><small>Previous</small><b>{passageTitle(prev)}</b></span></Link> : <span />}
        {next ? <Link href={readHref(next, lang)} className="pg" style={{ textAlign: "end" }}><span><small>Next passage</small><b>{passageTitle(next)}</b></span>→</Link> : <span />}
      </nav>
      {listening ? <Player src={data.ayahs[0]?.audioUrl} title={`Ayah ${data.ayahs[0]?.key}`} closeHref={readHref(range, lang, showArabic ? { ar: "1" } : {})} /> : null}
    </div>
  );
}
