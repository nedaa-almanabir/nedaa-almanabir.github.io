#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""بطاقة مشاركة الخطبة: يكتب share-card2.js ويحدّث زر المشاركة في قالب الخطبة."""
import sys

JS = r"""/* نداء المنابر - بطاقة مشاركة للخطبة (1080x1350) مع QR، تعمل داخل المتصفح بلا خادم */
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
    star(c, W / 2, 218, 30, '#e6c878');

    /* العنوان */
    c.fillStyle = '#fff';
    var fs = 74, ls;
    do { c.font = '700 ' + fs + 'px Amiri,serif'; ls = wrap(c, o.title || '', W - 220); fs -= 4; } while (ls.length > 4 && fs > 40);
    var lh = fs * 1.42;
    var ty = 300;
    ls.slice(0, 5).forEach(function (l, i) { c.fillText(l, W / 2, ty + i * lh); });

    var afterTitle = ty + Math.min(ls.length, 5) * lh + 18;

    /* التاريخ */
    var dstr = fmtDate(o.date);
    if (dstr) {
      c.fillStyle = '#e6c878'; c.font = '400 34px Amiri,serif';
      c.fillText(dstr, W / 2, afterTitle + 26);
      afterTitle += 60;
    }

    /* مقتطف */
    var excerpt = (o.excerpt || '').trim();
    if (excerpt) {
      c.strokeStyle = 'rgba(230,200,120,.5)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(W / 2 - 90, afterTitle + 24); c.lineTo(W / 2 + 90, afterTitle + 24); c.stroke();
      var qf = 44, ql;
      do { c.font = '400 ' + qf + 'px Amiri,serif'; ql = wrap(c, '«' + excerpt + '»', W - 240); qf -= 2; } while (ql.length > 4 && qf > 30);
      c.fillStyle = '#fdf7e3';
      var qy = afterTitle + 96, qh = qf * 1.55;
      ql.slice(0, 4).forEach(function (l, i) { c.fillText(l, W / 2, qy + i * qh); });
    }

    /* QR + التذييل */
    c.fillStyle = 'rgba(255,255,255,.9)'; c.font = '400 30px Amiri,serif';
    c.fillText('اقرأ الخطبة كاملة', W / 2, H - 300);

    if (o.qr) {
      var s = 210, qx = (W - s) / 2, qy2 = H - 285;
      c.fillStyle = '#fff'; c.fillRect(qx - 12, qy2 - 12, s + 24, s + 24);
      try { c.drawImage(o.qr, qx, qy2, s, s); } catch (e) {}
    }

    c.fillStyle = '#e6c878'; c.font = '400 32px Amiri,serif';
    c.fillText('nedaa-almanabir.github.io', W / 2, H - 120);
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '400 26px Amiri,serif';
    c.fillText('حصري - جميع الحقوق محفوظة لنداء المنابر', W / 2, H - 78);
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

  window.nmCardShare = function (o) {
    return window.nmCardBuild(o).then(function (cv) {
      return new Promise(function (res) {
        cv.toBlob(function (b) {
          var name = 'nedaa-almanabir-' + (o.slug || 'sermon') + '.png';
          var file = null;
          try { file = new File([b], name, { type: 'image/png' }); } catch (e) {}
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file], title: o.title || '', text: o.title || '', url: o.url || location.href })
              .then(function () { res('shared'); }).catch(function () { res('cancel'); });
          } else {
            var l = document.createElement('a');
            l.href = URL.createObjectURL(b); l.download = name;
            document.body.appendChild(l); l.click(); l.remove();
            setTimeout(function () { URL.revokeObjectURL(l.href); }, 4000);
            res('downloaded');
          }
        }, 'image/png');
      });
    });
  };
})();
"""

MARK = 'share-card2.js'

OLD_SCRIPT = """<script src="{{ '/share-card.js' | relative_url }}"></script>"""
NEW_SCRIPT = """<script src="{{ '/share-card2.js' | relative_url }}"></script>"""

OLD_BTN = '<button type="button" class="btn" id="card-sermon">حمّل كصورة</button>'
NEW_BTN = '<button type="button" class="btn dark" id="card-sermon">شارك الخطبة</button>'

OLD_WIRE = """<script>(function(){var b=document.getElementById('card-sermon');if(!b)return;b.addEventListener('click',function(){var t=(document.querySelector('main .stitle')||{}).textContent||document.title;window.nmCardDownload({title:t.trim(),source:''});});})();</script>"""
NEW_WIRE = """<script>(function(){var b=document.getElementById('card-sermon');if(!b)return;
var slug={{ page.slug | jsonify }},dt={{ page.date | date: "%Y-%m-%d" | jsonify }};
var ex={{ page.summary | default: page.intro | default: "" | jsonify }};
b.addEventListener('click',function(){if(b.disabled)return;b.disabled=true;var o={title:((document.querySelector('main .stitle')||{}).textContent||document.title).trim(),date:dt,excerpt:String(ex||'').replace(/\s+/g,' ').slice(0,170),slug:slug,url:location.href,qrSrc:'/qr/'+slug+'.png'};
window.nmCardShare(o).then(function(r){b.disabled=false;var t=b.textContent;b.textContent=(r==='shared')?'تمت المشاركة':'تم تنزيل الصورة';setTimeout(function(){b.textContent=t},2600);}).catch(function(){b.disabled=false;});});})();</script>"""

def main():
    if not __import__('os').path.exists('share-card2.js'):
        open('share-card2.js', 'w', encoding='utf-8').write(JS)
        print('wrote share-card2.js')
    p = '_layouts/sermon.html'
    t = open(p, encoding='utf-8').read()
    if MARK in t:
        print('skip: layout already patched')
        return
    ok = True
    for a, b in ((OLD_SCRIPT, NEW_SCRIPT), (OLD_BTN, NEW_BTN), (OLD_WIRE, NEW_WIRE)):
        if a not in t:
            print('ERR: anchor missing ->', a[:60]); ok = False
    if not ok:
        sys.exit(1)
    t = t.replace(OLD_SCRIPT, NEW_SCRIPT, 1).replace(OLD_BTN, NEW_BTN, 1).replace(OLD_WIRE, NEW_WIRE, 1)
    open(p, 'w', encoding='utf-8').write(t)
    print('patched _layouts/sermon.html')

if __name__ == '__main__':
    main()
