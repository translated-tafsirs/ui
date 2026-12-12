/* Sign-in page, My notes and the note composer. Notes are kept in this browser (localStorage), as the design says. */
(function () {
  var T = window.TT, q = new URLSearchParams(location.search);

  var si = document.querySelector('[data-signin]');
  if (si) si.addEventListener('click', function () { T.signIn('Aisha'); location.href = q.get('next') || 'surahs.html'; });

  /* My notes */
  var grid = document.querySelector('.notes__grid');
  if (grid) {
    var all = T.notes(), search = document.querySelector('.search input'), count = document.querySelector('[data-count]');
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var bm = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18l-7-5-7 5z"/></svg>';
    var draw = function () {
      var term = (search.value || '').toLowerCase();
      var list = all.filter(function (n) { return !term || (n.text + n.quote + n.ref + n.lang).toLowerCase().indexOf(term) > -1; });
      count.textContent = all.length + (all.length === 1 ? ' note' : ' notes') + ' · kept on this device';
      document.querySelector('.empty').hidden = all.length > 0; document.querySelector('.notes__tools').hidden = !all.length;
      grid.innerHTML = list.map(function (n) {
        return '<article class="note-card"><p class="note-card__ref">' + bm + esc(n.ref) + '</p><p class="note-card__quote">' + esc(n.quote) + '</p><p class="note-card__text">' + esc(n.text) + '</p><p class="note-card__foot"><span>' + esc(n.date) + '</span><span>' + esc(n.lang) + ' · <button class="note-card__del" type="button" data-del="' + n.id + '">Delete</button></span></p></article>';
      }).join('');
    };
    search.addEventListener('input', draw);
    grid.addEventListener('click', function (e) { var d = e.target.closest('[data-del]'); if (!d) return; all = all.filter(function (n) { return String(n.id) !== d.dataset.del; }); T.saveNotes(all); draw(); T.toast('Note deleted'); });
    draw();
  }

  /* Composer on a reader page */
  var open = document.querySelector('[data-add-note]'), comp = document.querySelector('.composer');
  if (open && comp) {
    open.addEventListener('click', function (e) {
      e.preventDefault();
      if (!T.session()) { location.href = 'sign-in.html?next=' + encodeURIComponent(location.pathname.split('/').pop()); return; }
      comp.hidden = false; comp.querySelector('textarea').focus();
    });
    comp.querySelector('[data-cancel]').addEventListener('click', function () { comp.hidden = true; });
    comp.addEventListener('submit', function (e) {
      e.preventDefault();
      var ta = comp.querySelector('textarea'), v = ta.value.trim(); if (!v) { ta.focus(); return; }
      var langName = document.querySelector('[data-menu=lang] .select span').textContent;
      var notes = T.notes(), d = new Date();
      notes.unshift({ id: Date.now(), ref: comp.dataset.ref, quote: document.querySelector('[data-text]').textContent.slice(0, 120), text: v, lang: langName, date: d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'short' }) });
      T.saveNotes(notes); ta.value = ''; comp.hidden = true; T.toast('Note saved. See it in My notes.');
    });
  }
})();
