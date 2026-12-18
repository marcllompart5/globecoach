"use strict";
(function(){
function fail(){var r=document.getElementById("home");if(r)r.insertAdjacentHTML("afterbegin","<p style=\"padding:24px\">No se pudo cargar el contenido. Recarga la página.</p>")}
Promise.all([fetch("data/content.json").then(function(r){if(!r.ok)throw 0;return r.json()}),fetch("data/access.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})]).then(function(r){window.DATA=r[0];window.DATA.access=r[1];boot()}).catch(fail);
function boot(){
(function(){
var d=document.documentElement,bs=document.querySelectorAll(".lang button");
function set(l){d.lang=l;for(var i=0;i<bs.length;i++)bs[i].setAttribute("aria-pressed",String(bs[i].dataset.l===l));try{localStorage.setItem("gc-lang",l)}catch(e){}if(window.__i18n)window.__i18n();if(window.__render)window.__render()}
var l=((navigator.language||"es").slice(0,2)==="es")?"es":"en";
try{l=localStorage.getItem("gc-lang")||l}catch(e){}
d.lang=l;
for(var i=0;i<bs.length;i++)bs[i].addEventListener("click",function(){set(this.dataset.l)});
var home=document.getElementById("home"),rdr=document.getElementById("reader"),rd=document.getElementById("rd");
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function T(es,en){return d.lang==="en"?en:es}
function textLang(pb){var L=d.lang;return pb.blocks[L]?L:"es"}
function blocks(bl,pre){
 var h="",ci=0;
 bl.forEach(function(b,bi){
  var t=b[0];
  if(t==="sec")h+='<div class="sec">'+b[1]+'</div>';
  else if(t==="h"||t==="hh")h+='<div class="hh">'+b[1]+'</div>';
  else if(t==="h3")h+='<div class="h3">'+b[1]+'</div>';
  else if(t==="h4")h+='<div class="h4">'+b[1]+'</div>';
  else if(t==="table"){h+='<div class="tw"><table>'+b[1].map(function(r,ri){var th=ri===0&&/<b>/.test(r[0]);return'<tr>'+r.map(function(c){return(th?'<th>':'<td>')+c.replace(/<\/?b>/g,"")+(th?'</th>':'</td>')}).join("")+'</tr>'}).join("")+'</table></div>'}
  else if(t==="p")h+='<p>'+b[1]+'</p>';
  else if(t==="quote")h+='<blockquote>'+b[1]+'</blockquote>';
  else if(t==="take")h+='<div class="take"><div class="l">'+T("La idea clave","GlobeCoach Takeaway")+'</div><div class="t">'+b[1]+'</div>'+(b[2]?'<p class="s">'+b[2]+'</p>':'')+'</div>';
  else if(t==="qa"){h+='<div class="qa"><h4>'+b[1]+'</h4>'+b[2].map(function(p){return'<p>'+p+'</p>'}).join("")+'</div>'}
  else if(t==="card")h+='<div class="card"><h4>'+b[1]+'</h4><p>'+b[2]+'</p></div>';
  else if(t==="note")h+='<div class="take">'+(b[1]?'<div class="l">'+b[1]+'</div>':'')+'<div class="s" style="font-size:1.12rem">'+b[2]+'</div></div>';
  else if(t==="list")h+='<ul class="li">'+b[1].map(function(x){return'<li>'+x+'</li>'}).join("")+'</ul>';
  else if(t==="checks"){h+=(b[1]?'<div class="grp">'+b[1]+'</div>':'')+b[2].map(function(x,i){var id=pre+"-c"+bi+"-"+i;return'<label class="ck"><input type="checkbox" data-k="'+id+'"'+(store("gc:"+id)==="1"?" checked":"")+'><span>'+x+'</span></label>'}).join("")}
  else if(t==="fields"){h+=b[2].map(function(f,fi){var s='<div class="fld"><b>'+f[0]+'</b><span>'+f[1]+'</span>';for(var j=0;j<f[2];j++){var id=b[1]+"-"+fi+"-"+j;s+='<input type="text" data-f="'+id+'" value="'+(store("gc:"+id)||"").replace(/"/g,"&quot;")+'" aria-label="'+f[0]+'">'}return s+'</div>'}).join("")}
 });
 return h;
}
function modTitle(m){return m.title[d.lang]||m.title.es}
function renderPB(n){
 var pb=DATA.playbooks[n];if(!pb)return false;
 var L=textLang(pb),h='<a class="back" href="#playbooks">← '+T("Volver","Back")+'</a>';
 h+='<div class="tag">'+(pb.num[d.lang]||pb.num.es)+'</div><h1>'+(pb.title[d.lang]||pb.title.es)+'</h1><p class="lead">'+(pb.sub[L]||pb.sub.es)+'</p>';
 if(d.lang==="en"&&L==="es")h+='<p class="note0">This playbook is available in Spanish for now. The English version is coming soon.</p>';
 h+='<div class="tools"><a class="btn s p" href="'+pb.pdf[L]+'" target="_blank" rel="noopener">'+T("Descargar PDF","Download PDF")+'</a>';
 var nx=Number(n)<3?Number(n)+1:null;
 h+='</div><div class="body">'+blocks(pb.blocks[L],"pb"+n+L)+'</div>';
 h+='<div class="pager"><a class="btn" href="#playbooks">← '+T("Guías","Playbooks")+'</a>'+(nx?'<a class="btn p" href="#pb-'+nx+'">'+T("Siguiente guía →","Next playbook →")+'</a>':'<a class="btn p" href="#academy">Academy →</a>')+'</div>';
 rd.innerHTML=h;return true;
}
function chw(c){if(c.min)return c.min;var n=0;(c.blocks||[]).forEach(function(b){n+=JSON.stringify(b[1]||"").split(/\s+/).length});return Math.max(1,Math.round(n/190))}
function renderMod(n){
 var i=Number(n)-1,m=DATA.mods[i];if(!m)return false;
 var h='<a class="back" href="#academy">← Academy</a><div class="tag">'+T("Módulo","Module")+' '+n+' / '+DATA.mods.length+'</div><h1>'+modTitle(m)+'</h1><p class="lead">'+m.intro+'</p>';
 if(m.quote)h+='<p class="mq">'+m.quote+'</p>';
 if(d.lang==="en")h+='<p class="note0">Chapter content is in Spanish for now. The English version is coming soon.</p>';
 h+='<ol class="chl">'+m.lessons.map(function(c){return'<li><a href="#ch-'+c.n+'"><span class="num">'+c.n+'</span><b>'+(d.lang==="en"?c.te:c.t)+'</b><small>'+(c.locked?(window.__gc&&window.__gc.has()?'':'<em class="lk">Academy</em>'):'<em class="lk free">'+T("Muestra gratis","Free sample")+'</em>')+(c.s==="part"?T("En progreso","In progress")+" · ":"")+chw(c)+' min</small></a></li>'}).join("")+'</ol>';
 h+='<div class="pager">'+(i>0?'<a class="btn" href="#mod-'+i+'">← '+modTitle(DATA.mods[i-1])+'</a>':'<span></span>')+(i<DATA.mods.length-1?'<a class="btn p" href="#mod-'+(i+2)+'">'+modTitle(DATA.mods[i+1])+' →</a>':'<a class="btn p" href="#clubs">'+T("Para clubes →","For clubs →")+'</a>')+'</div>';
 rd.innerHTML=h;return true;
}
function renderCh(n){var BUYLBL='<span class="buy-on">'+T("Comprar la Academy","Buy the Academy")+'</span><span class="buy-off">'+T("Avisadme cuando abra","Tell me when it opens")+'</span>';
 var all=[],mi=-1;DATA.mods.forEach(function(m,k){m.lessons.forEach(function(c){all.push(c);if(c.n===Number(n))mi=k})});
 var idx=all.findIndex(function(c){return c.n===Number(n)});if(idx<0)return false;
 var c=all[idx],m=DATA.mods[mi];
 var h='<a class="back" href="#mod-'+(mi+1)+'">← '+modTitle(m)+'</a><div class="tag">'+T("Capítulo","Chapter")+' '+c.n+' / '+all.length+'</div><h1>'+(d.lang==="en"?c.te:c.t)+'</h1>';
 if(d.lang==="en")h+='<p class="note0">Chapter content is in Spanish for now. The English version is coming soon.</p>';
 var HAS=!!(window.__gc&&window.__gc.has());
 if(c.locked&&HAS){h+='<div class="body" id="cbody"><p class="note0">'+T("Cargando…","Loading…")+'</p></div>'}
 else if(c.locked){h+='<div class="lockbox"><div class="tag">'+T("Incluido en la Academy","Included in the Academy")+'</div><p>'+T("Este capítulo forma parte del curso completo GlobeCoach Academy. Puedes leer gratis los capítulos 1 y 18 para ver cómo es.","This chapter is part of the full GlobeCoach Academy course. You can read chapters 1 and 18 for free to see what it is like.")+'</p><div class="cta"><a class="btn p" data-buy href="#contact" data-goto="wait" data-interest="academy">'+BUYLBL+'</a><a class="btn" href="#ch-1">'+T("Capítulo de muestra","Sample chapter")+'</a><a class="btn" href="#acceso">'+T("Ya soy alumno: entrar","I'm a student: sign in")+'</a></div></div>'}
 else{
 if(c.s==="part")h+='<p class="note0">'+T("Este capítulo está en progreso.","This chapter is in progress.")+'</p>';
 h+='<div class="body">'+blocks(c.blocks,"ch"+c.n)+'</div>';}
 var pv=all[idx-1],nx=all[idx+1];
 h+='<div class="pager">'+(pv?'<a class="btn" href="#ch-'+pv.n+'">← '+(d.lang==="en"?pv.te:pv.t)+'</a>':'<span></span>')+(nx?'<a class="btn p" href="#ch-'+nx.n+'">'+(d.lang==="en"?nx.te:nx.t)+' →</a>':'<a class="btn p" href="#clubs">'+T("Para clubes →","For clubs →")+'</a>')+'</div>';
 rd.innerHTML=h;
 if(c.locked&&HAS){window.__gc.dec(c.n).then(function(bl){var e=document.getElementById("cbody");if(e)e.innerHTML=blocks(bl,"ch"+c.n)}).catch(function(){window.__gc.logout();window.dispatchEvent(new Event("hashchange"))})}
 return true;
}
function route(){
 var hs=(location.hash||"").slice(1),m=/^(pb|mod|ch)-(\d+)$/.exec(hs),ok=false;if(hs==="acceso")ok=window.__renderLogin();
 if(m){ok=m[1]==="pb"?renderPB(m[2]):m[1]==="ch"?renderCh(m[2]):renderMod(m[2])}
 if(window.__buy)window.__buy(document);
 if(ok){home.hidden=true;rdr.hidden=false;window.scrollTo(0,0)}
 else{rdr.hidden=true;home.hidden=false;if(hs){var e=document.getElementById(hs);if(e)e.scrollIntoView()}}
}
window.__render=function(){if(!rdr.hidden){var y=window.scrollY;route();window.scrollTo(0,y)}};
rd.addEventListener("change",function(e){var t=e.target,k;if(t.dataset.k)store("gc:"+t.dataset.k,t.checked?"1":"0");else if(t.dataset.f)store("gc:"+t.dataset.f,t.value)});
rd.addEventListener("input",function(e){var t=e.target;if(t.dataset.f)store("gc:"+t.dataset.f,t.value)});

/* ---- globe ---- */
var LAND=[
[-168,66,-162,70,-156,71.3,-141,69.6,-128,70,-115,68,-108,68,-95,72,-90,68.5,-82,69,-81,63,-93,61,-94,58.5,-88,56,-82,55,-79,52,-78,58,-77,62,-70,61,-65,60,-62,57,-56,52,-60,50,-66,50,-64,47.5,-60,46,-66,44,-70,43,-70,41.5,-74,40.5,-76,37,-76,35,-81,31.5,-80,26,-81,25,-83,29,-85,30,-89,30,-94,29.5,-97,27,-97.5,22,-96,19,-94,18,-91,19,-90,21,-87,21.5,-88,16,-84,15.5,-83,11,-80,9,-77.5,8.5,-79,7.5,-81.5,8,-85.5,10,-87,13,-92,14.5,-96,15.7,-102,18,-105.5,20.5,-106,23,-109,25.5,-112,29,-114.7,31.5,-113,28,-110.5,24.5,-112,25,-115,28,-117,32.5,-120.5,34.5,-122.5,37.5,-124,40.5,-124.5,46,-123,48.5,-127,51,-131,55,-135,58.5,-140,59.8,-146,61,-152,59,-158,56.5,-164,54.7,-158,58.5,-162,60,-166,62,-161,64.5,-166,64.5],
[-73,78,-60,82,-30,83.5,-20,81,-18,77,-22,70,-30,68,-40,65,-43,60,-48,61,-53,67,-55,71,-62,76],
[-77.5,8.5,-72,12,-66,10.5,-62,10.5,-57,6,-52,5,-50,0,-45,-1.5,-38,-4,-35,-6,-35,-9,-39,-14,-39,-18,-41,-22,-45,-23.5,-48,-26,-49,-29,-53,-33.5,-58,-34.5,-57,-37.5,-62,-39,-65,-41,-64,-43,-67,-46,-66,-48,-69,-51,-68.5,-53,-71,-54,-74,-52,-75,-47,-73.5,-42,-73.5,-37,-71.5,-30,-70.5,-24,-70.3,-18.5,-76,-14,-79,-8,-81,-5,-80,-2,-80,1,-78,2],
[-9,37,-9,43,-1.5,43.5,-1.5,46,-4.5,48.5,-1.5,49.5,2,51,4.5,52,8,54,8.5,57,10.5,57.5,10.5,54.5,14,54,19,54.5,21,57,24,57.5,24,59.4,30,60,23,60,21.5,61,21.5,64,25,65.5,22,65.8,17.5,62,19,60,16.5,57,14,55.5,12.5,56,11,59,8,58,5.5,59,5,62,10,64,14,67.5,19,70,25,71,31,70,41,67,33,66,40,64.5,44,66.5,44,68.5,53,68.5,60,69,68,69,73,72,80,73,87,75,100,77,105,77.5,113,74,120,73,130,71,140,72.5,150,71,160,69.5,170,70,178,69,180,66,176,64.5,179,62,170,60,163,58,162,55,156,51,156,57,160,61,154,59.5,143,59,136,54,141,53,140,48,135,43.5,131,43,129.5,41,128,39,129.5,36,126.5,34.5,126.5,37.5,125,39.5,121.5,39,122,40.7,119,39,122,37,119,35,121.5,32,122,30,120,26,116.5,22.8,111,21.5,108,21.5,106,19,109,15,109,11.5,105,8.6,103,10.5,100.5,13,99.5,10,101,6.5,103.5,4,103.5,1.4,101.5,2.5,100,6,98.5,8,98.3,13,97.5,16.5,94.3,16,94.5,19,92,21.5,90,22,87,21,85,19.5,80,15.5,80.2,12.5,79.5,10,77.5,8,76,10,74,15.5,72.8,20,72.5,22.5,69,22.5,67,24.8,62,25,57.5,25.5,56.5,27,52,28,50,30,48.5,29.8,50,26.5,51.5,24.5,54,24,56,26,56.5,24.5,59,22.5,58,20.5,55,17,52,16,48,14,44,12.7,43,14,42.7,16.5,39,21.5,35,28,34.8,29.5,32.5,30,32.3,31.3,34.5,31.5,35,33,36,36,34,36.8,30.5,36.5,28,36.7,26.2,38.5,26.5,40,29,41,31,41.2,35,42,38,41,41.5,41.5,41.5,43,38,45,36.5,45.3,33.5,44.5,31,46.5,30,45.5,28.5,43.5,28,41.5,26,40.8,23,40,24,38,22,36.5,21,38.5,19.5,41,19,42.5,15.5,44.5,13.5,45.5,12.5,44,14,42,16,41,18.5,40,16.5,38,15.7,40,12.5,41.5,10,43.5,8.5,44.3,6.5,43,3,43.2,3,41.5,0,39.5,-0.5,38,-2,36.8,-5.5,36],
[-5.5,36,-2,35.2,3,36.8,10,37.2,11,35,10,33.5,15,32.3,19,30.3,20,32,23,32.7,25,31.8,29,30.9,32.3,31.3,32.5,30,33,28,35,24,37,21,38.5,18,40,15,43,12.5,44,10.5,51,11.8,51,10,48,5,44,1.5,41,-2,39,-5,39.5,-8,40.5,-11,40.5,-15,35,-20,35.5,-24,32.5,-26,32.8,-29,30,-31.5,27,-33.5,22,-34.2,19,-34.5,18,-32,16,-28.5,14.5,-22.5,11.8,-17,13.5,-12,12,-6,9,-1,9.5,3.5,6,4.3,4,6.3,-2,4.8,-7.5,4.3,-11,6.8,-13,9,-16.5,12.3,-17.5,14.7,-16,19,-17,21,-15,25,-13,27.7,-10,29.5,-9.8,31.5,-8,34],
[113,-22,114,-26,115,-34,118,-35,123.5,-34,127,-32,131,-31.5,135,-34.8,138,-35.5,140,-38,144,-38.5,147,-38,150,-37,153,-31,153,-26,149,-21,146,-18.5,145.5,-14.5,143.5,-14,142.5,-10.7,141.5,-13,141,-17,139.5,-17.5,136.5,-15.5,135.5,-12,132,-11.5,129.5,-15,126,-14,123,-17,121,-19.5,117,-20.5],
[-5,50,1.5,51,1.7,52.8,-0.2,54,-1.5,55.5,-2,57.6,-4,57.8,-3,58.6,-5,58.5,-6,56.5,-5,55,-3,54.8,-3,53.5,-4.5,53,-5,51.8,-3,51.2],
[-6,52.2,-6,54,-8.5,55,-10,54,-10,52],
[130.5,31,131.5,33,133,34,135,34.5,137,34.6,140,35,141,38,142,40,141.3,41.4,140,40,139.8,38,137,37,136,36,133,35.5,131,34.5,130,33.5],
[140,42,141.5,43.3,145.3,43.5,143.3,42],
[95.3,5.5,98,4,100.5,1.5,104,-1.5,106,-3,105.8,-5.8,102,-4,98.5,0.5],
[109,1.5,111,2,115,5,117.5,6.8,119,5,118,2,117.5,0,116.5,-3.5,114.5,-4,110.5,-3,109,-0.5],
[105.5,-6.8,108,-6.3,111,-6.5,114.5,-7.5,114.5,-8.7,108,-8,106,-7.4],
[119.5,-5.5,120.5,-3,119.8,0.5,120.5,1.3,124.8,1.5,121,-1,123,-3.5,122,-5,120.5,-5.6],
[131,-1,134,-0.7,138,-1.7,141,-2.7,145,-4.5,147.5,-6,148,-9,150.5,-10.5,147,-10,143,-8.5,141,-9.2,138.5,-8,138,-6,134.5,-4,132.5,-3],
[49.3,-12,50.5,-15.5,47.5,-25,45,-25.3,43.7,-21,44.3,-16.5,47,-15],
[120.5,18.5,122.2,18.5,122,16,121.5,14,124,13,121,13.5,120,14.5],
[122,7,125.5,9.5,126.5,7,125.5,5.8,123,7.5],
[172.7,-34.5,175.5,-37,178,-37.7,176.8,-39.8,175,-41.5,174.8,-39.5,173.8,-39.3,174.5,-37.5],
[172.7,-40.5,174.3,-41.5,173,-43.8,171,-44.5,169,-46.6,166.5,-46,168,-44,171.5,-41.5],
[-85,22,-82,23.2,-78,22.5,-74.2,20.2,-77.5,19.9,-80,22],
[-74.4,18.4,-72,19.9,-68.4,18.6,-71,17.8],
[-24,65.5,-22,66.4,-16,66.5,-13.5,65,-18,63.4,-22.5,64],
[79.8,9.5,81.8,7.5,81,6,80,6],
[121.5,25,122,24.5,120.8,22,120.2,23],
[-80,73.5,-72,71.5,-67,69,-62,66.5,-65,63,-72,64,-78,64.7,-74,68,-80,70,-86,70,-90,73],
[-118,71,-110,73,-102,71,-105,69,-117,69],
[-90,76.5,-80,76.5,-62,82,-72,83,-90,81.5,-95,79]
];
(function(){
 var svg=document.querySelector(".globe");if(!svg)return;
 var land=svg.querySelector("#land"),grat=svg.querySelector("#grat"),pinEls=[].slice.call(svg.querySelectorAll("#pins circle"));
 var R=100,CX=230,CY=150,D=Math.PI/180,P0=16*D,s0=Math.sin(P0),c0=Math.cos(P0);
 function v3(lo,la){lo*=D;la*=D;return[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)]}
 function dens(a){var out=[],n=a.length/2;for(var i=0;i<n;i++){var j=(i+1)%n,A=v3(a[2*i],a[2*i+1]),B=v3(a[2*j],a[2*j+1]);var d=Math.acos(Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])));var m=Math.max(1,Math.ceil(d/.09)),s=Math.sin(d);for(var k=0;k<m;k++){var t=k/m,p;if(d<1e-6)p=A;else{var u=Math.sin((1-t)*d)/s,w=Math.sin(t*d)/s;p=[u*A[0]+w*B[0],u*A[1]+w*B[1],u*A[2]+w*B[2]]}var la=Math.asin(Math.max(-1,Math.min(1,p[2])));out.push({l:Math.atan2(p[1],p[0]),cs:Math.cos(la),sn:Math.sin(la)})}}return out}
 var polys=LAND.map(dens);
 function proj(l,cs,sn,lo0){var dl=l-lo0,cd=Math.cos(dl);return[cs*Math.sin(dl),c0*sn-s0*cs*cd,s0*sn+c0*cs*cd]}
 function f(x,y){return(CX+R*x).toFixed(1)+" "+(CY-R*y).toFixed(1)}
 function polyPath(pts,lo0){
  var v=pts.map(function(p){return proj(p.l,p.cs,p.sn,lo0)}),n=v.length,any=false,all=true;
  for(var i=0;i<n;i++){if(v[i][2]>=0)any=true;else all=false}
  if(!any)return"";
  var q=[];
  if(all){return"M"+v.map(function(a){return f(a[0],a[1])}).join("L")+"Z"}
  var prev=v[n-1];
  for(var i=0;i<n;i++){var cur=v[i],pv=prev[2]>=0,cv=cur[2]>=0;
   if(cv&&!pv){q.push(inter(prev,cur,"in"))}
   if(cv)q.push({x:cur[0],y:cur[1]});
   if(!cv&&pv){q.push(inter(prev,cur,"out"))}
   prev=cur}
  var d="",L=q.length;
  for(var i=0;i<L;i++){var a=q[i];d+=(d?"L":"M")+f(a.x,a.y);
   if(a.k==="out"){var b=q[(i+1)%L],a1=Math.atan2(a.y,a.x),a2=Math.atan2(b.y,b.x),df=a2-a1;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;
    var m=Math.max(2,Math.ceil(Math.abs(df)/.2));for(var k=1;k<m;k++){var t=a1+df*k/m;d+="L"+f(Math.cos(t),Math.sin(t))}}}
  return d+"Z"}
 function inter(a,b,k){var t=a[2]/(a[2]-b[2]),x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,r=Math.hypot(x,y)||1;return{x:x/r,y:y/r,k:k}}
 var GR=[];
 for(var la=-60;la<=60;la+=30){var a=[];for(var lo=-180;lo<=180;lo+=6)a.push([lo*D,la*D]);GR.push(a)}
 for(var lo=-180;lo<180;lo+=30){var a=[];for(var la=-84;la<=84;la+=6)a.push([lo*D,la*D]);GR.push(a)}
 function gratPath(lo0){var d="";GR.forEach(function(line){var on=false;line.forEach(function(p){var c=Math.cos(p[1]),v=proj(p[0],c,Math.sin(p[1]),lo0);if(v[2]>0){d+=(on?"L":"M")+f(v[0],v[1]);on=true}else on=false})});return d}
 var PINS=[[54.4,24.45],[46.7,24.7],[-74,40.7]];
 function draw(lo0){
  var d="";polys.forEach(function(p){d+=polyPath(p,lo0)});land.setAttribute("d",d);
  grat.setAttribute("d",gratPath(lo0));
  PINS.forEach(function(p,i){var la=p[1]*D,v=proj(p[0]*D,Math.cos(la),Math.sin(la),lo0),el=pinEls[i];if(!el)return;if(v[2]>.12){el.setAttribute("cx",(CX+R*v[0]).toFixed(1));el.setAttribute("cy",(CY-R*v[1]).toFixed(1));el.style.display=""}else el.style.display="none"})}
 var start=48*D,still=false;
 try{still=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
 draw(start);
 if(still){if(svg.pauseAnimations)svg.pauseAnimations();return}
 var t0=performance.now();
 function tick(now){draw(start-((now-t0)/1000)*(9*D));requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
})();


/* ---- course access (pilot) ---- */
(function(){
 var KEY="gc-k",K=null,ENC=null,encP=null,te=new TextEncoder(),td=new TextDecoder(),sub=window.crypto&&window.crypto.subtle;
 function b64(x){var b=atob(x),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
 function tob64(a){var t="";for(var i=0;i<a.length;i++)t+=String.fromCharCode(a[i]);return btoa(t)}
 function hex(buf){return[].map.call(new Uint8Array(buf),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
 function importK(raw){return sub.importKey("raw",raw,"AES-GCM",false,["decrypt"])}
 function ui(){document.documentElement.setAttribute("data-in",K?"1":"0")}
 function login(email,pw){
  email=String(email).trim().toLowerCase();
  if(!sub)return Promise.reject(new Error("nocrypto"));
  return sub.digest("SHA-256",te.encode("gc|"+email)).then(function(h){
   var hh=hex(h).slice(0,32),a=(DATA.access||[]).filter(function(x){return x.h===hh})[0];if(!a)throw new Error("bad");
   return sub.importKey("raw",te.encode(pw+":"+email),"PBKDF2",false,["deriveKey"]).then(function(base){
    return sub.deriveKey({name:"PBKDF2",salt:b64(a.s),iterations:a.i,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"])}).then(function(dk){
    return sub.decrypt({name:"AES-GCM",iv:b64(a.n)},dk,b64(a.w))}).then(function(raw){
    return importK(raw).then(function(k){K=k;try{localStorage.setItem(KEY,tob64(new Uint8Array(raw)))}catch(e){}ui();return true})})})}
 function getEnc(){if(ENC)return Promise.resolve(ENC);encP=encP||fetch("data/course.enc.json").then(function(r){if(!r.ok)throw new Error("enc");return r.json()}).then(function(j){ENC=j;return j});return encP}
 function dec(n){return getEnc().then(function(e){var x=e[String(n)];if(!x)throw new Error("nochap");return sub.decrypt({name:"AES-GCM",iv:b64(x.n)},K,b64(x.c))}).then(function(buf){return JSON.parse(td.decode(buf))})}
 function logout(){K=null;try{localStorage.removeItem(KEY)}catch(e){}ui()}
 window.__gc={has:function(){return!!K},dec:dec,login:login,logout:logout};
 ui();
 try{var sv=localStorage.getItem(KEY);if(sv&&sub)importK(b64(sv)).then(function(k){K=k;ui();window.dispatchEvent(new Event("hashchange"))}).catch(function(){})}catch(e){}
 window.__renderLogin=function(){
  var h;
  if(K){
   h='<a class="back" href="#academy">← Academy</a><div class="tag">GlobeCoach Academy</div><h1>'+T("Mi curso","My course")+'</h1><p class="lead">'+T("Bienvenido. Elige un módulo para empezar.","Welcome. Pick a module to start.")+'</p>';
   h+='<ol class="chl">'+DATA.mods.map(function(m,i){return'<li><a href="#mod-'+(i+1)+'"><span class="num">'+(i+1)+'</span><b>'+modTitle(m)+'</b><small>'+m.lessons.length+' '+T("capítulos","chapters")+'</small></a></li>'}).join("")+'</ol>';
   h+='<div class="pager"><span></span><button class="btn" id="lo" type="button">'+T("Salir","Sign out")+'</button></div>';
   rd.innerHTML=h;document.getElementById("lo").onclick=function(){logout();window.dispatchEvent(new Event("hashchange"))};return true}
  h='<a class="back" href="#academy">← Academy</a><div class="tag">GlobeCoach Academy</div><h1>'+T("Mi curso","My course")+'</h1><p class="lead">'+T("Entra con el email de tu compra y la contraseña que te enviamos.","Sign in with the email you purchased with and the password we sent you.")+'</p>';
  h+='<form id="lf" class="lform" novalidate><label class="f"><span class="fl">Email</span><input type="email" name="e" required autocomplete="username"></label><label class="f"><span class="fl">'+T("Contraseña","Password")+'</span><input type="password" name="p" required autocomplete="current-password"></label><button class="btn p" type="submit">'+T("Entrar","Sign in")+'</button><p class="lerr" id="lerr" role="alert" hidden></p></form>';
  h+='<p class="note0">'+T("¿Todavía no tienes acceso? ","No access yet? ")+'<a href="#academy">'+T("Ver la Academy","See the Academy")+'</a></p>';
  rd.innerHTML=h;
  var f=document.getElementById("lf");
  f.addEventListener("submit",function(ev){ev.preventDefault();var er=document.getElementById("lerr"),btn=f.querySelector("button");er.hidden=true;btn.disabled=true;
   login(f.e.value,f.p.value).then(function(){window.dispatchEvent(new Event("hashchange"))}).catch(function(x){er.textContent=(x&&x.message==="nocrypto")?T("Tu navegador no permite entrar desde aquí.","Your browser cannot sign in here."):T("Email o contraseña incorrectos.","Wrong email or password.");er.hidden=false;btn.disabled=false})});
  return true}

 })();

/* ---- payment config: put the payment link and price here ---- */
var CFG=window.GC_CONFIG||{},GC_PAY={url:CFG.payUrl||"",price:CFG.price||""};
window.__buy=function(root){var ok=/^https:[/][/]/.test(GC_PAY.url);document.documentElement.setAttribute("data-pay",ok?"on":"off");
 [].forEach.call(root.querySelectorAll("[data-buy]"),function(a){if(ok){a.setAttribute("href",GC_PAY.url);a.setAttribute("target","_blank");a.setAttribute("rel","noopener");a.removeAttribute("data-goto");a.removeAttribute("data-interest")}else{a.setAttribute("href","#contact");a.removeAttribute("target");a.setAttribute("data-goto","wait");a.setAttribute("data-interest","academy")}});
 [].forEach.call(root.querySelectorAll("[data-price]"),function(e){e.textContent=GC_PAY.price;var b=e.closest("[data-pricebox]");if(b)b.hidden=!(ok&&GC_PAY.price)})};
/* ---- homepage ---- */
(function(){
 function $(s,r){return(r||document).querySelector(s)}function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
 try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){var gs=document.querySelector('.globe');if(gs&&gs.pauseAnimations)gs.pauseAnimations()}}catch(e){}
 // hero role picker
 var rb=$$(".roles button");
 function role(r){rb.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.role===r))});$$("[data-rp]").forEach(function(p){p.hidden=p.dataset.rp!==r})}
 rb.forEach(function(b){b.addEventListener("click",function(){role(b.dataset.role)})});
 // quiz
 var qs=$$("#qz input");
 function quiz(){var n=qs.filter(function(c){return c.checked}).length;$("#qn").textContent=n;$("#qb").style.width=(n/6*100)+"%";var k=n<=2?0:n<=4?1:2;[0,1,2].forEach(function(i){$("#qr"+i).hidden=i!==k})}
 qs.forEach(function(c){c.addEventListener("change",quiz)});quiz();
 // contact tabs
 var tabs=$$(".tabs button"),panes=$$("[data-pane]"),cur="coach",cf=$("#cf");
 function tab(t){cur=t;tabs.forEach(function(b){b.setAttribute("aria-selected",String(b.dataset.tab===t))});
  panes.forEach(function(p){var on=p.dataset.pane===t;p.hidden=!on;$$("input,select,textarea",p).forEach(function(e){e.disabled=!on})});
  $("#cok").hidden=true;$("#cfb").hidden=true;$("#cerr").hidden=true}
 tabs.forEach(function(b){b.addEventListener("click",function(){tab(b.dataset.tab)})});
 tab("coach");
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-goto]");if(!a)return;
  tab(a.dataset.goto);
  if(a.dataset.interest){var s=$('[data-pane="wait"] select');if(s)s.value=a.dataset.interest}
  setTimeout(function(){var f=$('[data-pane="'+a.dataset.goto+'"] input');if(f)f.focus({preventScroll:true})},450)});
 // submit
 function lang(){return document.documentElement.lang}
 function labelOf(el){var l=el.closest("label");var s=l&&l.querySelector('.fl [lang="'+lang()+'"]');return s?s.textContent:el.name}
 function valOf(el){if(el.tagName==="SELECT"){var o=el.options[el.selectedIndex];return o?o.textContent:el.value}return el.value.trim()}
 function withTimeout(p,ms){return Promise.race([p,new Promise(function(_,rj){setTimeout(function(){rj(new Error("timeout"))},ms)})])}
 cf.addEventListener("submit",function(e){
  e.preventDefault();
  var pane=$('[data-pane="'+cur+'"]'),els=$$("input,select,textarea",pane),err=$("#cerr");
  $("#cok").hidden=true;$("#cfb").hidden=true;err.hidden=true;
  for(var i=0;i<els.length;i++){var el=els[i];if(el.required&&!el.value.trim()){err.textContent=lang()==="en"?"Please fill in: "+labelOf(el):"Falta por rellenar: "+labelOf(el);err.hidden=false;el.focus();return}
   if(el.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())){err.textContent=lang()==="en"?"Please enter a valid email.":"Escribe un email válido.";err.hidden=false;el.focus();return}}
  var data={type:cur,lang:lang(),createdAt:new Date().toISOString()},lines=[];
  els.forEach(function(el){data[el.name]=el.tagName==="SELECT"?el.value:el.value.trim();var v=valOf(el);if(v)lines.push(labelOf(el)+": "+v)});
  var head=cur==="coach"?(lang()==="en"?"Hi Globecoach, I’m a coach.":"Hola Globecoach, soy entrenador."):cur==="club"?(lang()==="en"?"Hi Globecoach, I’m writing for a club.":"Hola Globecoach, os escribo desde un club."):(lang()==="en"?"Hi Globecoach, add me to the waitlist.":"Hola Globecoach, apuntadme a la lista de espera.");
  var msg=head+"\n"+lines.join("\n");
  var btn=$("#cs");btn.disabled=true;
  function fb(){$("#cft").value=msg;$("#cfb").hidden=false;$("#cfb").focus()}
  var ep=(window.GC_CONFIG||{}).formEndpoint,go=/^https:[/][/]/.test(ep||"")?withTimeout(fetch(ep,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)}).then(function(r){if(!r.ok)throw new Error("post")}),12000):Promise.reject(new Error("noendpoint"));
  go.then(function(){$("#cok").hidden=false;$("#cok").focus();cf.reset();tab(cur)}).catch(function(){fb()}).then(function(){btn.disabled=false});
 });
 $("#ccp").addEventListener("click",function(){var t=$("#cft");t.select();var done=function(){var b=$("#ccp");var o=b.innerHTML;b.textContent=lang()==="en"?"Copied":"Copiado";setTimeout(function(){b.innerHTML=o},1600)};
  try{navigator.clipboard.writeText(t.value).then(done,function(){})}catch(x){}});
 // translatable placeholders and options
 window.__i18n=function(){var L=lang();$$("[data-ph-es]").forEach(function(e){e.placeholder=e.getAttribute("data-ph-"+L)});$$("option[data-es]").forEach(function(o){o.textContent=o.getAttribute("data-"+L)})};
})();
set(l);
window.addEventListener("hashchange",route);
route();
})();
}
})();
