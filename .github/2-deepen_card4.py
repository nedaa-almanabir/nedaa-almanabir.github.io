# -*- coding: utf-8 -*-
# v9 share card: spacing fix + reliable mobile share (pre-built card, clear messages, visible QR)
import os

CARD_JS = r'''/*v9*/
/* نداء المنابر - بطاقة مشاركة للخطبة (1080x1350) مع QR، تعمل داخل المتصفح بلا خادم */
(function () {
  var AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var AR_D = '٠١٢٣٤٥٦٧٨٩';
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR_D[+d]; }); }
  function fmtDate(iso) {
    if (!iso) return '';
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
    if (!m) return iso;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    var days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
    return days[d.getDay()] + ' ' + ar(m[3]) + ' ' + AR_MONTHS[+m[2] - 1] + ' ' + ar(m[1]);
  }
  function star(c, x, y, r, col) {
    c.save(); c.translate(x, y); c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath();
    for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, rr = i % 2 ? r * 0.62 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    c.closePath(); c.stroke(); c.beginPath(); c.arc(0, 0, r * 0.3, 0, 7); c.stroke(); c.restore();
  }
  function wrap(c, t, w) {
    var ws = String(t).split(/\s+/), ls = [], l = '';
    ws.forEach(function (x) { var n = l ? l + ' ' + x : x; if (c.measureText(n).width > w && l) { ls.push(l); l = x; } else l = n; });
    if (l) ls.push(l); return ls;
  }
  function loadImg(src) {
    return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; });
  }

  window.nmCard = function (o) {
    var W = 1080, H = 1350, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0f3d2e'); g.addColorStop(.6, '#14634a'); g.addColorStop(1, '#0b2a21');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (var y = 0; y <= H + 90; y += 90) for (var x = 0; x <= W + 90; x += 90) star(c, x + ((y / 90) % 2 ? 45 : 0), y, 40, 'rgba(230,200,120,.13)');
    var v = c.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 900);
    v.addColorStop(0, 'rgba(8,30,24,.82)'); v.addColorStop(1, 'rgba(8,30,24,.15)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#e6c878'; c.lineWidth = 3; c.strokeRect(50, 50, W - 100, H - 100);
    c.lineWidth = 1; c.strokeRect(64, 64, W - 128, H - 128);

    c.direction = 'rtl'; c.textAlign = 'center';
    c.fillStyle = '#e6c878'; c.font = '700 44px Amiri,serif';
    c.fillText('نداء المنابر', W / 2, 160);
    star(c, W / 2, 196, 28, '#e6c878');

    /* العنوان: منطقة ثابتة 240..650، لا تتجاوز ٤ أسطر */
    c.fillStyle = '#fff';
    var fs = 76, ls;
    do { c.font = '700 ' + fs + 'px Amiri,serif'; ls = wrap(c, o.title || '', W - 200); fs -= 3; } while (ls.length > 4 && fs > 30);
    var lh = Math.min(fs * 1.42, 300 / Math.max(ls.length, 1));
    ls.forEach(function (l, i) { c.fillText(l, W / 2, 330 + i * lh); });

    /* التاريخ */
    var dstr = fmtDate(o.date);
    if (dstr) {
      c.fillStyle = '#e6c878'; c.font = '400 34px Amiri,serif';
      c.fillText(dstr, W / 2, 690);
    }

    /* المقتطف: منطقة ثابتة 740..900، سطران كحد أقصى */
    var excerpt = (o.excerpt || '').trim().slice(0, 130);
    if (excerpt) {
      c.strokeStyle = 'rgba(230,200,120,.5)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(W / 2 - 90, 730); c.lineTo(W / 2 + 90, 730); c.stroke();
      var qf = 42, ql;
      do { c.font = '400 ' + qf + 'px Amiri,serif'; ql = wrap(c, '«' + excerpt + '»', W - 220); qf -= 2; } while (ql.length > 2 && qf > 24);
      c.font = '400 ' + (qf + 2) + 'px Amiri,serif';
      c.fillStyle = '#fdf7e3';
      var qh = (qf + 2) * 1.5;
      ql.slice(0, 2).forEach(function (l, i) { c.fillText(l, W / 2, 800 + i * qh); });
    }

    /* QR + التذييل */
    c.fillStyle = 'rgba(255,255,255,.9)'; c.font = '400 30px Amiri,serif';
    c.fillText('اقرأ الخطبة كاملة', W / 2, H - 432);

    if (o.qr) {
      var s = 180, qx = (W - s) / 2, qy2 = H - 372;
      c.fillStyle = '#fff'; c.fillRect(qx - 12, qy2 - 12, s + 24, s + 24);
      try { c.drawImage(o.qr, qx, qy2, s, s); } catch (e) {}
    }

    c.fillStyle = '#e6c878'; c.font = '400 32px Amiri,serif';
    c.fillText('nedaa-almanabir.github.io', W / 2, H - 134);
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '400 26px Amiri,serif';
    c.fillText('حصري - جميع الحقوق محفوظة لنداء المنابر', W / 2, H - 88);
    return cv;
  };

  function fonts() {
    var f1 = new FontFace('Amiri', 'url(/amiri-700.woff2)', { weight: '700' });
    var f2 = new FontFace('Amiri', 'url(/amiri-400.woff2)', { weight: '400' });
    return Promise.all([f1.load(), f2.load()]).then(function (a) {
      a.forEach(function (x) { try { document.fonts.add(x); } catch (e) {} });
    }).catch(function () {});
  }

  window.nmCardBuild = function (o) {
    return fonts().then(function () {
      return o.qrSrc ? loadImg(o.qrSrc) : Promise.resolve(null);
    }).then(function (im) {
      o.qr = im;
      return window.nmCard(o);
    });
  };

  window.nmCardDownload = function (o) {
    return window.nmCardBuild(o).then(function (cv) {
      var name = 'nedaa-almanabir-' + (o.slug || 'sermon') + '.png';
      cv.toBlob(function (b) {
        var l = document.createElement('a');
        l.href = URL.createObjectURL(b); l.download = name;
        document.body.appendChild(l); l.click(); l.remove();
        setTimeout(function () { URL.revokeObjectURL(l.href); }, 4000);
      }, 'image/png');
      return cv;
    });
  };

  function saveBlob(b, o) {
    var name = 'nedaa-almanabir-' + (o.slug || 'sermon') + '.png';
    var l = document.createElement('a');
    l.href = URL.createObjectURL(b); l.download = name;
    document.body.appendChild(l); l.click(); l.remove();
    setTimeout(function () { URL.revokeObjectURL(l.href); }, 4000);
    return 'downloaded';
  }
  function fileOf(b, o) {
    var name = 'nedaa-almanabir-' + (o.slug || 'sermon') + '.png';
    try { return new File([b], name, { type: 'image/png' }); } catch (e) { return null; }
  }
  function canShareFile(f) {
    return !!(f && navigator.share && navigator.canShare && navigator.canShare({ files: [f] }));
  }
  function shareFile(f, o) {
    return navigator.share({ files: [f], title: o.title || '', text: o.title || '' })
      .then(function () { return 'shared'; })
      .catch(function (err) {
        if (err && err.name === 'AbortError') { return 'cancelled'; }
        return 'failed:' + ((err && err.name) || 'share');
      });
  }
  window.__nmCards = {};
  window.nmCardPrepare = function (o) {
    var k = 'nmcard:' + (o.slug || 'x');
    if (window.__nmCards[k]) { return Promise.resolve(window.__nmCards[k]); }
    return window.nmCardBuild(o).then(function (cv) {
      return new Promise(function (res, rej) {
        try {
          cv.toBlob(function (b) {
            if (!b) { rej(new Error('toBlob')); return; }
            var rec = { blob: b, file: fileOf(b, o) };
            window.__nmCards[k] = rec;
            res(rec);
          }, 'image/png');
        } catch (e) { rej(e); }
      });
    });
  };
  window.nmCardWarm = function (o) {
    return window.nmCardPrepare(o).then(function (r) { return !!r; }).catch(function () { return false; });
  };
  window.nmCardShare = function (o) {
    var k = 'nmcard:' + (o.slug || 'x');
    var rec = window.__nmCards[k];
    if (rec && canShareFile(rec.file)) {
      try { return shareFile(rec.file, o); }
      catch (e) { return Promise.resolve(saveBlob(rec.blob, o)); }
    }
    return window.nmCardPrepare(o).then(function (r) {
      if (canShareFile(r.file)) {
        try { return shareFile(r.file, o); }
        catch (e) { return saveBlob(r.blob, o); }
      }
      return saveBlob(r.blob, o);
    });
  };
})();
'''

