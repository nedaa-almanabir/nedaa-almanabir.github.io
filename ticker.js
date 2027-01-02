/* Announcement ticker: reads /announcements.json. No third-party code. */
(function () {
  if (window.__ntk) return; window.__ntk = 1;

  /* توقيع المصمم تحت اسم الموقع في الترويسة والتذييل */
  try {
    var credit = 'الموقع من تصميم تامر نبوي الصادق';
    var hero = document.querySelector('.hero');
    if (hero && !hero.querySelector('.nm-designer')) {
      var d1 = document.createElement('p');
      d1.className = 'nm-designer'; d1.textContent = credit;
      var sub = hero.querySelector('.sub') || hero.querySelector('.title');
      if (sub && sub.parentNode) sub.parentNode.insertBefore(d1, sub.nextSibling);
      else hero.appendChild(d1);
    }
    var foot = document.querySelector('.foot');
    if (foot && !foot.querySelector('.nm-designer')) {
      var d2 = document.createElement('p');
      d2.className = 'nm-designer'; d2.textContent = credit;
      foot.appendChild(d2);
    }
  } catch (e) {}

  /* زرار الرئيسية: تبويب أول في القائمة + زرار عائم في كل صفحة */
  try {
    var house = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3l9 8h-3v9h-4v-6H10v6H6v-9H3z"/></svg>';
    var navEl = document.querySelector('.nav');
    if (navEl && !navEl.querySelector('.nm-home-tab')) {
      var tab = document.createElement('a');
      tab.className = 'nm-home-tab'; tab.href = '/index.html';
      tab.innerHTML = house + '<span>الرئيسية</span>';
      navEl.insertBefore(tab, navEl.firstChild);
    }
    if (!document.querySelector('.nm-home')) {
      var home = document.createElement('a');
      home.className = 'nm-home'; home.href = '/index.html';
      home.setAttribute('aria-label', 'العودة إلى الصفحة الرئيسية');
      home.innerHTML = house + '<span>الرئيسية</span>';
      document.body.appendChild(home);
    }
  } catch (e) {}

  /* تبويبات مهمة ظاهرة والباقي تحت «المزيد» */
  try {
    var navMain = document.querySelector('.nav');
    var pageLang = (document.documentElement.lang || 'ar').slice(0, 2);
    if (navMain && pageLang === 'ar' && !navMain.querySelector('.nm-more')) {
      var wanted = [
        ['/index.html', 'الرئيسية'],
        ['tahmil-alkhutab.html', 'الخطب'],
        ['maktaba.html', 'المكتبة'],
        ['books.html', 'الكتب'],
        ['khutbat-aljumua-alqadima.html', 'خطبة الجمعة']
      ];
      function baseName(h) { return (h || '').split('#')[0].split('/').pop(); }
      var links = Array.prototype.slice.call(navMain.querySelectorAll(':scope > a'));
      var used = [], mainTabs = [];
      wanted.forEach(function (w) {
        var found = null;
        links.forEach(function (a) {
          if (found || used.indexOf(a) >= 0) return;
          var href = a.getAttribute('href') || '';
          if (w[0] === '/index.html') {
            if (href === '/index.html' || href === 'index.html' || href === '/') found = a;
          } else if (baseName(href) === baseName(w[0])) found = a;
        });
        if (!found) { found = document.createElement('a'); found.href = w[0]; }
        used.push(found);
        found.innerHTML = '<span>' + w[1] + '</span>';
        mainTabs.push(found);
      });
      var rest = links.filter(function (a) { return used.indexOf(a) < 0; });
      rest.forEach(function (a) {
        var s = a.querySelector('span');
        if (s) a.innerHTML = '<span>' + s.textContent + '</span>';
      });
      navMain.innerHTML = '';
      mainTabs.forEach(function (a) { navMain.appendChild(a); });
      if (rest.length) {
        var det = document.createElement('details');
        det.className = 'more nm-more';
        var sum = document.createElement('summary');
        sum.innerHTML = '<span>المزيد</span>';
        sum.setAttribute('aria-label', 'المزيد من أقسام الموقع');
        var panel = document.createElement('div');
        panel.className = 'nm-more-panel';
        rest.forEach(function (a) { panel.appendChild(a); });
        det.appendChild(sum);
        det.appendChild(panel);
        navMain.appendChild(det);
        if (panel.querySelector('[aria-current="page"]')) det.classList.add('nm-more-current');
        document.addEventListener('click', function (e) {
          if (det.open && !det.contains(e.target)) det.open = false;
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') det.open = false;
        });
      }
      navMain.classList.add('nm-nav-ready');
    }
  } catch (e) {}
  var css = '.ntk{display:flex;align-items:stretch;background:#0f4d3a;color:#fff;font-size:16px;line-height:1.5;direction:rtl;border-bottom:2px solid #b8913a;font-family:inherit}' +
    '.ntk-l{flex:none;background:#b8913a;color:#20302a;font-weight:700;padding:6px 14px;display:flex;align-items:center}' +
    '.ntk-v{flex:1;min-width:0;overflow:hidden;position:relative;display:flex;align-items:center}' +
    '.ntk-t{display:inline-flex;white-space:nowrap;will-change:transform;animation:ntk-run var(--d,30s) linear infinite}' +
    '.ntk-g{display:inline-flex;flex:none}' +
    '.ntk-i{display:inline-block;padding:6px 22px;color:#fff;text-decoration:none}' +
    'a.ntk-i:hover,a.ntk-i:focus{text-decoration:underline;color:#ffe9a8}' +
    '.ntk-i+.ntk-i:before{content:"\\2022";color:#b8913a;margin-inline-end:22px;margin-inline-start:-22px}' +
    '.ntk-b{flex:none;background:transparent;border:0;color:#fff;font-size:16px;padding:0 14px;cursor:pointer;font-family:inherit}' +
    '.ntk-b:focus-visible,a.ntk-i:focus-visible{outline:2px solid #ffe9a8;outline-offset:-2px}' +
    '.ntk:hover .ntk-t,.ntk:focus-within .ntk-t,.ntk.ntk-p .ntk-t{animation-play-state:paused}' +
    '@keyframes ntk-run{from{transform:translateX(var(--s,50%))}to{transform:translateX(0)}}' +
    '@media (prefers-reduced-motion:reduce){.ntk-t{animation:none}.ntk-v{overflow-x:auto}.ntk-g[aria-hidden]{display:none}.ntk-b{display:none}}' +
    '@media (max-width:600px){.ntk{font-size:14px}.ntk-l{padding:6px 10px}.ntk-i{padding:6px 16px}}' +
    '@media print{.ntk{display:none}}';
  function go(d) {
    if (!d || !d.items) return;
    var now = new Date(), today = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    var items = d.items.filter(function (x) { return x && x.text && (!x.expires || x.expires >= today) && (!x.starts || x.starts <= today); });
    if (!items.length) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var bar = document.createElement('div'); bar.className = 'ntk'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', d.label || 'إعلانات');
    var lab = document.createElement('div'); lab.className = 'ntk-l'; lab.textContent = d.label || 'إعلانات';
    var view = document.createElement('div'); view.className = 'ntk-v';
    var track = document.createElement('div'); track.className = 'ntk-t';
    function group(hidden) {
      var g = document.createElement('div'); g.className = 'ntk-g'; if (hidden) g.setAttribute('aria-hidden', 'true');
      items.forEach(function (x) {
        var e;
        if (x.url) { e = document.createElement('a'); e.href = x.url; if (hidden) e.tabIndex = -1; } else { e = document.createElement('span'); }
        e.className = 'ntk-i'; e.textContent = x.text; g.appendChild(e);
      });
      return g;
    }
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ntk-b'; btn.setAttribute('aria-label', 'إيقاف مؤقت'); btn.textContent = '\u23F8';
    function setP(p) { bar.classList.toggle('ntk-p', p); btn.textContent = p ? '\u25B6' : '\u23F8'; btn.setAttribute('aria-label', p ? 'تشغيل' : 'إيقاف مؤقت'); }
    btn.addEventListener('click', function () { setP(!bar.classList.contains('ntk-p')); });
    view.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) return; setP(!bar.classList.contains('ntk-p')); });
    track.appendChild(group(false)); view.appendChild(track);
    bar.appendChild(lab); bar.appendChild(view); bar.appendChild(btn);
    document.body.insertBefore(bar, document.body.firstChild);
    var first = track.firstChild, gw = first.offsetWidth, vw = view.clientWidth, n = 1;
    while (gw * n < vw && n < 20) { n++; track.insertBefore(group(true), null); }
    var reps = n; /* first group is real, extra copies fill the width */
    var half = document.createDocumentFragment(); var kids = Array.prototype.slice.call(track.children);
    kids.forEach(function (k) { var c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); Array.prototype.forEach.call(c.querySelectorAll('a'), function (a) { a.tabIndex = -1; }); half.appendChild(c); });
    track.appendChild(half);
    var w = gw * reps;
    track.style.setProperty('--s', w + 'px');
    track.style.setProperty('--d', Math.max(12, Math.round(w / 55)) + 's');
  }
  function run() {
    fetch('/announcements.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(go).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* Share bar on khutba pages (WhatsApp first). No third-party code. */
(function () {
  function init() {
    var h = document.querySelector('h1.stitle');
    if (!h || document.getElementById('shb')) return;
    var url = location.origin + location.pathname;
    var title = h.textContent.trim();
    var m = document.querySelector('meta[name="description"]');
    var desc = m ? m.getAttribute('content') : '';
    var text = '📖 ' + title + (desc ? '\n' + desc : '') + '\n' + url + '\n— نداء المنابر';
    var css = document.createElement('style');
    css.textContent = '.shb{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.8rem 0;padding:.6rem;border:1px solid #c9a24b;border-radius:12px;background:#f7faf8}.shb b{flex:1 1 100%;font-size:1rem}.shb a,.shb button{font:inherit;font-size:1rem;padding:.5rem .9rem;border-radius:10px;border:1px solid #0f4d3a;background:#fff;color:#0f4d3a;text-decoration:none;cursor:pointer}.shb .wa{background:#25D366;border-color:#1da851;color:#073b1b;font-weight:700}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.className = 'shb'; d.id = 'shb';
    d.innerHTML = '<b>شارك الخطبة</b>';
    var wa = document.createElement('a');
    wa.className = 'wa'; wa.target = '_blank'; wa.rel = 'noopener';
    wa.href = 'https://wa.me/?text=' + encodeURIComponent(text);
    wa.textContent = 'واتساب';
    var fb = document.createElement('a');
    fb.target = '_blank'; fb.rel = 'noopener';
    fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    fb.textContent = 'فيسبوك';
    var cp = document.createElement('button');
    cp.type = 'button'; cp.textContent = 'انسخ نص المشاركة';
    cp.onclick = function () {
      var o = cp.textContent;
      function ok() { cp.textContent = 'تم النسخ'; setTimeout(function () { cp.textContent = o; }, 1500); }
      if (navigator.clipboard) { navigator.clipboard.writeText(text).then(ok); }
      else { var a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); ok(); }
    };
    d.appendChild(wa); d.appendChild(fb); d.appendChild(cp);
    h.parentNode.insertBefore(d, h.nextSibling);
    var old = document.querySelectorAll('p.note.share'); for (var i = 0; i < old.length; i++) old[i].remove();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Cookie/privacy notice: informational, remembered on this device only. */
(function(){
  try{ if(localStorage.getItem('nm-notice-ok')) return; }catch(e){}
  function go(){
    if(document.getElementById('nm-notice')) return;
    var d=document.createElement('div'); d.id='nm-notice'; d.setAttribute('role','region'); d.setAttribute('aria-label','إشعار الخصوصية');
    d.innerHTML='<p>نستخدم عدّادًا بسيطًا لا يضع ملفات تعريف ارتباط، ونحفظ تفضيلاتك (مثل حجم الخط) على جهازك فقط، وقد تستخدم Google ملفات تعريف ارتباط للإعلانات. <a href="/privacy.html">اقرأ التفاصيل</a></p><button type="button">موافق</button>';
    d.querySelector('button').onclick=function(){try{localStorage.setItem('nm-notice-ok','1')}catch(e){} d.remove();};
    document.body.appendChild(d);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();

/* Trust links in the footer of every page. */
(function(){
  function go(){
    var f=document.querySelector('p.copyright'); if(!f||f.getAttribute('data-nm')) return;
    f.setAttribute('data-nm','1');
    var p=document.createElement('p'); p.className='note'; p.style.textAlign='center';
    p.innerHTML='<a href="/about.html#shafafiya">الشفافية</a> · <a href="/manhaj-almawqi.html">منهجنا</a> · <a href="/privacy.html">الخصوصية</a> · <a href="/terms.html">الشروط</a> · <a href="/contact.html">تواصل معنا</a>';
    f.parentNode.insertBefore(p,f.nextSibling);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();

/* Nidaa al-Manabir: reader language, no embedded translation provider. */
(() => {
  'use strict';
  const start = () => {
  if (location.hostname !== 'nedaa-almanabir.com' || /Googlebot|GoogleOther|Google-InspectionTool|AdsBot-Google|Mediapartners-Google|bingbot|DuckDuckBot|YandexBot|Baiduspider|Applebot/i.test(navigator.userAgent)) return;
  const labels = { ar: 'العربية', id: 'Bahasa Indonesia', ur: 'اردو', ps: 'پښتو', fil: 'Filipino' };
  const ui = {
    ar: 'اقرأ بلغتك',
    id: 'Baca dalam bahasa Anda',
    ur: 'اپنی زبان میں پڑھیں',
    ps: 'په خپله ژبه یې ولولئ',
    fil: 'Basahin sa iyong wika'
  };
  const notes = { ar: 'تتوفر هذه اللغات لخطب مختارة. باقي الخطب متاحة بالعربية.', id: 'Bahasa ini tersedia untuk khutbah tertentu. Khutbah lainnya tersedia dalam bahasa Arab.', ur: 'یہ زبانیں منتخب خطبات کے لیے ہیں۔ باقی خطبات عربی میں دستیاب ہیں۔', ps: 'دا ژبې د ټاکلو خطبو لپاره شته. نورې خطبې په عربي ژبه دي.', fil: 'Available ang mga wikang ito sa piling khutbah. Nasa Arabic ang iba pang khutbah.' };
  const normalize = value => {
    const base = String(value || '').toLowerCase().split('-')[0];
    return base === 'in' ? 'id' : base === 'tl' ? 'fil' : Object.hasOwn(labels, base) ? base : '';
  };
  let saved = normalize((document.cookie.match(/(?:^|;\s*)nm_lang=([a-z]+)(?:;|$)/) || [])[1]);
  const save = lang => { document.cookie = `nm_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`; };
  const zones = { 'Asia/Jakarta':'id', 'Asia/Pontianak':'id', 'Asia/Makassar':'id', 'Asia/Jayapura':'id', 'Asia/Karachi':'ur', 'Asia/Kabul':'ps', 'Asia/Manila':'fil' };
  const regions = { ID:'id', PK:'ur', AF:'ps', PH:'fil' };
  const browser = (navigator.languages?.length ? navigator.languages : [navigator.language]).filter(Boolean);
  let region = '';
  try { region = new Intl.Locale(browser[0]).region || ''; } catch (_) {}
  const preferred = browser.map(normalize).find(Boolean) || regions[region] || zones[Intl.DateTimeFormat().resolvedOptions().timeZone] || 'ar';
  const pageLang = document.documentElement.lang;
  const links = {};
  for (const node of document.querySelectorAll('head link[rel="alternate"][hreflang][href]')) {
    const code = normalize(node.hreflang);
    const url = new URL(node.href);
    if (code && url.origin === location.origin && !url.search && !url.hash) links[code] = url.pathname;
  }
  // Following an original-Arabic link from a curated translation is a choice.
  if (pageLang === 'ar' && document.referrer) {
    try {
      const from = new URL(document.referrer);
      if (from.origin === location.origin && ['id','ur','ps','fil'].some(code => links[code] === from.pathname)) { save('ar'); saved = 'ar'; }
    } catch (_) {}
  }
  const lang = saved || preferred;
  if (!saved && pageLang === 'ar' && lang !== 'ar' && links[lang] && links[lang] !== location.pathname) {
    location.replace(links[lang] + location.hash);
    return;
  }
  if (pageLang !== 'ar') {
    // Curated translations have a pre-existing navigation bar. Do not translate them again.
    for (const link of document.querySelectorAll('a[hreflang][href]')) {
      const code = normalize(link.hreflang);
      if (code && links[code] === new URL(link.href).pathname && new URL(link.href).origin === location.origin) {
        link.addEventListener('click', () => save(code));
      }
    }
    return;
  }
  const host = document.querySelector('main');
  if (!host || !['id','ur','ps','fil'].every(code => links[code]) || document.getElementById('nm-reader-language')) return;
  const nav = document.createElement('nav');
  nav.id = 'nm-reader-language';
  nav.lang = lang;
  nav.dir = ['ar','ur','ps'].includes(lang) ? 'rtl' : 'ltr';
  nav.setAttribute('aria-label', ui[lang]);
  nav.style.cssText = 'margin:0 0 1rem;padding:.65rem .8rem;border:1px solid #e0d6bd;border-radius:.55rem;background:#faf6eb;color:#20302a';
  const title = document.createElement('strong');
  title.textContent = ui[lang];
  nav.append(title);
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;flex-wrap:wrap;gap:.4rem .9rem;margin:.25rem 0';
  for (const code of Object.keys(labels)) {
    const a = document.createElement('a');
    a.textContent = labels[code];
    a.lang = code;
    a.dir = ['ar','ur','ps'].includes(code) ? 'rtl' : 'ltr';
    if (code === 'ar') {
      a.href = location.pathname + location.search + location.hash;
      a.addEventListener('click', e => { save('ar'); if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { e.preventDefault(); nav.lang = 'ar'; nav.dir = 'rtl'; title.textContent = ui.ar; note.textContent = notes.ar; nav.setAttribute('aria-label',ui.ar); } });
    } else if (links[code]) {
      a.href = links[code];
      a.addEventListener('click', () => save(code));
    }
    row.append(a);
  }
  const note = document.createElement('small');
  note.textContent = notes[lang];
  nav.append(row, note);
  host.prepend(nav);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
