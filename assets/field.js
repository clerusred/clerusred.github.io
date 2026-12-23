/* Synteny field: generative background behind every page.
   Top row = ancestral chromosome blocks, bottom row = the same blocks in a descendant genome.
   Scrolling applies a seeded sequence of rearrangement events (translocation, inversion) one by one;
   scrolling back reverts them. The pointer displaces nearby ribbons. Controls: #fkR rate, #fkN blocks, #fkS seed. */
(function(){
var cv=document.getElementById('field');if(!cv||!cv.getContext)return;
var ctx=cv.getContext('2d');
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var K=[[74,118,168],[239,138,43],[76,154,67],[217,67,79],[118,183,178],[176,122,161],[237,201,72],[156,117,95]];
var F={n:12,rate:.55,seed:1,W:0,Hh:0,dpr:1,lt:[],len:[],ev:[],k:-1,o:[],twt:[],tw:[],x:[],mx:-1e4,my:-1e4,sx:-1e4,sy:-1e4,t:0,last:0,raf:0,run:false};
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rgba(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a.toFixed(3)+')'}
/* seeded genome: block lengths and the event list */
function gen(snap){var R=rng(F.seed*7919+F.n*131+17),n=F.n,L=[],tot=0,i;
 for(i=0;i<n;i++){var u=1+Math.floor(R()*3);L.push(u);tot+=u}
 F.lt=L.map(function(u){return u/tot});
 var m=Math.round(n*2.4),ev=[];
 for(i=0;i<m;i++){var t=R(),a=Math.floor(R()*n),b=Math.floor(R()*n);if(b===a)b=(a+1)%n;ev.push(t<.5?['swap',a,b]:t<.8?['move',a,b]:['inv',a])}
 F.ev=ev;F.k=-1;
 if(snap||F.len.length!==n){F.len=F.lt.slice();F.x=null;F.tw=null}
 apply(events())}
/* state after the first k events */
function apply(k){var n=F.n,o=[],inv=[],i;for(i=0;i<n;i++){o.push(i);inv.push(0)}
 for(i=0;i<k;i++){var e=F.ev[i],pa,pb,tmp;
  if(e[0]==='swap'){pa=o.indexOf(e[1]);pb=o.indexOf(e[2]);tmp=o[pa];o[pa]=o[pb];o[pb]=tmp}
  else if(e[0]==='move'){pa=o.indexOf(e[1]);o.splice(pa,1);o.splice(e[2],0,e[1])}
  else inv[e[1]]^=1}
 F.o=o;F.twt=inv;F.k=k;
 if(!F.x){F.x=targets();F.tw=inv.slice()}}
function targets(){var x=0,tx=[],i,n=F.n;for(i=0;i<n;i++){tx[F.o[i]]=x;x+=F.len[F.o[i]]}return tx}
function prog(){var h=document.documentElement.scrollHeight-innerHeight;return h>0?Math.max(0,Math.min(1,scrollY/h)):0}
function events(){return Math.round(prog()*Math.round(F.n*2.4*F.rate))}
function resize(){F.dpr=Math.min(2,window.devicePixelRatio||1);F.W=innerWidth;F.Hh=innerHeight;cv.width=Math.round(F.W*F.dpr);cv.height=Math.round(F.Hh*F.dpr);cv.style.width=F.W+'px';cv.style.height=F.Hh+'px';ctx.setTransform(F.dpr,0,0,F.dpr,0,0);if(RM)still()}
function rrect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath()}
function draw(){var W=F.W,Hh=F.Hh,n=F.n,y1=Math.round(Math.max(80,Math.min(Hh*.12,100))),y2=Math.round(Hh*.905),pad=Math.max(24,Math.round(W*.045)),w=W-2*pad,bh=9,i,x=0,top=[];
 for(i=0;i<n;i++){top.push(x);x+=F.len[i]}
 ctx.clearRect(0,0,W,Hh);
 var hov=F.sy>y1-40&&F.sy<y2+40&&F.sx>-1e3,ym=(y1+y2)/2;
 for(i=0;i<n;i++){var c=K[i%8],l=F.len[i]*w,x1=pad+top[i]*w,x2=pad+F.x[i]*w,t=F.tw[i],g=l*.2,a1=x1+g,b1=x1+l-g,a2=x2+g,b2=x2+l-g,ea=a2*(1-t)+b2*t,eb=b2*(1-t)+a2*t;
  var f=hov?Math.max(0,Math.min(1,(F.sy-y1)/(y2-y1))):.5,cx=(a1+b1)/2+((ea+eb)/2-(a1+b1)/2)*f,d=F.sx-cx,s=hov?Math.exp(-d*d/(2*120*120)):0,disp=-(d<0?-1:1)*64*s,br=Math.sin(F.t*.5+i*1.7)*5;
  var gr=ctx.createLinearGradient(0,y1,0,y2),e0=.09+s*.18,e1=.022+s*.15;
  gr.addColorStop(0,rgba(c,e0));gr.addColorStop(.5,rgba(c,e1));gr.addColorStop(1,rgba(c,e0));
  ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(a1,y1);ctx.bezierCurveTo(a1+disp+br,ym,ea+disp+br,ym,ea,y2);ctx.lineTo(eb,y2);ctx.bezierCurveTo(eb+disp+br,ym,b1+disp+br,ym,b1,y1);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba(c,.34+s*.35);rrect(x1+1,y1-bh,Math.max(2,l-2),bh,2.5);ctx.fill();rrect(x2+1,y2,Math.max(2,l-2),bh,2.5);ctx.fill();
  if(t>.02){ctx.strokeStyle=rgba(c,.6*t);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x2+4,y2+bh+5);ctx.lineTo(x2+l-4,y2+bh+5);ctx.stroke()}
 }}
