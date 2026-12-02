/* نداء المنابر - بطاقة مشاركة بخلفية زخرفية أصلية (بدون صور) */
(function(){
function star(c,x,y,r,col){c.save();c.translate(x,y);c.strokeStyle=col;c.lineWidth=1.6;c.beginPath();
for(var i=0;i<16;i++){var a=i*Math.PI/8,rr=i%2?r*0.62:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();c.stroke();
c.beginPath();c.arc(0,0,r*0.3,0,7);c.stroke();c.restore();}
function wrap(c,t,w){var ws=t.split(/\s+/),ls=[],l='';ws.forEach(function(x){var n=l?l+' '+x:x;if(c.measureText(n).width>w&&l){ls.push(l);l=x;}else l=n;});if(l)ls.push(l);return ls;}
window.nmCard=function(o){
var W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');
var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0f3d2e');g.addColorStop(.6,'#14634a');g.addColorStop(1,'#0b2a21');c.fillStyle=g;c.fillRect(0,0,W,H);
for(var y=0;y<=H+90;y+=90)for(var x=0;x<=W+90;x+=90)star(c,x+((y/90)%2?45:0),y,40,'rgba(230,200,120,.13)');
var v=c.createRadialGradient(W/2,H/2,200,W/2,H/2,900);v.addColorStop(0,'rgba(8,30,24,.82)');v.addColorStop(1,'rgba(8,30,24,.15)');c.fillStyle=v;c.fillRect(0,0,W,H);
c.strokeStyle='#e6c878';c.lineWidth=3;c.strokeRect(50,50,W-100,H-100);c.lineWidth=1;c.strokeRect(64,64,W-128,H-128);
c.direction='rtl';c.textAlign='center';c.fillStyle='#e6c878';c.font='700 46px Amiri,serif';c.fillText('نداء المنابر',W/2,170);
star(c,W/2,235,34,'#e6c878');
if(o.text){c.fillStyle='#e6c878';c.font='400 40px Amiri,serif';var tl=wrap(c,o.title,W-260).slice(0,2);tl.forEach(function(l,i){c.fillText(l,W/2,320+i*52);});
c.fillStyle='#fff';var fq=70,ql;do{c.font='700 '+fq+'px Amiri,serif';ql=wrap(c,'\u00ab'+o.text+'\u00bb',W-240);fq-=3;}while(ql.length*(fq*1.6)>760&&fq>30);
var qh=fq*1.6+6,qy=Math.max(450,(450+1000)/2-(ql.length*qh)/2+qh*0.6);ql.forEach(function(l,i){c.fillText(l,W/2,qy+i*qh);});}
else{c.fillStyle='#fff';var fs=88,ls;do{c.font='700 '+fs+'px Amiri,serif';ls=wrap(c,o.title,W-260);fs-=4;}while(ls.length>5&&fs>44);
var lh=fs*1.5+8,y0=H/2-(ls.length*lh)/2+lh*0.6;ls.forEach(function(l,i){c.fillText(l,W/2,y0+i*lh);});}
if(o.source){c.fillStyle='#e6c878';c.font='400 38px Amiri,serif';c.fillText(o.source,W/2,H-250);}
c.fillStyle='rgba(255,255,255,.75)';c.font='400 32px Amiri,serif';c.fillText('nedaa-almanabir.github.io',W/2,H-150);
c.fillText('حصري - جميع الحقوق محفوظة لنداء المنابر',W/2,H-100);
return cv;};
window.nmCardDownload=function(o){var f=new FontFace('Amiri','url(/amiri-700.woff2)',{weight:'700'}),f2=new FontFace('Amiri','url(/amiri-400.woff2)',{weight:'400'});
Promise.all([f.load(),f2.load()]).then(function(a){a.forEach(function(x){document.fonts.add(x);});
var cv=nmCard(o);cv.toBlob(function(b){var l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='nedaa-almanabir.png';document.body.appendChild(l);l.click();l.remove();});});};
})();
