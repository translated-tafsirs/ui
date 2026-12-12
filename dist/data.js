/* Data layer. Sample mode (default) uses the text already on the page, which came from Quran.com and QUL via the Figma frames.
   Live mode (?data=live, remembered in localStorage "tt-data") asks:
   - Quran.com API v4 (api.quran.com) for the Arabic ayah and its translation (Saheeh International, id 20)
   - the project's Django API (/api/v1, base set in window.TT_API or localStorage "tt-api") for tafsir and translated passages
   If a request fails the page shows the "Commentary is temporarily unavailable" state and keeps the ayahs it has.
   Not yet tested against a deployed server: no public URL exists at the time of writing. */
(function () {
  var q = new URLSearchParams(location.search);
  if (q.get('data')) localStorage.setItem('tt-data', q.get('data'));
  var mode = localStorage.getItem('tt-data') === 'live' ? 'live' : 'sample';
  var QURAN = 'https://api.quran.com/api/v4';
  function api() { return window.TT_API || localStorage.getItem('tt-api') || ''; }
  function get(url) {
    return fetch(url, { headers: { Accept: 'application/json' } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  window.TTData = {
    mode: mode,
    ayah: function (s, a) {
      return get(QURAN + '/verses/by_key/' + s + ':' + a + '?words=false&translations=20&fields=text_uthmani').then(function (j) {
        var v = j.verse; return { arabic: v.text_uthmani, translation: (v.translations[0] || {}).text || '' };
      });
    },
    tafsir: function (s, a, source) {
      if (!api()) return Promise.reject(new Error('no API base'));
      return get(api() + '/api/v1/tafsir/ayah/' + s + '/' + a + '?source=' + encodeURIComponent(source));
    },
    translation: function (entryId, lang) {
      if (!api()) return Promise.reject(new Error('no API base'));
      return get(api() + '/api/v1/translations/by-entry/' + entryId + '?language=' + lang);
    }
  };
  /* Live mode on the reader: refresh each ayah from Quran.com; on failure keep the page text and show the unavailable state for tafsir. */
  document.addEventListener('DOMContentLoaded', function () {
    if (mode !== 'live') return;
    var m = location.pathname.match(/read-al-fatihah-(\d)/); if (!m) return;
    var rows = document.querySelectorAll('.ayah-row');
    rows.forEach(function (r) {
      var key = r.querySelector('.medallion').textContent.trim().split(':');
      TTData.ayah(key[0], key[1]).then(function (d) {
        var ar = r.querySelector('.ayah-row__arabic'), tr = r.querySelector('.ayah-row__tr');
        if (ar) ar.textContent = d.arabic;
        if (tr) { tr.dataset.tr = d.translation.replace(/<[^>]+>/g, ''); tr.textContent = tr.dataset.tr; }
      }).catch(function () { /* keep the sample text already on the page */ });
    });
    TTData.tafsir(1, Number(m[1]), 'ibn-kathir-en').catch(function () {
      var c = document.querySelector('.tafsir__card'); if (!c || q.get('state')) return;
      var n = document.createElement('p'); n.className = 'loading-note'; n.setAttribute('role', 'status');
      n.textContent = 'Live tafsir is not reachable, so this is the sample text.'; c.parentNode.insertBefore(n, c);
    });
  });
})();
