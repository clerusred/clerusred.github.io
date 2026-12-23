/* Site script: language, research explorer, publications, router, keyboard, zoom viewer */
(function(){
var H=document.documentElement;
/* language */
function setL(l){H.setAttribute('data-lang',l);H.lang=l;document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});try{localStorage.setItem('gwl-lang',l)}catch(e){}tnote();sp(cur);setTitle()}
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setL(b.dataset.l)})});
/* mobile menu */
var hd=document.getElementById('hd'),mt=document.getElementById('mtg');
mt.addEventListener('click',function(){mt.setAttribute('aria-expanded',hd.classList.toggle('open'))});
window.addEventListener('scroll',function(){hd.classList.toggle('scrolled',window.scrollY>8)},{passive:true});
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* species */
var G={O:['Outgroups','外群'],P:['P · Piscicolidae','P · Piscicolidae'],G:['G · Glossiphoniidae','G · Glossiphoniidae'],A:['A · Arhynchobdellida','A · Arhynchobdellida']};
var LAB=['Chromosome-level assembly (laboratory, Hi-C)','染色体レベルのアセンブリ（研究室、Hi-C）'];
var S=[
 ['Pdu','Platynereis dumerilii','O','Errantia',['Public assembly','公開アセンブリ'],['miniprot projection from <i>U. unicinctus</i>','<i>U. unicinctus</i> タンパク質の miniprot 投影'],['Outgroup. Rearrangement-rich branch in the fitted tree.','外群。当てはめた系統樹で再編が多い枝です。']],
 ['Uun','Urechis unicinctus','O','Echiura',['Genome assembly','ゲノムアセンブリ'],['Annotated','アノテーションあり'],['Outgroup. Rearrangement-rich branch in the fitted tree.','外群。当てはめた系統樹で再編が多い枝です。']],
 ['Pex','Perionyx excavatus','O','Megascolecidae',['Genome assembly','ゲノムアセンブリ'],['Annotated','アノテーションあり'],['Outgroup (Crassiclitellata).','外群（Crassiclitellata）。']],
 ['Ean','Eisenia andrei','O','Lumbricidae',['Public assembly (GWH)','公開アセンブリ（GWH）'],['miniprot projection from <i>P. excavatus</i>','<i>P. excavatus</i> タンパク質の miniprot 投影'],['Outgroup (Crassiclitellata). Rearrangement-rich branch in the fitted tree.','外群（Crassiclitellata）。当てはめた系統樹で再編が多い枝です。']],
 ['Ttu','Tubifex tubifex','O','Naididae',['GCA_059746215.1','GCA_059746215.1'],['miniprot projection from <i>P. excavatus</i>','<i>P. excavatus</i> タンパク質の miniprot 投影'],['Outgroup (Naididae). Polyploidy is suspected; gene-family calls are provisional.','外群（Naididae）。Polyploidy が疑われるため、遺伝子ファミリーの判定を暫定としています。']],
 ['Poc','Pterobdella occidentalis','P','Piscicolidae',['NCBI chromosome-level assembly','NCBI 染色体レベルのアセンブリ'],['miniprot projection from <i>N. cyclostomum</i>','<i>N. cyclostomum</i> タンパク質の miniprot 投影'],null],
 ['Ncy','Notostomum cyclostomum','P','Piscicolidae',LAB,['Annotated','アノテーションあり'],null],
 ['Pge','Piscicola geometra','P','Piscicolidae',['NCBI chromosome-level assembly','NCBI 染色体レベルのアセンブリ'],['miniprot projection from <i>N. cyclostomum</i>','<i>N. cyclostomum</i> タンパク質の miniprot 投影'],null],
 ['Blo','Branchellion lobata','P','Piscicolidae',['NCBI chromosome-level assembly','NCBI 染色体レベルのアセンブリ'],['miniprot projection from <i>N. cyclostomum</i>','<i>N. cyclostomum</i> タンパク質の miniprot 投影'],null],
 ['Hau','Helobdella austinensis','G','Glossiphoniidae',LAB,['Annotated','アノテーションあり'],null],
 ['Pco','Placobdella costata','G','Glossiphoniidae',['GCA_964276725.1','GCA_964276725.1'],['miniprot projection from <i>N. cyclostomum</i>','<i>N. cyclostomum</i> タンパク質の miniprot 投影'],null],
 ['Eoc','Erpobdella octoculata','A','Erpobdellidae',['GCA_963978895.1','GCA_963978895.1'],['miniprot projection from <i>N. cyclostomum</i>','<i>N. cyclostomum</i> タンパク質の miniprot 投影'],null],
 ['Hni','Hirudo nipponia','A','Hirudinidae',['Chromosome-level assembly (laboratory, Hi-C; Korean specimen)','染色体レベルのアセンブリ（研究室、Hi-C；韓国在来個体）'],['Annotated','アノテーションあり'],null],
 ['Hrj','Haemadipsa rjukjuana','A','Haemadipsidae',['Chromosome-level assembly (Hi-C)','染色体レベルのアセンブリ（Hi-C）'],['Annotated','アノテーションあり'],null]
];
var STEM={
 P:['Leech stem: 17 fusions (857 genes); 7 gene-family lineages lost, 3 gained. P stem: 3 fusions, 1 fission; lineages U1 and U4b lost. Longest branch in the multi-genome topology.','ヒルの幹枝：fusion 17 件（857 遺伝子）、遺伝子ファミリー系統 7 消失・3 獲得。P の幹枝：fusion 3 件、fission 1 件、U1・U4b 系統の消失。MGT で最も長い枝です。'],
 G:['Leech stem: 17 fusions (857 genes); 7 gene-family lineages lost, 3 gained. G stem: no events; <i>H. austinensis</i> and <i>P. costata</i> chromosomes correspond 1:1.','ヒルの幹枝：fusion 17 件（857 遺伝子）、遺伝子ファミリー系統 7 消失・3 獲得。G の幹枝：事象なし。<i>H. austinensis</i> と <i>P. costata</i> の染色体が 1:1 で対応します。'],
 A:['Leech stem: 17 fusions (857 genes); 7 gene-family lineages lost, 3 gained. A stem: 1 fusion.','ヒルの幹枝：fusion 17 件（857 遺伝子）、遺伝子ファミリー系統 7 消失・3 獲得。A の幹枝：fusion 1 件。']
};
var EXTRA={Poc:['Burst branch in the multi-genome topology.','MGT で burst branch です。'],Hrj:['Species-level rearrangements concentrate here.','種レベルの再編がこの種に集中します。']};
var tx=document.getElementById('taxa'),cur='Hau';
['P','G','A','O'].forEach(function(g){var d=document.createElement('div');d.className='grp';d.dataset.g=g;var n=S.filter(function(s){return s[2]===g});
 d.innerHTML='<h4><span><span class="en">'+G[g][0]+'</span><span class="ja">'+G[g][1]+'</span></span><span>'+n.length+'</span></h4><div class="chips"></div>';
 n.forEach(function(s){var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.s=s[0];b.textContent=s[1];b.addEventListener('click',function(){sp(s[0])});d.querySelector('.chips').appendChild(b)});tx.appendChild(d)});