NEW_BLOCK = """<script>(function(){var b=document.getElementById('card-sermon');if(!b)return;
var st=document.getElementById('card-status');
var slug={{ page.slug | jsonify }},dt={{ page.date | date: "%Y-%m-%d" | jsonify }};
var ex={{ page.summary | default: page.intro | default: "" | jsonify }};
var o={title:((document.querySelector('main .stitle')||{}).textContent||document.title).trim(),date:dt,excerpt:String(ex||'').replace(/\s+/g,' ').slice(0,170),slug:slug,url:location.href,qrSrc:'/qr/'+slug+'.png'};
function say(t){if(!st)return;st.textContent=t;st.style.display='inline-block';}
if(window.nmCardWarm){window.nmCardWarm(o);}
b.addEventListener('click',function(){
  if(b.disabled)return;
  b.disabled=true;say('جارٍ تجهيز البطاقة…');
  window.nmCardShare(o).then(function(r){
    b.disabled=false;
    if(r==='shared'){say('تمت المشاركة ✓');}
    else if(r==='cancelled'){say('أُلغيت المشاركة');}
    else if(r==='downloaded'){say('تم تنزيل الصورة — تجدها في التنزيلات');}
    else {say('تعذّر فتح المشاركة، نزّلنا الصورة بدلًا منها');}
    setTimeout(function(){if(st){st.textContent='';st.style.display='none';}},5000);
  }).catch(function(){b.disabled=false;say('تعذّر إنشاء البطاقة، أعد المحاولة');});
});})();</script>"""

