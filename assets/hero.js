/* Hero mini-figures: simulated data; each element opens an in-place panel */
(function(){
var P=['#2b6cb0','#d9434f','#ef8a2b','#9b5fb0','#3a9e93','#d9434f','#ef8a2b','#9b5fb0','#3a9e93','#2b6cb0','#2b6cb0','#ef8a2b'];
var K=['#4a76a8','#ef8a2b','#4c9a43','#d9434f','#76b7b2','#b07aa1','#edc948','#9c755f'];
var H=document.documentElement;
function J(){return H.dataset.lang==='ja'?1:0}
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function $(id){return document.getElementById(id)}
function svg(w,h,body){return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet">'+body+'</svg>'}
function hint(id,t){var e=$(id);if(e)e.textContent=t||''}
function dim(el,sel,keep){el.querySelectorAll(sel).forEach(function(n){n.style.opacity=keep?(keep(n)?'1':'.18'):''})}

/* 1 gene-family gain and loss -> Publications */
(function(){var el=$('mfGF');if(!el)return;var R=rng(5),nc=12,nr=13,cw=18,rh=17,o=[];
 for(var c=0;c<nc;c++)o.push('<rect class="gf-h" data-c="'+c+'" x="'+(c*cw+2)+'" y="0" width="'+(cw-4)+'" height="8" fill="'+P[c]+'"/>');
 var lossCols={4:1,5:1,6:1,7:1},lossRows={5:1,6:1,7:1,8:1,9:1,10:1,11:1};
 for(var r=0;r<nr;r++)for(var c=0;c<nc;c++){var x=c*cw+cw/2,y=22+r*rh;
  if(lossRows[r]&&lossCols[c]){o.push('<text class="gf-x" data-c="'+c+'" x="'+x+'" y="'+(y+3)+'" text-anchor="middle">'+(R()<.5?'×':'ψ')+'</text>');continue}
  if(c===11&&R()<.45){o.push('<text class="gf-x" data-c="'+c+'" x="'+x+'" y="'+(y+3)+'" text-anchor="middle">'+(R()<.5?'×':'⊘')+'</text>');continue}
  var big=(c>=8&&c<=9&&r>=7&&r<=10),rad=big?7.5:(2+R()*4.2);if(c===7&&r===2)rad=7;
  o.push('<circle class="gf-d" data-c="'+c+'" cx="'+x+'" cy="'+y+'" r="'+rad.toFixed(1)+'" fill="'+P[c]+'"/>')}
 o.push('<line x1="'+(8*cw-1)+'" x2="'+(8*cw-1)+'" y1="14" y2="'+(22+nr*rh-8)+'" stroke="#d6d6d6"/><line x1="'+(4*cw-1)+'" x2="'+(4*cw-1)+'" y1="14" y2="'+(22+nr*rh-8)+'" stroke="#d6d6d6"/>');
 o.push('<rect x="0" y="0" width="'+(nc*cw)+'" height="'+(22+nr*rh)+'" fill="transparent"/>');
 el.innerHTML=svg(nc*cw,22+nr*rh-4,o.join(''));
 el.addEventListener('mouseover',function(e){var c=e.target.getAttribute('data-c');dim(el,'[data-c]',c===null?null:function(n){return n.getAttribute('data-c')===c});hint('hGF',J()?'クリック：論文':'Click: publications')});
 el.addEventListener('mouseleave',function(){dim(el,'[data-c]');hint('hGF')});
 el.addEventListener('click',function(){open('pubs',null,el)});})();

/* 2 molecular fossils -> About; one row per record */
var ABOUT=[['2024.09– · B.S.–M.S. program','2024.09– · 学士・修士連携課程'],['2026–2027 · NRF grant','2026–2027 · 韓国研究財団'],['Korea National Arboretum','韓国国立樹木園 研究委託'],['Ministry of Oceans and Fisheries','韓国海洋水産部 研究委託'],['2025.08 · Poster award','2025.08 · ポスター賞'],['Methods','解析方法']],ABOUTK=['edu','nrf','kna','mof','award','methods'];
(function(){var el=$('mfMF');if(!el)return;var o=[],W=220,rh=34;
 o.push('<defs><pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#2b6cb0" stroke-width="1.6"/></pattern></defs>');
 var ex=[[70,12],[93,10],[112,12]];
 for(var r=0;r<6;r++){var y=12+r*rh,g='<g class="mf-r" data-r="'+r+'">';
  g+='<line x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#9a9a9a" stroke-width="1.4"'+(r===4?' stroke-dasharray="2 2"':'')+'/>';
  [[8,20],[38,16],[160,18],[188,16]].forEach(function(b){g+='<rect x="'+b[0]+'" y="'+(y-6)+'" width="'+b[1]+'" height="12" fill="#9a9a9a"/>'});
  if(r<2)ex.forEach(function(b){g+='<rect x="'+b[0]+'" y="'+(y-8)+'" width="'+b[1]+'" height="16" fill="#2b6cb0"/>'});
  if(r===2)ex.forEach(function(b){g+='<rect x="'+b[0]+'" y="'+(y-8)+'" width="'+b[1]+'" height="16" fill="url(#hatch)" stroke="#2b6cb0" stroke-width=".8"/>'});
  if(r===3)[[105,12],[124,10]].forEach(function(b){g+='<rect x="'+b[0]+'" y="'+(y-7)+'" width="'+b[1]+'" height="14" fill="#9fc2e6" stroke="#2b6cb0" stroke-width=".8"/>'});
  if(r===4)g+='<text x="105" y="'+(y+3)+'" font-size="9" fill="#666" text-anchor="middle">×</text>';
  if(r===5)ex.forEach(function(b){g+='<rect x="'+b[0]+'" y="'+(y-7)+'" width="'+b[1]+'" height="14" fill="none" stroke="#c0392b" stroke-dasharray="2 1.5" stroke-width="1"/>'});
  o.push(g+'<rect x="0" y="'+(y-14)+'" width="'+W+'" height="28" fill="transparent"/></g>')}
 el.innerHTML=svg(W,6*rh-8,o.join(''));
 el.addEventListener('mouseover',function(e){var g=e.target.closest('.mf-r');dim(el,'.mf-r',g?function(n){return n===g}:null);hint('hMF',g?ABOUT[g.dataset.r][J()]+' →':'')});
 el.addEventListener('mouseleave',function(){dim(el,'.mf-r');hint('hMF')});
 el.addEventListener('click',function(e){var g=e.target.closest('.mf-r');open('about',g?ABOUTK[+g.dataset.r]:null,el)});})();

/* 3 ancestral karyotype -> Research; one row per lineage */
var LIN=[['callipogon','Insecta','#ef8a2b'],['clitellata','Clitellata','#4c9a43'],['tunicata','Tunicata','#4a76a8']];
(function(){var el=$('mfAK');if(!el)return;var o=[],rows=[
  [[0],[1],[2],[3],[4],[5],[6],[7]],
  [[0],[1,2,1,3],[3],[4],[5],[6],[7]],
  [[0,3,0],[1],[2],[4],[5],[7,6]],
  [[0],[0],[1],[2],[3],[4],[5],[6],[7],[7]]],rh=62,w=13,gap=8,lx=92;
 rows.forEach(function(r,ri){var y=6+ri*rh,x=lx,g='<g class="ak-r"'+(ri?' data-l="'+(ri-1)+'"':'')+'>';
  g+=ri===0?'<circle cx="8" cy="'+(y+19)+'" r="5.5" fill="none" stroke="#d9434f" stroke-width="1.6"/><line x1="8" y1="'+(y+15)+'" x2="8" y2="'+(y+19)+'" stroke="#d9434f" stroke-width="1.6"/><text class="ak-l" x="20" y="'+(y+22)+'">Ancestor</text>'
   :'<circle cx="8" cy="'+(y+19)+'" r="3.4" fill="'+LIN[ri-1][2]+'"/><text class="ak-l" x="20" y="'+(y+22)+'">'+LIN[ri-1][1]+'</text>';
  r.forEach(function(ch,ci){var h=ri===3?24:(ch.length>1?40:32),yy=y+(ri===3?14:(38-h)),seg=h/ch.length;
   g+='<clipPath id="ak'+ri+'_'+ci+'"><rect x="'+x+'" y="'+yy+'" width="'+w+'" height="'+h+'" rx="3.5"/></clipPath><g clip-path="url(#ak'+ri+'_'+ci+')">';
   ch.forEach(function(k,s){g+='<rect class="ak-s" data-s="'+k+'" x="'+x+'" y="'+(yy+s*seg)+'" width="'+w+'" height="'+(seg+.5)+'" fill="'+K[k]+'"/>'});
   g+='</g><rect x="'+x+'" y="'+yy+'" width="'+w+'" height="'+h+'" rx="3.5" fill="none" stroke="#555" stroke-width=".8"/>';x+=w+gap});
  o.push(g+'<rect x="0" y="'+(y-4)+'" width="322" height="'+(rh-6)+'" fill="transparent"/></g>')});
 el.innerHTML=svg(322,4*rh-6,o.join(''));
 el.addEventListener('mouseover',function(e){var r=e.target.closest('.ak-r'),s=e.target.getAttribute('data-s');
  if(r&&r.dataset.l!==undefined){dim(el,'.ak-r',function(n){return n===r||n.dataset.l===undefined});hint('hAK',(J()?'研究：':'Research: ')+LIN[r.dataset.l][1]+' →')}
  else{dim(el,'.ak-r');dim(el,'.ak-s',s===null?null:function(n){return n.getAttribute('data-s')===s});hint('hAK',J()?'行をクリック：各系統の研究':'Click a lineage: research')}});
 el.addEventListener('mouseleave',function(){dim(el,'.ak-r');dim(el,'.ak-s');hint('hAK')});
 el.addEventListener('click',function(e){var r=e.target.closest('.ak-r');open('research',r&&r.dataset.l!==undefined?LIN[r.dataset.l][0]:'callipogon',el)});})();

/* 4 ancestral sequence reconstruction -> Contact */
(function(){var el=$('mfAS');if(!el)return;var R=rng(9),seq='PLLPYHCQPWIGSKHEPNGDINGGAYVMSTFEDFQPDNN',n=34,W=220,Hh=150,o=[],bw=W/n;
 o.push('<text x="0" y="7" class="as-q">'+seq.slice(0,n).split('').join(' ')+'</text>');
 o.push('<line x1="0" x2="'+W+'" y1="'+Hh+'" y2="'+Hh+'" stroke="#999"/><text x="-2" y="22" class="as-ax" text-anchor="end">1</text><line x1="0" x2="'+W+'" y1="20" y2="20" stroke="#eee"/>');
 for(var i=0;i<n;i++){var p=.55+R()*.45,c=p>.95?'#2b4e8c':p>.8?'#7fa6d9':'#c8c8c8',h=(Hh-20)*p;
  o.push('<rect class="as-b" data-i="'+i+'" data-p="'+p.toFixed(2)+'" x="'+(i*bw+1).toFixed(1)+'" y="'+(Hh-h).toFixed(1)+'" width="'+(bw-2).toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+c+'"/>')}
 o.push('<rect x="0" y="0" width="'+W+'" height="'+Hh+'" fill="transparent" class="as-hit"/>');
 el.innerHTML=svg(W,Hh+4,o.join(''));
 el.addEventListener('mousemove',function(e){var r=el.querySelector('svg').getBoundingClientRect(),i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/r.width*n))),b=el.querySelector('.as-b[data-i="'+i+'"]');
  dim(el,'.as-b',function(x){return x===b});hint('hAS','site '+(i+1)+' · '+seq[i]+' · PP '+b.dataset.p+' · '+(J()?'クリック：連絡先':'click: contact'))});
 el.addEventListener('mouseleave',function(){dim(el,'.as-b');hint('hAS')});
 el.addEventListener('click',function(){open('contact',null,el)});})();

