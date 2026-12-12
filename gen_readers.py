#!/usr/bin/env python3
"""Writes src/read-<id>.html for every passage in data/passages.json (data comes from the Figma reader frames;
live Quran.com and QUL data replaces it later). Run before build.py."""
import json, pathlib, html
ROOT = pathlib.Path(__file__).parent
D = json.loads((ROOT/'data/passages.json').read_text())
L = json.loads((ROOT/'data/langs.json').read_text())
NAMES = {'al-fatihah':'Al-Fatihah','al-ikhlas':'Al-Ikhlas','al-falaq':'Al-Falaq','an-nas':'An-Nas','al-kafirun':'Al-Kafirun'}
def ic(n): return f'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-{n}"/></svg>'
SPRITE = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></symbol>
<symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>
<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
<symbol id="i-pencil" viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></symbol>
<symbol id="i-volume" viewBox="0 0 24 24"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></symbol>
<symbol id="i-circle-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
<symbol id="i-circle-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></symbol>
</defs></svg>'''
def link(t):
    return 'surahs.html' if t == 'surahs' else f'read-{t}.html'
for pid, p in D.items():
    name = NAMES[p['surah']]
    rows = ''.join(f'<div class="ayah-row"><span class="medallion">{a}</span><div class="ayah-row__text"><p class="ayah-row__arabic" lang="ar" dir="rtl">{b}</p><p class="ayah-row__tr" data-tr="{html.escape(c)}">{html.escape(c, quote=False)}</p></div></div>' for a,b,c in p['ayahs'])
    ar = (f'<p>The scholar\'s Arabic · Tafsir Ibn Kathir on QUL · shown exactly as published, never changed by AI</p><p class="tafsir__arabic-text" lang="ar" dir="rtl">{p["arabic"]}</p>'
          if 'arabic' in p else '<p>The scholar\'s Arabic for this passage is not loaded in this preview yet.</p>')
    prev = p['prev']; nxt = p['next']
    h = f'''<!--meta: title={p["h"].replace(" ","_")}_{name} nav=read css=reader js=reader,account -->
{SPRITE}
<div class="reader"><div class="reader__col">
<a class="back" href="surah-{p['surah']}.html">{ic('arrow-left')}Back to {name}</a>
<header class="passage-header"><p class="t-overline">{p['over']}</p><h1 class="t-display-l">{p['h']}</h1><p>{p['sub']}</p></header>
<div class="ayah-group">{rows}<p class="ayah-credit" data-credit>Translation: Saheeh International · Quran.com</p></div>
<section class="tafsir" aria-label="Tafsir">
<div class="tafsir__card">
<div class="tafsir__head"><div class="pickers"><div class="menu-wrap" data-menu="lang"><button class="select" type="button" aria-haspopup="listbox" aria-expanded="false" ><span class="sr-only">Language: </span><span>English</span>{ic('chevron-down')}</button><ul class="menu" role="listbox" aria-label="Language" hidden></ul></div><div class="menu-wrap" data-menu="tafsir"><button class="select" type="button" aria-haspopup="listbox" aria-expanded="false" ><span class="sr-only">Tafsir: </span><span>Ibn Kathir</span>{ic('chevron-down')}</button><ul class="menu" role="listbox" aria-label="Tafsir" hidden></ul></div></div>
<div class="controls"><label class="switch"><span>Arabic</span><input type="checkbox" role="switch" data-arabic-switch><span class="switch__track"></span></label><button class="listen" type="button" aria-label="Listen to this passage">{ic('volume')}</button></div></div>
<p class="tafsir__range">{p['range']}</p>
<div class="tafsir__arabic" hidden>{ar}</div>
<p class="tafsir__text" data-text="{html.escape(p['tafsir'])}">{html.escape(p['tafsir'], quote=False)}</p>
<hr class="tafsir__rule">
<div class="trust" data-trust>{ic('circle-check')}<p><strong>Published translation</strong><span>Ibn Kathir in English, from the Quranic Universal Library (QUL). Not translated by AI.</span></p></div>
</div>
<a class="suggest" href="suggest-a-fix.html">{ic('pencil')}Suggest a fix</a>
</section>
<div class="note-row"><a class="btn btn--secondary" href="sign-in.html" data-add-note>Add note</a><p>Write what stays with you from this passage. Kept on this device.</p></div>
<form class="composer" hidden data-ref="{name} {p['ayahs'][0][0]}{(' to '+p['ayahs'][-1][0]) if len(p['ayahs'])>1 else ''}"><p class="composer__quote">{p['range']} · {name}</p><label class="sr-only" for="note-{pid}">Your note</label><textarea id="note-{pid}" placeholder="Write what stays with you from this passage"></textarea><div class="composer__actions"><button class="btn btn--primary" type="submit">Save note</button><button class="btn btn--secondary" type="button" data-cancel>Cancel</button><span class="composer__hint">Kept on this device.</span></div></form>
<nav class="pager" aria-label="Passages"><a href="{link(prev[1])}">{ic('arrow-left')}<span><small>{p['prevLabel']}</small><b>{prev[0]}</b></span></a><a class="next" href="{link(nxt[1])}"><span><small>{p['nextLabel']}</small><b>{nxt[0]}</b></span>{ic('arrow-right')}</a></nav>
</div></div>
<script type="application/json" id="lang-data">{json.dumps(L.get(pid, {}), ensure_ascii=False)}</script>
'''
    (ROOT/'src'/f'read-{pid}.html').write_text(h)
print('wrote', len(D), 'reader pages')

# ---- Surah pages (Figma D5 · Surah · ...) ----
SURAHS = {
 'al-fatihah': ('Surah 1 · The Opening · 7 ayahs · Makkah','Ibn Kathir explains it in three passages. Pick one to read the ayahs and the tafsir together.',
   [('al-fatihah-1','Ayah 1','Reviewed by Yusuf, 9 Dec',1),('al-fatihah-2-4','Ayahs 2 to 4','Reviewed by Yusuf, 9 Dec',1),('al-fatihah-5-7','Ayahs 5 to 7','Translated by AI, not yet reviewed',0)]),
 'al-ikhlas': ('Surah 112 · Sincerity · 4 ayahs · Makkah','Ibn Kathir explains it in one passage. Read the ayahs and the tafsir together.',[('al-ikhlas','Ayahs 1 to 4','Published translation',1)]),
 'al-falaq': ('Surah 113 · The Daybreak · 5 ayahs · Makkah','Ibn Kathir explains it in one passage. Read the ayahs and the tafsir together.',[('al-falaq','Ayahs 1 to 5','Published translation',1)]),
 'an-nas': ('Surah 114 · Mankind · 6 ayahs · Makkah','Ibn Kathir explains it in one passage. Read the ayahs and the tafsir together.',[('an-nas','Ayahs 1 to 6','Published translation',1)]),
 'al-kafirun': ('Surah 109 · The Disbelievers · 6 ayahs · Makkah','Ibn Kathir explains it in one passage. Read the ayahs and the tafsir together.',[('al-kafirun','Ayahs 1 to 6','Published translation',1)]),
}
for slug,(over,sub,items) in SURAHS.items():
    cards=''
    for pid,label,status,ok in items:
        p=D[pid]; a=p['ayahs'][0]
        cards+=(f'<article class="surah-card passage-card"><div class="surah-card__title"><h2 class="surah-card__name">{label}</h2>'
                f'<span class="passage-card__status{"" if ok else " is-unreviewed"}">{status}</span></div>'
                f'<p class="ayah-arabic" lang="ar" dir="rtl">{a[1]}</p><p class="ayah-translation">{html.escape(a[2],quote=False)}</p>'
                f'<p class="source-note">Ayah text and Saheeh International translation, from Quran.com</p>'
                f'<a class="btn btn--secondary" href="read-{pid}.html" aria-label="Read this passage, {label}">Read this passage</a></article>')
    h=f'''<!--meta: title={NAMES[slug]} nav=read -->
<div class="page-main"><div class="column">
<div class="passage-header"><p class="t-overline">{over}</p><h1 class="t-display-l">{NAMES[slug]}</h1><p>{sub}</p></div>
{cards}</div></div>
'''
    (ROOT/'src'/f'surah-{slug}.html').write_text(h)
print('wrote', len(SURAHS), 'surah pages')
