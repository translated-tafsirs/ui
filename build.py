#!/usr/bin/env python3
"""Tiny static build: src/<page>.html (body only, with a <!--meta: key=value--> first line) is wrapped in the
shared header and footer and written to dist/<page>.html. No dependencies."""
import re, pathlib, sys
ROOT = pathlib.Path(__file__).parent
SRC, DIST = ROOT/'src', ROOT/'dist'
def svg(name): return (ROOT/'assets'/name).read_text()

NAV = [('read','Read','surahs.html'),('notes','My notes','my-notes.html'),('about','About','about.html'),('reviewer','Become a reviewer','become-a-reviewer.html')]

def header(active, signed_in, name):
    links = ''.join(f'<a class="nav-link" href="{h}"{" aria-current=\"page\"" if k==active else ""}>{t}</a>' for k,t,h in NAV)
    user = ('<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" stroke-width="1.4583" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M14.25 15.75V14.25C14.25 13.4544 13.9339 12.6913 13.3713 12.1287C12.8087 11.5661 12.0456 11.25 11.25 11.25H6.75C5.95435 11.25 5.19129 11.5661 4.62868 12.1287C4.06607 12.6913 3.75 13.4544 3.75 14.25V15.75"/>'
            '<path d="M12 5.25C12 6.90685 10.6569 8.25 9 8.25C7.34315 8.25 6 6.90685 6 5.25C6 3.59315 7.34315 2.25 9 2.25C10.6569 2.25 12 3.59315 12 5.25Z"/></svg>')
    acct = f'<a class="account-button" href="sign-in.html">{user}<span>Sign in</span></a>'
    return (f'<header class="site-header"><div class="site-header__inner">'
            f'<a class="brand" href="index.html" aria-label="Translated Tafsirs, home">{svg("emblem.svg")}'
            f'<span class="brand__wordmark-wrap">{svg("wordmark.svg").replace("<svg ", "<svg class=\"brand__wordmark\" ",1)}</span></a>'
            f'<nav class="site-nav" aria-label="Main">{links}</nav>{acct}'
            f'<button class="menu-button" type="button" aria-expanded="false" aria-controls="drawer">Menu</button></div>'
            f'<div class="drawer" id="drawer" hidden><div class="drawer__scrim" data-close></div><nav class="drawer__panel" aria-label="Menu">'
            f'<button class="drawer__close" type="button" data-close aria-label="Close menu">Close</button>{links}<a class="btn btn--primary" href="sign-in.html">Sign in</a></nav></div></header>')

FOOT_COLS = [('Read',[('Al-Fatihah','surah-al-fatihah.html'),('My notes','my-notes.html'),('How checking works','how-checking-works.html')]),
             ('Trust',[('How passages are checked','how-checking-works.html'),('Sources','sources.html'),('Become a reviewer','become-a-reviewer.html'),('Who sees what','who-sees-what.html')]),
             ('Help',[('Suggest a fix','suggest-a-fix.html'),('About the project','about.html'),('Contact the team','contact.html')])]
def footer():
    cols = ''.join(f'<div class="footer-col"><h2>{t}</h2>'+''.join(f'<a href="{h}">{l}</a>' for l,h in ls)+'</div>' for t,ls in FOOT_COLS)
    wm = svg('wordmark.svg').replace('<svg ','<svg class="footer-brand__wordmark" ',1)
    return (f'<footer class="site-footer"><div class="site-footer__ornament">{svg("arches-ornament.svg")}</div><div class="site-footer__inner">'
            f'<div class="footer-columns"><div class="footer-brand">{wm}'
            f'<p>Classical tafsir in languages that have none yet. Translated from the scholar\'s Arabic by AI, with a named person who speaks the language checking it.</p>'
            f'<p class="t-caption">Built by Hammad Akhtar, Mohammad Nael and Sifat Miah for LaunchGood\'s BuildGood 2026.</p></div>'
            f'<div class="footer-spacer"></div>{cols}</div><div class="footer-rule"></div>'
            f'<p class="footer-credit">Quran data provided by Quran Foundation. Ayah translations from Quran.com, and tafsir from the Quranic Universal Library (QUL), each credited to its source. Tafsir translations are AI, and say whether a person has checked them.</p>'
            f'</div></footer>')

def build(p):
    txt = p.read_text()
    meta = dict(re.findall(r'(\w+)=([^\s>]+)', (re.match(r'<!--meta:(.*?)-->', txt) or [None,''])[1]))
    body = re.sub(r'^<!--meta:.*?-->\s*', '', txt)
    title = meta.get('title','Translated Tafsirs').replace('_',' ')
    extra_css = ''.join(f'<link rel="stylesheet" href="{c}.css">' for c in meta.get('css','').split(',') if c)
    extra_js = ''.join(f'<script src="{j}.js" defer></script>' for j in meta.get('js','').split(',') if j)
    html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{title} · Translated Tafsirs</title><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="base.css"><link rel="stylesheet" href="components.css"><link rel="stylesheet" href="motion.css"><link rel="stylesheet" href="account.css">{extra_css}</head>'
            f'<body><a class="skip-link" href="#main">Skip to content</a>{header(meta.get("nav",""),False,"")}'
            f'<main id="main">{body}</main>{footer()}<script src="site.js" defer></script><script src="data.js" defer></script><script src="motion.js" defer></script>{extra_js}</body></html>')
    DIST.mkdir(exist_ok=True); (DIST/p.name).write_text(html)
if __name__ == '__main__':
    for p in sorted(SRC.glob('*.html')): build(p)
    import shutil
    for f in list(ROOT.glob('*.css'))+list(ROOT.glob('*.js')): shutil.copy(f, DIST/f.name)
    shutil.copytree(ROOT/'fonts', DIST/'fonts', dirs_exist_ok=True)
    print('built', [x.name for x in DIST.glob('*.html')])