/* in-place panel: its state lives in the URL (#/?p=…), so back/forward and links work */
var dw=$('drawer'),body=$('dwBody'),ttl=$('dwTitle'),full=$('dwFull'),cur=null;
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var TT={album:['Album','アルバム'],pubs:['Publications','論文'],about:['About','経歴'],contact:['Contact','連絡先'],
 callipogon:['Research · Callipogon relictus','研究 · Callipogon relictus'],clitellata:['Research · Clitellata','研究 · 環帯綱（Clitellata）'],tunicata:['Research · Tunicata','研究 · 尾索動物亜門（Tunicata）']};
var CARD={research:'mfAK',pubs:'mfGF',about:'mfMF',contact:'mfAS',album:'mfAL'};
var ALBUM=[['al-histo','H',1070,510],['al-sea','S',1284,1600,1],['al-field','F',1512,1512],['al-leech','L',1600,461],['al-dissect','D',1496,1496],['al-fieldself','Y',1202,1600,1],['ph-bw','W',900,880],['ph-lab','K',900,900],['ph-blossom','O',750,750,1],
 ['al-poster','P',1440,1081],['al-lab2','B',1280,720],['al-fluo','U',1600,1284],['al-award','A',1600,1200],['al-cafe','C',1280,720],['ph-night','N',750,611]];
