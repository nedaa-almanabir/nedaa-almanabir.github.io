/*v9*/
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
