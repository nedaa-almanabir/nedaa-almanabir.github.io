/* Nidaa al-Manabir: home khutba list loads on demand, then filters as before. */
(function () {
  var list = document.getElementById('list'),
      q = document.getElementById('q'),
      count = document.getElementById('count'),
      empty = document.getElementById('empty');
  if (!list || !q) return;
  var chips = [].slice.call(document.querySelectorAll('.chip')),
      rows = [], topic = '', state = 0;

  function norm(s) {
    return String(s).replace(/[\u064B-\u065F\u0670]/g, '').replace(/[إأآ]/g, 'ا')
      .replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase();
  }
  function ar(x) {
    return String(x).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function apply() {
    var v = norm(q.value.trim()), c = 0;
    rows.forEach(function (r) {
      var ok = (!topic || r.dataset.topic === topic) && (!v || norm(r.dataset.text).indexOf(v) > -1);
      r.hidden = !ok;
      if (ok) c++;
    });
    if (empty) empty.hidden = c > 0;
    if (count) count.textContent = rows.length ? ar(c) + ' من ' + ar(rows.length) + ' خطب' : '';
  }
  /* topic card numbers come from the same rows the filter uses */
  function topicCounts(rr) {
    var c = {}, i, m;
    for (i = 0; i < rr.length; i++) {
      m = /data-topic="([^"]*)"/.exec(rr[i]);
      if (m) c[m[1]] = (c[m[1]] || 0) + 1;
    }
    return c;
  }
  var ARD='٠١٢٣٤٥٦٧٨٩';
  function toAr(x){return String(x).replace(/[0-9]/g,function(d){return ARD[+d];});}
  function syncCards(rr) {
    var cards = [].slice.call(document.querySelectorAll('.tcard'));
    if (!cards.length) return;
    var c = topicCounts(rr);
    cards.forEach(function (card) {
      var b = card.querySelector('b'), n = card.querySelector('.n');
      if (!b || !n) return;
      var k = b.textContent.trim();
      if (c[k] != null) n.textContent = toAr(c[k]) + ' خطبة';
    });
    var tc = document.getElementById('topic-count');
    if (tc) tc.textContent = toAr(Object.keys(c).length);
  }
  function render(data) {
    list.innerHTML = data.join('');
    rows = [].slice.call(list.querySelectorAll('.row'));
    list.setAttribute('aria-busy', 'false');
    state = 2;
    syncCards(data);
    apply();
  }
  function fail() {
    state = 0;
    list.setAttribute('aria-busy', 'false');
    list.innerHTML = '<p class="note">تعذّر تحميل القائمة. <a href="khutbati.html">فهرس كل الخطب على الموقع</a></p>';
  }
  function leadOrder(rows) {
    var best = '', i, m;
    for (i = 0; i < rows.length; i++) {
      m = /awqaf-(\d{4}-\d{2}-\d{2})/.exec(rows[i]);
      if (m && m[1] > best) best = m[1];
    }
    if (!best) return rows;
    var ours = [], min = [], rest = [], key = 'awqaf-' + best;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].indexOf(key) > -1) { (/ministry/.test(rows[i]) ? min : ours).push(rows[i]); }
      else { rest.push(rows[i]); }
    }
    return ours.concat(min, rest);
  }
  function setCount(rows) {
    var sc = document.getElementById('sermon-count');
    if (sc) sc.textContent = toAr(rows.length);
  }
  function setNext(rows) {
    var el = document.getElementById('next-khutba');
    if (!el) return;
    var best = '', i, m;
    for (i = 0; i < rows.length; i++) {
      m = /awqaf-(\d{4}-\d{2}-\d{2})/.exec(rows[i]);
      if (m && m[1] > best) best = m[1];
    }
    if (!best) return;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].indexOf('awqaf-' + best) > -1 && !/ministry/.test(rows[i])) {
        var href = (rows[i].match(/href="([^"]+)"/) || [])[1];
        if (href) el.setAttribute('href', href);
        return;
      }
    }
  }
  function load() {
    if (state) return;
    state = 1;
    if (count) count.textContent = 'جارٍ تحميل القائمة…';
    fetch('/khutba-list.json').then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json();
    }).then(function (d) {
      setNext(d.rows || d);
      setCount(d.rows || d);
      render(leadOrder(d.rows || d));
    }).catch(fail);
  }
  q.addEventListener('input', function () { if (state !== 2) load(); apply(); });
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      topic = b.dataset.t;
      chips.forEach(function (x) { x.classList.toggle('on', x === b); });
      if (state !== 2) load();
      apply();
    });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { o.disconnect(); load(); } });
    }, { rootMargin: '600px' }).observe(list);
  } else {
    setTimeout(load, 400);
  }
  function prime() {
    fetch('/khutba-list.json').then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json();
    }).then(function (d) {
      var rr = d.rows || d;
      syncCards(rr);
      setCount(rr);
    }).catch(function () {});
  }
  prime();
  apply();
})();