function sp(k){cur=k;var s=S.filter(function(x){return x[0]===k})[0],L=H.dataset.lang==='ja'?1:0;
 document.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed',c.dataset.s===k)});
 var lab=L?['分類群','群','アセンブリ','遺伝子モデル']:['Family / clade','Group','Assembly','Gene models'];
 var grp=s[2]==='O'?(L?'外群':'Outgroup'):G[s[2]][L];
 var stem=s[2]==='O'?s[6][L]:STEM[s[2]][L]+(EXTRA[k]?' '+EXTRA[k][L]:'');
 document.getElementById('sp').innerHTML='<div class="sn">'+s[1]+'</div><div class="ab">'+s[0]+'</div><dl><dt>'+lab[0]+'</dt><dd>'+s[3]+'</dd><dt>'+lab[1]+'</dt><dd>'+grp+'</dd><dt>'+lab[2]+'</dt><dd>'+s[4][L]+'</dd><dt>'+lab[3]+'</dt><dd>'+s[5][L]+'</dd></dl><div class="stem"><b>'+(L?'推定された事象':'Inferred events')+'</b>'+stem+'</div>';}

/* bars */
var B=[['Leech stem','ヒルの幹枝',17,0],['P stem','P の幹枝',3,1],['G stem','G の幹枝',0,0],['A stem','A の幹枝',1,0]],bx=document.getElementById('bars');
B.forEach(function(b){var r=document.createElement('div');r.className='bar';r.innerHTML='<span><span class="en">'+b[0]+'</span><span class="ja">'+b[1]+'</span></span><span class="t"><i data-w="'+(b[2]/18*100)+'" style="width:0;background:var(--red)"></i><i data-w="'+(b[3]/18*100)+'" style="width:0;background:var(--blue)"></i></span><span class="v">'+b[2]+(b[3]?' + '+b[3]:'')+'</span>';bx.appendChild(r)});
function growBars(){document.querySelectorAll('.bar i').forEach(function(i){i.style.width=i.dataset.w+'%'})}