changed = []

if os.path.exists('_layouts/sermon.html'):
    s = open('_layouts/sermon.html', encoding='utf-8').read()
    o = s
    s = s.replace("{{ '/share-card3.js' | relative_url }}", "{{ '/share-card4.js' | relative_url }}")
    i = s.find("<script>(function(){var b=document.getElementById('card-sermon')")
    if i >= 0:
        j = s.find('</script>', i) + len('</script>')
        s = s[:i] + NEW_BLOCK + s[j:]
    if 'id="card-status"' not in s:
        k = s.find('id="card-sermon"')
        if k >= 0:
            e = s.find('</button>', k) + len('</button>')
            s = s[:e] + '<span id="card-status" style="display:none;margin:0 8px;color:#0d3b2e;font-weight:700"></span>' + s[e:]
    if 'id="card-qr"' not in s:
        k = s.find('<div class="bar tools">')
        if k >= 0:
            e = s.find('</div>', k) + len('</div>')
            qr = ('\n<p id="card-qr" style="margin:12px 0;text-align:center">'
                  '<img src="/qr/{{ page.slug }}.png" alt="باركود الخطبة" width="132" height="132" loading="lazy" style="border:6px solid #fff;border-radius:12px;box-shadow:0 1px 6px rgba(0,0,0,.15)">'
                  '<span style="display:block;margin-top:6px;font-size:.95rem;color:#4a5a52">امسح الباركود بكاميرا الموبايل، أو اضغط «شارك الخطبة» لإرسال البطاقة</span></p>')
            s = s[:e] + qr + s[e:]
    if s != o:
        open('_layouts/sermon.html', 'w', encoding='utf-8').write(s)
        changed.append('sermon layout: v9 card + status + QR')

open('share-card4.js', 'w', encoding='utf-8').write(CARD_JS)
changed.append('share-card4.js written')

print('card4-deepen:', '; '.join(changed))