function clone(sel){var n=document.querySelector(sel);if(!n)return null;var c=n.cloneNode(true);c.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});return c}
function build(kind,key){body.innerHTML='';full.style.display='';var c,href;
 if(kind==='pubs'){c=clone('#pubs');if(c){c.querySelectorAll('.act button').forEach(function(b){b.remove()})}href='#/publications'}
 else if(kind==='about'){c=clone('.about');href='#/about';
  if(c&&key){var t=c.querySelector('[data-k="'+key+'"]');if(t)t.classList.add('dw-hi')}}
 else if(kind==='contact'){c=clone('.ct-wrap');href='#/contact'}
 else if(kind==='album'){href='#/';c=document.createElement('div');c.className='alb';
  ALBUM.forEach(function(a){var f=document.createElement('figure');f.style.gridArea=a[1];var big=Math.max(a[2],a[3])>900,src='assets/img/'+a[0]+'.webp';
   f.innerHTML='<img src="'+(big?'assets/img/'+a[0]+'-800.webp':src)+'"'+(big?' srcset="assets/img/'+a[0]+'-800.webp 800w, '+src+' '+Math.max(a[2],a[3])+'w" sizes="(max-width:760px) 50vw, 40vw"':'')+' width="'+a[2]+'" height="'+a[3]+'"'+(a[4]?' style="object-position:50% 22%"':'')+' alt="" loading="lazy" decoding="async">';c.appendChild(f)});
  body.appendChild(c);ttl.innerHTML='<span class="en">Album</span><span class="ja">アルバム</span>';full.style.display='none';return}
 else{var src=document.querySelector('.sys[data-sys="'+key+'"]');c=document.createElement('div');href='#/research?s='+key;
  if(src){var secs=src.querySelectorAll(':scope > section');var take=key==='clitellata'?[0,1]:[0];take.forEach(function(i){if(secs[i]){var s=secs[i].cloneNode(true);s.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});c.appendChild(s)}})}}
 if(c){c.querySelectorAll('[data-zoom]').forEach(function(z){z.removeAttribute('data-zoom');z.style.cursor='default';var h=z.querySelector('.hint');if(h)h.remove()});body.appendChild(c)}
 ttl.innerHTML='<span class="en">'+TT[kind==='research'?key:kind][0]+'</span><span class="ja">'+TT[kind==='research'?key:kind][1]+'</span>';full.setAttribute('href',href)}
