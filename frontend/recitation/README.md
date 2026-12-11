# QUL recitation frontend

Replaces the standalone Python audio CLI, Quran Foundation OAuth provider and recorded-tafsir provider. Tafsir text loading is unchanged. No new Python packages or JavaScript dependencies are needed. This is a framework-neutral integration module, not a modification to the separate Django/frontend branches.

## Run the preview

From the repository root, run `python -m http.server 8000` and open `http://localhost:8000/frontend/recitation/demo.html`. Download a recitation from https://qul.tarteel.ai/resources/recitation (sign-in may be required), unzip its JSON files and download matching audio files for local testing. Choose the ayah export or the surah and segments exports, select the exact corresponding MP3 files, and enter one or more ayah keys. The preview loads the existing imlaei script JSON. It never hotlinks QUL audio. It defaults to ayah highlighting; opt into word highlighting only after checking the actual word mapping. The standalone preview is not the final UI.

## Production integration

- Choose a reciter, recording version and riwayah matching the displayed Quran text. Confirm redistribution/licensing for each resource. QUL recommends self-hosting the audio: https://qul.tarteel.ai/docs/tutorial-recitation-end-to-end. Store audio in your own media storage/CDN, supporting HTTP range requests for seeking. Store matching versioned timing JSON in Django or static storage, indexed by ayah key and recitation ID. Never mix timings from a different audio version.
- `data.mjs`: normalizes raw QUL JSON exports into `{key, mode, audioUrl, startMs, endMs, words}`. Supply `resolveAudio` to map QUL file pointers to your own media URLs. Ayah-level tracks use the file's ended event; surah-level tracks retain absolute millisecond bounds. Missing/invalid word timing disables word highlights. Surah tracks require ayah bounds; for whole-surah audio without bounds, provide a separate audio-only playback option in your final UI.
- `player.mjs`: drives a single HTML audio element, an ordered queue, repeat and playback-clock synchronization. Pass onTrack/onHighlight/onError callbacks. Prefer custom controls for clipped surah playback; native whole-file seeking is not implemented as a bounded control. Use audio.playbackRate for speed and call destroy() when the frontend component unmounts. Continuous playback reuses a surah file when adjacent intervals share a boundary; other transitions may seek, so seamless full-surah playback across arbitrary timings is not guaranteed.
- `highlight.mjs`: toggles CSS classes on elements identified by `data-ayah-key` and `data-word-position`. Validate word mappings against the exact source script/riwayah; do not assume matching counts prove semantic alignment. Use `canHighlightWords` as an additional structural check. CSS only changes presentation, not Arabic text.
- `recitation.css`: default highlighting style. Adapt it to existing frontend styles.
- `demo.html` and `demo.mjs`: development-only HTML preview with local file inputs; do not deploy as the final user experience.

Example integration:

```js
import {makeTrack, canHighlightWords} from './data.mjs';
import {RecitationPlayer} from './player.mjs';
import {bindHighlights} from './highlight.mjs';
const highlight = bindHighlights(document.querySelector('#quran-text'));
const track = makeTrack({mode: 'ayah', ayahs: qulExport, resolveAudio: mapToHostedMedia}, '1:1');
const allowWords = verifiedMapping && canHighlightWords(track, canonicalWordPositions);
const player = new RecitationPlayer(document.querySelector('audio'), {
  onHighlight: (key, word) => highlight(key, allowWords ? word : null),
  onError: error => console.error(error),
});
// Call within a user-initiated playback action.
await player.play([track]);
```

`qulExport`, `mapToHostedMedia`, `verifiedMapping`, and `canonicalWordPositions` are supplied by the integrating application. For grouped Tafsir passages, pass the canonical ayah keys in reading order to create tracks; the recorded audio is Quran recitation, not the Tafsir translation. Letter-level timing needs an additional verified letter-alignment dataset and a shaping-aware Arabic renderer; it is intentionally not approximated using word timing.

## Tests

Run `node --test tests/test_recitation.mjs` with Node 20+. The tests use synthetic timing fixtures and mock media where applicable, not actual Quran recordings. Browser playback, actual QUL downloads, script alignment and integration with the final Django UI must be tested separately before release.
