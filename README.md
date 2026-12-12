# Translated Tafsirs: website

Plain HTML, CSS and JS. No dependencies.

- `dist/` the built site. Open `dist/index.html`, or serve the folder (GitHub Pages, Netlify, `python3 -m http.server -d dist`).
- `src/` page bodies. `build.py` wraps them with the header and footer and copies assets into `dist/`. `gen_readers.py` writes the reader and surah pages from `data/`.
- Rebuild: `python3 gen_readers.py && python3 build.py`
- Design source: Figma "10 · Design iteration 6" (desktop) and "11 · Mobile iteration 4". One responsive site, breakpoint 820px.

Status: demo. Sign-in, notes, suggestions and the review queue use browser localStorage until the Django API is connected. See the developer notes (sent separately).