/* show(p): p = "research:clitellata" | "pubs" | "about:nrf" | "contact" | "album" */
function show(p){var i=p.indexOf(':'),kind=i<0?p:p.slice(0,i),key=i<0?null:p.slice(i+1);
 if(!CARD[kind])return;if(kind==='research'&&!document.querySelector('.sys[data-sys="'+key+'"]'))key='callipogon';
 var id=kind+':'+key;if(cur===id&&dw.classList.contains('on'))return;
 cur=id;build(kind,key);dw.classList.add('on');dw.setAttribute('aria-hidden','false');
 var src=$(CARD[kind]);document.querySelectorAll('.mf').forEach(function(m){m.classList.toggle('act',m.contains(src))});
 setTimeout(function(){var r=dw.getBoundingClientRect();if(r.top>innerHeight*.6||r.top<60)window.scrollTo({top:r.top+scrollY-90,behavior:RM?'auto':'smooth'})},60)}
function hide(){if(!dw.classList.contains('on'))return;dw.classList.remove('on');dw.setAttribute('aria-hidden','true');cur=null;document.querySelectorAll('.mf').forEach(function(m){m.classList.remove('act')})}
/* open/close from clicks: change the URL; the router calls show()/hide() */
function open(kind,key,src){var id=kind+':'+key;if(cur===id&&dw.classList.contains('on')){close();return}
 location.hash='#/?p='+encodeURIComponent(kind+(key!==null&&key!==undefined?':'+key:''))}
function close(){if(/[?&]p=/.test(location.hash))location.hash='#/';else hide()}
$('dwX').addEventListener('click',close);
(function(){var el=$('mfAL');if(el){el.addEventListener('click',function(){open('album',null,el)});el.addEventListener('mouseover',function(){hint('hAL',J()?'クリック：アルバム':'Click: album')});el.addEventListener('mouseleave',function(){hint('hAL')})}})();
document.querySelectorAll('.mf-go').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var t=$(b.dataset.t);var m={mfAK:['research','callipogon'],mfGF:['pubs',null],mfMF:['about',null],mfAS:['contact',null],mfAL:['album',null]}[b.dataset.t];open(m[0],m[1],t)})});
document.querySelectorAll('.hrow .mf').forEach(function(f){f.addEventListener('click',function(e){if(e.target.closest('.mfx')||e.target.closest('.mf-go'))return;f.querySelector('.mf-go').click()})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dw.classList.contains('on'))close()});
window.heroPanel={show:show,hide:hide,close:close};
})();
