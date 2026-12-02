/* وضع القراءة للخطيب: خط كبير، خلفية فاتحة/داكنة/بنية، تمرير تلقائي بسرعة قابلة للضبط، وعلامات توقف. حصري - جميع الحقوق محفوظة لنداء المنابر */
(function(){
  var body=document.getElementById('sermon-body'); var bar=document.querySelector('.bar.tools');
  if(!body||!bar) return;
  var KEY='nm-reader-v1', S={size:30,theme:'light',speed:40,stopH:true};
  try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in o)S[k]=o[k];}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
  var css=document.createElement('style');
  css.textContent='#rm{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;font-family:inherit}'+
  '#rm.t-light{--bg:#fff;--fg:#111;--ac:#8a5a00;--bar:#f1ece0}#rm.t-dark{--bg:#0b0b0b;--fg:#e9e4d6;--ac:#e3c878;--bar:#1c1c1c}#rm.t-sepia{--bg:#f4ecd8;--fg:#3b2f1e;--ac:#7a4b00;--bar:#e6dcc0}'+
  '#rm{background:var(--bg);color:var(--fg)}#rm-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 16px 60vh;line-height:2.1;scroll-behavior:auto}'+
  '#rm-text{max-width:820px;margin:0 auto}#rm-text p{margin:0 0 .9em;text-align:right}#rm-text h2,#rm-text h3{color:var(--ac);border-bottom:1px solid var(--ac);margin:1.2em 0 .5em;font-size:1.05em;cursor:pointer}'+
  '#rm-text .pm{border-right:5px solid var(--ac);padding-right:10px;background:rgba(138,90,0,.12)}#rm-text .pm::before{content:"⏸ وقفة";display:block;color:var(--ac);font-size:.55em}'+
  '#rm-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:8px;background:var(--bar);border-top:2px solid var(--ac);font-size:16px}'+
  '#rm-bar button,#rm-bar label{font:inherit;min-height:44px;min-width:44px;padding:4px 12px;border:1px solid var(--ac);border-radius:10px;background:var(--bg);color:var(--fg);display:inline-flex;align-items:center;justify-content:center;gap:4px}'+
  '#rm-bar button.on{background:var(--ac);color:var(--bg)}#rm-bar .sp{min-width:3ch;text-align:center}#rm-state{font-size:14px;color:var(--ac)}';
  document.head.appendChild(css);
  var open=document.createElement('button');open.type='button';open.className='btn hot';open.id='rm-open';open.textContent='وضع القراءة (للخطيب)';
  bar.appendChild(open);
  var root,sc,tx,playing=false,last=0,acc=0,raf=0,markMode=false,wl=null,btnPlay,spv,szv,stEl;
  function el(t,a,h){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e;}
  function build(){
    root=el('div',{id:'rm',role:'dialog','aria-label':'وضع القراءة'});
    sc=el('div',{id:'rm-scroll'});tx=el('div',{id:'rm-text'});
    var t=(document.querySelector('main .stitle')||{}).textContent||document.title;
    tx.appendChild(el('h2',{},t.trim()));
    var src=body.cloneNode(true);src.removeAttribute('id');
    Array.prototype.forEach.call(src.querySelectorAll('script,style'),function(n){n.remove();});
    while(src.firstChild)tx.appendChild(src.firstChild);
    sc.appendChild(tx);root.appendChild(sc);
    var b=el('div',{id:'rm-bar'});
    function btn(txt,fn,id){var x=el('button',{type:'button'},txt);if(id)x.id=id;x.addEventListener('click',fn);b.appendChild(x);return x;}
    btnPlay=btn('▶ تشغيل',function(){toggle();},'rm-play');
    btn('−',function(){S.speed=Math.max(5,S.speed-5);upd();},'rm-slow');
    spv=el('span',{class:'sp'},'');b.appendChild(spv);
    btn('+',function(){S.speed=Math.min(200,S.speed+5);upd();},'rm-fast');
    var l1=el('span',{},'السرعة');b.insertBefore(l1,b.children[1]);
    btn('أ−',function(){S.size=Math.max(18,S.size-2);upd();},'rm-smaller');
    szv=el('span',{class:'sp'},'');b.appendChild(szv);
    btn('أ+',function(){S.size=Math.min(64,S.size+2);upd();},'rm-bigger');
    btn('الخلفية',function(){S.theme=S.theme==='light'?'dark':S.theme==='dark'?'sepia':'light';upd();},'rm-theme');
    var cb=el('label',{});var ck=el('input',{type:'checkbox',id:'rm-stoph'});ck.checked=!!S.stopH;
    ck.addEventListener('change',function(){S.stopH=ck.checked;save();});cb.appendChild(ck);cb.appendChild(document.createTextNode(' وقف عند كل عنوان'));b.appendChild(cb);
    var mk=btn('علّم وقفة',function(){markMode=!markMode;mk.classList.toggle('on',markMode);stEl.textContent=markMode?'اضغط على أي فقرة لوضع علامة وقفة أو إزالتها':'';},'rm-mark');
    btn('✕ خروج',close,'rm-close');
    stEl=el('div',{id:'rm-state',role:'status'},'');b.appendChild(stEl);
    root.appendChild(b);
    tx.addEventListener('click',function(e){
      var n=e.target;while(n&&n!==tx&&n.parentNode!==tx)n=n.parentNode;
      if(!n||n===tx)return;
      if(markMode&&n.tagName==='P'){n.classList.toggle('pm');n.removeAttribute('data-done');}
      else if(/^H[23]$/.test(n.tagName)){n.classList.toggle('pm');n.removeAttribute('data-done');}
    });
    ['touchstart','wheel'].forEach(function(ev){sc.addEventListener(ev,function(){if(playing)pause('تم الإيقاف: لمست الشاشة');},{passive:true});});
    document.addEventListener('keydown',onKey);
  }
  function onKey(e){if(!root)return;if(e.key==='Escape')close();else if(e.key===' '&&e.target.tagName!=='INPUT'){e.preventDefault();toggle();}else if(e.key==='ArrowUp'){S.speed=Math.min(200,S.speed+5);upd();}else if(e.key==='ArrowDown'){S.speed=Math.max(5,S.speed-5);upd();}}
  function upd(){root.className='t-'+S.theme;sc.style.fontSize=S.size+'px';spv.textContent=S.speed;szv.textContent=S.size;save();}
  function stops(){return Array.prototype.slice.call(tx.querySelectorAll('.pm'));}
  function step(ts){
    if(!playing)return;
    var dt=Math.min(100,ts-last)/1000;last=ts;acc+=S.speed*dt;
    var d=Math.floor(acc);if(d>=1){acc-=d;sc.scrollTop+=d;}
    var top=sc.getBoundingClientRect().top+sc.clientHeight*0.25;
    var hs=stops();
    if(S.stopH)hs=hs.concat(Array.prototype.slice.call(tx.querySelectorAll('h3')));
    for(var i=0;i<hs.length;i++){var n=hs[i];if(n.getAttribute('data-done'))continue;
      var r=n.getBoundingClientRect().top;
      if(r<=top&&r>sc.getBoundingClientRect().top-50){n.setAttribute('data-done','1');pause('وقفة: اضغط تشغيل للمتابعة');return;}
      if(r<sc.getBoundingClientRect().top-50)n.setAttribute('data-done','1');}
    if(sc.scrollTop+sc.clientHeight>=sc.scrollHeight-2){pause('انتهت الخطبة');return;}
    raf=requestAnimationFrame(step);
  }
  function play(){var th=sc.getBoundingClientRect().top+sc.clientHeight*0.25;Array.prototype.forEach.call(tx.querySelectorAll('.pm,h3'),function(n){if(n.getBoundingClientRect().top<=th)n.setAttribute('data-done','1');});playing=true;last=performance.now();acc=0;btnPlay.textContent='⏸ إيقاف';btnPlay.classList.add('on');stEl.textContent='';raf=requestAnimationFrame(step);wake();}
  function pause(msg){playing=false;cancelAnimationFrame(raf);btnPlay.textContent='▶ تشغيل';btnPlay.classList.remove('on');stEl.textContent=msg||'';}
  function toggle(){playing?pause(''):play();}
  function wake(){try{if(navigator.wakeLock&&!wl){navigator.wakeLock.request('screen').then(function(l){wl=l;l.addEventListener('release',function(){wl=null;});}).catch(function(){});}}catch(e){}}
  function openR(){if(!root)build();document.body.appendChild(root);document.documentElement.style.overflow='hidden';upd();sc.scrollTop=0;
    Array.prototype.forEach.call(tx.querySelectorAll('[data-done]'),function(n){n.removeAttribute('data-done');});stEl.textContent='';wake();}
  function close(){pause('');if(root&&root.parentNode)root.parentNode.removeChild(root);document.documentElement.style.overflow='';try{if(wl){wl.release();wl=null;}}catch(e){}}
  open.addEventListener('click',openR);
})();
