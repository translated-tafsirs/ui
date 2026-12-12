/* Landing page behaviour: language tabs (live demo) and the checking steps. No dependencies. */
(function () {
  var data = {
    ha: { name: 'Hausa', ayah: 'Godiya ta tabbata ga Allah, Ubangijin halittu;', credit: 'Abubakar Mahmoud Gumi' },
    sd: { name: 'Sindhi', ayah: 'سڀ ساراھ (خاص) جھانن جي پالڻھار الله کي جڳائي.', credit: 'Taj Mehmood Amroti' },
    sw: { name: 'Swahili', ayah: 'Sifa njema zote ni za Mwenyezi Mungu, Mola Mlezi wa viumbe vyote;', credit: 'Ali Muhsin Al-Barwani' },
    zh: { name: 'Chinese', ayah: '一切赞颂全归真主，众世界 的主，', credit: 'Ma Jian' },
    ja: { name: 'Japanese', ayah: '万有の主，アッラーにこそ凡ての称讃あれ，', credit: 'Ryoichi Mita' }
  };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var demo = document.querySelector('.demo');
  if (demo) {
    var tabs = demo.querySelectorAll('[role=tab]');
    var timer;
    var show = function (code) {
      var d = data[code];
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.lang === code)); t.tabIndex = t.dataset.lang === code ? 0 : -1; });
      var tr = demo.querySelector('.demo__translation');
      tr.textContent = d.ayah; tr.lang = code === 'ha' || code === 'sw' ? (code === 'ha' ? 'ha' : 'sw') : code; tr.dir = code === 'sd' ? 'rtl' : 'ltr';
      demo.querySelector('.demo__credit').textContent = 'Ayah translation: ' + d.credit + ' · Quran.com';
      demo.querySelectorAll('.js-name').forEach(function (n) { n.textContent = d.name; });
      demo.dataset.stage = 'translating';
      clearTimeout(timer);
      timer = setTimeout(function () { demo.dataset.stage = 'ready'; }, reduce ? 0 : 2400);
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t.dataset.lang); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { var next = tabs[(i + n + tabs.length) % tabs.length]; next.focus(); show(next.dataset.lang); e.preventDefault(); }
      });
    });
    show('ha');
  }
  var steps = document.querySelectorAll('.step');
  var visuals = document.querySelectorAll('.visual');
  steps.forEach(function (s, i) {
    s.addEventListener('click', function () {
      steps.forEach(function (o, j) { o.setAttribute('aria-selected', String(i === j)); });
      visuals.forEach(function (v, j) { v.classList.toggle('is-on', i === j); });
    });
  });
})();
