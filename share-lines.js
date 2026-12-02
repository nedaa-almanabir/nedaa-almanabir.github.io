/* نداء المنابر - بطاقة مشاركة من جملة في الخطبة (آية أو حديث بمصدره، أو نص تحدده) */
(function(){
var btn=document.getElementById('card-lines');if(!btn)return;
function clean(s){return s.replace(/\s+/g,' ').trim();}
function cands(){
 var out=[],seen={};
 var ps=document.querySelectorAll('main p, main li, main blockquote');
 for(var i=0;i<ps.length;i++){
  if(ps[i].closest('.bar,.note,.share,nav,header,footer'))continue;
  var t=clean(ps[i].textContent),re=/[\u201c"]([^\u201c\u201d"]{25,260})[\u201d"]\s*[.،]?\s*(?:\(([\u0621-\u064A ]{2,20})[:：]\s*(\d+(?:\s*[-–]\s*\d+)?)\)|رواه\s+([^.()]{2,30}?)\s*\((?:رقم|حديث)\s*(\d+)\)(?:\s*و\s*(?:رواه\s+)?([^.()]{2,20}?)\s*\((?:رقم|حديث)\s*(\d+)\))?)/g,m;
  while((m=re.exec(t))){
   var src=m[2]?('سورة '+clean(m[2])+': '+m[3]):('رواه '+clean(m[4])+' ('+m[5]+')'+(m[6]?(' و'+clean(m[6])+' ('+m[7]+')'):''));
   var k=m[1];if(seen[k])continue;seen[k]=1;out.push({text:clean(m[1]),source:src});
  }
 }
 return out;
}
function selected(){var s=window.getSelection?String(window.getSelection()):'';s=clean(s);return(s.length>=15&&s.length<=300)?s:'';}
function go(o){var t=(document.querySelector('main .stitle')||{}).textContent||document.title;window.nmCardDownload({title:t.trim(),text:o.text,source:o.source||''});}
var box=null;
function close(){if(box){box.remove();box=null;}}
btn.addEventListener('mousedown',function(){btn._sel=selected();});
btn.addEventListener('touchstart',function(){btn._sel=selected();},{passive:true});
btn.addEventListener('click',function(){
 close();var sel=btn._sel||selected();var c=cands();
 box=document.createElement('div');box.setAttribute('role','dialog');box.setAttribute('aria-label','اختر جملة للبطاقة');
 box.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:12px';
 var in_=document.createElement('div');in_.style.cssText='background:#fff;max-width:640px;width:100%;max-height:85vh;overflow:auto;border-radius:12px;padding:14px;direction:rtl;font-size:1rem';
 var h=document.createElement('p');h.style.cssText='font-weight:700;margin:0 0 8px';h.textContent='اختر الجملة اللي تظهر على البطاقة';in_.appendChild(h);
 function item(label,o){var b=document.createElement('button');b.type='button';b.className='btn';b.style.cssText='display:block;width:100%;text-align:right;margin:6px 0;white-space:normal;line-height:1.7';b.textContent=label;b.onclick=function(){close();go(o);};in_.appendChild(b);}
 if(sel)item('النص اللي حددته: '+sel.slice(0,90)+(sel.length>90?'...':''),{text:sel,source:''});
 c.slice(0,12).forEach(function(o){item('\u00ab'+o.text.slice(0,110)+(o.text.length>110?'...':'')+'\u00bb  '+o.source,o);});
 if(!sel&&!c.length){var e=document.createElement('p');e.textContent='ما لقيناش آية أو حديث بمصدره في الخطبة دي. حدد جملة من الخطبة بإصبعك ثم اضغط الزر مرة تانية.';in_.appendChild(e);}
 else{var n=document.createElement('p');n.className='note';n.style.fontSize='.9rem';n.textContent='تقدر كمان تحدد أي جملة من الخطبة قبل الضغط على الزر لتظهر في البطاقة.';in_.appendChild(n);}
 var x=document.createElement('button');x.type='button';x.className='btn';x.textContent='إغلاق';x.onclick=close;in_.appendChild(x);
 box.appendChild(in_);box.addEventListener('click',function(e){if(e.target===box)close();});document.body.appendChild(box);
});
})();
