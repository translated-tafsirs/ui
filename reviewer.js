/* Become a reviewer: 3 steps then done. Stored in this browser (role: reviewer) until the backend is connected. */
(function () {
  var T = window.TT, root = document.querySelector('.wz'); if (!root) return;
  var s = T.session();
  if (!s) { location.replace('sign-in.html?next=become-a-reviewer.html'); return; }
  if (s.role === 'reviewer') { /* already a reviewer */ }
  var steps = root.querySelectorAll('[data-step]'), cur = 1, err = root.querySelector('.wz-err');
  var names = { ha: 'Hausa', sd: 'Sindhi', sw: 'Swahili', zh: 'Chinese', ja: 'Japanese' };
  root.querySelectorAll('[data-name]').forEach(function (n) { n.textContent = s.name; });
  function go(n) { cur = n; err.textContent = ''; steps.forEach(function (e) { e.hidden = Number(e.dataset.step) !== n; }); window.scrollTo(0, 0); if (window.__wz) root.querySelector('[data-step="' + n + '"] h1').focus(); window.__wz = 1; }
  function langs() { return [].slice.call(root.querySelectorAll('input[name=lang]:checked')).map(function (i) { return names[i.value]; }); }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]'); if (!b) return; var to = b.dataset.go;
    if (to === 'next') {
      if (cur === 1) {
        if (!langs().length) { err.textContent = 'Pick at least one language.'; return; }
        if (!root.querySelector('input[name=ar]:checked')) { err.textContent = 'Say whether you can read the scholar\'s Arabic.'; return; }
        root.querySelectorAll('[data-lang]').forEach(function (n) { n.textContent = langs()[0]; });
        root.querySelector('[data-arshow]').hidden = root.querySelector('input[name=ar]:checked').value !== 'yes';
        go(2);
      } else if (cur === 2) { if (!root.querySelector('#fix').value.trim()) { err.textContent = 'Type your corrected version first.'; root.querySelector('#fix').focus(); return; }
        root.querySelector('[data-sum-lang]').textContent = langs().join(', ');
        root.querySelector('[data-sum-ar]').textContent = root.querySelector('input[name=ar]:checked').value === 'yes' ? 'Yes. You\'ll compare each line with the scholar\'s Arabic.' : 'No. You\'ll review grammar, spelling and style.';
        go(3);
      } else if (cur === 3) {
        if (root.querySelectorAll('.promises input:checked').length < 3) { err.textContent = 'Please agree to all three to continue.'; return; }
        s.role = 'reviewer'; s.languages = langs(); localStorage.setItem('tt-session', JSON.stringify(s)); go(4);
      }
    } else if (to === 'back') go(cur - 1);
  });
  go(1);
})();
