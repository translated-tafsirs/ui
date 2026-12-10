# Quran Foundation wiring

**Honest status (10 Dec 2026):** written from the documentation and the research note, **never run against the live API**. The sandbox this was
written in could not reach any Quran Foundation or Quran.com host (HTTP 403 from its proxy). The first real test is `/api/health/qf`.

## Content API (`src/lib/qf/content.ts`)
- Token: `POST {QF_AUTH_BASE}/oauth2/token`, client-credentials, Basic auth, scope `content.quran.read content.translations.read content.tafsirs.read content.audio.read content.metadata.read`.
  Lasts 3600 s, no refresh token: we cache it and fetch another before it ends, and once more on a 401.
- Calls: headers `x-auth-token` and `x-client-id` (not Bearer). Base `{QF_API_BASE}/content/api/v4`.
- Ayahs: `/verses/by_chapter/{n}?fields=text_uthmani&translations={id}` — **inferred route, verify**.
- Tafsir: `/tafsirs/{resourceId}/by_ayah/{key}` — **inferred route, verify**. English Ibn Kathir 169, Arabic Ibn Kathir 14. The parser accepts two response shapes.
- Translation ids: Saheeh 20, Hausa Gumi 32, Sindhi Amroti 238, Swahili Al-Barwani 49, Chinese Ma Jian 56, Japanese Mita 35.
- Calls run on the server only. The secret never reaches the browser. Responses are revalidated hourly: the licence allows short caching only. Tafsir HTML is sanitised.
- If anything fails the page falls back to the sample data and says "Sample data" under the ayahs.
- **Development fallback:** with no QF credentials set, content is read from the public `https://api.quran.com/api/v4` (same routes, no auth) and the reader says so. Set `QF_PUBLIC_FALLBACK=0` to turn it off. The Saheeh International id is **20** (131 returns nothing). Check it before launch: the hackathon rule is to use the Quran Foundation Content API, so set the QF credentials for the demo.

## Quran ID sign-in (`src/lib/qf/auth.ts`, `src/app/api/auth/*`)
- Authorization code + PKCE (S256), confidential client, scope `openid offline_access`. State and nonce are checked; the ID token is verified with jose against `{QF_AUTH_BASE}/.well-known/jwks.json`.
- Register this redirect URI in the QF dev console exactly: `APP_URL + /api/auth/callback`.
- The user is keyed by `sub`. Session = encrypted httpOnly cookie holding sub, name, email and the rotating refresh token (no access token). Logout revokes it.
- `access_denied` returns quietly to "Sign-in didn't finish". Hosted sign-in supports `ui_locales` en, ar, ur, id, tr, fr, ru only.
- The `note` scope (sync notes to the user's QF account) needs approval from QF. Notes stay in localStorage until then.

## Still to do
1. Create the QF app, set the variables, open `/api/health/qf`, fix the two inferred routes if they differ.
2. Passages are mapped by hand for six surahs in `src/data/surahs.ts` (Al-Fatihah, Al-Ikhlas, Al-Falaq, An-Nas, Al-Kafirun, Al-Mulk). The groupings for the other five come from consecutive ayahs that share the same Ibn Kathir (169) text on api.quran.com. **Al-Fatihah is the exception:** the real English Ibn Kathir data is per ayah (1:1 to 1:7 each have their own text), so the design's "Ayahs 2 to 4" passage does not match how the API groups it. This is an open product decision.
   Add a surah by adding its entry and passages there.
3. Ask QF in writing whether machine translation of tafsir, shown beside the original and human-reviewed, is allowed (the Connected Apps wording on tafsir quotations is the risk).
