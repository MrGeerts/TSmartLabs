/* TSmartLabs · M13 – 09 Gelijkstroombel en wisselstroombel: twee stap-voor-stap simulaties, vergelijking en controlevragen. */
'use strict';
(()=>{
 const FIELD='#8dffc0',FIELD_A='#b6ffd6',CU='#c97a3f',SOL_I='#ffb347',WIRE='#d39a62',HL='#ffb347';
 const f=n=>Math.round(n*10)/10;
 const T=(x,y,t,c,sz=12,w=700,anc='middle',extra='')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anc}" fill="${c}" font-size="${sz}" font-weight="${w}" stroke="none"${extra}>${t}</text>`;
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 const pd=pts=>pts.map((p,i)=>(i?'L':'M')+f(p[0])+' '+f(p[1])).join('');
 const wire=(pts,on)=>`<path d="${pd(pts)}" fill="none" stroke="${on?'#ffcf8f':WIRE}" stroke-width="${on?3.4:2.6}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const tag=(x,y,t,anc='start')=>T(x,y,t,'#c9d3cc',11.5,700,anc);

 /* gemeenschappelijke geometrie: anker hangt aan een veer en draait rond P */
 const P=[300,112],THMAX=4.8;      /* graden: bij p = 1 raakt de klepel de bel */
 const BELL=[205,392],BR=62;
 const R=(x,y,th)=>{const a=-th*Math.PI/180,dx=x-P[0],dy=y-P[1];return [P[0]+dx*Math.cos(a)-dy*Math.sin(a),P[1]+dx*Math.sin(a)+dy*Math.cos(a)]};
 /* th>0: onderkant van het anker beweegt naar links (naar de kern) */
 const angle=p=>THMAX*p;

 function bellSvg(){
  let s=`<circle cx="${BELL[0]}" cy="${BELL[1]}" r="${BR}" fill="#6f7f8c" stroke="none"/>`;
  for(let k=5;k>0;k--)s+=`<circle cx="${BELL[0]}" cy="${BELL[1]}" r="${BR*k/5.4}" fill="${k%2?'#a9b8c4':'#8496a4'}" stroke="none"/>`;
  s+=`<circle cx="${BELL[0]}" cy="${BELL[1]}" r="7" fill="#dfe8ee" stroke="none"/>`;
  return s;
 }
 function springBlock(){return `<rect x="${P[0]-14}" y="${P[1]-22}" width="28" height="16" rx="3" fill="#5d6870" stroke="none"/>`}
 function anchorSvg(p,dc){
  const th=angle(p),pt=(x,y)=>R(x,y,-th);
  /* veer (bladveer) */
  let s=`<path d="${pd([pt(P[0],P[1]-6),pt(P[0],P[1]+8)])}" stroke="#e0c070" stroke-width="5" stroke-linecap="round"/>`;
  /* anker */
  const c=[pt(P[0]-6,P[1]+8),pt(P[0]+6,P[1]+8),pt(P[0]+6,300),pt(P[0]-6,300)];
  s+=`<path d="${pd(c)}Z" fill="#9aa5ad" stroke="#5d6870" stroke-width="1.2"/>`;
  if(dc){const a=pt(P[0]+6,232),b=pt(P[0]+24,232),b2=pt(P[0]+24,238);s+=`<path d="${pd([a,b,b2])}" fill="none" stroke="#e0c070" stroke-width="3" stroke-linecap="round"/><circle cx="${f(b2[0])}" cy="${f(b2[1])}" r="3.2" fill="#f1d27a" stroke="none"/>`}
  /* klepelstang en klepel */
  const r0=pt(P[0],300),r1=pt(P[0],372);
  s+=`<path d="${pd([r0,r1])}" stroke="#7b868e" stroke-width="3.2" stroke-linecap="round"/><circle cx="${f(r1[0])}" cy="${f(r1[1])}" r="11" fill="#4f6b8a" stroke="#c9d6e2" stroke-width="1.4"/>`;
  return {svg:s,contact:dc?pt(P[0]+24,238):null,ball:r1};
 }
 function buttonSvg(x0,x1,y,pressed,on){
  const lift=pressed?0:-13,c=on?'#ffcf8f':WIRE,m=(x0+x1)/2;
  let o=`<circle cx="${x0}" cy="${y}" r="3.5" fill="${c}" stroke="none"/><circle cx="${x1}" cy="${y}" r="3.5" fill="${c}" stroke="none"/><path d="M${x0-4} ${y+lift-3}H${x1+4}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><path d="M${m} ${y+lift-4}V${y+lift-16}" stroke="#c9d3cc" stroke-width="2"/><rect x="${m-11}" y="${y+lift-22}" width="22" height="7" rx="3" fill="#d8573f" stroke="none"/>`;
  if(pressed)o+=`<path d="M${m+22} ${y-36}L${m+10} ${y-24}M${m+10} ${y-24}l1 -8M${m+10} ${y-24}l8 -1" stroke="${HL}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${T(m+26,y-30,'druk','#ffd6a3',10.5,800,'start')}`;
  return o;
 }
 /* draadspoel rond een liggende staaf: y0..y1 = kern, x van a tot b */
 function coilOn(a,b,y0,y1,n,front){let s='';const ry=(y1-y0)/2+7,cy=(y0+y1)/2;for(let k=0;k<n;k++){const x=a+(k+.5)*(b-a)/n;s+=front?`<path d="M${f(x-3)} ${f(cy-ry)}Q${f(x+6)} ${f(cy)} ${f(x+3)} ${f(cy+ry)}" fill="none" stroke="${CU}" stroke-width="4.2" stroke-linecap="round"/><path d="M${f(x-3)} ${f(cy-ry)}Q${f(x+6)} ${f(cy)} ${f(x+3)} ${f(cy+ry)}" fill="none" stroke="#ffd09a" stroke-width="1" opacity=".6"/>`:`<path d="M${f(x-3)} ${f(cy-ry)}Q${f(x-9)} ${f(cy)} ${f(x+3)} ${f(cy+ry)}" fill="none" stroke="#7c4a26" stroke-width="3.4"/>`}return s}
 const ring=(x,y,r,ph)=>`<circle cx="${x}" cy="${y}" r="${f(r+3*Math.sin(ph*6))}" fill="none" stroke="${HL}" stroke-width="2.4" stroke-dasharray="6 5" opacity="${f(.65+.35*Math.sin(ph*6))}"/>`;
 const dotsOn=(pts,ph,dir=1,n=0)=>{let L=0;const seg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);L+=l}const gap=34,cnt=n||Math.floor(L/gap);let s='';for(let k=0;k<cnt;k++){let d=((k*gap+ph*dir)%L+L)%L,i=0;while(d>seg[i]){d-=seg[i];i++}const a=pts[i],b=pts[i+1],u=d/seg[i];s+=`<circle cx="${f(a[0]+(b[0]-a[0])*u)}" cy="${f(a[1]+(b[1]-a[1])*u)}" r="3.6" fill="#ffe1a8" stroke="none"/>`}return s};

 /* ───────── gelijkstroombel ───────── */
 const DC={
  id:'dc',title:'De gelijkstroombel',kicker:'SIMULATIE 1 · GELIJKSTROOMBEL',
  lead:'Een batterij, een drukknop en een elektromagneet met een anker dat zichzelf <b>telkens uitschakelt</b>. Ontdek stap voor stap waarom de bel blijft rinkelen zolang je drukt.',
  chips:['0 · Rust','1 · Knop in','2 · Magneet','3 · Ting!','4 · Onderbroken','5 · Veer terug'],
  steps:[
   {s:{pr:0,i:0,m:0,p:0},hl:[332,238,20],h:'Rust',t:'De drukknop (4) is open: er loopt <b>geen stroom</b>. De veer (5) houdt het anker tegen de <b>contactschroef (1)</b>. Dat contact is dus <b>gesloten</b>.'},
   {s:{pr:1,i:1,m:0,p:0},hl:[165,46,24],h:'Je drukt op de knop',t:'De kring is gesloten. Volg de bolletjes: de stroom loopt van <b>+</b> door de drukknop, door de <b>spoel van de elektromagneet (6)</b>, door de veer en het anker, over het <b>contact (1)</b> terug naar <b>−</b>.'},
   {s:{pr:1,i:1,m:1,p:.35},hl:[200,220,48],h:'De elektromagneet werkt',t:'De stroom door de spoel maakt de <b>weekijzeren kern magnetisch</b>: er ontstaan een N- en een Z-pool. De kern trekt het <b>weekijzeren anker</b> aan (zoals je zag in 05).'},
   {s:{pr:1,i:1,m:1,p:1,ting:1,open:1},hl:[262,370,26],h:'Ting!',t:'Het anker beweegt naar de kern en de <b>klepel (2)</b> slaat op de <b>bel (3)</b>. Maar door die beweging komt het anker <b>los van de contactschroef (1)</b>: het contact gaat open.'},
   {s:{pr:1,i:0,m:0,p:1,open:1},hl:[332,238,20],h:'De stroom is onderbroken',t:'Met een open contact is de kring <b>onderbroken</b>. Er loopt geen stroom meer door de spoel, dus de kern is <b>geen magneet</b> meer en trekt niet meer aan.'},
   {s:{pr:1,i:0,m:0,p:.12},hl:[300,92,22],h:'De veer trekt het anker terug',t:'De <b>veer (5)</b> brengt het anker terug tot tegen de contactschroef. De kring is weer gesloten en alles begint opnieuw bij stap 2. Zolang je drukt, gebeurt dit <b>tientallen keren per seconde</b>: rrrring! Zo’n schakeling heet een <b>onderbreker</b>.'}
  ]
 };
 /* ───────── wisselstroombel ───────── */
 const AC={
  id:'ac',title:'De wisselstroombel',kicker:'SIMULATIE 2 · WISSELSTROOMBEL',
  lead:'Een beltransformator levert <b>wisselstroom</b>. Er is <b>geen contactschroef</b>: toch trilt het anker. Ontdek stap voor stap hoe dat komt.',
  chips:['0 · Rust','1 · Wisselstroom','2 · Stroom →','3 · Stroom nul','4 · Stroom ←','5 · Besluit'],
  steps:[
   {s:{pr:0,th:0,p:0},hl:[165,46,24],h:'Rust',t:'De drukknop is open. Er loopt geen stroom, de kern is geen magneet en het anker hangt vrij voor de kern.'},
   {s:{pr:1,th:28,p:.15},hl:[60,170,26],h:'Wisselstroom',t:'Je drukt op de knop. De <b>beltransformator</b> levert wisselstroom (~): de stroom verandert voortdurend van <b>grootte</b> en van <b>richting</b>, 50 keer per seconde heen en terug (zie de module Wisselstroom).'},
   {s:{pr:1,th:90,p:1,ting:1},hl:[284,225,24],h:'Stroom in de ene richting',t:'De stroom is maximaal. De kern wordt een magneet met een <b>N-pool</b> aan de kant van het anker. Het <b>weekijzeren anker</b> wordt aangetrokken en de klepel slaat op de belschaal: <b>ting!</b>'},
   {s:{pr:1,th:180,p:.05},hl:[300,240,30],h:'De stroom is even nul',t:'Tussen heen en terug is de stroom even <b>nul</b>. Op dat moment is de kern geen magneet. Het <b>verende anker</b> veert terug van de kern weg.'},
   {s:{pr:1,th:270,p:1,ting:1},hl:[284,225,24],h:'Stroom in de andere richting',t:'Nu loopt de stroom andersom. De polen keren om: er zit een <b>Z-pool</b> aan de kant van het anker. Toch wordt het anker <b>opnieuw aangetrokken</b>: weekijzer wordt door N <b>én</b> Z aangetrokken (zie 05). Ting!'},
   {s:{pr:1,th:360,p:.05},hl:[262,370,26],h:'Besluit',t:'Per periode wordt het anker <b>2 keer</b> aangetrokken. Bij 50 Hz is dat <b>100 keer per seconde</b>: het anker trilt en de bel zoemt of rinkelt. Er is <b>geen contact</b> nodig, dus ook geen vonken en geen slijtage van een contact.'}
  ]
 };

 /* ───────── vaste delen (statisch) ───────── */
 const DCW={ /* stroomweg in volgorde (conventionele zin) */
  path:[[292,46],[200,46],[130,46],[60,46],[60,300],[165,300],[165,260],[178,260],[248,260],[262,260],[262,220],[165,220],[165,180],[178,180],[248,180],[262,180],[262,100],[P[0]-14,100],[P[0],100],[P[0],238],[P[0]+24,238],[340,238],[470,238],[470,46],[308,46]]
 };
 function dcStatic(){
  let s='';
  /* kern (hoefijzer) */
  s+=`<path d="M285 165H122V275H285V245H150V195H285Z" fill="#8f99a0" stroke="#5d6870" stroke-width="1.4"/>`;
  s+=springBlock();
  /* contactschroef */
  s+=`<rect x="326" y="231" width="40" height="14" rx="2" fill="#b4bcc2" stroke="#5d6870" stroke-width="1"/><path d="M332 231V245M338 231V245M344 231V245M350 231V245M356 231V245" stroke="#7d878e" stroke-width="1"/><rect x="366" y="225" width="10" height="26" rx="2" fill="#5d6870" stroke="none"/>`;
  s+=bellSvg();
  /* batterij */
  s+=`<rect x="286" y="28" width="30" height="36" fill="#0d1a14" stroke="none"/><path d="M292 26V66" stroke="#e9f6e4" stroke-width="3"/><path d="M308 34V58" stroke="#e9f6e4" stroke-width="6"/>${T(292,22,'+','#ff9f8a',14,800)}${T(309,22,'−','#c9d3cc',14,800)}${tag(300,84,'batterij','middle')}`;
  /* labels */
  s+=tag(165,82,'drukknop (4)','middle')+tag(122,156,'elektromagneet (6)','start')+tag(320,118,'veer (5)')+tag(314,170,'anker')+tag(330,216,'contactschroef (1)')+tag(318,392,'klepel (2)')+tag(BELL[0],BELL[1]+BR+16,'bel (3)','middle');
  return s;
 }
 const ACW={path:[[60,152],[60,46],[130,46],[200,46],[258,46],[258,200],[258,225],[180,225],[180,250],[180,300],[60,300],[60,188]]};
 function acStatic(){
  let s='';
  s+=springBlock()+bellSvg();
  s+=`<circle cx="60" cy="170" r="18" fill="#0d1a14" stroke="#e9f6e4" stroke-width="2.4"/><path d="M48 170c4 -10 8 -10 12 0s8 10 12 0" fill="none" stroke="#e9f6e4" stroke-width="2.2"/>${tag(84,160,'beltrafo')}${tag(84,176,'8 V ~')}`;
  s+=tag(165,82,'drukknop','middle')+tag(146,252,'kern (vast)','end')+tag(225,268,'draadspoel','middle')+tag(320,118,'veer')+tag(314,170,'anker (beweegbaar)')+tag(318,392,'klepel')+tag(BELL[0],BELL[1]+BR+16,'belschaal','middle');
  return s;
 }
 const coreAC=`<rect x="150" y="205" width="135" height="40" rx="4" fill="#8f99a0" stroke="#5d6870" stroke-width="1.4"/>`;

 /* ───────── HTML ───────── */
 const simHtml=c=>`<section class="panel em-hero3d em-bel em-bel-${c.id}"><div class="em-hero3d-head"><span class="em-visual-label">${c.kicker}</span><h3>${c.title}: wat gebeurt er allemaal?</h3><p>${c.lead}</p></div>
 <svg class="em-hero3d-svg" id="${c.id}Svg" viewBox="0 0 720 470" role="img" aria-label="${c.id==='dc'?'Simulatie van een gelijkstroombel: batterij, drukknop, elektromagneet met hoefijzerkern, anker aan een veer, contactschroef, klepel en bel. Rechts grafieken van de stroom en de stand van het anker.':'Simulatie van een wisselstroombel: beltransformator, drukknop, draadspoel op een vaste kern, verend anker met klepel en belschaal. Rechts grafieken van de wisselstroom en de aantrekkingskracht.'}"><defs><radialGradient id="${c.id}Bg" cx="40%" cy="45%" r="80%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="470" fill="url(#${c.id}Bg)" stroke="none"/><g id="${c.id}Wires"></g><g id="${c.id}Static">${c.id==='dc'?dcStatic():acStatic()}</g><g id="${c.id}Back"></g>${c.id==='ac'?coreAC:''}<g id="${c.id}Field"></g><g id="${c.id}Front"></g><g id="${c.id}Anchor"></g><g id="${c.id}Dots"></g><g id="${c.id}Fx"></g><g id="${c.id}Meter"></g></svg>
 <div class="l3d-controls em-bel-controls"><div class="em-bel-chips" role="group" aria-label="Stappen">${c.chips.map((t,i)=>`<button type="button" data-${c.id}-step="${i}">${t}</button>`).join('')}</div>
 <div class="em-bel-step" aria-live="polite"><b id="${c.id}StepH"></b><span id="${c.id}StepT"></span></div>
 <div class="l3d-btns em-bel-btns"><button type="button" id="${c.id}Prev">◀ Vorige stap</button><button type="button" id="${c.id}Next">Volgende stap ▶</button><button type="button" id="${c.id}Run" aria-pressed="false">▶ Laat werken (vertraagd)</button><button type="button" id="${c.id}Fast" aria-pressed="false">▶▶ Sneller</button><button type="button" id="${c.id}Stop">■ Knop loslaten</button></div></div></section>`;

 const cmpHtml=()=>`<section class="panel em-bel-cmp"><span class="em-visual-label">VERGELIJK</span><h3>Gelijkstroombel en wisselstroombel naast elkaar</h3><table class="em-kr-table em-bel-table"><thead><tr><th></th><th>Gelijkstroombel</th><th>Wisselstroombel</th></tr></thead><tbody>
 <tr><td><b>Voeding</b></td><td>batterij (gelijkspanning)</td><td>beltransformator (wisselspanning, bv. 8 V ~)</td></tr>
 <tr><td><b>Waarom stopt de aantrekking?</b></td><td>het anker opent zelf het <b>contact (1)</b>: de stroom wordt onderbroken</td><td>de wisselstroom wordt <b>vanzelf nul</b>, twee keer per periode</td></tr>
 <tr><td><b>Wat brengt het anker terug?</b></td><td>de veer (5)</td><td>het verende anker</td></tr>
 <tr><td><b>Contactschroef nodig?</b></td><td>ja: het hart van de onderbreker</td><td>nee</td></tr>
 <tr><td><b>Hoe snel?</b></td><td>tientallen slagen per seconde, afhankelijk van veer en anker</td><td>bij een weekijzeren anker 100 aantrekkingen per seconde (2 × 50 Hz)</td></tr>
 <tr><td><b>Nadeel</b></td><td>vonkjes aan het contact, slijtage</td><td>werkt niet op een batterij</td></tr></tbody></table></section>`;

 const QS=[
  {q:'Waarom gaat het contact (1) van de gelijkstroombel open?',a:['Het anker wordt aangetrokken en komt los van de contactschroef','De batterij valt even weg','De drukknop springt terug'],ok:0,why:'Het anker beweegt naar de kern en neemt het contactveertje mee, weg van de contactschroef.'},
  {q:'Je sluit de contactschroef kort met een draadje. Wat doet de gelijkstroombel nu als je drukt?',a:['Ze rinkelt sneller','Eén tik: het anker blijft tegen de kern','Niets, er loopt geen stroom'],ok:1,why:'De stroom wordt nooit onderbroken. De kern blijft magnetisch en houdt het anker vast: één tik en dan stilte.'},
  {q:'Waarom wordt het anker van de wisselstroombel ook aangetrokken als de stroom omkeert?',a:['Het anker is een permanente magneet','Weekijzer wordt door N én Z aangetrokken','De stroom keert niet echt om'],ok:1,why:'Net als in 05: weekijzer wordt door elke pool aangetrokken. Alleen de richting van het veld keert om, niet de aantrekking.'},
  {q:'Hoeveel keer per seconde trekt de kern het weekijzeren anker aan bij 50 Hz?',a:['50 keer','100 keer','25 keer'],ok:1,why:'Per periode is de stroom twee keer maximaal (één keer in elke richting). 2 × 50 = 100 keer per seconde.'}
 ];
 const quizHtml=()=>`<section class="panel em-bel-quiz"><span class="em-visual-label">CONTROLEER JEZELF</span><h3>Begrijp je hoe beide bellen werken?</h3>${QS.map((q,i)=>`<article class="em-prompt"><h4>${i+1} · ${q.q}</h4><div class="em-controls">${q.a.map((a,j)=>`<button type="button" data-bel-q="${i}" data-bel-a="${j}" aria-pressed="false">${a}</button>`).join('')}</div><div class="em-question-feedback" id="bel-answer-${i}" aria-live="polite"></div></article>`).join('')}</section>`;

 window.emBelHtml=()=>`<section class="panel em-bel-intro"><span class="em-visual-label">TOEPASSING VAN DE ELEKTROMAGNEET</span><h3>Twee bellen, twee manieren om een anker te laten trillen</h3><p class="mg-text">In beide bellen trekt een <b>elektromagneet</b> een <b>weekijzeren anker</b> aan (05) en sluit het anker de magnetische kring (06). De klepel op het anker slaat op de bel. Het verschil zit in de vraag: <b>hoe laat je de aantrekking telkens stoppen</b>, zodat het anker terugveert en opnieuw kan slaan?</p><div class="em-bel-how"><div><b>Werk zo</b><span>Klik de stappen één voor één door en lees wat er gebeurt. De oranje cirkel toont waar je moet kijken. Laat daarna de bel vertraagd of sneller werken.</span></div><div><b>Kijk ook naar de grafieken</b><span>Rechts zie je de stroom en de beweging van het anker in de tijd. De lijn toont het moment van de gekozen stap.</span></div></div></section>`+simHtml(DC)+simHtml(AC)+cmpHtml()+quizHtml();

 /* ───────── simulatie-motor ───────── */
 const raf={};
 function makeSim(c){
  const g=id=>document.getElementById(c.id+id),svgEl=g('Svg');if(!svgEl)return;
  cancelAnimationFrame(raf[c.id]);
  const isDC=c.id==='dc';
  let mode='step',step=0,speed=1,st={pr:0,i:0,m:0,p:0,th:0,open:0},sim={i:0,p:0,v:0,th:0,open:false},hist=[],simT=0,ting=0,lastT=null,dotPh=0,ph=0,spark=0;
  const chips=[...document.querySelectorAll(`[data-${c.id}-step]`)];
  function setStep(k){mode='step';step=Math.max(0,Math.min(c.steps.length-1,k));const S=c.steps[step];st=Object.assign({pr:0,i:0,m:0,p:0,th:0,open:0,ting:0},S.s);ting=st.ting?1:0;g('StepH').innerHTML=`Stap ${step} · ${S.h}`;g('StepT').innerHTML=S.t;chips.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===step));b.classList.toggle('is-done',i<step)});g('Run').setAttribute('aria-pressed','false');g('Fast').setAttribute('aria-pressed','false');g('Prev').disabled=step===0;g('Next').disabled=step===c.steps.length-1}
  function run(fast){mode='run';speed=fast?(isDC?7:10):1;sim={i:0,p:0,v:0,th:0,open:false};hist=[];simT=0;g('Run').setAttribute('aria-pressed',String(!fast));g('Fast').setAttribute('aria-pressed',String(!!fast));chips.forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('is-done')});g('StepH').innerHTML=fast?'De bel werkt · sneller':'De bel werkt · vertraagd';g('StepT').innerHTML=isDC?(fast?'Zo gaat het in het echt, maar nog veel sneller: tientallen keren per seconde. De stroom is een reeks <b>pulsen</b>: aan, uit, aan, uit…':'Volg de cyclus: <b>stroom → magneet → ting → contact open → stroom weg → veer terug → contact dicht</b> → opnieuw.'):(fast?'Het anker trilt met de wisselstroom mee. In het echt gaat dit nog sneller: 100 aantrekkingen per seconde.':'Kijk naar de polen op de kern: <b>N, niets, Z, niets, N…</b> Het anker wordt bij N én bij Z aangetrokken. Rechts: de kracht is <b>altijd positief</b> en heeft <b>2 pieken per periode</b>.');g('Prev').disabled=false;g('Next').disabled=false}
  chips.forEach(b=>b.onclick=()=>setStep(+b.dataset[c.id+'Step']));
  g('Prev').onclick=()=>setStep(mode==='step'?step-1:0);g('Next').onclick=()=>setStep(mode==='step'?step+1:1);
  g('Run').onclick=()=>run(false);g('Fast').onclick=()=>run(true);g('Stop').onclick=()=>setStep(0);
  setStep(0);

  /* ideale golfvormen voor de stapmodus (0..1 op de x-as) */
  const dcIdeal=u=>{if(u<.1)return [0,0];const cyc=(u-.1)/.45,k=cyc%1;const i=k<.45?1-Math.exp(-k*60):Math.exp(-(k-.45)*60)*.0;const p=k<.12?0:k<.45?Math.min(1,(k-.12)/.33):k<.5?1:Math.max(0,1-(k-.5)/.45);return [i,p]};
  const dcMark=[.05,.13,.25,.31,.34,.42];
  const acMark=[0,28,90,180,270,360];
  function meter(){
   const X0=508,X1=700,W=X1-X0;let s=`<rect x="496" y="16" width="212" height="438" rx="11" fill="#0f1d17" fill-opacity=".9" stroke="#3c5c48" stroke-width="1"/>${T(510,38,'METINGEN','#9fc79a',10.5,800,'start',' letter-spacing="1.4"')}`;
   const G=(y0,h,lab,col,fn,zeroMid)=>{let o=`${T(X0,y0-8,lab,'#e9f6e4',11.5,800,'start')}<rect x="${X0}" y="${y0}" width="${W}" height="${h}" rx="4" fill="#ffffff" fill-opacity=".04" stroke="none"/>`;const ym=zeroMid?y0+h/2:y0+h-6;o+=`<path d="M${X0} ${ym}H${X1}" stroke="#ffffff" stroke-opacity=".22" stroke-width="1"/>`;const pts=fn();if(pts.length>1)o+=`<path d="${pd(pts.map(([u,v])=>[X0+u*W,ym-v*(zeroMid?h/2-6:h-14)]))}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>`;return o};
   let A,B,mk=null;
   if(mode==='step'){
    if(isDC){A=()=>{const r=[];for(let k=0;k<=160;k++){const u=k/160;r.push([u,dcIdeal(u)[0]])}return r};B=()=>{const r=[];for(let k=0;k<=160;k++){const u=k/160;r.push([u,dcIdeal(u)[1]])}return r};mk=step===0?.05:dcMark[step]}
    else{A=()=>{const r=[];for(let k=0;k<=160;k++){const u=k/160,th=u*450;r.push([u,Math.sin(th*Math.PI/180)])}return r};B=()=>{const r=[];for(let k=0;k<=160;k++){const u=k/160,th=u*450,i=Math.sin(th*Math.PI/180);r.push([u,i*i])}return r};mk=acMark[step]/450}
   }else{
    const win=isDC?4:8,t1=simT,t0=t1-win;A=()=>hist.filter(h=>h[0]>=t0).map(h=>[(h[0]-t0)/win,h[1]]);B=()=>hist.filter(h=>h[0]>=t0).map(h=>[(h[0]-t0)/win,h[2]])}
   s+=G(70,96,isDC?'Stroom door de spoel':'Wisselstroom i',SOL_I,A,!isDC);
   s+=G(204,96,isDC?'Stand van het anker':'Aantrekkingskracht F',FIELD,B,false);
   if(isDC)s+=T(X0+4,218,'↑ = raakt de bel','#9fb8a6',9.5,600,'start');else s+=T(X0,316,'altijd positief · 2 pieken per periode','#9fb8a6',9.5,600,'start');
   if(mk!==null&&mode==='step'&&step>0){const x=X0+mk*W;s+=`<path d="M${f(x)} 66V304" stroke="${HL}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${f(x)}" cy="66" r="4" fill="${HL}" stroke="none"/>`}
   if(isDC)s+=T(X1,316,'tijd →','#9fb8a6',10,600,'end');
   /* status */
   const row=(y,lab,val,on,col)=>`${T(X0,y,lab,'#c9d3cc',11.5,600,'start')}<rect x="${X1-86}" y="${y-13}" width="86" height="19" rx="9.5" fill="${on?col:'#2a3a32'}" stroke="none"/>${T(X1-43,y+1,val,on?'#10201a':'#9fb8a6',11,800)}`;
   const pr=mode==='run'?1:st.pr;
   if(isDC){const cl=mode==='run'?!sim.open:!st.open,mg=mode==='run'?sim.i>.5:!!st.m;s+=row(346,'Drukknop (4)',pr?'ingedrukt':'open',pr,'#ffb347')+row(374,'Contact (1)',cl?'gesloten':'open',cl,'#8dffc0')+row(402,'Magneet (6)',mg?'magneet':'uit',mg,'#8dffc0')+row(430,'Stroom',(mode==='run'?sim.i>.5:st.i)?'loopt':'geen',(mode==='run'?sim.i>.5:!!st.i),'#ffb347')}
   else{const th=mode==='run'?sim.th:st.th,i=pr?Math.sin(th*Math.PI/180):0,pole=Math.abs(i)<.2?'—':i>0?'N':'Z';s+=row(346,'Drukknop',pr?'ingedrukt':'open',pr,'#ffb347')+row(374,'Stroomzin',Math.abs(i)<.2?'≈ 0':i>0?'heen →':'← terug',Math.abs(i)>=.2,'#ffb347')+row(402,'Pool bij anker',pole,pole!=='—',pole==='Z'?'#a9cdf2':'#ffc2b5')+row(430,'Anker',(mode==='run'?sim.p:st.p)>.6?'aangetrokken':'vrij',(mode==='run'?sim.p:st.p)>.6,'#8dffc0')}
   return s;
  }

  function draw(t){
   /* toestand bepalen */
   let pr,iv,mg,p,open,th=0;
   if(mode==='step'){pr=st.pr;p=st.p;if(isDC){iv=st.i;mg=st.m;open=!!st.open}else{th=st.th;iv=pr?Math.sin(th*Math.PI/180):0;mg=Math.abs(iv)>.2?1:0;open=false}}
   else{pr=1;p=sim.p;if(isDC){iv=sim.i;mg=sim.i>.5?1:0;open=sim.open}else{th=sim.th;iv=Math.sin(th*Math.PI/180);mg=Math.abs(iv)>.2?Math.min(1,Math.abs(iv)*1.3):0;open=false}}
   const flowing=isDC?(iv>.05&&pr&&!open):(pr&&Math.abs(iv)>.05);
   /* draden */
   const W=isDC?DCW.path:ACW.path;let wires='';
   if(isDC){wires+=wire([[292,46],[200,46]],flowing)+wire([[130,46],[60,46],[60,300],[165,300],[165,260],[178,260]],flowing)+wire([[248,260],[262,260],[262,220],[165,220],[165,180],[178,180]],flowing)+wire([[248,180],[262,180],[262,100],[P[0]-14,100]],flowing)+wire([[366,238],[470,238],[470,46],[308,46]],flowing)}
   else{wires+=wire([[60,152],[60,46],[130,46]],flowing)+wire([[200,46],[258,46],[258,198]],flowing)+wire([[180,252],[180,300],[60,300],[60,188]],flowing)}
   g('Wires').innerHTML=wires+buttonSvg(130,200,46,pr,flowing);
   /* kern + spoelen */
   let back='',front='';
   if(isDC){back=coilOn(178,248,165,195,7,false)+coilOn(178,248,245,275,7,false);front=coilOn(178,248,165,195,7,true)+coilOn(178,248,245,275,7,true)}
   else{back=coilOn(180,258,205,245,8,false);front=coilOn(180,258,205,245,8,true)}
   g('Back').innerHTML=back;g('Front').innerHTML=front;
   /* veld */
   let F='';
   if(mg>0){const op=f(.35+.6*(isDC?mg:Math.min(1,Math.abs(iv))));const ax=R(P[0],180,-angle(p))[0]-6,ax2=R(P[0],260,-angle(p))[0]-6;
    if(isDC){F+=`<path d="M285 180H${f(ax+10)}V260H285M285 260H136V180H285" fill="none" stroke="${FIELD}" stroke-width="2" stroke-dasharray="7 6" stroke-dashoffset="${f(-ph*40)}" opacity="${op}"/>`;F+=`<g opacity="${op}">${T(276,186,'N','#ffc2b5',13,800,'end')}${T(276,266,'Z','#b9d8f5',13,800,'end')}</g>`}
    else{const dir=iv>0?1:-1,N=iv>0;F+=`<path d="M285 218H${f(ax+10)}V300Q${f(ax+10)} 330 220 330Q140 330 140 232H150" fill="none" stroke="${FIELD}" stroke-width="2" stroke-dasharray="7 6" stroke-dashoffset="${f(-ph*40*dir)}" opacity="${op}"/><path d="M285 232H${f(ax+10)}V160Q${f(ax+10)} 140 220 140Q140 140 140 218H150" fill="none" stroke="${FIELD}" stroke-width="2" stroke-dasharray="7 6" stroke-dashoffset="${f(-ph*40*dir)}" opacity="${op}"/>`;F+=`<g opacity="${op}"><circle cx="270" cy="225" r="11" fill="${N?'#d8573f':'#3f73a8'}" stroke="#fff" stroke-width="1.5"/>${T(270,229.5,N?'N':'Z','#fff',12,800)}${T(162,229.5,N?'Z':'N',N?'#b9d8f5':'#ffc2b5',12,800)}</g>`}}
   g('Field').innerHTML=F;
   /* anker */
   const an=anchorSvg(p,isDC);g('Anchor').innerHTML=an.svg;
   /* stroombolletjes */
   let D='';if(flowing){if(isDC)D=dotsOn(W.slice(0,W.length),dotPh,1);else D=dotsOn(W,dotPh,1)}
   g('Dots').innerHTML=D;
   /* effecten */
   let X='';
   if(mode==='step'){const h=c.steps[step].hl;X+=ring(h[0],h[1],h[2],ph)}
   if(ting>0){const b=an.ball;X+=`<g opacity="${f(Math.min(1,ting*1.6))}"><path d="M${f(b[0]-30)} ${f(b[1]-30)}l-10 -10M${f(b[0]-36)} ${f(b[1]-8)}h-14M${f(b[0]-30)} ${f(b[1]+16)}l-10 10" stroke="#ffe1a8" stroke-width="2.4" stroke-linecap="round"/><rect x="${f(b[0]+16)}" y="${f(b[1]-44)}" width="62" height="26" rx="13" fill="#ffb347" stroke="none"/>${T(b[0]+47,b[1]-26,'ting!','#2a1a08',14,800)}</g>`}
   if(isDC&&spark>0&&mode==='run'){X+=`<g opacity="${f(spark)}"><path d="M330 238l-6 -9l4 1l-2 -9l7 11l-4 -1l3 7z" fill="#fff6b0" stroke="none"/></g>`}
   g('Fx').innerHTML=X;g('Meter').innerHTML=meter();
  }

  function frame(t){
   if(!svgEl.isConnected){cancelAnimationFrame(raf[c.id]);return}
   if(lastT===null)lastT=t;let dt=Math.min(.05,(t-lastT)/1000);lastT=t;ph+=dt;
   if(mode==='run'){
    const sub=6,h=dt*speed/sub;
    for(let k=0;k<sub;k++){
     simT+=h;
     if(isDC){const target=sim.open?0:1;sim.i+=(target-sim.i)*Math.min(1,h*14);const pull=sim.i>.5;const pOld=sim.p;sim.p=Math.max(0,Math.min(1,sim.p+(pull?2.6:-1.7)*h));if(!sim.open&&sim.p>.62){sim.open=true;spark=1}if(sim.open&&sim.p<.3)sim.open=false;if(pOld<.995&&sim.p>=.995)ting=1}
     else{const fr=.25;sim.th=(sim.th+360*fr*h)%360;const i=Math.sin(sim.th*Math.PI/180),F=i*i;const pOld=sim.p;sim.p+=(F-sim.p)*Math.min(1,h*9);if(pOld<.8&&sim.p>=.8)ting=1;sim.i=i}
     if(k%2===0)hist.push([simT,isDC?sim.i:Math.sin(sim.th*Math.PI/180),isDC?sim.p:Math.pow(Math.sin(sim.th*Math.PI/180),2)]);
    }
    if(hist.length>1400)hist.splice(0,hist.length-1400);
    ting=Math.max(0,ting-dt*(speed>1?4:1.6));spark=Math.max(0,spark-dt*(speed>1?6:3));
    dotPh+=dt*90*(isDC?1:Math.sin(sim.th*Math.PI/180))*Math.min(speed,2.5);
   }else{
    if(c.steps[step].s.ting)ting=.6+.4*Math.abs(Math.sin(ph*4));else ting=0;
    const s=c.steps[step].s;dotPh+=dt*60*(isDC?1:(s.th?Math.sign(Math.sin(s.th*Math.PI/180)||0):0));
   }
   draw(t);
   raf[c.id]=requestAnimationFrame(frame);
  }
  raf[c.id]=requestAnimationFrame(frame);
 }

 window.initEMBel=()=>{
  makeSim(DC);makeSim(AC);
  const g=id=>document.getElementById(id);
  document.querySelectorAll('[data-bel-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.belQ,j=+b.dataset.belA,q=QS[i],art=b.closest('.em-prompt'),fb=g('bel-answer-'+i),good=j===q.ok;art.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('is-right',x===b&&good)});fb.innerHTML=good?`<b>✓ Juist!</b> ${q.why}`:'<b>Nog niet helemaal.</b> Doorloop de stappen van de simulatie nog eens.';fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good)});
 };
})();
