/* Easter egg: 핵막 탈출 (assets/egg/index.html) opens in a full-screen overlay.
   Triggers: the Konami code (↑↑↓↓←→←→BA) on any view; five quick taps on the coloured word
   "chromosomes" / "染色体" in the prologue slogan (.egg-k); the deep link #egg.
   Close: the ✕ button, or Escape while the page (not the game) has focus. */
(function(){
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var SRC='assets/egg/index.html',box=null,fr=null,open=false,ret=null,sy=0;
function build(){if(box)return;box=document.createElement('div');box.id='egg';box.className='egg';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','핵막 탈출');
 box.innerHTML='<div class="egg-bar"><span class="egg-t">핵막 탈출<small>Nuclear envelope escape · easter egg</small></span><span class="egg-h"><span class="en">Keyboard: arrows · Space · J · 1–0</span><span class="ja">キーボード：矢印・Space・J・1–0</span></span><button type="button" id="eggX" aria-label="Close">×</button></div><iframe id="eggF" title="핵막 탈출" allow="autoplay"></iframe>';
 document.body.appendChild(box);fr=document.getElementById('eggF');
 document.getElementById('eggX').addEventListener('click',close)}
function show(){build();if(open)return;open=true;ret=document.activeElement;sy=window.scrollY;
 fr.src=SRC;box.hidden=false;document.body.classList.add('egg-on');
 if(window.synField&&synField.stop)synField.stop();
 fr.addEventListener('load',function(){try{fr.contentWindow.focus()}catch(e){}},{once:true});
 if(location.hash!=='#egg'){try{history.pushState({egg:1},'','#egg')}catch(e){}}}
function close(){if(!open)return;open=false;box.hidden=true;fr.src='about:blank';document.body.classList.remove('egg-on');
 if(window.synField&&synField.start)synField.start();
 if(location.hash==='#egg'){try{history.replaceState(null,'',location.pathname+location.search+'#/')}catch(e){}}
 window.scrollTo(0,sy);if(ret&&ret.focus)try{ret.focus({preventScroll:true})}catch(e){}}
/* Konami code */
var SEQ=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','KeyB','KeyA'],pos=0;
document.addEventListener('keydown',function(e){
 if(open){if(e.key==='Escape')close();return}
 var t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
 if(e.code===SEQ[pos]){pos++;if(pos===SEQ.length){pos=0;show()}}else pos=e.code===SEQ[0]?1:0});
/* five quick taps on the slogan word */
var taps=0,tt=0;
document.addEventListener('click',function(e){var k=e.target.closest('.egg-k');if(!k)return;var now=Date.now();taps=now-tt<700?taps+1:1;tt=now;if(taps>=5){taps=0;show()}});
/* deep link */
function hash(){if(location.hash==='#egg')show();else if(open)close()}
window.addEventListener('hashchange',hash);hash();
window.egg={open:show,close:close};
})();
