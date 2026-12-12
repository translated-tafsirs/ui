(function () {
  var T = window.TT; if (!T.session()) { location.replace('sign-in.html?next=my-suggestions.html'); return; }
  var list = JSON.parse(localStorage.getItem('tt-suggestions') || '[]'), box = document.querySelector('.sugg-list');
  var esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  document.querySelector('[data-count]').textContent = list.length + (list.length === 1 ? ' suggestion' : ' suggestions');
  document.querySelector('.empty').hidden = list.length > 0;
  box.innerHTML = list.map(function (s) { return '<article class="sugg"><h2>' + esc(s.ref) + ' · ' + esc(s.date) + '</h2><p>' + esc(s.text) + '</p><span class="status"><i></i>' + esc(s.status) + '</span></article>'; }).join('');
})();
