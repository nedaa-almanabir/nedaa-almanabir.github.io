/* Announcement ticker: reads /announcements.json. No third-party code. */
(function () {
  if (window.__ntk) return; window.__ntk = 1;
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
