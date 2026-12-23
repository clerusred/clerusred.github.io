/* Home narrative: lineage frames are built from the Research view (single source of text and figures),
   each with a sticky figure column and scroll-activated steps. Also the depth gauge, the header frame counter
   and the frame deep links (#f00 … #f05). */
(function(){
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function T(en,ja){return '<span class="en">'+en+'</span><span class="ja">'+ja+'</span>'}
function strip(n){n.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});return n}
function cl(sel,root){var n=(root||document).querySelector(sel);return n?strip(n.cloneNode(true)):null}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
var KICK={callipogon:'Insecta',clitellata:'Annelida',tunicata:'Chordata'};
var LABEL={'00':['Prologue','序文'],'01':['<i>C. relictus</i>','<i>C. relictus</i>'],'02':['Clitellata','環帯綱'],'03':['Tunicata','尾索動物'],'04':['Origami','折り紙'],'05':['Contact','連絡先']};

/* ---- lineage frames 01–03 ---- */
document.querySelectorAll('.frame[data-sys]').forEach(function(fr){
 var sys=fr.dataset.sys,src=document.querySelector('.sys[data-sys="'+sys+'"]'),tab=document.querySelector('.systabs a[data-s="'+sys+'"]');if(!src||!tab)return;
 var secs=src.querySelectorAll(':scope > section'),wrap=el('div','wrap');
 var head=el('div','fh','<div class="fnum">'+fr.dataset.f+' <span class="fk">'+(KICK[sys]||tab.querySelector('span').textContent)+'</span></div><h2 class="ft">'+tab.querySelector('b').innerHTML+'</h2>');
 var eb=cl('.eyebrow',secs[0]);if(eb){eb.className='fsub';head.appendChild(eb)}
 var full=el('a','ffull',T('Full page →','ページ全体 →'));full.href='#/research?s='+sys;head.appendChild(full);
 var story=el('div','story'),stk=el('div','stk'),stp=el('div','stp'),views=[],steps=[];
 function view(){var v=el('div','stv');v.dataset.v=views.length;for(var i=0;i<arguments.length;i++)if(arguments[i])v.appendChild(arguments[i]);views.push(v);stk.appendChild(v);return views.length-1}
 function step(v){var s=el('div','step');s.dataset.v=v;for(var i=1;i<arguments.length;i++)if(arguments[i])s.appendChild(arguments[i]);steps.push(s);stp.appendChild(s);return s}
 function sh(root){var h=cl('h2',root);if(h)h.className='sh';return h}
 if(sys==='clitellata'){
  var figs=secs[3].querySelectorAll('.fig'),q=secs[1],it=secs[4],nx=secs[5];
  var v0=view(cl('.fbox',figs[0]),cl('.cap',figs[0]));
  step(v0,cl('.eyebrow',q),sh(q),cl('.two',q),cl('.lead',q),cl('.note',q));
  figs.forEach(function(f,i){var v=i?view(cl('.fbox',f),cl('.cap',f)):v0;step(v,el('span','k','Fig. '+(i+1)),cl('.finds',f))});
  var v3=view(cl('.charts',it));
  step(v3,cl('.eyebrow',it),sh(it),cl('.concl',it));
  step(v3,cl('.eyebrow',nx),sh(nx),cl('.lead',nx));
 }else{
  var sec=secs[0],v=view(cl('.fbox',sec),cl('.cap',sec));
  step(v,cl('.lead',sec));
  sec.querySelectorAll('.plist li').forEach(function(li){step(v,el('div','pl',li.innerHTML))});
  var nt=cl('.note',sec);if(nt)stp.appendChild(nt);
 }
 /* narrow screens: the figure of each view is shown inline before its first step */
 var seen={};steps.forEach(function(s){var k=s.dataset.v;if(seen[k])return;seen[k]=1;var m=el('div','stm');m.innerHTML=views[k].innerHTML;strip(m);s.insertBefore(m,s.firstChild)});
 story.appendChild(stk);story.appendChild(stp);wrap.appendChild(head);wrap.appendChild(story);fr.appendChild(wrap);
 function act(i){steps.forEach(function(s,j){s.classList.toggle('on',j===i)});var k=steps[i].dataset.v;views.forEach(function(x){x.classList.toggle('on',x.dataset.v===k)});if(window.appHooks)appHooks.growBars()}
 act(0);
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)act(steps.indexOf(e.target))})},{rootMargin:'-42% 0px -42% 0px',threshold:0});steps.forEach(function(s){io.observe(s)})}
 if(window.appHooks)appHooks.roving('#'+fr.id+' .seg','button',true);
});

/* ---- contact frame 05 ---- */
(function(){var fr=document.getElementById('f05');if(!fr)return;var wrap=el('div','wrap');
 wrap.appendChild(el('div','fh','<div class="fnum">05 <span class="fk">'+T('Email · Instagram · vCard','メール・Instagram・vCard')+'</span></div><h2 class="ft">Contact</h2>'));
 var c=cl('.ct-wrap');if(c)wrap.appendChild(c);fr.appendChild(wrap)})();

/* ---- depth gauge + header counter ---- */
var frames=[].slice.call(document.querySelectorAll('.frame')),g=el('nav','gauge');g.setAttribute('aria-label','Frames');
frames.forEach(function(f){var n=f.dataset.f,b=el('button','','<b>'+n+'</b><span>'+T(LABEL[n][0],LABEL[n][1])+'</span>');b.type='button';b.dataset.f=n;b.addEventListener('click',function(){go(f)});g.appendChild(b)});
document.body.appendChild(g);
function go(f){f.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});try{history.replaceState(null,'','#f'+f.dataset.f)}catch(e){}}
var fcN=document.getElementById('fc-n'),fcT=document.getElementById('fc-t'),cur=-1,tick=0;
function spy(){tick=0;if(!document.body.classList.contains('home-on'))return;var y=innerHeight*.38,i=0,j;
 for(j=0;j<frames.length;j++)if(frames[j].getBoundingClientRect().top<=y)i=j;
 if(i===cur)return;cur=i;var n=frames[i].dataset.f;
 g.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-current',b.dataset.f===n)});
 if(fcN){fcN.textContent=n;fcT.innerHTML=T(LABEL[n][0],LABEL[n][1])}}
window.addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(spy)},{passive:true});
window.addEventListener('resize',spy,{passive:true});
window.addEventListener('hashchange',function(){cur=-1;setTimeout(spy,80)});
spy();
window.frameGo=function(id){var f=document.getElementById(id);if(f)go(f)};
})();
