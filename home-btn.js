/* Floating home button: a clear way back to the homepage from every page. */
(function () {
  if (window.__nmHomeBtn) return;
  window.__nmHomeBtn = 1;
  var path = location.pathname.replace(/\/index\.html$/, '/');
  if (path === '/' || path === '/en/' || path === '/fr/') return;
  var lang = (document.documentElement.lang || 'ar').slice(0, 2);
  var labels = { ar: 'الرئيسية', en: 'Home', fr: 'Accueil' };
  var hrefs = { en: '/en/', fr: '/fr/' };
  var label = labels[lang] || labels.ar;
  function add() {
    if (!document.body || document.getElementById('nm-home-btn') || document.querySelector('.nm-home')) return;
    var style = document.createElement('style');
    style.textContent =
      '#nm-home-btn{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:10000;' +
      'display:inline-flex;align-items:center;gap:7px;background:#0f4d3a;color:#fff8e6;' +
      'border:2px solid #b8913a;border-radius:999px;padding:10px 18px;font:inherit;font-size:1rem;font-weight:700;' +
      'line-height:1.2;text-decoration:none;box-shadow:0 6px 20px rgba(15,77,58,.35)}' +
      '#nm-home-btn:hover{background:#14634c;color:#fff}' +
      '#nm-home-btn:focus-visible{outline:3px solid #e3c878;outline-offset:2px}' +
      '#nm-home-btn .nm-home-ic{font-size:1.15em;line-height:1}' +
      '@media (max-width:600px){#nm-home-btn{left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));padding:9px 15px;font-size:.95rem}}' +
      '@media print{#nm-home-btn{display:none!important}}';
    document.head.appendChild(style);
    var a = document.createElement('a');
    a.id = 'nm-home-btn';
    a.href = hrefs[lang] || '/';
    a.setAttribute('aria-label', lang === 'ar' ? 'العودة إلى الصفحة الرئيسية' : label);
    a.innerHTML = '<span class="nm-home-ic" aria-hidden="true">⌂</span><span></span>';
    a.lastChild.textContent = label;
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add, { once: true });
  else add();
})();
