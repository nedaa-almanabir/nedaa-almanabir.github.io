(function(){
var A=window.ADHKAR,S=window.SERMONS,C=window.CATS,N=window.APP.name;
var $=function(s){return document.querySelector(s)};
var st=JSON.parse(localStorage.getItem('zm')||'{}');
st.bm=st.bm||[];st.theme=st.theme||'light';st.fs=st.fs||1;st.tas=st.tas||0;st.tphr=st.tphr||'سبحان الله';st.rem=st.rem||{on:false,m:'05:30',e:'17:30',dm:'',de:'',nm:'',ne:''};st.kh=st.kh||{fs:1.6,sp:22,tm:12};
var IC={adhkar:'<svg viewBox="0 0 24 24"><path d="M12 2c-1.6 2-1.6 3.8 0 5.3C13.6 5.8 13.6 4 12 2zM5 21v-8c0-3.3 3-5.5 7-5.5s7 2.2 7 5.5v8zM3 21h18" /></svg>',sermons:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v13c-3-1-5-1-8 1-3-2-5-2-8-1zM12 6v13"/></svg>',tasbih:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="18" cy="16" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="6" cy="16" r="2"/><circle cx="6" cy="9" r="2"/></svg>',saved:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v13c-3-1-5-1-8 1-3-2-5-2-8-1zM12 6v13"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',copy:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 012-2h10"/></svg>',search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/></svg>',mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',bell:'<svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'};
var tab='adhkar',cat='all',q='',topic='الكل',sheet=null;
function save(){localStorage.setItem('zm',JSON.stringify(st))}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})}
function norm(s){return s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
A.forEach(function(a,i){a.id='a'+i;a._n=norm(a.t+' '+a.x)});
S.forEach(function(s){s._n=norm(s.title+' '+s.topic+' '+s.summary)});
function toast(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},1500)}
function vib(n){if(navigator.vibrate)navigator.vibrate(n)}
function head(title,sub,searchPh){return '<div class="top"><div class="row"><div><h1>'+title+'</h1><small>'+sub+'</small></div><button class="ibtn" data-a="set" aria-label="الإعدادات">'+IC.gear+'</button></div>'+(searchPh?'<label class="search">'+IC.search+'<input id="q" placeholder="'+searchPh+'" value="'+esc(q)+'"></label>':'')+'</div>'}
function chips(list,cur,key){return '<div class="chips">'+list.map(function(c){return '<button class="chip'+(c[0]===cur?' on':'')+'" data-a="'+key+'" data-v="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div>'}
function catName(k){return(C.filter(function(c){return c[0]===k})[0]||[0,''])[1]}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function dayDhikr(){var d=new Date(),n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);var s=A.filter(function(a){return a.x.length<230});return s[n%s.length]}
function weekSermon(){var l=S.filter(function(s){return /^awqaf-/.test(s.id)}).sort(function(a,b){return a.id<b.id?1:-1});return l[0]||S[0]}
function remBanner(){var r=st.rem;if(!r.on)return'';var n=new Date(),hm=('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2),td=today(),h='';[['m','أذكار الصباح'],['e','أذكار المساء']].forEach(function(k){var ok=k[0]==='m'?(hm>=r.m&&hm<'12:00'):(hm>=r.e&&hm>='12:00');if(ok&&r['d'+k[0]]!==td)h+='<button class="rem" data-a="remgo" data-v="'+k[0]+'"><span>'+IC.bell+'</span><div><b>حان وقت '+k[1]+'</b><small>اضغط للبدء</small></div></button>'});return h}
function homeCards(){var d=dayDhikr(),w=weekSermon();return remBanner()+'<div class="cards"><button class="dcard" data-a="open" data-v="'+d.id+'"><small>ذكر اليوم</small><div class="t">'+esc(d.x.length>150?d.t:d.x)+'</div><em>'+esc(d.s.split('. ')[0])+'</em></button><button class="wcard" data-a="sm" data-v="'+w.id+'"><small>خطبة الأسبوع</small><b>'+esc(w.title.replace(/^خطبة( الجمعة)?( عن)? ?/,''))+'</b><em>'+esc(w.topic)+(w.minutes?' · '+ar(w.minutes)+' دقيقة':'')+'</em></button></div>'}
function viewAdhkar(){
 var nq=norm(q.trim());
 var l=A.filter(function(a){return(cat==='all'||a.c===cat)&&(!nq||a._n.indexOf(nq)>-1)});
 return head(N,window.APP.tagline,'ابحث في الأذكار والأدعية')+((!q&&cat==='all')?homeCards():'')+chips(C,cat,'cat')+'<div class="list">'+(l.length?l.map(function(a,i){return '<button class="item" data-a="open" data-v="'+a.id+'"><span class="no">'+ar(i+1)+'</span><div><b>'+esc(a.t)+'</b><span class="s">'+esc(a.x.replace(/[\n۝]/g,' '))+'</span></div><span class="tag">'+catName(a.c)+'</span></button>'}).join(''):'<div class="empty">لا توجد نتائج</div>')+'</div>'}
function topics(){var t={};S.forEach(function(s){t[s.topic]=1});return [['الكل','الكل']].concat(Object.keys(t).map(function(k){return[k,k]}))}
function viewSermons(){
 var nq=norm(q.trim());
 var l=S.filter(function(s){return(topic==='الكل'||s.topic===topic)&&(!nq||s._n.indexOf(nq)>-1)});
 return head('خطب الجمعة','خطب مكتوبة وجاهزة للقراءة والنسخ','ابحث في الخطب')+chips(topics(),topic,'topic')+'<div class="list">'+l.map(function(s){return '<button class="item" data-a="sm" data-v="'+s.id+'"><span class="no">'+IC.book+'</span><div><b>'+esc(s.title.replace(/^خطبة( الجمعة)?( عن)? ?/,'')||s.title)+'</b><span class="s">'+esc(s.summary||'')+'</span></div><span class="tag">'+esc(s.topic)+'</span></button>'}).join('')+'</div>'}
var SP=64;
function beadsHTML(){var h='';for(var j=-1;j<=6;j++){var n=st.tas+(3-j);if(n<0)continue;var sep=n>0&&n%33===0;h+='<i class="bead'+(sep?' sep':'')+(j<3?' fut':'')+(j===3?' cur':'')+(j>3?' past':'')+'" style="top:'+(j*SP)+'px"></i>'}return h}
function viewTasbih(){
 var ph=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صل على محمد'];
 return head('المسبحة','اضغط على الخرز للتسبيح')+'<div class="hero"><div class="big" id="tc">'+st.tas+'</div><p id="tp">'+esc(st.tphr)+' · <span id="tr">'+(st.tas%33)+'/33</span> · الدورات: <span id="tl">'+Math.floor(st.tas/33)+'</span></p></div><div class="phr">'+ph.map(function(p){return '<button class="chip'+(p===st.tphr?' on':'')+'" data-a="phr" data-v="'+p+'">'+p+'</button>'}).join('')+'</div><div class="ros" data-a="tap" role="button" aria-label="سبّح"><div class="strg"></div><div class="trk" id="trk">'+beadsHTML()+'</div><div class="ptr"></div></div><div class="row2"><button data-a="reset">تصفير</button></div>'}
var busy=false;
function tapBead(){
 if(busy)return;var trk=$('#trk');if(!trk)return;busy=true;
 trk.style.transition='transform .26s cubic-bezier(.3,.8,.3,1)';trk.style.transform='translateY('+SP+'px)';
 st.tas++;save();vib(st.tas%33===0?[30,40,60]:12);
 var done=false;function fin(){if(done)return;done=true;trk.style.transition='none';trk.innerHTML=beadsHTML();trk.style.transform='translateY(0)';busy=false;var c=$('#tc');if(c){c.textContent=st.tas;$('#tr').textContent=(st.tas%33)+'/33';$('#tl').textContent=Math.floor(st.tas/33)}}
 setTimeout(fin,270);
}
function viewSaved(){
 var ia=A.filter(function(a){return st.bm.indexOf(a.id)>-1}),is=S.filter(function(s){return st.bm.indexOf(s.id)>-1});
 var h=head('المحفوظات','ما حفظته للرجوع إليه');
 if(!ia.length&&!is.length)return h+'<div class="empty">لا يوجد شيء محفوظ بعد.<br>اضغط «حفظ» داخل أي ذكر أو خطبة.</div>';
 return h+(ia.length?'<div class="sec">أذكار وأدعية</div><div class="list">'+ia.map(function(a){return '<button class="item" data-a="open" data-v="'+a.id+'"><span class="no">'+IC.star+'</span><div><b>'+esc(a.t)+'</b></div></button>'}).join('')+'</div>':'')+(is.length?'<div class="sec">خطب</div><div class="list">'+is.map(function(s){return '<button class="item" data-a="sm" data-v="'+s.id+'"><span class="no">'+IC.star+'</span><div><b>'+esc(s.title)+'</b></div></button>'}).join('')+'</div>':'')}
var cnt={};
function sheetDua(a){
 var p=Math.min(100,(cnt[a.id]||0)/a.n*100),bm=st.bm.indexOf(a.id)>-1;
 return '<div class="sheet"><div class="bar"><button class="ibtn" data-a="close" aria-label="رجوع">'+IC.back+'</button><h2>'+esc(a.t)+'</h2><button class="ibtn" data-a="fs" aria-label="حجم الخط">Aa</button></div><div class="dua"><div class="tx">'+esc(a.x)+'</div><div class="src">'+esc(a.s)+(a.g?'<br><b>الدرجة:</b> '+esc(a.g):'')+'</div></div>'+
 '<div class="ring"><button data-a="count" style="--p:'+p+'" aria-label="عدّ"><span id="cn">'+(cnt[a.id]||0)+'</span></button></div><small style="display:block;text-align:center;color:var(--mut);margin-bottom:16px">التكرار: '+ar(a.n)+' · اضغط للعدّ</small>'+
 '<div class="acts"><button data-a="bm" class="'+(bm?'on':'')+'">'+(bm?'محفوظ':'حفظ')+'</button><button data-a="copy">نسخ</button><button data-a="card">صورة</button><button data-a="share">مشاركة</button><button data-a="rc">تصفير</button></div></div>'}
function md(b){return b.split('\n').map(function(l){l=l.trim();if(!l)return'';var m=l.match(/^#{1,4}\s*(.*)/);var t=esc((m?m[1]:l).replace(/\*\*?/g,''));return m?'<h3>'+t+'</h3>':'<p>'+t+'</p>'}).join('')}
function sheetSm(s){var bm=st.bm.indexOf(s.id)>-1;
 return '<div class="sheet sm"><div class="bar"><button class="ibtn" data-a="close" aria-label="رجوع">'+IC.back+'</button><h2>خطبة</h2><button class="ibtn" data-a="kh" aria-label="وضع الإلقاء">'+IC.mic+'</button><button class="ibtn" data-a="fs" aria-label="حجم الخط">Aa</button><button class="ibtn" data-a="bm" aria-label="حفظ">'+(bm?IC.star.replace('<path','<path fill="currentColor"'):IC.star)+'</button><button class="ibtn" data-a="copy" aria-label="نسخ">'+IC.copy+'</button></div><div class="hd"><h1>'+esc(s.title)+'</h1><p>'+esc(s.topic)+(s.minutes?' · '+ar(s.minutes)+' دقيقة':'')+'</p></div><div class="body">'+md(s.body)+'</div></div>'}
function mmss(s){s=Math.max(0,Math.floor(s));return ('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
function sheetKh(s){return '<div class="sheet kh"><div class="khbar"><button class="ibtn" data-a="khx" aria-label="إغلاق">'+IC.back+'</button><div class="grp"><button class="ibtn" data-a="khf" data-v="-1">أ-</button><button class="ibtn" data-a="khf" data-v="1">أ+</button></div><div class="grp"><button class="ibtn" data-a="khs" data-v="-4">−</button><span id="khsp">'+ar(st.kh.sp)+'</span><button class="ibtn" data-a="khs" data-v="4">+</button></div><button class="ibtn play" id="khp" data-a="khp" aria-label="تشغيل">▶</button><div class="tm"><b id="khtm">00:00</b><small id="khrem">متبقي '+mmss(st.kh.tm*60)+'</small></div></div><div class="khbody" id="khb" style="font-size:'+(20*st.kh.fs)+'px"><h1>'+esc(s.title)+'</h1>'+md(s.body)+'<div style="height:60vh"></div></div></div>'}
function sheetCard(a){return '<div class="sheet"><div class="bar"><button class="ibtn" data-a="close" aria-label="رجوع">'+IC.back+'</button><h2>صورة للمشاركة</h2></div><div style="padding:16px;text-align:center"><img id="cimg" alt="" style="width:100%;max-width:420px;border-radius:14px;box-shadow:0 8px 24px #0003"></div><div class="acts"><button data-a="cshare">مشاركة الصورة</button><button data-a="cdl">حفظ الصورة</button></div></div>'}
function sheetSet(){return '<div class="sheet"><div class="bar"><button class="ibtn" data-a="close" aria-label="رجوع">'+IC.back+'</button><h2>الإعدادات</h2></div><div class="set"><div class="r"><span>تذكير الأذكار</span><button class="chip'+(st.rem.on?' on':'')+'" data-a="remon">'+(st.rem.on?'مفعّل':'معطّل')+'</button></div>'+(st.rem.on?'<div class="r"><span>الصباح</span><input type="time" id="tm" value="'+st.rem.m+'"></div><div class="r"><span>المساء</span><input type="time" id="te" value="'+st.rem.e+'"></div>':'')+'<div class="r"><span>الوضع الليلي</span><button class="chip'+(st.theme==='dark'?' on':'')+'" data-a="theme">'+(st.theme==='dark'?'مفعّل':'معطّل')+'</button></div><div class="r"><span>حجم الخط</span><button class="chip" data-a="fs">تغيير ('+ar(Math.round(st.fs*100))+'٪)</button></div><div class="r"><span>سياسة الخصوصية</span><a href="privacy.html">عرض</a></div></div><p class="note">التذكير: يعمل بإشعار على الجهاز بعد السماح به، وقد يتأخر أو لا يصل إذا كان التطبيق مغلقًا تمامًا أو وفّر النظام البطارية؛ في كل الأحوال يظهر تنبيه داخل التطبيق عند فتحه بعد الموعد. نص القرآن الكريم: Tanzil Project (<a href="https://tanzil.net">tanzil.net</a>)، رخصة CC BY 3.0، والنص كما هو دون تغيير.</p><p class="note">'+N+' لا يجمع أي بيانات ولا يحتاج إنترنت. الأذكار منقولة بنصوص القرآن والسنة مع ذكر المصدر. هذا التطبيق ليس مصدرًا للفتوى. الخطب نصوص كتبها صاحب التطبيق، وهي مرجع للاستئناس ويراجعها الخطيب قبل الإلقاء.</p></div>'}
function render(){
 document.documentElement.dataset.theme=st.theme;document.documentElement.style.setProperty('--fs',st.fs);
 var v={adhkar:viewAdhkar,sermons:viewSermons,tasbih:viewTasbih,saved:viewSaved}[tab]();
 var T=[['adhkar',IC.adhkar,'الأذكار'],['sermons',IC.sermons,'الخطب'],['tasbih',IC.tasbih,'المسبحة'],['saved',IC.saved,'المحفوظات']];
 $('#app').innerHTML='<main>'+v+'</main><nav class="tabs">'+T.map(function(t){return '<button class="'+(t[0]===tab?'on':'')+'" data-a="tab" data-v="'+t[0]+'"><i>'+t[1]+'</i>'+t[2]+'</button>'}).join('')+'</nav>'+(sheet?sheetHTML():'');
 var qi=$('#q');if(qi){qi.oninput=function(){q=qi.value;var pos=q.length;render();var n=$('#q');n.focus();n.setSelectionRange(pos,pos)}}
}
function sheetHTML(){if(sheet.k==='kh')return sheetKh(sheet.o);if(sheet.k==='card')return sheetCard(sheet.o);if(sheet.k==='dua')return sheetDua(sheet.o);if(sheet.k==='sm')return sheetSm(sheet.o);return sheetSet()}
function curText(){var o=sheet.o;return sheet.k==='dua'?o.t+'\n\n'+o.x+'\n\n'+o.s+'\n\n— '+N:o.title+'\n\n'+o.body.replace(/^#+\s*/gm,'')+'\n\n— '+N}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,v=b.dataset.v;
 if(a==='tab'){tab=v;q='';sheet=null}
 else if(a==='cat')cat=v;else if(a==='topic')topic=v;
 else if(a==='open'){sheet={k:'dua',o:A.filter(function(x){return x.id===v})[0]}}
 else if(a==='sm'){sheet={k:'sm',o:S.filter(function(x){return x.id===v})[0]}}
 else if(a==='set')sheet={k:'set'};
 else if(a==='close')sheet=null;
 else if(a==='kh'){sheet={k:'kh',o:sheet.o};khStart()}
 else if(a==='khx'){khStop();sheet={k:'sm',o:sheet.o}}
 else if(a==='khf'){st.kh.fs=Math.max(1,Math.min(3,Math.round((st.kh.fs+(+v)*0.15)*100)/100));save();$('#khb').style.fontSize=(20*st.kh.fs)+'px';return}
 else if(a==='khs'){st.kh.sp=Math.max(4,Math.min(80,st.kh.sp+(+v)));save();$('#khsp').textContent=ar(st.kh.sp);return}
 else if(a==='khp'){khPlay=!khPlay;$('#khp').textContent=khPlay?'❚❚':'▶';return}
 else if(a==='remon'){toggleRem();return}
 else if(a==='remgo'){st.rem['d'+v]=today();save();cat=v==='m'?'morning':'evening'}
 else if(a==='card'){sheet={k:'card',o:sheet.o}}
 else if(a==='cshare'||a==='cdl'){cardOut(a);return}
 else if(a==='theme'){st.theme=st.theme==='dark'?'light':'dark';save()}
 else if(a==='fs'){st.fs=st.fs>=1.4?0.9:Math.round((st.fs+0.1)*10)/10;save()}
 else if(a==='bm'){var id=sheet.o.id,i=st.bm.indexOf(id);if(i>-1)st.bm.splice(i,1);else st.bm.push(id);save();toast(i>-1?'أُزيل من المحفوظات':'تم الحفظ')}
 else if(a==='copy'){var t=curText();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('تم النسخ')},function(){toast('تعذر النسخ')});return}
 else if(a==='share'){var t2=curText();if(navigator.share)navigator.share({text:t2});else if(navigator.clipboard){navigator.clipboard.writeText(t2);toast('تم النسخ')}return}
 else if(a==='count'){var o=sheet.o;cnt[o.id]=(cnt[o.id]||0)+1;vib(15);if(cnt[o.id]>=o.n){vib([40,40,80]);toast('تم الذكر، تقبّل الله')}if(cnt[o.id]>o.n)cnt[o.id]=1}
 else if(a==='rc'){cnt[sheet.o.id]=0}
 else if(a==='phr'){st.tphr=v;st.tas=0;save()}
 else if(a==='tap'){tapBead();return}
 else if(a==='reset'){st.tas=0;save()}
 var sc=document.scrollingElement.scrollTop;render();if(sheet&&sheet.k==='card')drawCard(sheet.o);if(a==='cat'||a==='topic'||a==='tap')document.scrollingElement.scrollTop=sc;
});
var khT=0,khPlay=false,khTick=null,khRaf=null,khLast=0,khPos=0,wl=null;
function khStart(){khStop();khT=0;khPos=0;khTick=setInterval(function(){if(khPlay)khT++;var e=$('#khtm');if(e){e.textContent=mmss(khT);var r=st.kh.tm*60-khT;$('#khrem').textContent=(r>=0?'متبقي ':'تجاوز ')+mmss(Math.abs(r))}},1000);khLast=performance.now();(function loop(now){var b=$('#khb');if(b&&khPlay){khPos+=st.kh.sp*(now-khLast)/1000;b.scrollTop=khPos}else if(b){khPos=b.scrollTop}khLast=now;khRaf=requestAnimationFrame(loop)})(performance.now());if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(l){wl=l},function(){})}
function khStop(){clearInterval(khTick);cancelAnimationFrame(khRaf);khPlay=false;if(wl){wl.release();wl=null}}
function wrapText(ctx,txt,w){var out=[];txt.split('\n').forEach(function(p){var words=p.split(' '),line='';words.forEach(function(wd){var tt=line?line+' '+wd:wd;if(ctx.measureText(tt).width>w&&line){out.push(line);line=wd}else line=tt});out.push(line)});return out}
var cardCv=null,FF='"Noto Naskh Arabic","Noto Sans Arabic",serif';
function drawCard(a){var W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#14684f');g.addColorStop(1,'#0a3a2b');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#d9b45a';c.lineWidth=4;c.strokeRect(36,36,W-72,H-72);c.fillStyle='#f6f1e6';c.beginPath();if(c.roundRect)c.roundRect(80,170,W-160,H-420,36);else c.rect(80,170,W-160,H-420);c.fill();c.direction='rtl';c.textAlign='center';c.fillStyle='#d9b45a';c.font='700 52px '+FF;c.fillText(N,W/2,125);var fs=58,lines;c.fillStyle='#1d2b25';for(;fs>=30;fs-=2){c.font='500 '+fs+'px '+FF;lines=wrapText(c,a.x,W-260);if(lines.length*fs*1.9<H-520)break}var maxL=Math.floor((H-520)/(fs*1.9));if(lines.length>maxL){lines=lines.slice(0,maxL);lines[maxL-1]+=' …'}var y=170+(H-420-lines.length*fs*1.9)/2+fs*1.2;lines.forEach(function(l){c.fillText(l,W/2,y);y+=fs*1.9});c.fillStyle='#6b7a72';c.font='500 34px '+FF;c.fillText(wrapText(c,a.s.split('. ')[0],W-200)[0],W/2,H-190);c.fillStyle='#d9b45a';c.font='500 30px '+FF;c.fillText(N,W/2,H-100);cardCv=cv;var im=$('#cimg');if(im)im.src=cv.toDataURL('image/png')}
function cardOut(a){if(!cardCv)return;cardCv.toBlob(function(b){var f=new File([b],'zikr.png',{type:'image/png'});if(a==='cshare'&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]});else{var l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='zikr.png';l.click()}})}
function toggleRem(){if(!st.rem.on){var go=function(p){st.rem.on=true;save();syncRem();render();toast(p==='granted'?'تم تفعيل التذكير':'التذكير داخل التطبيق فقط')};if(window.Notification&&Notification.permission==='default')Notification.requestPermission().then(go);else go(window.Notification?Notification.permission:'denied')}else{st.rem.on=false;save();syncRem();render()}}
function syncRem(){if('caches' in window)caches.open('zm-set').then(function(c){return c.put('settings.json',new Response(JSON.stringify(st.rem)))});if('serviceWorker' in navigator)navigator.serviceWorker.ready.then(function(r){if(r.periodicSync&&st.rem.on)r.periodicSync.register('zm-remind',{minInterval:3600000}).catch(function(){})})}
function remCheck(){var r=st.rem;if(!r.on)return;var n=new Date(),hm=('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2),td=today();[['m','أذكار الصباح'],['e','أذكار المساء']].forEach(function(k){var ok=k[0]==='m'?hm>=r.m&&hm<'12:00':hm>=r.e&&hm>='12:00';if(ok&&r['n'+k[0]]!==td){r['n'+k[0]]=td;save();syncRem();if(window.Notification&&Notification.permission==='granted'&&'serviceWorker' in navigator)navigator.serviceWorker.ready.then(function(g){g.showNotification('حان وقت '+k[1],{body:N,icon:'icon-192.png',tag:'zm-'+k[0]})}).catch(function(){})}})}
document.addEventListener('change',function(e){if(e.target.id==='tm'){st.rem.m=e.target.value;st.rem.nm='';save();syncRem()}if(e.target.id==='te'){st.rem.e=e.target.value;st.rem.ne='';save();syncRem()}});
setInterval(function(){remCheck();if(!sheet&&tab==='adhkar'&&!q){var b=remBanner();if((b!=='')!==!!document.querySelector('.rem'))render()}},30000);
document.addEventListener('visibilitychange',function(){if(!document.hidden){remCheck();if(!sheet)render()}});
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js');
(function(){var h=location.hash.slice(1).split('/');if(h[0]){if(['adhkar','sermons','tasbih','saved'].indexOf(h[0])>-1)tab=h[0];if(h[0]==='dua')sheet={k:'dua',o:A[+h[1]]};if(h[0]==='sm')sheet={k:'sm',o:S[+h[1]]};if(h[0]==='set')sheet={k:'set'};if(h[0]==='dark')st.theme='dark';if(h[2]==='dark')st.theme='dark';if(h[0]==='cat')cat=h[1];if(h[0]==='tasbih'&&h[1])st.tas=+h[1];if(h[0]==='kh'){sheet={k:'kh',o:S[+h[1]]};setTimeout(function(){khStart();khPlay=true;var p=$('#khp');if(p)p.textContent='❚❚'},50)}if(h[0]==='card'){sheet={k:'card',o:A[+h[1]]};setTimeout(function(){drawCard(sheet.o)},400)}if(h[0]==='remset'){st.rem.on=true;sheet={k:'set'}}}})();
render();
})();
