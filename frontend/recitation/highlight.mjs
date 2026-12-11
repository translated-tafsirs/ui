// Applies visual state to existing Quran UI without changing canonical Arabic text.
import {canHighlightWords} from './data.mjs';
export function bindHighlights(root) {
  let activeAyah = null, activeWord = null;
  return (key, position) => {
    const ayah = key === null ? null : [...root.querySelectorAll('[data-ayah-key]')].find(el => el.dataset.ayahKey === key);
    const word = ayah && position !== null ? [...ayah.querySelectorAll('[data-word-position]')].find(el => Number(el.dataset.wordPosition) === position) : null;
    if (activeAyah !== ayah) { activeAyah?.classList.remove('recitation-ayah-active'); ayah?.classList.add('recitation-ayah-active'); activeAyah = ayah; }
    if (activeWord !== word) { activeWord?.classList.remove('recitation-word-active'); word?.classList.add('recitation-word-active'); activeWord = word; }
  };
}
export function verifiedWordHighlight(track, positions, callback) {
  const enabled = canHighlightWords(track, positions);
  return (key, position) => callback(key, enabled ? position : null);
}
