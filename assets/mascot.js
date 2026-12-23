/* Chromosome mascot. Clicking the portrait (.mpb) releases a pixel-art chromosome that roams the viewport for 30 s.
   Sprite sheet: assets/img/chromo-sheet.webp (12 × 21 cells of 96 px at 1×, stored at 2×; shown at 1×). Rows:
   0 idle 8 · 1 walk 8 · 2 jump 8 · 3 wave 8 · 4 inversion 12 · 5 translocation 12 · 6 duplication 12 · 7 fission 12 ·
   8 fusion 12 · 9 evolve 12 · 10 run 8 · 11 crouch 8 · 12 cheer 8 · 13 dance 8 · 14 attack 8 · 15 hurt 8 ·
   16 sleep 8 · 17 spin 8 · 18 deletion 12 · 19 transposition 12 · 20 synteny 12 (row names as in the 핵막 탈출 game).
   Click the mascot to let it go (hurt, then fade). It leaves by evolving. */
(function(){
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var CELL=96,COLS=12,ROWS=21,LIFE=30000,MAX=6,live=[],raf=0,last=0;
/* row, frames, fps, loops */
var A={idle:[0,8,6,2],walk:[1,8,10,0],jump:[2,8,10,1],wave:[3,8,8,1],inversion:[4,12,9,1],translocation:[5,12,9,1],duplication:[6,12,9,1],fission:[7,12,9,1],fusion:[8,12,9,1],evolve:[9,12,8,1],
 run:[10,8,12,0],crouch:[11,8,10,1],cheer:[12,8,8,1],dance:[13,8,10,1],attack:[14,8,8,1],hurt:[15,8,10,1],sleep:[16,8,4,2],spin:[17,8,12,1],deletion:[18,12,9,1],transposition:[19,12,9,1],synteny:[20,12,8,1]};
var IDLES=['idle','idle','wave','crouch','dance','attack','sleep','cheer','jump'];
var EVENTS=['inversion','translocation','duplication','deletion','transposition','synteny','fission'];
function rand(a,b){return a+Math.random()*(b-a)}
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function scale(){return 1}
function spawn(){if(live.length>=MAX)kill(live[0],true);
 var S=scale(),W=innerWidth,Hh=innerHeight,c=CELL*S;
 var b=document.createElement('button');b.type='button';b.className='mascot';b.setAttribute('aria-label','Chromosome mascot · click to dismiss');
 b.style.width=c+'px';b.style.height=c+'px';
 var sp=document.createElement('span');sp.className='spr';sp.style.backgroundSize=(COLS*c)+'px '+(ROWS*c)+'px';b.appendChild(sp);
 var fromLeft=Math.random()<.5;
 var o={el:b,sp:sp,S:S,c:c,x:fromLeft?-c:W,y:rand(72,Math.max(72,Hh-c-16)),dir:fromLeft?1:-1,fx:fromLeft?1:-1,born:performance.now(),dead:false,
  act:null,f:0,ft:0,loop:0,tx:0,y0:0,y1:0,v:0,flip:false,leaving:false,after:null};
 b.addEventListener('click',function(e){e.stopPropagation();if(o.dead||o.leaving)return;o.leaving=true;play(o,'hurt');o.after=function(){kill(o,false)}});
 document.body.appendChild(b);live.push(o);
 if(RM){o.x=Math.max(12,W-c-12);o.y=Math.max(72,Hh-c-12);o.el.style.transform='translate3d('+o.x+'px,'+o.y+'px,0)';frame(o,'idle',0);o.el.style.opacity='1';setTimeout(function(){kill(o,false)},8000);return}
 /* entrance: run in, land, then roam */
 o.tx=fromLeft?rand(40,W*.45):rand(W*.55,W-c-40);o.v=150;play(o,'run');o.after=function(){play(o,'crouch');o.after=roam};
 requestAnimationFrame(function(){b.style.opacity='1'});
 if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function frame(o,name,i){var a=A[name],c=o.c;o.sp.style.backgroundPosition=(-i*c)+'px '+(-a[0]*c)+'px'}
function play(o,name,flip){var a=A[name];o.act=name;o.f=0;o.ft=0;o.loop=0;o.flip=!!flip;frame(o,name,0)}
/* choose the next thing to do */
function roam(o){var W=innerWidth,Hh=innerHeight,c=o.c,r=Math.random(),age=performance.now()-o.born;
 if(age>LIFE-1600){o.leaving=true;play(o,'evolve');o.after=function(){kill(o,false)};return}
 if(r<.34){ /* walk to a new x on this lane */
  o.tx=near(o,120,360);var d=o.tx>o.x?1:-1;o.v=44;
  if(d!==o.dir){o.dir=d;play(o,'spin');o.after=function(){play(o,'walk');o.after=roam}}else{play(o,'walk');o.after=roam}}
 else if(r<.46){o.tx=near(o,260,800);o.dir=o.tx>o.x?1:-1;o.v=150;play(o,'run');o.after=function(){play(o,'crouch');o.after=roam}}
 else if(r<.6){ /* jump to another lane */
  o.y0=o.y;o.y1=rand(72,Math.max(72,Hh-c-16));play(o,'jump');o.after=roam}
 else if(r<.86){var n=pick(IDLES);if(n==='jump'){o.y0=o.y1=o.y}play(o,n,n==='attack'||n==='wave'?Math.random()<.5:false);o.after=roam}
 else{var e=pick(EVENTS);play(o,e);o.after=e==='fission'?function(){play(o,'fusion');o.after=roam}:roam}}
/* a target x at a distance between lo and hi (px), inside the viewport */
function near(o,lo,hi){var W=innerWidth,c=o.c,d=rand(lo,hi)*(Math.random()<.5?-1:1),t=o.x+d;if(t<16||t>W-c-16)t=o.x-d;return Math.max(16,Math.min(Math.max(16,W-c-16),t))}
function kill(o,now){if(o.dead)return;o.dead=true;o.el.classList.add('out');var i=live.indexOf(o);if(i>=0)live.splice(i,1);setTimeout(function(){if(o.el.parentNode)o.el.parentNode.removeChild(o.el)},now?0:600)}
function tick(t){raf=0;if(!live.length){last=0;return}
 var dt=last?Math.min(.05,(t-last)/1000):.016;last=t;
 for(var i=live.length-1;i>=0;i--){var o=live[i];if(o.dead||!o.act)continue;
  var a=A[o.act],age=t-o.born;
  /* advance frames */
  o.ft+=dt;var per=1/a[2];
  while(o.ft>=per){o.ft-=per;o.f++;
   if(o.f>=a[1]){o.f=0;o.loop++;
    var done=false;
    if(o.act==='walk'||o.act==='run')done=Math.abs(o.tx-o.x)<2;
    else if(a[3]&&o.loop>=a[3])done=true;
    if(done){var af=o.after;o.after=null;o.act=null;if(af)af(o);break}}}
  if(!o.act)continue;a=A[o.act];
  frame(o,o.act,o.f);
  /* movement */
  if(o.act==='walk'||o.act==='run'){var dx=o.tx-o.x,st=Math.min(Math.abs(dx),o.v*dt);o.x+=dx<0?-st:st;
   if(Math.abs(o.tx-o.x)<2&&o.f===0){var af2=o.after;o.after=null;o.act=null;if(af2)af2(o);continue}}
  if(o.act==='jump'){var p=Math.max(0,Math.min(1,(o.f+o.ft/per-1.5)/4.5));o.y=o.y0+(o.y1-o.y0)*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2)}
  /* facing: asymmetric rows face right */
  var want=o.flip?-1:(o.act==='walk'||o.act==='run'?o.dir:1);
  o.fx+=(want-o.fx)*Math.min(1,dt*9);
  var op=o.leaving&&o.act==='evolve'?Math.max(.15,1-(o.f/a[1])*.6):1;
  o.el.style.opacity=op.toFixed(2);
  o.el.style.transform='translate3d('+o.x.toFixed(1)+'px,'+o.y.toFixed(1)+'px,0) scaleX('+o.fx.toFixed(3)+')';
  if(age>LIFE+6000&&!o.leaving){o.leaving=true;play(o,'evolve');o.after=function(){kill(o,false)}}
 }
 raf=requestAnimationFrame(tick)}
document.addEventListener('click',function(e){var b=e.target.closest('.mpb');if(!b)return;e.preventDefault();spawn()});
window.addEventListener('resize',function(){var W=innerWidth,Hh=innerHeight;live.forEach(function(o){o.x=Math.min(o.x,W-o.c);o.y=Math.min(o.y,Math.max(72,Hh-o.c));o.tx=Math.min(o.tx,W-o.c-16)})},{passive:true});
window.mascot={spawn:spawn,live:live,A:A};
})();
