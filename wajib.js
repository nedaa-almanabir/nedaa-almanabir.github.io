/* نداء المنابر - واجب عملي من المخارج المكتوبة في الخطبة نفسها (بنصها، بدون إضافة) */
(function(){
var hs=document.querySelectorAll('main h3,article h3'),h=null,f=null;
for(var i=0;i<hs.length;i++){if(hs[i].closest&&hs[i].closest('.print-card'))continue;if(!f)f=hs[i];if((hs[i].textContent||'').trim()==='المخارج'){h=hs[i];break;}}
if(!h||!f||document.getElementById('wajib'))return;
var p=h.nextElementSibling,t='';
while(p&&p.tagName!=='H3'){var s=(p.textContent||'').trim();if(/^أولا\s*[:：]/.test(s)){t=s;break;}p=p.nextElementSibling;}
if(!t)return;
t=t.replace(/^أولا\s*[:：]\s*/,'');
var d=document.createElement('p');d.id='wajib';d.className='note';
d.style.cssText='background:#fbf3dc;border-right:4px solid #c9a24b;padding:.6rem .8rem;border-radius:8px;line-height:1.9';
var b=document.createElement('b');b.textContent='واجب عملي من الخطبة: ';d.appendChild(b);d.appendChild(document.createTextNode(t+' '));
var a=document.createElement('a');a.href='#'+h.id;a.textContent='كل المخارج';a.style.cssText='display:inline-block;margin-inline-start:6px;font-weight:600';d.appendChild(a);
f.parentNode.insertBefore(d,f);
})();
