# Translated Tafsirs · web app (design iteration 5)

Next.js 16 (App Router), React 19, plain CSS. No Tailwind or component library, so there is nothing to install beyond `npm install`.
This is the code for Figma pages **08 · Design iteration 5** (desktop) and **09 · Mobile iteration 3**.

```bash
npm install
cp .env.example .env.local     # fill QF_CLIENT_ID, QF_CLIENT_SECRET, SESSION_SECRET
npm run dev                    # http://localhost:3000
npm run build && npm run typecheck && npm run lint
```

With no QF credentials the app still runs: Arabic, the six ayah translations and the English/Arabic Ibn Kathir passage for Al-Fatihah come from
`src/data/fixtures.generated.json` (copied from Quran.com on 9 and 10 Dec by `scripts/build-fixtures.py`), and the page says so.
Open `/api/health/qf` after setting credentials: it makes the three real Quran Foundation calls and reports what came back.

## Routes
| Route | What | Who |
|---|---|---|
| `/` `/about` | Landing, About | everyone |
| `/surah` | Choose a surah (six surahs) | everyone, no sign-in |
| `/read?p=1:2-4&lang=ha&ar=1&listen=1` `/surah/1` `/surah/112` `/surah/113` `/surah/114` `/surah/109` `/surah/67` | Reading, surah pages | everyone, no sign-in |
| `/sign-in?gate=…&next=…` `/sign-in/redirect` `/sign-in/failed` `/signed-out` `/session-expired` | Quran ID sign-in pages | everyone |
| `/notes` `/suggestions` `/suggest-fix` `/suggestion/sent` `/suggestion/approved` `/reviewer` | Need Quran ID | signed in |
| `/review` `/review/[id]` `/review/raise` | Review queue | reviewer, maintainer |
| `/merge` | Ready to merge | maintainer |
| `/api/auth/login` `callback` `logout` | Quran ID OAuth2 + PKCE | |
| `/api/demo-role` | Role switcher and the "Demo only" shortcut on the sign-in loading and failed pages. On under `npm run dev`; in a build only if `NEXT_PUBLIC_DEMO_MODE=1` | |
| `/api/health/qf` | Live check of the QF calls | |

Readers see reader views, reviewers see reader and reviewer views, maintainers see all. Wrong role goes to `/not-allowed`.

## Where things are
- `src/lib/qf/*` Quran Foundation: content calls (server only), OAuth2 PKCE, ID-token verification. See `docs/QF-API-WIRING.md`.
- `src/lib/backend.ts` the contract with server-backend. See `docs/BACKEND-CONTRACT.md`.
- `src/lib/trust-copy.ts` one source for trust wording. `src/lib/reading-size.ts` reading sizes, same as the Figma variables.
- `src/lib/session.ts` encrypted httpOnly cookie sessions and page guards.

## Rules this code keeps (Quran Foundation Connected Apps)
AI never rewrites or replaces Quranic Arabic, named translations, tafsir quotations or sourced hadith. The Arabic and named translations render first
and untouched; the AI translation is a separate block labelled with its review status; the footer carries "Quran data provided by Quran Foundation".