function settle(){var i,n=F.n,tx,mv=false;
 for(i=0;i<n;i++){var dl=F.lt[i]-F.len[i];if(Math.abs(dl)>1e-5){F.len[i]+=dl*.12;mv=true}else F.len[i]=F.lt[i]}
 tx=targets();
 for(i=0;i<n;i++){var dx=tx[i]-F.x[i];if(Math.abs(dx)>1e-5){F.x[i]+=dx*.1;mv=true}else F.x[i]=tx[i];var dt=F.twt[i]-F.tw[i];if(Math.abs(dt)>1e-3){F.tw[i]+=dt*.1;mv=true}else F.tw[i]=F.twt[i]}
 return mv}
function still(){var k=events();if(k!==F.k)apply(k);var i;for(i=0;i<F.n;i++){F.len[i]=F.lt[i];F.tw[i]=F.twt[i]}F.x=targets();draw()}
var zv=document.getElementById('zv');
function loop(now){F.raf=0;var dt=Math.min(.05,(now-F.last)/1000||0);F.last=now;F.t+=dt;
 var k=events();if(k!==F.k)apply(k);
 F.sx+=(F.mx-F.sx)*.14;F.sy+=(F.my-F.sy)*.14;
 settle();
 if(!(zv&&zv.classList.contains('on')))draw();
 if(F.run)F.raf=requestAnimationFrame(loop)}
function start(){if(RM||F.run)return;F.run=true;F.last=performance.now();if(!F.raf)F.raf=requestAnimationFrame(loop)}
function stop(){F.run=false}
window.addEventListener('resize',resize,{passive:true});
window.addEventListener('pointermove',function(e){F.mx=e.clientX;F.my=e.clientY},{passive:true});
document.addEventListener('pointerleave',function(){F.mx=-1e4;F.my=-1e4});
document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else start()});
if(RM){window.addEventListener('scroll',function(){still()},{passive:true})}
/* controls */
var fb=document.getElementById('fctb');if(fb)fb.addEventListener('click',function(){var o=fb.parentNode.classList.toggle('open');fb.setAttribute('aria-expanded',o)});
var R=document.getElementById('fkR'),N=document.getElementById('fkN'),S=document.getElementById('fkS'),Sn=document.getElementById('fkSn');
if(R)R.addEventListener('input',function(){F.rate=R.value/100;F.k=-1;if(RM)still()});
if(N)N.addEventListener('input',function(){F.n=+N.value;gen(true);if(RM)still()});
if(S)S.addEventListener('click',function(){F.seed++;Sn.textContent=F.seed;gen(false);if(RM)still()});
gen(true);resize();if(RM)still();else start();
window.synField={state:F,regen:gen};
})();
