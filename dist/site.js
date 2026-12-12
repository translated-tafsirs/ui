/* Shared behaviour: mobile menu drawer. */
(function () {
  var btn = document.querySelector('.menu-button'), dr = document.getElementById('drawer');
  if (!btn || !dr) return;
  function set(open) {
    dr.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? dr.querySelector('.drawer__close') : btn).focus();
  }
  btn.addEventListener('click', function () { set(true); });
  dr.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dr.hidden) set(false); });
})();

/* Demo session. Real sign-in is Quran ID through the developers' backend; until it is wired, signing in stores a
   demo reader in this browser so the signed-in screens can be used. */
window.TT = (function () {
  var KEY = 'tt-session', NOTES = 'tt-notes';
  function get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  var T = {
    session: function () { return get(KEY, null); },
    signIn: function (name) { localStorage.setItem(KEY, JSON.stringify({ name: name || 'Aisha', role: 'reader' })); },
    signOut: function () { localStorage.removeItem(KEY); },
    notes: function () { return get(NOTES, []); },
    saveNotes: function (n) { localStorage.setItem(NOTES, JSON.stringify(n)); },
    toast: function (msg) {
      var t = document.querySelector('.toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toast', role: 'status' }));
      t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); }, 4000);
    }
  };
  var s = T.session(), btn = document.querySelector('.site-header .account-button');
  if (s && btn) {
    var wrap = document.createElement('div'); wrap.className = 'account-wrap';
    btn.parentNode.insertBefore(wrap, btn); wrap.appendChild(btn);
    btn.outerHTML = '<button class="account-button account-button--in" type="button" aria-expanded="false" aria-haspopup="menu"><span class="avatar" aria-hidden="true">' + s.name[0] + '</span><span>' + s.name + '</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px"><path d="m6 9 6 6 6-6"/></svg></button>';
    var nb = wrap.querySelector('button'), m = document.createElement('div');
    m.className = 'account-menu'; m.hidden = true; m.setAttribute('role', 'menu');
    m.innerHTML = '<p>Signed in as ' + s.name + '</p><a href="my-notes.html" role="menuitem">My notes</a><button type="button" role="menuitem" data-out>Sign out</button>';
    wrap.appendChild(m);
    nb.addEventListener('click', function (e) { e.stopPropagation(); m.hidden = !m.hidden; nb.setAttribute('aria-expanded', String(!m.hidden)); });
    document.addEventListener('click', function () { m.hidden = true; nb.setAttribute('aria-expanded', 'false'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { m.hidden = true; nb.focus(); } });
    m.querySelector('[data-out]').addEventListener('click', function () { T.signOut(); location.href = 'signed-out.html'; });
    var drawerBtn = document.querySelector('.drawer__panel .btn--primary'); if (drawerBtn) { drawerBtn.textContent = 'My notes'; drawerBtn.href = 'my-notes.html'; }
  }
  return T;
})();

/* Reviewers see "Review queue" in place of "Become a reviewer" */
(function () {
  var s = window.TT && TT.session && TT.session();
  if (!s || (s.role !== 'reviewer' && s.role !== 'maintainer')) return;
  var here = location.pathname.split('/').pop();
  var on = /^(review-queue|change|verify-passage|raise-a-change)\.html$/.test(here);
  document.querySelectorAll('a[href="become-a-reviewer.html"]').forEach(function (a) {
    if (a.closest('footer')) return;
    a.href = 'review-queue.html'; a.textContent = 'Review queue';
    if (on) a.setAttribute('aria-current', 'page');
  });
})();
