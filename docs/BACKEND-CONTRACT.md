# Contract with server-backend (proposal, for Sifat and Mohammad)

server-backend was an empty repo on 10 Dec, so the UI is written against this shape. Set `TT_BACKEND_URL` to switch from demo data. Change it freely and tell Hammad.

| Call | Returns / does |
|---|---|
| `GET /v1/passages/{surah}:{from}-{to}/translations/{lang}?tafsir=ibn-kathir` | `TafsirTranslation`: `{ status, text, reviewedBy?, reviewedOn?, history?[{kind,by,on}], model? }`. 404 = not translated yet |
| `POST /v1/changes` | Create a change (fix or flag) from Suggest a fix / Raise a change |
| `GET /v1/changes?status=open` `GET /v1/changes/{id}` | Review queue and detail, with comments |
| `PATCH /v1/changes/{id}` | `approve`, `dispute` (reason), `merge`, `send_back` (reason) |
| `POST /v1/changes/{id}/comments` | Comment |
| `POST /v1/reviewer-applications` | Become a reviewer: languages, reads Arabic, check answers |
| `GET /v1/me` | Role for the Quran ID `sub` |

Status values: `queued, translating, failed, needs_review, in_review, approved, published, disputed, outdated`. The pipeline's boolean `needs_review` is too thin for these screens.

## Raise with the developers (Quran Foundation rule)
In `ai-pipeline`, ayahs quoted inside a tafsir are kept out of the AI translation by a **prompt instruction only**. The rule is that AI must not rewrite tafsir quotations,
so this should be code: detect the quoted ayah, replace it with the named published translation, and fail the passage if the model changed it.
