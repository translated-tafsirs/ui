/* Reviewer pages: queue, change detail, verify, raise a change. Demo data in this browser. */
(function () {
  var T = window.TT, q = new URLSearchParams(location.search);
  var s = T && T.session && T.session();
  if (q.get('as') && s) { s.role = q.get('as'); localStorage.setItem('tt-session', JSON.stringify(s)); }
  var ok = s && (s.role === 'reviewer' || s.role === 'maintainer');
  if (!ok) { location.replace('reviewers-only.html'); return; }
  var isM = s.role === 'maintainer';
  var KEY = 'tt-changes-v2';
  var base = [
    { id: 1, title: 'Clearer wording for “Ar-Rabb”', ref: 'Ibn Kathir · 1:2 to 1:4', n: 2, date: '10 Dec', status: 'Open', by: 'Aisha', kind: 'fix', range: 'Al-Fatihah 1:2 to 1:4' },
    { id: 2, title: 'Spelling in the second line', ref: 'Ibn Kathir · 1:5 to 1:7', n: 0, date: '10 Dec', status: 'Open', by: 'Aisha', kind: 'fix', range: 'Al-Fatihah 1:5 to 1:7' },
    { id: 3, title: 'Meaning of “Ad-Din”', ref: 'Ibn Kathir · 1:4', n: 4, date: '9 Dec', status: 'Disputed', by: 'Aisha', kind: 'fix', range: 'Al-Fatihah 1:4' },
    { id: 5, title: 'Flag: \u201clinguistically means\u201d reads awkwardly', ref: 'Ibn Kathir \u00b7 1:2', n: 1, date: '10 Dec', status: 'Open', by: 'Aisha', kind: 'flag', range: 'Al-Fatihah 1:2' },
    { id: 4, title: 'Grammar fix', ref: 'Ibn Kathir · 1:1', n: 1, date: '8 Dec', status: 'Approved', by: 'Aisha', kind: 'fix', range: 'Al-Fatihah 1:1' }
  ];
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || base; } catch (e) { return base; } }
  function save(l) { localStorage.setItem(KEY, JSON.stringify(l)); }
  var list = load();
  var $ = function (x) { return document.querySelector(x); };

  var ql = $('.qlist');
  if (ql) {
    var f = 'All';
    if (isM) {
      $('[data-qtitle]').textContent = 'Final review'; $('[data-qlead]').textContent = 'Approved by a reviewer, waiting for a maintainer';
      var cw = $('.chips'); cw.innerHTML = ['Waiting:Approved', 'Disputed:Disputed', 'Merged:Merged', 'All:All'].map(function (x, i) { var p = x.split(':'); return '<button class="chip" data-f="' + p[1] + '" aria-pressed="' + (i === 0) + '">' + p[0] + '</button>'; }).join('');
      f = 'Approved';
    }
    function draw() {
      var items = list.filter(function (c) { return f === 'All' || c.status === f; });
      ql.innerHTML = items.length ? '' : '<p class="empty-q">Nothing here.</p>';
      items.forEach(function (c) {
        var a = document.createElement('a'); a.className = 'qcard'; a.href = 'change.html?id=' + c.id;
        a.innerHTML = '<span><b></b><small></small></span><span class="pill pill--' + c.status + '">' + c.status + '</span>';
        a.querySelector('b').textContent = c.title;
        a.querySelector('small').textContent = c.ref + ' · ' + c.n + (c.n === 1 ? ' comment' : ' comments') + ' · ' + c.date;
        ql.appendChild(a);
      });
    }
    document.querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { f = b.dataset.f; document.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
    draw();
  }

  var det = $('.detail');
  if (det) {
    var c = list.filter(function (x) { return x.id == (q.get('id') || 1); })[0] || list[0];
    var cur = 'Ar-Rabb is the owner who has full authority over his property. Ar-Rabb, linguistically means, the master or the one who has the authority to lead.';
    var proposed = c.id === 1 ? '<del>owner who has</del><ins>Master, the one who sets things right, with</ins>' : '';
    $('[data-title]').textContent = c.title;
    $('[data-meta]').textContent = 'Ibn Kathir · Hausa · ' + c.range + ' · suggested by ' + c.by + ' · ' + c.date;
    var pill = $('[data-pill]'); function setPill() { pill.textContent = c.status; pill.className = 'pill pill--' + c.status; }
    setPill();
    $('[data-cur]').textContent = cur;
    if (c.kind === 'flag') {
      $('[data-prop]').innerHTML = 'No fix proposed yet. A reader flagged \u201clinguistically means\u201d as unclear.<br><a class="btn btn--secondary" style="margin-top:12px" href="suggest-a-fix.html">Propose a fix</a>';
      $('[data-rev] [data-act=approve]').textContent = 'Propose a fix';
      $('[data-rev] [data-act=dispute]').textContent = 'Dispute the flag';
      $('[data-rev] .note-s').textContent = 'Proposing a fix opens the editor with the current wording.';
      det.querySelector('.comments .list').innerHTML = '<div class="cm"><b>Yusuf \u00b7 reviewer</b><small>10 Dec, 14:02</small><p>Agreed, it reads like a list. I\u2019m not sure of the best wording yet.</p></div>';
    } else
    $('[data-prop]').innerHTML = 'Ar-Rabb is the <ins>Master, the one who sets things right, with</ins><del>owner who has</del> full authority over <ins>what He owns.</ins><del>his property.</del>';
    var msg = $('[data-msg]'), ban = $('[data-banner]');
    function banner() { ban.hidden = c.status !== 'Merged'; if (!ban.hidden) ban.innerHTML = 'Merged by ' + s.name + ', a maintainer \u00b7 just now. It is live on the reading page for ' + c.range + ', and ' + c.by + ' has been told. <a href="read-al-fatihah-2-4.html?state=reviewed-history">See it on the reading page</a>'; }
    banner();
    function setActions() {
      $('[data-rev]').hidden = isM ? c.status !== 'Open' : false;
      $('[data-rev]').hidden = c.status !== 'Open' && c.status !== 'Disputed' && !isM;
      $('[data-mnt]').hidden = !(isM && c.status === 'Approved');
      $('[data-rev] [data-act=approve]').hidden = c.status !== 'Open';
      $('[data-rev] [data-act=dispute]').hidden = c.status !== 'Open';
    }
    function commit(st, text) { c.status = st; save(list); setPill(); setActions(); banner(); msg.textContent = text; T.toast && T.toast(text); }
    setActions();
    det.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]'); if (!a) return;
      var k = a.dataset.act;
      if (k === 'approve' && c.kind === 'flag') { location.href = 'suggest-a-fix.html'; return; }
      if (k === 'approve') commit('Approved', 'Approved. It now waits for a maintainer to merge.');
      if (k === 'dispute') $('#dispute').showModal();
      if (k === 'merge') $('#merge').showModal();
      if (k === 'sendback') $('#back').showModal();
      if (k === 'close') a.closest('dialog').close();
      if (k === 'send-dispute') { a.closest('dialog').close(); commit('Disputed', 'Disputed. ' + c.by + ' will see your reason.'); }
      if (k === 'do-merge') { a.closest('dialog').close(); commit('Merged', 'Merged. The passage now shows the new wording.'); }
      if (k === 'do-back') { a.closest('dialog').close(); commit('Open', 'Sent back to the reviewers with your reason.'); }
    });
    var send = $('[data-send]'), ta = $('[data-cm]'), cl = $('.comments .list');
    send.addEventListener('click', function () { var v = ta.value.trim(); if (!v) { ta.focus(); return; } var d = document.createElement('div'); d.className = 'cm'; d.innerHTML = '<b></b><small>just now</small><p></p>'; d.querySelector('b').textContent = s.name + ' · ' + s.role; d.querySelector('p').textContent = v; cl.appendChild(d); ta.value = ''; });
  }

  var ver = $('.verify');
  if (ver) {
    var boxes = ver.querySelectorAll('input[type=checkbox]'), mk = $('[data-mark]'), vm = $('[data-vmsg]');
    mk.addEventListener('click', function () {
      var all = [].every.call(boxes, function (b) { return b.checked; });
      if (!all) { vm.textContent = 'Tick all three checks first.'; return; }
      vm.textContent = 'Marked as checked. It now waits for a maintainer to approve.'; T.toast && T.toast('Sent to a maintainer for approval');
    });
  }

  var rc = $('.raise');
  if (rc) {
    rc.querySelector('[data-go]').addEventListener('click', function () {
      var k = rc.querySelector('input[name=kind]:checked');
      if (!k) { rc.querySelector('.wz-err').textContent = 'Choose what you want to do.'; return; }
      location.href = k.value === 'fix' ? 'suggest-a-fix.html' : 'change.html?id=5';
    });
  }
})();
