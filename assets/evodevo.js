/* Origami section (In silico paleontology). Crane and folding-step objects are cut from the seminar slides. */
(function(){
var root=document.getElementById('evodevo');if(!root)return;
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P='assets/img/or/';
function T(en,ja){return '<span class="en">'+en+'</span><span class="ja">'+ja+'</span>'}
function TS(en,ja){return '<tspan class="en">'+en+'</tspan><tspan class="ja">'+ja+'</tspan>'}
/* head / tail centres as fractions of each cut object */
var CR={pink:{h:[.12,.5],t:[.85,.12],head:'a',tail:0},blue:{h:[.12,.38],t:[.86,.08],head:'b',tail:0},green:{h:[.1,.36],t:[.9,.25],head:'c',tail:1}};
function crane(c,opt){opt=opt||{};var k=CR[c],src=P+'cr-'+c+(opt.ghost?'-g':'')+'.webp';
 var m=opt.marks?'<i class="mk mk-h" style="left:'+k.h[0]*100+'%;top:'+k.h[1]*100+'%"></i><i class="mk mk-t" style="left:'+k.t[0]*100+'%;top:'+k.t[1]*100+'%"></i>':'';
 var d=DIM[c];return '<span class="cro"><img src="'+src+'" width="'+d[0]+'" height="'+d[1]+'" alt="" draggable="false" loading="lazy" decoding="async">'+m+'</span>'}
var trio=['pink','blue','green'];var DIM={pink:[576,607],blue:[681,802],green:[631,558]};
var STEP=['st1','st2','st3','st4','st5','st6'],SD=[[154,155],[154,153],[152,150],[142,156],[141,190],[198,140]];
function steps(){return STEP.map(function(s,i){return '<div class="st" data-i="'+i+'"><img src="'+P+s+'.webp" width="'+SD[i][0]+'" height="'+SD[i][1]+'" alt="" loading="lazy" decoding="async"></div>'+(i<STEP.length-1?'<span class="sa">→</span>':'')}).join('')}
function tips(row){return '<div class="tips'+(row?' row':'')+'">'+['green','pink','blue'].map(function(c){return '<div class="tip">'+crane(c)+'</div>'}).join('')+'</div>'}
function doc(col){return '<svg viewBox="0 0 40 48" class="docic"><path d="M2 12v34h26M6 8v34h26" fill="none" stroke="'+col+'" stroke-width="2"/><path d="M10 4h18l8 8v30H10z" fill="#fff" stroke="'+col+'" stroke-width="2"/><path d="M28 4v8h8M15 17h14M15 22h8M15 28h6M15 34h8" fill="none" stroke="'+col+'" stroke-width="2"/><rect x="24" y="27" width="8" height="9" fill="none" stroke="'+col+'" stroke-width="2"/></svg>'}
var INS={green:{c:'#3f6f2a',l:[T('Fold the head of the paper crane twice.','鶴の頭を2回折る。'),T('Fold the tail of the paper crane once.','鶴の尾を1回折る。')]},
         pink:{c:'#e0609a',l:[T('Fold the head of the paper crane once.','鶴の頭を1回折る。')]}};

/* genome schematic: pink = single GENE_X, green = GENE_X1 + GENE_X */
function genome(){
 return '<svg viewBox="0 0 640 270" class="gn" role="img">'+
 '<image href="'+P+'cr-pink.webp" x="0" y="8" width="96" height="101"/><circle class="gm" data-k="px" cx="12" cy="59" r="17"/>'+
 '<image href="'+P+'cr-green.webp" x="0" y="168" width="108" height="95"/><circle class="gm" data-k="g1" cx="11" cy="202" r="17"/><circle class="gm" data-k="g2" cx="97" cy="192" r="17"/>'+
 '<path class="hl" data-k="px g1" d="M255 75V198"/><path class="hl" data-k="px g2" d="M262 75C262 150 505 140 505 198"/>'+
 '<line x1="118" y1="58" x2="630" y2="58" class="tk tk-p"/>'+
 '<line x1="118" y1="215" x2="340" y2="215" class="tk tk-g"/><line x1="372" y1="215" x2="630" y2="215" class="tk tk-g"/>'+
 '<path d="M346 226l8-22M358 226l8-22" class="brk"/>'+
 '<text x="140" y="30" class="mt">Anterior Hox-binding motif</text>'+
 '<rect x="140" y="43" width="36" height="30" rx="5" class="mA"/><text x="158" y="63" class="bt">A</text>'+
 '<g class="gene" data-k="px"><rect x="200" y="41" width="110" height="34" rx="5"/><text x="255" y="63" class="bt">GENE_X</text></g>'+
 '<text x="255" y="96" class="gt">'+TS('head fold ×1','頭 ×1')+'</text>'+
 '<text x="140" y="187" class="mt">Anterior</text><text x="400" y="187" class="mt">Posterior</text>'+
 '<rect x="140" y="200" width="36" height="30" rx="5" class="mA"/><text x="158" y="220" class="bt">A</text>'+
 '<g class="gene" data-k="g1"><rect x="200" y="198" width="110" height="34" rx="5"/><text x="255" y="220" class="bt">GENE_X1</text></g>'+
 '<rect x="400" y="200" width="36" height="30" rx="5" class="mB"/><text x="418" y="220" class="bt">B</text>'+
 '<g class="gene" data-k="g2"><rect x="450" y="198" width="110" height="34" rx="5"/><text x="505" y="220" class="bt">GENE_X</text></g>'+
 '<text x="255" y="253" class="gt">'+TS('head fold ×2','頭 ×2')+'</text><text x="505" y="253" class="gt">'+TS('tail fold ×1','尾 ×1')+'</text>'+
 '</svg>'}

root.innerHTML=
 '<div class="ed-h"><h1 class="ed-t">'+T('Single origin, endless variation','単一の起源、尽きない変異')+' <span class="isp">— <b class="ev">In silico</b> <b class="dv">paleontology</b></span></h1></div>'+
 '<div class="ed-g">'+
 '<div class="ed-a"><div class="ed-lab">a</div><div class="trio">'+trio.map(function(c,i){return '<button type="button" class="tc" data-i="'+i+'">'+crane(c)+'</button>'}).join('')+'</div>'+
  '<div class="trio ghost">'+trio.map(function(c){return '<div class="tg">'+crane(c,{ghost:1,marks:1})+'</div>'}).join('')+'</div>'+
  '<p class="ed-q">'+T('What is the difference among these origami?','これらの折り紙の違いは何か？')+'</p>'+
  '<p class="ed-n" id="edN">'+T('Select a crane: <i class="g">head</i> and <i class="r">tail</i> are compared.','鶴を選ぶと、<i class="g">頭</i>と<i class="r">尾</i>を比較します。')+'</p></div>'+
 '<div class="ed-b"><div class="ed-lab">b</div><div class="seg2" role="group"><button type="button" data-m="fos" class="ev">'+T('Fossil record','化石記録')+'</button><button type="button" data-m="gen" class="dv">'+T('Genome record','ゲノム記録')+'</button></div>'+
  '<div class="ed-pane" data-p="fos"><div class="evo"><div class="anc"><svg viewBox="0 0 80 80"><rect x="18" y="10" width="48" height="48" fill="#e6e6e6" stroke="#222"/><rect x="12" y="16" width="48" height="48" fill="#f3f3f3" stroke="#222"/><rect x="6" y="22" width="48" height="48" fill="#fff" stroke="#222"/><path d="M30 22V70M6 46H54M6 22L54 70M54 22L6 70" stroke="#222" stroke-dasharray="3 2" fill="none"/></svg></div>'+
   '<svg class="tree" viewBox="0 0 70 186" preserveAspectRatio="none"><path d="M0 78H18M18 31V124M18 31H70M18 124H38M38 93V155M38 93H70M38 155H70"/></svg>'+tips()+'</div>'+
   '<p class="ed-c"><span class="arw">➜</span> '+T('Well-known origin / unknown process','起源は明らか／過程は未知')+'</p></div>'+
  '<div class="ed-pane" data-p="gen" hidden><div class="devo">'+steps()+'</div>'+tips(1)+
   '<p class="ed-c"><span class="arw">➜</span> '+T('Shared process, readable from genomes','共有された過程はゲノムから読み取れる')+'</p></div></div>'+
 '<div class="ed-c2"><div class="ed-lab">c</div>'+
  '<div class="ins-q">'+T('“When the <b class="ev">instructions</b> are modified, a <b class="dv">different structure</b> emerges.”','「<b class="ev">指示</b>が変われば、<b class="dv">異なる構造</b>が生じる。」')+'</div>'+
  '<div class="ins-r"><div class="ins-ctl">'+['green','pink'].map(function(c){var d=INS[c];return '<button type="button" class="idoc" data-c="'+c+'" style="--ic:'+d.c+'">'+doc(d.c)+'<span class="il">'+d.l.map(function(x){return '<span>'+x+'</span>'}).join('')+'</span></button>'}).join('')+'</div>'+
   '<div class="ins-out" id="insOut"></div></div>'+
  '<div class="ins-q">'+T('“When the <b class="ev">genomic sequence</b> is modified, a <b class="dv">different phenotype</b> arises.”','「<b class="ev">ゲノム配列</b>が変われば、<b class="dv">異なる表現型</b>が現れる。」')+'</div></div>'+
 '<div class="ed-d"><div class="ed-lab">d</div>'+
  '<div class="ins-q">'+T('“The <b class="ev">ancestral instruction</b> is read from <b class="dv">descendant genomes</b>.”','「<b class="ev">祖先の指示</b>は<b class="dv">子孫のゲノム</b>から読み取られる。」')+'</div>'+
  genome()+
  '<p class="ed-n" id="gnN">'+T('Select a gene: its homologue and the fold it controls are shown.','遺伝子を選ぶと、その相同遺伝子と制御する折りを示します。')+'</p>'+
  '<p class="isp-l">'+T('Fossils keep the folded form, not the instructions. The instructions persist in the genomes of living descendants. Comparing those genomes reconstructs the ancestral instruction: a single GENE_X downstream of motif A.','化石に残るのは折られた形であり、指示は残らない。指示は現生の子孫のゲノムに残っている。そのゲノムを比較すると、祖先の指示が再構成される。すなわち、モチーフ A の下流にある単一の GENE_X である。')+'</p></div>'+
 '</div>';

/* a: compare */
var tcs=root.querySelectorAll('.tc'),tgs=root.querySelectorAll('.tg'),edN=document.getElementById('edN'),base=edN.innerHTML;
function cmp(i){var r=CR[trio[i]],nh=0,nt=0;tcs.forEach(function(b,j){b.classList.toggle('on',j===i)});
 tgs.forEach(function(g,j){var t=CR[trio[j]],dh=t.head!==r.head,dt=t.tail!==r.tail;if(dh)nh++;if(dt)nt++;g.classList.toggle('dH',dh);g.classList.toggle('dT',dt);g.classList.toggle('ref',j===i)});
 if(nh)tgs[i].classList.add('dH');if(nt)tgs[i].classList.add('dT');
 edN.innerHTML=T('Head differs from '+nh+' crane'+(nh===1?'':'s')+'; tail differs from '+nt+'.','頭が異なる鶴 '+nh+'、尾が異なる鶴 '+nt+'。')}
tcs.forEach(function(b){b.addEventListener('mouseenter',function(){cmp(+b.dataset.i)});b.addEventListener('click',function(){cmp(+b.dataset.i)})});
root.querySelector('.ed-a').addEventListener('mouseleave',function(){tcs.forEach(function(b){b.classList.remove('on')});tgs.forEach(function(g){g.classList.remove('dH','dT','ref')});edN.innerHTML=base});
/* b: fossil / genome record */
var tm=null;
function mode(m){root.querySelectorAll('.seg2 button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===m)});root.querySelectorAll('.ed-pane').forEach(function(p){p.hidden=p.dataset.p!==m});
 clearInterval(tm);var st=root.querySelectorAll('.st');st.forEach(function(s){s.classList.remove('on')});
 if(m==='gen'){if(RM){st.forEach(function(s){s.classList.add('on')});return}var i=0;st[0].classList.add('on');tm=setInterval(function(){i++;if(i>=st.length){clearInterval(tm);return}st[i].classList.add('on')},420)}
 else{root.querySelectorAll('.ed-pane[data-p=fos] .tip').forEach(function(t,j){t.style.animation='none';void t.offsetWidth;t.style.animation='tipin .5s '+(j*.15)+'s both'})}}
root.querySelectorAll('.seg2 button').forEach(function(b){b.addEventListener('click',function(){mode(b.dataset.m)})});mode('fos');
/* c: instruction documents */
var out=document.getElementById('insOut');
function pick(c){root.querySelectorAll('.idoc').forEach(function(b){b.classList.toggle('on',b.dataset.c===c)});out.innerHTML=crane(c)}
root.querySelectorAll('.idoc').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.c)});b.addEventListener('mouseenter',function(){pick(b.dataset.c)})});pick('green');
/* d: genome schematic */
var gnN=document.getElementById('gnN'),gb=gnN.innerHTML,svg=root.querySelector('.gn');
var MSG={px:T('Pink: GENE_X downstream of motif A folds the head once. It is homologous to both green genes.','ピンク：モチーフ A 下流の GENE_X が頭を1回折る。緑の2遺伝子と相同である。'),
 g1:T('Green: GENE_X1, a copy of GENE_X, lies downstream of motif A. The head is folded twice.','緑：GENE_X の重複コピー GENE_X1 がモチーフ A の下流にある。頭は2回折られる。'),
 g2:T('Green: GENE_X downstream of posterior motif B folds the tail once.','緑：後方モチーフ B 下流の GENE_X が尾を1回折る。')};
function gsel(k){svg.querySelectorAll('.gene').forEach(function(g){var d=g.dataset.k;g.classList.toggle('on',!!k&&(d===k||(k==='px')||(d==='px')))});
 svg.querySelectorAll('.hl').forEach(function(h){h.classList.toggle('on',!!k&&h.dataset.k.split(' ').indexOf(k)>=0)});
 svg.querySelectorAll('.gm').forEach(function(c){c.classList.toggle('on',c.dataset.k===k)});gnN.innerHTML=k?MSG[k]:gb}
svg.querySelectorAll('.gene').forEach(function(g){g.addEventListener('mouseenter',function(){gsel(g.dataset.k)});g.addEventListener('click',function(){gsel(g.dataset.k)})});
svg.addEventListener('mouseleave',function(){gsel(null)});
})();