/* topology */
var dist='scaled',TN={scaled:['T1 fits best; the SSE difference to the next topology is 6.9%.','T1 が最適で、次点の位相との SSE の差は 6.9% です。'],binary:['T2 fits best; the SSE difference to the next topology is 24.8%. The result depends on the distance definition.','T2 が最適で、次点の位相との SSE の差は 24.8% です。結果は距離の定義によって変わります。']},BEST={scaled:'T1',binary:'T2'};
function tnote(){document.querySelectorAll('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.d===dist)});document.querySelectorAll('.topo div').forEach(function(d){d.classList.toggle('best',d.dataset.t===BEST[dist])});document.querySelectorAll('.tnote').forEach(function(n){n.textContent=TN[dist][H.dataset.lang==='ja'?1:0]})}
document.addEventListener('click',function(e){var b=e.target.closest('.seg button');if(b){dist=b.dataset.d;tnote()}});

/* figure tabs */
function fig(n){document.querySelectorAll('.ftabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.f==n)});document.querySelectorAll('.fig').forEach(function(f){f.classList.toggle('on',f.dataset.fig==n)})}
document.querySelectorAll('.ftabs button').forEach(function(b){b.addEventListener('click',function(){fig(b.dataset.f)})});

/* publications */
var P=[
 [2026,'Ryu, K.-B., <b>Lee, G. W.</b>, Lee, C.-J., Song, M.-J., &amp; Cho, S.-J. (2026). Transcriptomic analysis reveals functional compartmentalization of the digestive tract in <i>Urechis unicinctus</i>. <i>Genes &amp; Genomics</i>, <i>48</i>(7), 987–995.','10.1007/s13258-026-01767-7'],
 [2026,'Jeong, G.-H., Pyo, I.-H., Aryal, Y. P., <b>Lee, G.-W.</b>, Ryu, K.-B., Kwak, H.-J., &amp; Cho, S.-J. (2026). Notch signaling in leech neurogenesis: Expression patterns and functional insights in the glossiphoniid leech <i>Helobdella austinensis</i>. <i>Animal Cells and Systems</i>, <i>30</i>(1), 282–294.','10.1080/19768354.2026.2631845'],
 [2025,'Ryu, K.-B., <b>Lee, G. W.</b>, Kim, S., Lee, C.-J., Kang, J.-Y., Kim, C.-J., &amp; Cho, S.-J. (2025). Transcriptome-based screening of regulator genes for sexual dimorphism in pupae of <i>Callipogon relictus</i>. <i>Genes &amp; Genomics</i>, <i>47</i>(12), 1367–1377.','10.1007/s13258-025-01699-8'],
 [2025,'Pyo, I.-H., Yoon, Y.-B., Jeong, G.-H., Park, S. C., <b>Lee, G.-W.</b>, Aryal, Y. P., Kwak, H.-J., &amp; Cho, S.-J. (2025). Unveiling salivary gland-specific gene expression of Piezo1 and Neuroendocrine in the leech, <i>Helobdella austinensis</i>. <i>Developmental &amp; Comparative Immunology</i>, <i>168</i>, 105391.','10.1016/j.dci.2025.105391']
];
var R=[['con','Conceptualization','研究構想'],['tx','Transcriptome analysis','トランスクリプトーム解析'],['ann','Genome annotation · gene models','ゲノムアノテーション・遺伝子モデル'],['dom','CDS · protein · domain architecture','CDS・タンパク質配列・ドメイン構造'],['wr','Writing – original draft','初稿執筆']];
var PR=[{t:['<i>Urechis unicinctus</i> · digestive tract','<i>Urechis unicinctus</i>・消化管'],r:['tx'],n:['Performed the transcriptome analyses.','トランスクリプトーム解析全般を担当。']},
 {t:['<i>Helobdella austinensis</i> · Notch','<i>Helobdella austinensis</i>・Notch'],r:['ann','dom'],n:['Annotated the genome and compiled CDS, protein sequences and domain architectures from the gene models.','ゲノムアノテーションを行い、遺伝子モデルから CDS・タンパク質配列とドメイン構造を整理。']},
 {t:['<i>Callipogon relictus</i> · sexual dimorphism','<i>Callipogon relictus</i>・性的二型'],r:['con','tx','wr'],n:['Conceived the study, performed the analyses and wrote the original draft.','研究を構想し、解析を行い、初稿を執筆。']},
 {t:['<i>Helobdella austinensis</i> · Piezo1','<i>Helobdella austinensis</i>・Piezo1'],r:['ann','dom'],n:['Annotated the genome and compiled CDS, protein sequences and domain architectures from the gene models.','ゲノムアノテーションを行い、遺伝子モデルから CDS・タンパク質配列とドメイン構造を整理。']}];
function TT(x){return '<span class="en">'+x[0]+'</span><span class="ja">'+x[1]+'</span>'}
/* structured records for BibTeX (same data as the APA strings) */
var BIB=[
 {k:'ryu2026urechis',a:'Ryu, K.-B. and Lee, G. W. and Lee, C.-J. and Song, M.-J. and Cho, S.-J.',t:'Transcriptomic analysis reveals functional compartmentalization of the digestive tract in \\emph{Urechis unicinctus}',j:'Genes \\& Genomics',y:2026,v:'48',n:'7',p:'987--995'},
 {k:'jeong2026notch',a:'Jeong, G.-H. and Pyo, I.-H. and Aryal, Y. P. and Lee, G.-W. and Ryu, K.-B. and Kwak, H.-J. and Cho, S.-J.',t:'Notch signaling in leech neurogenesis: Expression patterns and functional insights in the glossiphoniid leech \\emph{Helobdella austinensis}',j:'Animal Cells and Systems',y:2026,v:'30',n:'1',p:'282--294'},
 {k:'ryu2025callipogon',a:'Ryu, K.-B. and Lee, G. W. and Kim, S. and Lee, C.-J. and Kang, J.-Y. and Kim, C.-J. and Cho, S.-J.',t:'Transcriptome-based screening of regulator genes for sexual dimorphism in pupae of \\emph{Callipogon relictus}',j:'Genes \\& Genomics',y:2025,v:'47',n:'12',p:'1367--1377'},
 {k:'pyo2025piezo1',a:'Pyo, I.-H. and Yoon, Y.-B. and Jeong, G.-H. and Park, S. C. and Lee, G.-W. and Aryal, Y. P. and Kwak, H.-J. and Cho, S.-J.',t:'Unveiling salivary gland-specific gene expression of Piezo1 and Neuroendocrine in the leech, \\emph{Helobdella austinensis}',j:'Developmental \\& Comparative Immunology',y:2025,v:'168',n:'',p:'105391'}
];
function bibtex(i){var b=BIB[i],d=P[i][2];return '@article{'+b.k+',\n  author  = {'+b.a+'},\n  title   = {{'+b.t+'}},\n  journal = {'+b.j+'},\n  year    = {'+b.y+'},\n  volume  = {'+b.v+'},\n'+(b.n?'  number  = {'+b.n+'},\n':'')+'  pages   = {'+b.p+'},\n  doi     = {'+d+'}\n}'}
function copyBtn(label,get){var btn=document.createElement('button');btn.type='button';btn.className='btn';btn.textContent=label;
 btn.addEventListener('click',function(){(navigator.clipboard?navigator.clipboard.writeText(get()):Promise.reject()).then(function(){btn.textContent='Copied'},function(){btn.textContent='Copy failed'});setTimeout(function(){btn.textContent=label},1600)});return btn}
var pu=document.getElementById('pubs');
(function(){var li=document.createElement('li');li.className='pubmx';
 var h='<div class="mx-k">'+TT(['My contribution','担当内容'])+'</div><table class="cmx"><thead><tr><th></th>'+R.map(function(r,i){return '<th title="'+r[1]+'"><span class="mx-n">'+(i+1)+'</span></th>'}).join('')+'</tr></thead><tbody>'+
  P.map(function(p,i){return '<tr><th scope="row"><span class="mx-y">'+p[0]+'</span> '+TT(PR[i].t)+'</th>'+R.map(function(r){var on=PR[i].r.indexOf(r[0])>=0;return '<td class="'+(on?'on':'')+'"><span class="dot r-'+r[0]+'" aria-label="'+(on?r[1]:'')+'"></span></td>'}).join('')+'</tr>'}).join('')+'</tbody></table>'+
  '<ol class="mx-l">'+R.map(function(r){return '<li><span class="dot r-'+r[0]+'"></span>'+TT([r[1],r[2]])+'</li>'}).join('')+'</ol>';
 li.innerHTML=h;pu.appendChild(li)})();
P.forEach(function(p,i){var li=document.createElement('li');li.className='pub';li.innerHTML='<span class="y">'+p[0]+'</span><div><div class="c">'+p[1]+' https://doi.org/'+p[2]+'</div><div class="roles">'+R.filter(function(r){return PR[i].r.indexOf(r[0])>=0}).map(function(r){return '<span class="rc r-'+r[0]+'"><span class="dot r-'+r[0]+'"></span>'+TT([r[1],r[2]])+'</span>'}).join('')+'</div><p class="rnote">'+TT(PR[i].n)+'</p><div class="act"><a class="btn" href="https://doi.org/'+p[2]+'" target="_blank" rel="noopener">DOI ↗</a></div></div>';
 var act=li.querySelector('.act');act.appendChild(copyBtn('Copy APA',function(){return li.querySelector('.c').textContent}));act.appendChild(copyBtn('Copy BibTeX',function(){return bibtex(i)}));pu.appendChild(li)});

/* router */
var VIEWS=['home','research','publications','about','contact'];
var TITLES={research:['Research','研究'],publications:['Publications','論文'],about:['About','経歴'],contact:['Contact','連絡先']};
var curView=null,scrollPos={},navClick=false;
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#/"]');if(a)navClick=true});
function setTitle(){var v=curView||'home',L=H.dataset.lang==='ja'?1:0;document.title=(v==='home'?'Geon-woo Lee — In silico paleontology':TITLES[v][L]+' — Geon-woo Lee')}
function parse(){var h=location.hash.replace(/^#\/?/,''),q={};if(/^f\d\d$/.test(h)){q._f=h;h=''}if(h.indexOf('?')>=0){h.split('?')[1].split('&').forEach(function(kv){if(!kv)return;var i=kv.indexOf('=');q[i<0?kv:kv.slice(0,i)]=i<0?'':decodeURIComponent(kv.slice(i+1))});h=h.split('?')[0]}
 return {v:VIEWS.indexOf(h)>0?h:'home',q:q}}
function route(){var r=parse(),v=r.v,q=r.q,changed=v!==curView;
 if(curView!==null&&changed)scrollPos[curView]=window.scrollY;
 curView=v;
 document.querySelectorAll('.view').forEach(function(x){x.classList.toggle('on',x.dataset.view===v)});
 document.querySelectorAll('#nv a').forEach(function(a){if(a.dataset.r===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 hd.classList.remove('open');mt.setAttribute('aria-expanded','false');
 document.body.classList.toggle('home-on',v==='home');setTitle();
 if(v==='research'){var m=/^\d$/.test(q.f||'')?q.f:null,sy=q.s||(m?'clitellata':'callipogon');
  if(!document.querySelector('.sys[data-sys="'+sy+'"]'))sy='callipogon';
  document.querySelectorAll('.sys').forEach(function(x){x.classList.toggle('on',x.dataset.sys===sy)});document.querySelectorAll('.systabs a').forEach(function(a){a.setAttribute('aria-current',a.dataset.s===sy)});
  if(sy==='clitellata'){fig(m||1);setTimeout(growBars,200)}
  if(window.heroPanel)heroPanel.hide();
  if(m){setTimeout(function(){document.getElementById('figs').scrollIntoView()},30);navClick=false;return}
  if(!changed){if(q.s&&navClick&&window.scrollY>200){var t=document.querySelector('.systabs');window.scrollTo(0,t.getBoundingClientRect().top+window.scrollY-90)}navClick=false;return}}
 else if(v==='home'){if(window.heroPanel){if(q.p)heroPanel.show(q.p);else heroPanel.hide()}if(q._f){var fe=document.getElementById(q._f);if(fe){setTimeout(function(){fe.scrollIntoView()},30);navClick=false;return}}if(!changed){navClick=false;return}}
 else if(window.heroPanel)heroPanel.hide();
 if(navClick||!(v in scrollPos))window.scrollTo(0,0);else window.scrollTo(0,scrollPos[v]);
 if(changed&&document.activeElement&&document.activeElement!==document.body){try{document.getElementById('main').focus({preventScroll:true})}catch(e){}}
 navClick=false}
window.addEventListener('hashchange',route);
document.querySelector('.skip').addEventListener('click',function(e){e.preventDefault();var m=document.getElementById('main');m.focus();m.scrollIntoView()});

/* keyboard: arrow keys inside tab-like groups */
function roving(sel,itemSel,activate){document.querySelectorAll(sel).forEach(function(g){g.addEventListener('keydown',function(e){var items=[].slice.call(g.querySelectorAll(itemSel)),i=items.indexOf(document.activeElement);if(i<0)return;
 var k=e.key,n=null;if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%items.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+items.length)%items.length;else if(k==='Home')n=0;else if(k==='End')n=items.length-1;if(n===null)return;
 e.preventDefault();items[n].focus();if(activate)items[n].click()})})}
roving('.ftabs','button',true);roving('.seg','button',true);roving('.seg2','button',true);roving('.lang','button',true);roving('.systabs','a',true);roving('.chips','.chip',true);roving('.hrow','.mf-go',false);
document.querySelectorAll('.ftabs button').forEach(function(b){b.setAttribute('tabindex',b.getAttribute('aria-selected')==='true'?'0':'-1')});

/* zoom viewer */
var Z=document.getElementById('zv'),ZI=document.getElementById('zi'),s=1,x=0,y=0,fitS=1,drag=null;
function ap(){ZI.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'}
function fit(){var w=ZI.naturalWidth,h=ZI.naturalHeight,W=innerWidth,Hh=innerHeight;fitS=Math.min((W-40)/w,(Hh-90)/h);s=fitS;x=(W-w*s)/2;y=(Hh-h*s)/2+20;ap()}
function zoomAt(f,cx,cy){var ns=Math.max(fitS*.8,Math.min(s*f,fitS*8));x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;ap()}
var zRet=null;function zOpen(b){zRet=document.activeElement;ZI.onload=fit;ZI.src=b.dataset.zoom;document.getElementById('zt').textContent=b.dataset.t+' · wheel / drag';Z.classList.add('on');if(ZI.complete&&ZI.naturalWidth)fit();Z.querySelector('[data-z=x]').focus()}
function zClose(){Z.classList.remove('on');ZI.src='';if(zRet&&zRet.focus)zRet.focus();zRet=null}
document.addEventListener('click',function(e){var b=e.target.closest('[data-zoom]');if(b)zOpen(b)});
Z.addEventListener('wheel',function(e){e.preventDefault();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
ZI.addEventListener('pointerdown',function(e){drag=[e.clientX-x,e.clientY-y];ZI.setPointerCapture(e.pointerId);ZI.style.cursor='grabbing'});
ZI.addEventListener('pointermove',function(e){if(!drag)return;x=e.clientX-drag[0];y=e.clientY-drag[1];ap()});
ZI.addEventListener('pointerup',function(){drag=null;ZI.style.cursor='grab'});
ZI.addEventListener('dblclick',function(e){zoomAt(2,e.clientX,e.clientY)});
Z.querySelectorAll('.ctl button').forEach(function(b){b.addEventListener('click',function(){var z=b.dataset.z;if(z==='x')zClose();else if(z==='fit')fit();else zoomAt(z==='in'?1.4:1/1.4,innerWidth/2,innerHeight/2)})});
document.addEventListener('keydown',function(e){if(!Z.classList.contains('on'))return;if(e.key==='Escape'){zClose();return}
 if(e.key==='Tab'){var bs=[].slice.call(Z.querySelectorAll('.ctl button')),i=bs.indexOf(document.activeElement);e.preventDefault();bs[(i+(e.shiftKey?-1:1)+bs.length)%bs.length].focus()}});
window.addEventListener('resize',function(){if(Z.classList.contains('on'))fit()});

window.appHooks={growBars:growBars,roving:roving};
var saved='en';try{saved=localStorage.getItem('gwl-lang')||'en';if(saved!=='ja')saved='en'}catch(e){}
setL(saved);route();
})();
