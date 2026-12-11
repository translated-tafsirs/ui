// Standalone development preview: loads QUL JSON and local audio without a backend.
import {makeTrack, canHighlightWords} from './data.mjs';
import {RecitationPlayer} from './player.mjs';
import {bindHighlights} from './highlight.mjs';
const $ = id => document.getElementById(id);
const audio = $('audio');
const status = message => { $('status').textContent = message; };
const highlight = bindHighlights($('verses'));
let enabled = new Set(), urls = new Map(), generation = 0;
const player = new RecitationPlayer(audio, {
  onHighlight: (key, word) => highlight(key, enabled.has(key) ? word : null),
  onTrack: track => status(`Playing ${track.key}${enabled.has(track.key) ? ' · word highlighting' : ' · ayah highlighting'}`),
  onError: error => status(error.message),
});
const read = async input => {
  if (!input.files[0]) throw new Error('Select the required QUL JSON file.');
  return JSON.parse(await input.files[0].text());
};
function clearMedia() {
  player.stop(); audio.removeAttribute('src'); audio.load();
  for (const url of urls.values()) URL.revokeObjectURL(url);
  urls = new Map();
}
$('start').addEventListener('click', async () => {
  const request = ++generation;
  clearMedia(); status('Reading selected files…');
  try {
    const mode = $('mode').value;
    const primary = await read($('primary'));
    const segments = mode === 'surah' ? await read($('segments')) : null;
    const response = await fetch('../../imlaei-script-ayah-by-ayah.json');
    if (!response.ok) throw new Error('Cannot load the existing Quran script JSON. Serve the project root over HTTP.');
    const script = await response.json();
    if (request !== generation) return;
    for (const file of $('media').files) {
      if (urls.has(file.name)) throw new Error('Duplicate MP3 filename. Choose files for only one recitation.');
      urls.set(file.name, URL.createObjectURL(file));
    }
    const resolveAudio = source => {
      const name = decodeURIComponent(new URL(source).pathname.split('/').at(-1));
      if (!urls.has(name)) throw new Error(`Choose the matching local recording: ${name}`);
      return urls.get(name);
    };
    const keys = $('keys').value.split(',').map(key => key.trim()).filter(Boolean);
    if (!keys.length) throw new Error('Enter at least one ayah key.');
    const tracks = keys.map(key => {
      if (!Object.hasOwn(script, key)) throw new Error(`Ayah not found in Quran script: ${key}`);
      return makeTrack({mode, ayahs:primary, surahs:primary, segments, resolveAudio},key);
    });
    $('verses').replaceChildren(); enabled = new Set();
    for (const track of new Map(tracks.map(t => [t.key,t])).values()) {
      const text = script[track.key].text ?? script[track.key];
      if (typeof text !== 'string') throw new Error('Invalid Quran text record.');
      const p = document.createElement('p'); p.dataset.ayahKey = track.key;
      const tokens = text.split(/(\s+)/u);
      const positions = tokens.filter(t => t && !/^\s+$/u.test(t)).map((_,i) => i+1);
      if ($('verified').checked && canHighlightWords(track,positions)) {
        enabled.add(track.key); let position = 0;
        for (const token of tokens) {
          if (!token || /^\s+$/u.test(token)) { p.append(document.createTextNode(token)); continue; }
          const span = document.createElement('span'); span.dataset.wordPosition = ++position; span.textContent = token; p.append(span);
        }
      } else p.textContent = text;
      $('verses').append(p);
    }
    await player.play(tracks, {repeat:$('repeat').checked});
  } catch (error) { if (request === generation) { clearMedia(); status(error.message); } }
});
$('pause').addEventListener('click', async () => {
  if (!player.ready) return;
  if (audio.paused) { try { await audio.play(); } catch (error) { status(error.message); } }
  else audio.pause();
});
$('stop').addEventListener('click', () => { ++generation; clearMedia(); status('Stopped'); });
$('speed').addEventListener('change', () => { audio.playbackRate = Number($('speed').value); });
