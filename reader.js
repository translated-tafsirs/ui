/* Reader: Arabic switch, language and tafsir menus. Text for other languages is the demo text from the design
   until the pipeline output and the API are wired in. */
(function () {
  var sw = document.querySelector('[data-arabic-switch]'), ar = document.querySelector('.tafsir__arabic');
  if (sw && ar) sw.addEventListener('change', function () { ar.hidden = !sw.checked; });

  var data = {};
  try { data = JSON.parse(document.getElementById('lang-data').textContent); } catch (e) {}
  var LANGS = [['en', 'English', 'English'], ['ha', 'Hausa', 'Hausa'], ['sd', 'Sindhi', 'Sindhi · سنڌي'], ['sw', 'Swahili', 'Swahili · Kiswahili'], ['zh', 'Chinese', 'Chinese · 中文'], ['ja', 'Japanese', 'Japanese · 日本語']];
  var TAFSIRS = ['Ibn Kathir', 'Al-Mukhtasar', 'Maarif-ul-Quran', 'Al-Jalalayn', 'Tazkirul Quran'];
  var state = { lang: 'en', tafsir: 'Ibn Kathir' };
  var rows = document.querySelectorAll('[data-tr]'), credit = document.querySelector('[data-credit]');
  var text = document.querySelector('[data-text]'), trust = document.querySelector('[data-trust]');
  var trustOk = trust.innerHTML;
  var alertIcon = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-circle-alert"/></svg>';

  function render() {
    var L = LANGS.filter(function (l) { return l[0] === state.lang; })[0], d = data[state.lang];
    rows.forEach(function (r, i) {
      r.textContent = d ? d.tr[i] : r.dataset.tr;
      r.lang = d ? state.lang : 'en'; r.dir = state.lang === 'sd' && d ? 'rtl' : 'ltr';
      r.classList.toggle('is-rtl', state.lang === 'sd' && !!d);
    });
    credit.textContent = d ? d.credit : 'Translation: Saheeh International · Quran.com';
    var en = state.lang === 'en';
    if (en && state.tafsir === 'Ibn Kathir') { text.textContent = text.dataset.text; trust.innerHTML = trustOk; }
    else {
      text.textContent = en ? 'Demo text. The English text of ' + state.tafsir + ' for this passage appears here once it is loaded from QUL.'
        : 'Demo text. The ' + L[1] + ' translation of this ' + state.tafsir + ' passage appears here once the team\'s pipeline has translated it from the Arabic.';
      trust.innerHTML = en ? trustOk.replace('Ibn Kathir in English', state.tafsir + ' in English')
        : alertIcon + '<p><strong>Not reviewed yet</strong><span>Translated by AI from the scholar\'s Arabic on QUL, and shown beside the original. A person hasn\'t checked it yet.</span></p>';
    }
    trust.classList.toggle('is-unreviewed', !en);
    text.dir = 'ltr'; text.lang = 'en';
    document.querySelector('[data-menu=lang] .select span:not(.sr-only)').textContent = L[1];
    document.querySelector('[data-menu=tafsir] .select span:not(.sr-only)').textContent = state.tafsir;
  }

  function closeAll(except) {
    document.querySelectorAll('.menu-wrap').forEach(function (w) {
      if (w === except) return;
      w.querySelector('.menu').hidden = true; w.querySelector('.select').setAttribute('aria-expanded', 'false');
    });
  }
  document.querySelectorAll('.menu-wrap').forEach(function (w) {
    var btn = w.querySelector('.select'), ul = w.querySelector('.menu'), kind = w.dataset.menu;
    var items = kind === 'lang' ? LANGS.map(function (l) { return { v: l[0], label: l[2], isNew: l[0] !== 'en' }; })
      : TAFSIRS.map(function (t) { return { v: t, label: t }; });
    ul.innerHTML = items.map(function (it) {
      return '<li role="option" tabindex="-1" data-v="' + it.v + '"><span class="menu__tick"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"/></svg></span><span class="menu__label">' + it.label + '</span>' + (it.isNew ? '<span class="menu__new">New</span>' : '') + '</li>';
    }).join('');
    function sync() {
      ul.querySelectorAll('li').forEach(function (li) { li.setAttribute('aria-selected', String(li.dataset.v === (kind === 'lang' ? state.lang : state.tafsir))); });
    }
    function open() { closeAll(w); ul.hidden = false; btn.setAttribute('aria-expanded', 'true'); sync(); (ul.querySelector('[aria-selected=true]') || ul.firstChild).focus(); }
    function close() { ul.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () { ul.hidden ? open() : close(); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } });
    ul.addEventListener('click', function (e) { var li = e.target.closest('li'); if (!li) return; state[kind === 'lang' ? 'lang' : 'tafsir'] = li.dataset.v; close(); btn.focus(); render(); });
    ul.addEventListener('keydown', function (e) {
      var li = document.activeElement, all = [].slice.call(ul.querySelectorAll('li')), i = all.indexOf(li);
      if (e.key === 'ArrowDown') { e.preventDefault(); all[(i + 1) % all.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); all[(i - 1 + all.length) % all.length].focus(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.click(); }
      else if (e.key === 'Escape' || e.key === 'Tab') { close(); btn.focus(); }
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.menu-wrap')) closeAll(); });
  render();
})();

/* Failure and loading states (Figma D5 Read · Loading / Commentary unavailable).
   Shown for ?state=loading or ?state=unavailable; the live data layer will set the same states on real failures. */
(function () {
  var st = new URLSearchParams(location.search).get('state');
  var card = document.querySelector('.tafsir__card'), group = document.querySelector('.ayahs, [data-ayahs]');
  if (!st || !card) return;
  if (st === 'unavailable') {
    card.innerHTML = '<div class="err-inline" role="alert"><h2>Commentary is temporarily unavailable</h2><p>The ayahs above are still here. The tafsir didn’t load, so we can’t show Ibn Kathir right now.</p><button class="btn btn--secondary" type="button" onclick="location.href=location.pathname">Try again</button></div>';
  }
  if (st === 'loading') {
    var rows = document.querySelectorAll('[data-tr]'); rows.forEach(function (r) { r.textContent = ''; r.classList.add('skeleton'); });
    var s = document.createElement('p'); s.className = 'loading-note'; s.setAttribute('role', 'status'); s.textContent = 'Loading the ayahs from Quran.com';
    card.parentNode.insertBefore(s, card); card.hidden = true;
  }
})();

/* Hausa states from Figma: ?state=reviewed | reviewed-history | translating | not-translated */
(function () {
  var st = new URLSearchParams(location.search).get('state');
  if (['reviewed', 'reviewed-history', 'translating', 'not-translated'].indexOf(st) < 0) return;
  var li = document.querySelector('[data-menu=lang] li[data-v=ha]'); if (li) { li.click(); document.activeElement.blur(); }
  var text = document.querySelector('[data-text]'), trust = document.querySelector('[data-trust]'), card = document.querySelector('.tafsir__card');
  var head = card.querySelector('.tafsir__range');
  if (st === 'translating') {
    text.outerHTML = '<div class="state-note" role="status"><h2>Translating from the Arabic into Hausa</h2><p>The ayahs above are published translations. Only the commentary is being translated.</p><div class="skeleton" style="width:90%"></div><div class="skeleton" style="width:80%"></div><div class="skeleton" style="width:60%"></div></div>';
    trust.hidden = true;
  } else if (st === 'not-translated') {
    text.outerHTML = '<div class="state-note"><h2>Not translated into Hausa yet</h2><p>It is waiting in the queue. Meanwhile, here is the scholar’s Arabic.</p><p class="tafsir__arabic-text" lang="ar" dir="rtl">والرب هو : المالك المتصرف ، ويطلق في اللغة على السيد ، وعلى المتصرف للإصلاح</p><small>The scholar’s Arabic · Tafsir Ibn Kathir on QUL · never changed by AI</small></div>';
    trust.hidden = true;
  } else {
    trust.querySelector('strong').textContent = 'Reviewed';
    trust.querySelector('span').textContent = 'Checked line by line by a Hausa reviewer against the scholar’s Arabic. Translated by AI, then corrected by a person.';
    trust.classList.remove('is-unreviewed'); var u = trust.querySelector('use'); if (u) u.setAttribute('href', '#i-circle-check');
    var d = document.createElement('details'); d.className = 'history'; if (st === 'reviewed-history') d.open = true;
    d.innerHTML = '<summary>Fix history · 3 changes</summary><ol><li><time>10 Dec</time><b>Translated from the Arabic by AI</b><span>Ayahs inside use published translations.</span></li><li><time>11 Dec</time><b>A reader suggested a fix</b><span>Meaning: “owner who has authority” became “the Master, who sets things right”.</span></li><li><time>11 Dec</time><b>A Hausa reviewer approved the fix</b><span>Checked against the Arabic. The change is kept in the history.</span></li><li><time>12 Dec</time><b>Reviewed line by line</b><span>Shown with a tick on this passage.</span></li></ol>';
    trust.parentNode.insertBefore(d, trust.nextSibling);
  }
})();
