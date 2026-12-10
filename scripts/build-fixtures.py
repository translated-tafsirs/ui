#!/usr/bin/env python3
"""Builds src/data/fixtures.generated.json from sample-content-quran-com.md.
Every Quran string is COPIED from that file (which was copied verbatim from the Quran.com / Quran Foundation API on 9-10 Dec 2026).
Nothing is typed or edited by hand. Run again if the sample file changes:  npm run fixtures"""
import json, re, pathlib
here = pathlib.Path(__file__).parent
text = (here / "sample-content-quran-com.md").read_text(encoding="utf-8")
out = {"arabic": {}, "translations": {}, "tafsir": {}, "generatedFrom": "sample-content-quran-com.md"}

def tr(lang, key, value, name):
    out["translations"].setdefault(lang, {"name": name, "ayahs": {}})["ayahs"][key] = value.strip()

# Arabic (Uthmani)
for m in re.finditer(r"^- (1:\d)\s+(.+)$", text.split("## Published translations")[0], re.M):
    out["arabic"][m.group(1)] = m.group(2).strip()
# Added block: "- 1:3 ARABIC — English"
added = text.split("## Added 9 Dec 16:20")[1].split("Ibn Kathir 1:1")[0]
for m in re.finditer(r"^- (1:\d)\s+(.+?)\s+—\s+(.+)$", added, re.M):
    out["arabic"][m.group(1)] = m.group(2).strip()
    tr("en", m.group(1), m.group(3), "Saheeh International")
for m in re.finditer(r"^- (1:\d) Saheeh(?: International)?: (.+)$", text, re.M):
    tr("en", m.group(1), m.group(2), "Saheeh International")
for m in re.finditer(r"^- (1:\d) Taisirul Quran \(Bengali\): (.+)$", text, re.M):
    tr("bn", m.group(1), m.group(2), "Taisirul Quran")
# Hausa / Sindhi / Swahili block
blk = text.split("## Added 9 Dec 16:20")[1]
sections = {"ha": "Hausa, Abubakar Mahmoud Gumi", "sd": "Sindhi, Taj Mehmood Amroti", "sw": "Swahili, Ali Muhsin Al-Barwani"}
names = {"ha": "Abubakar Mahmoud Gumi", "sd": "Taj Mehmood Amroti", "sw": "Ali Muhsin Al-Barwani"}
for lang, head in sections.items():
    seg = blk.split(head)[1]
    seg = re.split(r"\n(?:Sindhi|Swahili|Chinese|Japanese|##)", seg)[0]
    for m in re.finditer(r"^- (1:\d) (.+)$", seg, re.M):
        tr(lang, m.group(1), m.group(2), names[lang])
for lang, head, name in [("zh", "Chinese, Ma Jian", "Ma Jian"), ("ja", "Japanese, Ryoichi Mita", "Ryoichi Mita")]:
    seg = blk.split(head)[1]
    seg = re.split(r"\n(?:Japanese|##)", seg)[0]
    for m in re.finditer(r"^- (1:\d) (.+)$", seg, re.M):
        tr(lang, m.group(1), m.group(2), name)
# Tafsir excerpts (English published, Arabic published)
m = re.search(r"Ibn Kathir \(Abridged\), English: (.+)", text); out["tafsir"]["1:2:en"] = m.group(1).strip()
m = re.search(r"Tafsir Ibn Kathir, Arabic \(same passage\): (.+)", text); out["tafsir"]["1:2:ar"] = m.group(1).strip()
m = re.search(r'Ibn Kathir 1:1, English \(Abridged\).*?\n"(.+?)"', text, re.S); out["tafsir"]["1:1:en"] = m.group(1).strip()
m = re.search(r'Arabic, quran.com/1:1/tafsirs/ar-tafsir-ibn-kathir:\n(.+)', text); out["tafsir"]["1:1:ar"] = m.group(1).strip()
dest = here.parent / "src" / "data" / "fixtures.generated.json"
dest.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print("wrote", dest, {k: len(v) for k, v in out.items() if isinstance(v, dict)})
