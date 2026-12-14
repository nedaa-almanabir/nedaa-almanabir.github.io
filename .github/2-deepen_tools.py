# -*- coding: utf-8 -*-
# أدوات التحضير كصفحة ويب + روابطها في قسم الخطيب وفي قائمة الأدوات
import glob, os

PAGE = r'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أدوات التحضير: عدّاد المدة وكاشف الحشو وشجرة الموضوع | نداء المنابر</title>
<meta name="description" content="ثلاث أدوات للخطيب تعمل على الموبايل وبدون إنترنت: عدّاد مدة الخطبة بعدد الكلمات والمدة المتوقعة، وكاشف الحشو والتكرار والجمل الطويلة، وشجرة الموضوع بـ١٢ زاوية.">
<link rel="canonical" href="https://nedaa-almanabir.github.io/adawat-altahdir.html">
<meta name="robots" content="index, follow">
<meta property="og:title" content="أدوات التحضير — نداء المنابر">
<meta property="og:description" content="عدّاد المدة، كاشف الحشو، شجرة الموضوع — تعمل على الموبايل وبدون إنترنت.">
<meta property="og:type" content="website">
<style>
:root{--green:#0d3b2e;--green2:#12513d;--gold:#c9a227;--cream:#fbf8ef;--ink:#1d2b26;--mut:#5d6b64;--acc:#1f7a52}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--ink);font-family:"Amiri",Georgia,"Times New Roman",serif;line-height:1.85}
a{color:var(--green2)}
header.top{background:linear-gradient(180deg,var(--green),var(--green2));color:#fff;padding:16px 14px 12px;text-align:center}
header.top .brand{margin:0;font-size:1.4rem;font-weight:700}
header.top .brand a{color:#fff;text-decoration:none}
header.top p{margin:6px 0 0;color:#e8e2cf;font-size:.95rem}
main{max-width:820px;margin:0 auto;padding:14px 12px 40px}
h1{font-size:1.35rem;margin:10px 0 4px;color:var(--green)}
.m{color:var(--mut);font-size:.95rem}
.tabs{display:flex;gap:8px;overflow-x:auto;padding:10px 0 12px}
.tabs button{flex:0 0 auto;border:1px solid #cfc6ad;background:#fff;color:var(--green);border-radius:999px;padding:8px 15px;font:inherit;font-size:.98rem;cursor:pointer}
.tabs button.on{background:var(--green);color:#fff;border-color:var(--green)}
textarea,input.in{width:100%;padding:12px;font:inherit;font-size:1rem;border:2px solid #e0d7bf;border-radius:12px;background:#fff;color:var(--ink)}
textarea{min-height:170px;resize:vertical}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0}
.row .lab{flex:1;min-width:150px}
input.in[type=number]{width:110px;text-align:center;margin:0}
.btn{border:0;background:var(--gold);color:#2a2200;font:inherit;font-size:1rem;font-weight:700;border-radius:10px;padding:10px 18px;cursor:pointer}
.btn.ghost{background:#fff;border:2px solid #d9cfb2;color:var(--green);font-weight:400}
.card{background:#fff;border:1px solid #e6dfcb;border-radius:14px;padding:13px 15px;margin:10px 0}
.card.warn{border-color:#d9a441}
.card .t{font-size:1.05rem;font-weight:700;color:var(--green)}
.big{font-size:1.12rem;margin-top:6px}
.hit{color:#a36a00}
.hide{display:none}
footer{background:var(--green);color:#e8e2cf;text-align:center;padding:16px 12px;font-size:.92rem}
footer a{color:#e6c878}
@media(max-width:420px){main{padding:10px 9px 30px}h1{font-size:1.22rem}.btn{width:100%}.row .lab{min-width:100%}}
</style>
</head>
<body>
<header class="top">
  <p class="brand"><a href="/">نداء المنابر</a></p>
  <p>أدوات التحضير — تعمل على الموبايل وبدون إنترنت</p>
</header>
<main>
  <h1>أدوات التحضير</h1>
  <p class="m">ثلاث أدوات: <b>عدّاد المدة</b> يحسب كلمات الخطبة والمدة المتوقعة على سرعة إلقائك، و<b>كاشف الحشو</b> يعلّم عبارات الحشو والجمل المكررة والطويلة، و<b>شجرة الموضوع</b> تفتح لك ١٢ زاوية للموضوع. كل الحساب في متصفحك، ولا يُرسل شيء إلى أي مكان.</p>

  <div class="tabs" role="tablist">
    <button role="tab" class="on" data-t="dur">عدّاد المدة</button>
    <button role="tab" data-t="fill">كاشف الحشو</button>
    <button role="tab" data-t="tree">شجرة الموضوع</button>
  </div>

  <section id="pane-dur">
    <p class="m">الصق نص الخطبة، والأداة تحسب كلماتها والمدة المتوقعة على سرعة إلقائك.</p>
    <textarea id="dt" placeholder="الصق نص الخطبة هنا"></textarea>
    <div class="row"><span class="lab m">سرعة الإلقاء (كلمة/دقيقة)</span><input id="wpm" class="in" type="number" inputmode="numeric" value="120"></div>
    <div class="row"><span class="lab m">المدة المطلوبة (دقيقة)</span><input id="goal" class="in" type="number" inputmode="numeric" value="20"></div>
    <div class="card" id="dout"></div>
    <div class="row"><button class="btn ghost" id="tp">لصق من الحافظة</button><button class="btn ghost" id="tc">تفريغ</button></div>
  </section>

  <section id="pane-fill" class="hide">
    <p class="m">يلاقي عبارات الحشو، والجمل اللي بتكرر معنى سابق، والجمل الطويلة اللي محتاجة تقسيم.</p>
    <textarea id="ft" placeholder="الصق نص الخطبة هنا"></textarea>
    <div class="row"><button class="btn" id="fx">اكشف الحشو</button><button class="btn ghost" id="fc">تفريغ</button></div>
    <div id="fout"></div>
  </section>

  <section id="pane-tree" class="hide">
    <p class="m">اكتب موضوع الخطبة، والأداة تفتح لك ١٢ زاوية تنظر منها للموضوع.</p>
    <input id="tp2" class="in" placeholder="موضوع الخطبة، مثال: الصبر">
    <div class="row"><button class="btn" id="tg">فرّع الموضوع</button></div>
    <div id="tout"></div>
  </section>
</main>
<footer>
  <p><a href="/khateeb.html">للخطيب</a> · <a href="/mukhattit-alkhutba.html">مخطط الخطبة</a> · <a href="/mouaqqit-alminbar.html">مؤقت المنبر</a> · <a href="/masna-alkhutba.html">مصنع الخطبة</a> · <a href="/qisas-hasab-almawdo.html">قصص حسب الموضوع</a></p>
  <p>نداء المنابر — كل الحساب يتم في متصفحك، ولا يعمل الموقع بدون إنترنت إلا بعد فتح الصفحة أول مرة.</p>
</footer>
<script>
/* نفس منطق أدوات تطبيق الخطيب ٢.٦ */
var FILLERS=["كما لا يخفى","لا يخفى عليكم","ولا شك","لا شك أن","ومما لا شك فيه","كما تعلمون","كما هو معلوم","بطبيعة الحال","في الحقيقة","إلى آخره","وغير ذلك","كما ذكرنا","كما قلنا","وما إلى ذلك","كما أسلفنا","من المعلوم أن"];
var ANGLES=[["اجتماعية","أثر {t} على الأسرة والجيران والمجتمع"],["نفسية","كيف يؤثر {t} على راحة القلب والطمأنينة"],["تاريخية","موقف من السيرة أو التاريخ عن {t}"],["عملية","ثلاث خطوات يطبقها المصلي هذا الأسبوع في {t}"],["قرآنية","آية واحدة تُشرح بعمق عن {t}"],["نبوية","هدي النبي ﷺ في {t} بقصة قصيرة"],["الشباب","{t} في حياة الشاب اليوم: تحدٍّ وحل"],["الأسرة","{t} بين الزوجين والأبناء"],["العمل","{t} في بيئة العمل والدراسة"],["أخطاء شائعة","أفهام خاطئة منتشرة حول {t}"],["رقمية","{t} في زمن الهاتف ومواقع التواصل"],["خاتمة","مهمة صغيرة للمصلين عن {t} وسؤال متابعة بعد أسبوع"]];
var KEY="khatib.tools.v1", set={wpm:120,goal:20};
try{var s0=JSON.parse(localStorage.getItem(KEY)||"null");if(s0){set.wpm=+s0.wpm||120;set.goal=+s0.goal||20;}}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(set));}catch(e){}}
function $(id){return document.getElementById(id);}
function words(s){return String(s||"").trim().split(/\s+/).filter(Boolean);}
function countWords(raw){return words(raw).length;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function normA(t){return String(t||"").replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064A0-9\s]/g,' ').replace(/\s+/g,' ').trim();}
function arN(n,one,two,few,many){return n===1?one:n===2?two:(n>=3&&n<=10)?few.replace('%n',n):many.replace('%n',n);}
function tWpm(){return Math.max(40,Math.min(220,+set.wpm||120));}
function tGoal(){return Math.max(1,Math.min(120,+set.goal||20));}
function durCalc(text,wpm,goal){var w=countWords(text),sp=Math.max(20,+wpm||120),g=+goal||20,m=w/sp,d=m-g,verdict='';if(w){verdict=Math.abs(d)<1?'ضمن المدة ✓':d>0?'زائد بحوالي '+Math.round(d*sp)+' كلمة':'ناقص بحوالي '+Math.round(-d*sp)+' كلمة';}return {w:w,m:m,g:g,d:d,verdict:verdict};}
function fillCalc(text,wpm){var sents=String(text||"").match(/[^.!؟?؛…\n]+[.!؟?؛…]*/g)||[];var prev=[],rows=[],saved=0;sents.forEach(function(s0){var st=s0.trim();if(!st)return;var ws=words(st);if(!ws.length)return;var ns=normA(st);var toks={},cnt=0;ns.split(' ').filter(Boolean).forEach(function(x){if(!toks[x]){toks[x]=1;cnt++;}});var why=[];var rep=cnt>3&&prev.some(function(o){var c=0;for(var k in toks){if(o[k])c++;}return c/Math.max(cnt,o.n)>0.6;});var fp=null;for(var i=0;i<FILLERS.length;i++){if(ns.indexOf(normA(FILLERS[i]))>-1){fp=FILLERS[i];break;}}if(rep){why.push('تكرار لمعنى جملة سبقت: احذفها أو ادمجها');saved+=ws.length;}else if(fp){why.push('عبارة حشو: «'+fp+'» احذفها والجملة تفضل سليمة');saved+=words(fp).length;}if(ws.length>35)why.push('جملة طويلة ('+ws.length+' كلمة): قسّمها');prev.push({n:cnt,set:toks});rows.push({text:st,why:why});});var n=rows.filter(function(r){return r.why.length;}).length;return {rows:rows,n:n,saved:saved,total:rows.length,mins:saved/Math.max(20,+wpm||120)};}
/* المدة */
function drawDur(){var r=durCalc($('dt').value,tWpm(),tGoal());var mm=Math.floor(r.m)+':'+String(Math.round((r.m%1)*60)).padStart(2,'0');$('dout').innerHTML='<div class="m">عدد الكلمات: <b>'+r.w+'</b></div><div class="t big">المدة المتوقعة: <b>'+r.m.toFixed(1)+'</b> دقيقة <span class="m">('+mm+')</span></div><div class="m">المدة المطلوبة: <b>'+r.g+'</b> دقيقة</div><div style="margin-top:8px;font-size:1.1rem;color:'+(!r.w?'var(--mut)':Math.abs(r.d)<1?'var(--acc)':'var(--ink)')+'">'+(r.w?r.verdict:'لسه مفيش نص.')+'</div>';}
$('dt').addEventListener('input',drawDur);
$('wpm').value=tWpm();$('goal').value=tGoal();
$('wpm').addEventListener('input',function(){set.wpm=Math.max(40,Math.min(220,+this.value||120));persist();drawDur();});
$('goal').addEventListener('input',function(){set.goal=Math.max(1,Math.min(120,+this.value||20));persist();drawDur();});
$('tc').addEventListener('click',function(){$('dt').value='';drawDur();});
$('tp').addEventListener('click',async function(){try{var t=await navigator.clipboard.readText();if(t){$('dt').value=t;drawDur();}}catch(e){$('dout').insertAdjacentHTML('beforeend','<div class="m" style="color:#c0392b">الجهاز منع القراءة من الحافظة. اضغط مطولا على الصندوق واختر «لصق».</div>');}});
drawDur();
/* الحشو */
$('fc').addEventListener('click',function(){$('ft').value='';$('fout').innerHTML='';});
$('fx').addEventListener('click',function(){var r=fillCalc($('ft').value,tWpm());if(!r.total){$('fout').innerHTML='<p class="m">مفيش نص.</p>';return;}var head='<div class="card warn"><div class="t">'+arN(r.n,'جملة واحدة محتاجة مراجعة','جملتان محتاجتان مراجعة','%n جمل محتاجة مراجعة','%n جملة محتاجة مراجعة')+'</div><div class="m">من '+arN(r.total,'جملة واحدة','جملتين','%n جمل','%n جملة')+'، وممكن تتوفر حوالي <b>'+arN(r.saved,'كلمة واحدة','كلمتان','%n كلمات','%n كلمة')+'</b> ('+r.mins.toFixed(1)+' دقيقة على سرعتك).</div></div>';function card(x){return '<div class="card'+(x.why.length?' warn':'')+'"><div>'+esc(x.text)+'</div>'+x.why.map(function(w){return '<div class="m hit">⚠ '+esc(w)+'</div>';}).join('')+'</div>';}var flagged=r.rows.filter(function(x){return x.why.length;}),rest=r.rows.filter(function(x){return !x.why.length;});var body=flagged.length?flagged.map(card).join(''):'<p class="m">مفيش جمل محتاجة مراجعة.</p>';var more=rest.length?'<div class="row"><button class="btn ghost" id="all">اعرض كل الجمل ('+rest.length+')</button></div><div id="rest" class="hide">'+rest.map(card).join('')+'</div>':'';$('fout').innerHTML=head+body+more;var all=$('all');if(all){all.addEventListener('click',function(){var d=$('rest');var on=d.classList.contains('hide');if(on){d.classList.remove('hide');all.textContent='اخفِ باقي الجمل';}else{d.classList.add('hide');all.textContent='اعرض كل الجمل ('+rest.length+')';}});}});
/* الشجرة */
function treeGo(){var t=($('tp2').value||'').trim()||'الموضوع';$('tout').innerHTML='<p class="m">اختار الزاوية الأقل طرقا، وما تكررش زاوية استخدمتها في الأسابيع اللي فاتت.</p>'+ANGLES.map(function(a,i){return '<div class="card"><label style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" class="tck" data-i="'+i+'" style="width:22px;height:22px;margin-top:4px"><span><b>'+a[0]+'</b><br><span class="m">'+esc(a[1].replace(/\{t\}/g,t))+'</span></span></label></div>';}).join('')+'<div class="row"><button class="btn" id="cp2">انسخ الزوايا المختارة</button></div><p class="m" id="cpn"></p>';$('cp2').addEventListener('click',async function(){var pick=[].slice.call($('tout').querySelectorAll('.tck')).filter(function(c){return c.checked;}).map(function(c){var a=ANGLES[+c.getAttribute('data-i')];return '• '+a[0]+': '+a[1].replace(/\{t\}/g,t);});if(!pick.length){$('cpn').textContent='ما اخترتش زاوية.';return;}var txt='موضوع: '+t+'\n'+pick.join('\n');try{await navigator.clipboard.writeText(txt);$('cpn').textContent='تم نسخ '+pick.length+' زاوية.';}catch(e){$('cpn').textContent='الجهاز منع النسخ، اختار النص بإيدك.';}});}
$('tg').addEventListener('click',treeGo);
/* التبويبات */
[].slice.call(document.querySelectorAll('.tabs button')).forEach(function(b){b.addEventListener('click',function(){[].slice.call(document.querySelectorAll('.tabs button')).forEach(function(x){x.classList.remove('on');});b.classList.add('on');['dur','fill','tree'].forEach(function(k){$('pane-'+k).classList.toggle('hide',k!==b.getAttribute('data-t'));});});});
</script>
</body>
</html>
'''

ITEM = '<li><a href="mouaqqit-alminbar.html">مؤقت المنبر</a></li>'
NEW  = '<li><a href="adawat-altahdir.html">أدوات التحضير</a></li>'

changed = []

open('adawat-altahdir.html', 'w', encoding='utf-8').write(PAGE)
changed.append('page written')

# 1) khateeb.html: a line in the tools list next to مخطط الخطبة / مؤقت المنبر
if os.path.exists('khateeb.html'):
    s = open('khateeb.html', encoding='utf-8').read()
    marker = '<li><a href="mukhattit-alkhutba.html"><b>مخطط الخطبة'
    if 'adawat-altahdir.html' not in s and marker in s:
        i = s.index(marker)
        j = s.index('</li>', i) + len('</li>')
        add = ('\n<li><a href="adawat-altahdir.html"><b>أدوات التحضير: عدّاد مدة الخطبة، '
               'وكاشف الحشو، وشجرة الموضوع بـ١٢ زاوية</b></a></li>')
        s = s[:j] + add + s[j:]
        open('khateeb.html', 'w', encoding='utf-8').write(s)
        changed.append('khateeb list updated')

# 2) كل صفحات الموقع: بند في قائمة الأدوات بعد «مؤقت المنبر»
n = 0
for fn in glob.glob('*.html') + glob.glob('*/*.html'):
    if fn.startswith('_'):
        continue
    try:
        s = open(fn, encoding='utf-8').read()
    except (OSError, UnicodeDecodeError):
        continue
    if NEW in s or ITEM not in s:
        continue
    s2 = s.replace(ITEM, ITEM + NEW)
    if s2 != s:
        open(fn, 'w', encoding='utf-8').write(s2)
        n += 1
if n:
    changed.append('nav link added in %d files' % n)

print('tools-deepen:', '; '.join(changed))
