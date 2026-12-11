// Normalizes QUL recitation exports into media-clock tracks for the frontend.
const keyPattern = /^[1-9]\d{0,2}:[1-9]\d{0,2}$/;
const finite = n => typeof n === 'number' && Number.isFinite(n);
const validKey = key => typeof key === 'string' && keyPattern.test(key) && Number(key.split(':')[0]) <= 114;
function record(map, key) {
  if (!map || !Object.hasOwn(map, key) || !map[key] || typeof map[key] !== 'object') {
    throw new Error(`Missing QUL record: ${key}`);
  }
  return map[key];
}
function timings(rows, start, end) {
  if (!Array.isArray(rows) || !rows.length) return [];
  // Fail closed: malformed timing data must not produce misleading highlights.
  let previousEnd = start;
  const output = [];
  for (const row of rows) {
    if (!Array.isArray(row) || row.length !== 3) return [];
    const [position, fromMs, toMs] = row;
    if (!Number.isInteger(position) || position < 1 || !finite(fromMs) || !finite(toMs)
        || fromMs < previousEnd || toMs <= fromMs || (end !== null && toMs > end)) return [];
    output.push({position, fromMs, toMs});
    previousEnd = toMs;
  }
  return output;
}
export function makeTrack({mode, ayahs, surahs, segments, resolveAudio}, key) {
  if (!validKey(key)) throw new Error(`Invalid ayah key: ${key}`);
  if (typeof resolveAudio !== 'function') throw new Error('A media URL resolver is required.');
  const [surah, ayah] = key.split(':').map(Number);
  let media, row, startMs, endMs;
  if (mode === 'ayah') {
    media = row = record(ayahs, key);
    if ((row.surah_number != null && row.surah_number !== surah) ||
        (row.ayah_number != null && row.ayah_number !== ayah)) throw new Error('Ayah identity mismatch.');
    startMs = 0;
    endMs = null; // Use the actual media ended event; QUL duration seconds may be rounded.
  } else if (mode === 'surah') {
    media = record(surahs, String(surah));
    row = record(segments, key);
    if (media.surah_number != null && media.surah_number !== surah) throw new Error('Surah identity mismatch.');
    startMs = row.timestamp_from;
    endMs = row.timestamp_to;
    if (!finite(startMs) || !finite(endMs) || startMs < 0 || endMs <= startMs) {
      throw new Error(`Missing or invalid ayah bounds: ${key}`);
    }
  } else throw new Error('Recitation mode must be ayah or surah.');
  if (typeof media.audio_url !== 'string' || !media.audio_url) throw new Error('Missing audio URL.');
  const audioUrl = resolveAudio(media.audio_url, {key, mode, surah, ayah});
  if (typeof audioUrl !== 'string' || !audioUrl) throw new Error('No hosted audio URL.');
  return {key, mode, audioUrl, startMs, endMs, words: timings(row.segments, startMs, endMs)};
}
export function activeWord(track, currentMs) {
  return track.words.find(w => currentMs >= w.fromMs && currentMs < w.toMs)?.position ?? null;
}
export function withinTrack(track, currentMs) {
  return currentMs >= track.startMs && (track.endMs === null || currentMs < track.endMs);
}
// Only use verified word records, not a guessed character or whitespace split.
export function canHighlightWords(track, wordPositions) {
  if (!Array.isArray(wordPositions) || !wordPositions.length || !track.words.length) return false;
  const expected = new Set(wordPositions);
  const actual = new Set(track.words.map(w => w.position));
  return expected.size === wordPositions.length && expected.size === actual.size &&
    wordPositions.every((p, i) => p === i + 1 && actual.has(p));
}
