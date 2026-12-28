
(function(){
"use strict";
var KEY='nm-favorites', NIGHT='nm-night', FONT='nm-font';
function favs(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
if(localStorage.getItem(NIGHT)==='1')document.documentElement.classList.add('nm-night');
var fs=parseFloat(localStorage.getItem(FONT)||'0'); if(fs)document.documentElement.style.fontSize=(100+fs)+'%';
var bar=document.createElement('div');bar.id='nm-uxbar';bar.setAttribute('aria-label','أدوات القراءة');
var url=location.href.split('#')[0], title=document.title.replace(/\s*\|.*$/,'');
function isFav(){return favs().some(function(f){return f.u===url})}
bar.innerHTML='<button type="button" id="nm-fav"></button><a href="/mufaddala.html">مفضلتي</a>'
+'<button type="button" id="nm-nightbtn">ليلي</button><button type="button" id="nm-fontbtn">خط أكبر</button>'
+'<button type="button" id="nm-print">طباعة نظيفة</button>'
+'<a target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(title+' '+url)+'">واتساب</a>'
+'<button type="button" id="nm-voice">بحث صوتي</button><button type="button" id="nm-install" hidden>ثبّت التطبيق</button>';
document.body.appendChild(bar);
var favBtn=document.getElementById('nm-fav');
function paint(){favBtn.textContent=isFav()?'★ في المفضلة':'☆ أضف للمفضلة';}
paint();
favBtn.onclick=function(){var a=favs();if(isFav())a=a.filter(function(f){return f.u!==url});else a.unshift({u:url,t:title});save(a.slice(0,100));paint();};
document.getElementById('nm-nightbtn').onclick=function(){var on=document.documentElement.classList.toggle('nm-night');localStorage.setItem(NIGHT,on?'1':'0');};
document.getElementById('nm-fontbtn').onclick=function(){fs=fs>=30?0:fs+10;localStorage.setItem(FONT,String(fs));document.documentElement.style.fontSize=(100+fs)+'%';};
document.getElementById('nm-print').onclick=function(){window.print();};
var SR=window.SpeechRecognition||window.webkitSpeechRecognition, vb=document.getElementById('nm-voice');
if(!SR){vb.disabled=true;vb.title='البحث الصوتي غير مدعوم في هذا المتصفح';}
else vb.onclick=function(){var r=new SR();r.lang='ar-EG';r.interimResults=false;vb.textContent='اسمعك…';
 r.onresult=function(e){var q=e.results[0][0].transcript;location.href='/search.html?q='+encodeURIComponent(q);};
 r.onend=function(){vb.textContent='بحث صوتي';};r.onerror=function(){vb.textContent='بحث صوتي';};r.start();};
var deferred=null, ib=document.getElementById('nm-install');
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;ib.hidden=false;});
ib.onclick=function(){if(deferred){deferred.prompt();deferred=null;ib.hidden=true;}};
})();
