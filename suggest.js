/* Suggest a fix: live word diff (longest common subsequence), reasons, Send. Suggestions are kept in this browser
   until the developers' reviews API is connected. */
(function () {
  var T = window.TT, ta = document.getElementById('mine'); if (!ta) return;
  if (!T.session()) { location.replace('sign-in.html?next=suggest-a-fix.html'); return; }
  var cur = document.getElementById('cur').dataset.text, diff = document.querySelector('.diff'), cnt = document.querySelector('.count');
  var esc = function (s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  function words(s) { return s.trim().split(/\s+/).filter(Boolean); }
  function lcs(a, b) {
    var m = a.length, n = b.length, t = [], i, j;
    for (i = 0; i <= m; i++) { t.push(new Array(n + 1).fill(0)); }
    for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    var out = []; i = 0; j = 0;
    while (i < m && j < n) { if (a[i] === b[j]) { out.push(['=', a[i]]); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) { out.push(['-', a[i++]]); } else { out.push(['+', b[j++]]); } }
    while (i < m) out.push(['-', a[i++]]); while (j < n) out.push(['+', b[j++]]);
    return out;
  }
  function render() {
    var ops = lcs(words(cur), words(ta.value)), html = '', k = 0;
    while (k < ops.length) {
      if (ops[k][0] === '=') { html += '<span>' + esc(ops[k][1]) + '</span> '; k++; continue; }
      var dels = [], adds = [];
      while (k < ops.length && ops[k][0] !== '=') { (ops[k][0] === '-' ? dels : adds).push(ops[k][1]); k++; }
      if (dels.length === 1 && adds.length === 1) html += '<span class="chg">' + esc(adds[0]) + '</span> ';
      else { if (dels.length) html += '<span class="rem">' + esc(dels.join(' ')) + '</span> '; if (adds.length) html += '<span class="add">' + esc(adds.join(' ')) + '</span> '; }
    }
    diff.innerHTML = html; cnt.textContent = ta.value.length + ' / 2,000';
  }
  ta.addEventListener('input', render); render();
  var sw = document.querySelector('[data-arabic-switch]'), ar = document.querySelector('.current-ar');
  sw.addEventListener('change', function () { ar.hidden = !sw.checked; });
  document.querySelectorAll('.chip').forEach(function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); }); });
  document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = document.querySelector('.err'); err.textContent = '';
    if (ta.value.trim() === cur.trim()) { err.textContent = 'Change something in your version first.'; ta.focus(); return; }
    var reasons = [].slice.call(document.querySelectorAll('.chip[aria-pressed=true]')).map(function (c) { return c.textContent.trim(); });
    var list = JSON.parse(localStorage.getItem('tt-suggestions') || '[]'), d = new Date();
    list.unshift({ id: Date.now(), ref: 'Ibn Kathir · English · Al-Fatihah 1:2 to 1:4', text: ta.value.trim(), reasons: reasons, comment: document.getElementById('why').value.trim(), date: d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'short' }), status: 'Open' });
    localStorage.setItem('tt-suggestions', JSON.stringify(list)); location.href = 'suggestion-sent.html';
  });
})();
