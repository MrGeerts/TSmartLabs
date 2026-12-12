/* TSmartLabs · M13 – 07 MMK & magnetische veldsterkte H: terugblik, simulatie veldsterkte in een spoel, ℓ bij spoel en ringkern, rekenen en controlevragen. */
'use strict';
(()=>{
 const FIELD='#8dffc0',FIELD_A='#b6ffd6',CU='#c97a3f',CU_D='#7c4a26',SOL_I='#ffb347';
 const f=n=>Math.round(n*10)/10;
 const num=(v,d=0)=>{const s=(Math.round(v*10**d)/10**d).toFixed(d).replace('.',',');const [a,b]=s.split(',');return a.replace(/\B(?=(\d{3})+(?!\d))/g,' ')+(b?','+b:'')};
 const smart=v=>v>=100?num(v):v>=10?num(v,1).replace(/,0$/,''):num(v,2).replace(/,?0+$/,'');
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 const T=(x,y,t,c,sz=13,w=700,anc='middle',extra='')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anc}" fill="${c}" font-size="${sz}" font-weight="${w}" stroke="none"${extra}>${t}</text>`;
 const SERIF=` font-family="Georgia,'Times New Roman',serif" font-style="italic"`;

 /* ───────── 0 · terugblik ───────── */
 const ico={
  wire:`<svg viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="32" rx="22" ry="8" fill="none" stroke="#1f8a5b" stroke-width="2"/><ellipse cx="30" cy="32" rx="13" ry="4.5" fill="none" stroke="#1f8a5b" stroke-width="2" opacity=".7"/><path d="M30 54V6" stroke="#c46f32" stroke-width="4" stroke-linecap="round"/><path d="M24 14L30 5L36 14Z" fill="#e8891c" stroke="none"/></svg>`,
  loop:`<svg viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="30" rx="11" ry="22" fill="none" stroke="#c46f32" stroke-width="4"/><path d="M6 30H54" stroke="#1f8a5b" stroke-width="2.2"/><path d="M48 25L56 30L48 35Z" fill="#1f8a5b" stroke="none"/></svg>`,
  coil:`<svg viewBox="0 0 60 60" aria-hidden="true">${[14,22,30,38,46].map(x=>`<ellipse cx="${x}" cy="30" rx="4.5" ry="17" fill="none" stroke="#c46f32" stroke-width="3"/>`).join('')}<path d="M4 30H58" stroke="#1f8a5b" stroke-width="2.2"/><path d="M51 25L59 30L51 35Z" fill="#1f8a5b" stroke="none"/></svg>`,
  ring:`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="19" fill="none" stroke="#9aa3a8" stroke-width="9"/><circle cx="30" cy="30" r="19" fill="none" stroke="#1f8a5b" stroke-width="1.6" stroke-dasharray="4 3"/>${[200,220,240].map(a=>{const r=a*Math.PI/180;return `<path d="M${f(30+13*Math.cos(r))} ${f(30+13*Math.sin(r))}L${f(30+25*Math.cos(r))} ${f(30+25*Math.sin(r))}" stroke="#c46f32" stroke-width="3" stroke-linecap="round"/>`}).join('')}</svg>`
 };
 const recapHtml=()=>`<section class="panel em-mk-recap"><span class="em-visual-label">STAP 1 · WAT WEET JE AL?</span><h3>Van stroom naar veldsterkte: de rode draad</h3><div class="em-mk-chain">
  <div><span class="em-mk-ico">${ico.wire}</span><em>02</em><b>Stroom maakt een veld</b><span>Rond elke stroomvoerende draad ontstaat een magnetisch veld.</span></div>
  <div><span class="em-mk-ico">${ico.loop}</span><em>03</em><b>Een winding bundelt het</b><span>Plooi je de draad tot een lus, dan wijst het veld binnenin één kant op.</span></div>
  <div><span class="em-mk-ico">${ico.coil}</span><em>04</em><b>Veel windingen tellen op</b><span>Meer windingen en meer stroom geven een sterkere spoel: <strong>MMK = N · I</strong>.</span></div>
  <div><span class="em-mk-ico">${ico.ring}</span><em>06</em><b>De MMK duwt flux rond</b><span>In een magnetische kring speelt de MMK de rol van de <strong>spanning</strong>.</span></div>
 </div><div class="em-mk-question"><b>De vraag van dit onderdeel</b><span>Twee spoelen hebben dezelfde MMK. De ene is 5 cm lang, de andere 50 cm. Is het veld binnenin even sterk? Daarvoor heb je een tweede grootheid nodig: de <strong>magnetische veldsterkte H</strong>.</span></div></section>`;

 /* ───────── 1 · MMK: zelfde MMK, ander recept ───────── */
 function recipeSvg(){
  const coil=(cx,n,I,lab)=>{const L=200,RY=46,RX=7,xl=cx-L/2;let back='',front='',ch='';
   for(let k=0;k<n;k++){const x=xl+(k+.5)*L/n;back+=`<path d="M${f(x)} ${100-RY}A${RX} ${RY} 0 0 0 ${f(x)} ${100+RY}" fill="none" stroke="#b98a68" stroke-width="${2+I}" opacity=".55"/>`;front+=`<path d="M${f(x)} ${100-RY}A${RX} ${RY} 0 0 1 ${f(x)} ${100+RY}" fill="none" stroke="${CU}" stroke-width="${2+I*1.6}" stroke-linecap="round"/>`;ch+=head(x+RX,100,90,'#e8891c',.55+I*.12)}
   const x0=xl+.5*L/n,x1=xl+(n-.5)*L/n;
   const leads=`<path d="M${f(x0)} ${100-RY}V24H${f(x0-34)}M${f(x1)} ${100-RY}V24H${f(x1+34)}" fill="none" stroke="${CU}" stroke-width="${2+I*1.6}" stroke-linejoin="round"/>`;
   return `<rect x="${xl-8}" y="${100-RY+6}" width="${L+16}" height="${2*RY-12}" rx="8" fill="#e9efe6" stroke="none"/>${back}${front}${ch}${leads}${T(cx,150+16,lab,'#1d3a2a',15,800)}`};
  const tagA=`${T(190,188,'N = 4 windingen   ·   I = 3 A','#6b3f17',13,700)}`,tagB=`${T(570,188,'N = 12 windingen   ·   I = 1 A','#6b3f17',13,700)}`;
  const res=(cx)=>`<rect x="${cx-62}" y="200" width="124" height="34" rx="17" fill="#1f8a5b" stroke="none"/>${T(cx,222,'MMK = 12 Aw','#fff',14,800)}`;
  return `<svg class="em-barcmp-svg" viewBox="0 0 760 250" role="img" aria-label="Twee spoelen met dezelfde MMK. Links 4 windingen met een dikke stroom van 3 ampère, rechts 12 windingen met een dunne stroom van 1 ampère. Beide geven 12 ampèrewinding.">
  <rect width="760" height="250" rx="12" fill="#f7faf4" stroke="none"/>${coil(190,4,3,'Weinig windingen, grote stroom')}${coil(570,12,1,'Veel windingen, kleine stroom')}${tagA}${tagB}${res(190)}${res(570)}${T(380,110,'=','#1f8a5b',40,800)}</svg>`;
 }
 const mmkHtml=()=>`<section class="panel em-mk-mmk"><span class="em-visual-label">STAP 2 · DE MAGNETOMOTORISCHE KRACHT</span><h3>MMK: de totale “duw” van de spoel</h3><p class="mg-text">Elke winding waar stroom door loopt, levert een stukje magnetiserende werking. De spoel telt al die bijdragen op. Het maakt daarbij niet uit <b>hoe</b> je aan het totaal komt: weinig windingen met veel stroom of veel windingen met weinig stroom.</p>${recipeSvg()}<div class="em-mk-qty"><div class="em-mk-formula"><span>Formule</span><b>MMK = N · I</b></div><dl><dt>MMK</dt><dd>magnetomotorische kracht, ook F<sub>m</sub> · eenheid <b>ampèrewinding (Aw)</b></dd><dt>N</dt><dd>aantal windingen (geen eenheid)</dd><dt>I</dt><dd>stroom door de draad in <b>ampère (A)</b></dd></dl></div><p class="em-mk-warn"><b>Let op:</b> ondanks de naam is de MMK <b>geen kracht in newton</b>. Het is de magnetiserende bekrachtiging, zoals de spanning U de “duw” is in een stroomkring.</p></section>`;

 /* ───────── 2 · simulatie veldsterkte H ───────── */
 const CX=360,CY=196,RY=60,RX=10,PXCM=17;
 const simHtml=()=>`<section class="panel em-hero3d em-mk-sim"><div class="em-hero3d-head"><span class="em-visual-label">STAP 3 · SIMULATIE · DE VELDSTERKTE H</span><h3>Hoe sterk is het veld binnen in de spoel?</h3><p>De MMK zegt hoeveel “duw” de spoel in totaal levert. Maar die duw wordt <b>verdeeld over de lengte ℓ</b> van de veldlijn binnenin. Hoe meer MMK per meter, hoe dichter de veldlijnen. Verander N, I en ℓ en kijk naar de <b>dichtheid van de groene lijnen</b>.</p></div>
 <svg class="em-hero3d-svg" id="mkSvg" viewBox="0 0 720 390" role="img" aria-label="Simulatie van een lange spoel in zijaanzicht. Het aantal windingen, de stroom en de lengte van de spoel zijn instelbaar. Binnenin lopen groene veldlijnen; hoe groter de veldsterkte H, hoe dichter de lijnen."><defs><radialGradient id="mkBg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="390" fill="url(#mkBg)" stroke="none"/><g id="mkBack"></g><g id="mkField"></g><g id="mkFront"></g><g id="mkAnim"></g><g id="mkLab"></g></svg>
 <div class="l3d-controls em-mk-controls">
  <div><label for="mkN"><span>Aantal windingen N</span><output id="mkNOut">300</output></label><input type="range" id="mkN" min="100" max="600" step="50" value="300"></div>
  <div><label for="mkI"><span>Stroom I</span><output id="mkIOut">1,0 A</output></label><input type="range" id="mkI" min="0" max="2" step="0.1" value="1"></div>
  <div><label for="mkL"><span>Lengte van de spoel ℓ</span><output id="mkLOut">12 cm</output></label><input type="range" id="mkL" min="6" max="30" step="1" value="12"></div>
  <div class="l3d-btns" role="group" aria-label="Snelle proefjes"><button type="button" data-mk="N">N × 2</button><button type="button" data-mk="I">I × 2</button><button type="button" data-mk="L">ℓ × 2 (uitrekken)</button><button type="button" data-mk="R">Herstel</button></div>
 </div>
 <div class="em-mk-read"><div><span>MMK = N · I</span><b id="mkMMK">300 Aw</b><i>totale duw van de spoel</i></div><div><span>ℓ in meter</span><b id="mkLm">0,12 m</b><i>lengte van de veldlijn binnenin</i></div><div class="is-h"><span>H = N · I / ℓ</span><b id="mkH">2 500 A/m</b><i id="mkPerCm">25 Aw per cm spoel</i><em class="em-mk-hbar"><u id="mkHBar"></u></em></div></div>
 <p id="mkInfo" class="em-mk-info" aria-live="polite"></p>
 <div class="em-hero3d-legend"><div class="h3d-i"><b>N en I → MMK</b><span>Meer windingen of meer stroom: de MMK stijgt en de veldlijnen worden <strong>dichter</strong>.</span></div><div class="h3d-b"><b>ℓ verdeelt de MMK</b><span>Rek je dezelfde spoel uit, dan blijft de MMK gelijk, maar <strong>per meter</strong> is er minder: H daalt.</span></div><div class="h3d-r"><b>Waarom H?</b><span>H is wat het ijzer in 05 en 06 “voelt”: het bepaalt hoe sterk een kern gemagnetiseerd wordt.</span></div></div></section>`;

 /* ───────── 3 · wat is ℓ? spoel en ringkern ───────── */
 function lenSvg(){
  let s=`<rect width="760" height="260" rx="12" fill="#f7faf4" stroke="none"/>`;
  /* lange spoel */
  const xl=70,xr=330,cy=112,ry=40;
  s+=`<rect x="${xl-6}" y="${cy-ry+6}" width="${xr-xl+12}" height="${2*ry-12}" rx="8" fill="#e9efe6" stroke="none"/>`;
  for(let k=0;k<11;k++){const x=xl+(k+.5)*(xr-xl)/11;s+=`<path d="M${f(x)} ${cy-ry}A6 ${ry} 0 0 1 ${f(x)} ${cy+ry}" fill="none" stroke="${CU}" stroke-width="3.2" stroke-linecap="round"/>`}
  s+=`<path d="M${xl-20} ${cy}H${xr+22}" stroke="#1f8a5b" stroke-width="2.6"/>${head(xr+24,cy,0,'#1f8a5b',1.1)}`;
  s+=`<path d="M${xl} ${cy+ry+18}H${xr}M${xl} ${cy+ry+10}V${cy+ry+26}M${xr} ${cy+ry+10}V${cy+ry+26}" stroke="#b5652a" stroke-width="2"/>${head(xl+6,cy+ry+18,180,'#b5652a',.9)}${head(xr-6,cy+ry+18,0,'#b5652a',.9)}`;
  s+=T((xl+xr)/2,cy+ry+42,'ℓ = lengte van de spoel','#b5652a',13.5,800);
  s+=T((xl+xr)/2,32,'Lange spoel','#1d3a2a',16,800)+T((xl+xr)/2,232,'Meet ℓ langs de as, niet de draadlengte.','#5b7563',12,500);
  /* ringkern */
  const cx=560,cyR=124,rm=62,w=26;
  s+=`<circle cx="${cx}" cy="${cyR}" r="${rm}" fill="none" stroke="#a9b1b6" stroke-width="${w}"/>`;
  for(let k=0;k<12;k++){const a=(150+k*7)*Math.PI/180;s+=`<path d="M${f(cx+(rm-w/2-4)*Math.cos(a))} ${f(cyR+(rm-w/2-4)*Math.sin(a))}L${f(cx+(rm+w/2+4)*Math.cos(a))} ${f(cyR+(rm+w/2+4)*Math.sin(a))}" stroke="${CU}" stroke-width="3" stroke-linecap="round"/>`}
  s+=`<circle cx="${cx}" cy="${cyR}" r="${rm}" fill="none" stroke="#1f8a5b" stroke-width="2.4" stroke-dasharray="7 5"/>`;
  [-60,30,120].forEach(d=>{const a=d*Math.PI/180;s+=head(cx+rm*Math.cos(a),cyR+rm*Math.sin(a),d+90,'#1f8a5b',1)});
  s+=`<path d="M${cx-rm} ${cyR}H${cx+rm}" stroke="#b5652a" stroke-width="1.6" stroke-dasharray="3 3"/>${T(cx+30,cyR-6,'d','#b5652a',15,800,'middle',SERIF)}`;
  s+=T(cx,cyR+24,'ℓ = π · d','#b5652a',14,800);
  s+=T(cx,32,'Ringkern (uit 06)','#1d3a2a',16,800)+T(cx,232,'ℓ = gemiddelde veldlijn (stippellijn) · d = gemiddelde diameter','#5b7563',12,500);
  return `<svg class="em-barcmp-svg" viewBox="0 0 760 260" role="img" aria-label="Wat is l? Links een lange spoel: l is de lengte van de spoel langs de as. Rechts een ringkern: l is de gemiddelde lengte van de veldlijn, pi maal de gemiddelde diameter.">${s}</svg>`;
 }
 const lenHtml=()=>`<section class="panel em-mk-len"><span class="em-visual-label">STAP 4 · WAT IS ℓ PRECIES?</span><h3>ℓ is de lengte van de veldlijn waarover de MMK verdeeld wordt</h3>${lenSvg()}<table class="em-kr-table em-mk-table"><thead><tr><th>Grootheid</th><th>Formule</th><th>Eenheid</th><th>Wat zegt het?</th></tr></thead><tbody><tr><td><b>Magnetomotorische kracht</b> MMK</td><td><b>MMK = N · I</b></td><td>ampèrewinding (Aw)</td><td>de <b>totale</b> duw van de spoel, zoals de spanning U in een stroomkring</td></tr><tr><td><b>Magnetische veldsterkte</b> H</td><td><b>H = N · I / ℓ</b> = MMK / ℓ</td><td>ampère per meter (A/m)</td><td>hoeveel van die duw er <b>per meter veldlijn</b> beschikbaar is</td></tr></tbody></table><div class="mg-note"><strong>Wanneer klopt H = N · I / ℓ?</strong>Binnen in een <b>lange, gelijkmatig gewikkelde spoel</b> (ver van de uiteinden) en in een <b>ringkern</b>, waar de veldlijn helemaal binnen de kern blijft. Bij een kern met luchtspleet (06) is H niet overal gelijk: in de lucht is H veel groter dan in het ijzer.</div></section>`;

 /* ───────── 4 · rekenen ───────── */
 function triSvg(top,l,r,id){
  return `<svg class="em-mk-tri" viewBox="0 0 220 180" role="img" aria-label="Formuledriehoek met ${top} bovenaan, ${l} en ${r} onderaan"><path d="M110 12L206 168H14Z" fill="#f1f7ed" stroke="#1f8a5b" stroke-width="2.4" stroke-linejoin="round"/><path d="M52 104H168M110 104V168" stroke="#1f8a5b" stroke-width="2"/>${T(110,84,top,'#1d3a2a',20,800)}${T(74,148,l,'#1d3a2a',20,800)}${T(146,148,r,'#1d3a2a',20,800)}${T(110,132,'·','#1f8a5b',22,800)}</svg>`;
 }
 const calcHtml=()=>`<section class="panel em-mk-calc"><span class="em-visual-label">STAP 5 · REKENEN</span><h3>Zo pak je een berekening aan</h3>
 <div class="em-mk-tris"><figure>${triSvg('MMK','N','I')}<figcaption><b>MMK = N · I</b><span>N = MMK / I<br>I = MMK / N</span></figcaption></figure><figure>${triSvg('MMK','H','ℓ')}<figcaption><b>H = MMK / ℓ</b><span>MMK = H · ℓ<br>ℓ = MMK / H</span></figcaption></figure><div class="em-mk-howto"><b>Dek af wat je zoekt</b><span>Staan de andere twee naast elkaar, dan vermenigvuldig je. Staat er één boven de andere, dan deel je.</span></div></div>
 <ol class="em-mk-steps"><li><b>Gegeven</b><span>Schrijf alle waarden op met hun eenheid.</span></li><li><b>Omzetten</b><span>Stroom naar <b>A</b>, lengte naar <b>m</b>.</span></li><li><b>Formule</b><span>Kies de formule en vorm ze om als dat nodig is.</span></li><li><b>Uitkomst</b><span>Reken uit en zet de juiste eenheid erbij.</span></li></ol>
 <div class="em-mk-conv"><span>Omzetten</span><div><b>250 mA</b> = 0,250 A</div><div><b>500 μA</b> = 0,0005 A</div><div><b>10 cm</b> = 0,10 m</div><div><b>100 mm</b> = 0,100 m</div></div>
 <div class="em-mk-example"><span class="em-visual-label">UITGEWERKT VOORBEELD</span><p><b>Opgave:</b> een spoel van 10 cm lang heeft 400 windingen. Er loopt 250 mA door. Bereken de MMK en de veldsterkte H.</p><div class="em-mk-ex-grid"><div><em>1 · Gegeven</em>N = 400<br>I = 250 mA<br>ℓ = 10 cm</div><div><em>2 · Omzetten</em>I = 0,250 A<br>ℓ = 0,10 m</div><div><em>3 · Formules</em>MMK = N · I<br>H = MMK / ℓ</div><div><em>4 · Uitkomst</em>MMK = 400 · 0,250 = <b>100 Aw</b><br>H = 100 / 0,10 = <b>1 000 A/m</b></div></div></div></section>`;

 /* ───────── 5 · controlevragen ───────── */
 const QS=[
  {q:'Je verdubbelt het aantal windingen. De stroom en de lengte blijven gelijk. Wat gebeurt er met H?',a:['H verdubbelt','H blijft gelijk','H halveert'],ok:0,why:'H = N · I / ℓ. N staat boven de breukstreep: 2 × N geeft 2 × H.'},
  {q:'Je rekt dezelfde spoel uit tot de dubbele lengte. N en I blijven gelijk. Wat klopt?',a:['MMK en H verdubbelen','MMK blijft gelijk, H halveert','MMK halveert, H blijft gelijk'],ok:1,why:'De MMK = N · I verandert niet. Die wordt nu over een dubbele lengte verdeeld, dus H halveert.'},
  {q:'Spoel A: 100 windingen en 4 A. Spoel B: 400 windingen en 1 A. Welke spoel heeft de grootste MMK?',a:['Spoel A','Spoel B','Ze zijn gelijk'],ok:2,why:'A: 100 · 4 = 400 Aw. B: 400 · 1 = 400 Aw. Zelfde MMK, ander recept.'},
  {q:'Een spoel heeft een MMK van 60 Aw en is 20 cm lang. Hoe groot is H?',a:['3 A/m','300 A/m','1 200 A/m'],ok:1,why:'Eerst omzetten: 20 cm = 0,20 m. H = 60 / 0,20 = 300 A/m.'}
 ];
 const quizHtml=()=>`<section class="panel em-mk-quiz"><span class="em-visual-label">STAP 6 · CONTROLEER JEZELF</span><h3>Begrijp je het verschil tussen MMK en H?</h3>${QS.map((q,i)=>`<article class="em-prompt"><h4>${i+1} · ${q.q}</h4><div class="em-controls">${q.a.map((a,j)=>`<button type="button" data-mk-q="${i}" data-mk-a="${j}" aria-pressed="false">${a}</button>`).join('')}</div><div class="em-question-feedback" id="mk-answer-${i}" aria-live="polite"></div></article>`).join('')}<div class="em-mk-next"><span>Klaar? In <b>08</b> reken je de zeven opgaven uit je cursus.</span><button type="button" id="mkNext">Naar 08 · Rekenen met MMK en H →</button></div></section>`;

 const navHtml=()=>`<nav class="em-steps04 em-mk-nav" aria-label="Opbouw van dit onderdeel"><span>Zo is dit onderdeel opgebouwd</span><div>${['1 · Wat weet je al?','2 · MMK','3 · Simulatie H','4 · Wat is ℓ?','5 · Rekenen','6 · Controleer'].map((t,i)=>`<button type="button" data-mk-step="${i}">${t}</button>`).join('')}</div></nav>`;
 const ELL_S=`<tspan font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700">l</tspan>`;
 const fixEll=h=>h.replace(/="[^"]*"/g,m=>m.replace(/ℓ/g,'l')).split(/(<svg[\s\S]*?<\/svg>)/).map(part=>part.replace(/ℓ/g,part.startsWith('<svg')?ELL_S:'<i class="em-ell">l</i>')).join('');
 window.emMmkHtml=()=>fixEll(recapHtml().replace('</section>',navHtml()+'</section>')+mmkHtml()+simHtml()+lenHtml()+calcHtml()+quizHtml());

 /* ───────── init ───────── */
 let raf=0;
 window.initEMMmk=()=>{
  cancelAnimationFrame(raf);
  const g=id=>document.getElementById(id),svgEl=g('mkSvg');
  /* navigatie */
  const tg=['.em-mk-recap','.em-mk-mmk','.em-mk-sim','.em-mk-len','.em-mk-calc','.em-mk-quiz'];
  document.querySelectorAll('[data-mk-step]').forEach(b=>b.onclick=()=>{const el=document.querySelector(tg[+b.dataset.mkStep]);if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'start'})});
  const nx=g('mkNext');if(nx)nx.onclick=()=>{if(typeof window.go==='function')window.go(7);else{const b=document.querySelector('[data-chapter="7"]');if(b)b.click()}};
  /* quiz */
  document.querySelectorAll('[data-mk-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mkQ,j=+b.dataset.mkA,q=QS[i],art=b.closest('.em-prompt'),fb=g('mk-answer-'+i),good=j===q.ok;art.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('is-right',x===b&&good)});fb.innerHTML=good?`<b>✓ Juist!</b> ${q.why}`:'<b>Nog niet helemaal.</b> Kijk goed of de grootheid boven of onder de breukstreep staat.';fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good)});
  if(!svgEl)return;
  const rN=g('mkN'),rI=g('mkI'),rL=g('mkL'),info=g('mkInfo');
  let N=300,I=1,Lc=12,msg='',t0=null;
  const H=()=>N*I/(Lc/100),MMK=()=>N*I;
  const lines=()=>{if(I<=0)return 0;const h=H();return Math.max(1,Math.min(11,Math.round(1+10*Math.log(h/150)/Math.log(20000/150))))};
  function build(){
   const L=Lc*PXCM,xl=CX-L/2,xr=CX+L/2,n=Math.round(N/50);
   let back=`<rect x="${f(xl-6)}" y="${CY-RY+5}" width="${f(L+12)}" height="${2*RY-10}" rx="8" fill="#ffffff" fill-opacity=".05" stroke="none"/>`,front='';
   const w=n>9&&L<160?2.2:3.2;
   for(let k=0;k<n;k++){const x=xl+(k+.5)*L/n;back+=`<path d="M${f(x)} ${CY-RY}A${RX} ${RY} 0 0 0 ${f(x)} ${CY+RY}" fill="none" stroke="${CU_D}" stroke-width="${w}" opacity=".8"/>`;front+=`<path d="M${f(x)} ${CY-RY}A${RX} ${RY} 0 0 1 ${f(x)} ${CY+RY}" fill="none" stroke="${CU}" stroke-width="${w}" stroke-linecap="round"/><path d="M${f(x)} ${CY-RY}A${RX} ${RY} 0 0 1 ${f(x)} ${CY+RY}" fill="none" stroke="#ffd09a" stroke-width="1" opacity=".55"/>`}
   const x0=xl+.5*L/n,x1=xl+(n-.5)*L/n,yl=CY-RY-30;
   front+=`<path d="M${f(x0)} ${CY-RY}V${yl+10}M${f(x1)} ${CY-RY}V${yl+10}" fill="none" stroke="${CU}" stroke-width="3.2" stroke-linejoin="round"/>`;
   front+=`<circle cx="${f(x0)}" cy="${yl}" r="10" fill="#d8573f" stroke="none"/>${T(x0,yl+5,'+','#fff',15,800)}<circle cx="${f(x1)}" cy="${yl}" r="10" fill="#33424a" stroke="#9fb3bd" stroke-width="1.2"/>${T(x1,yl+5,'−','#fff',15,800)}`;
   g('mkBack').innerHTML=back;g('mkFront').innerHTML=front;
   /* veldlijnen */
   const nl=lines();let F='';const offs=[];
   for(let j=0;j<nl;j++)offs.push(nl===1?0:-(RY-14)+j*(2*(RY-14))/(nl-1));
   offs.forEach((o,j)=>{const y=CY+o;F+=`<path d="M${f(xl-26)} ${f(y)}H${f(xr+26)}" stroke="${FIELD}" stroke-width="2" opacity=".85"/>`;
    if(nl>1&&(j===0||j===nl-1)){const top=o<0,yT=top?CY-RY-84:CY+RY+96,ex=Math.min(92,Math.max(60,L*.25));F+=`<path d="M${f(xr+26)} ${f(y)}C${f(xr+26+ex)} ${f(y)} ${f(xr+ex*.6)} ${yT} ${CX} ${yT}C${f(xl-ex*.6)} ${yT} ${f(xl-26-ex)} ${f(y)} ${f(xl-26)} ${f(y)}" fill="none" stroke="${FIELD}" stroke-width="1.6" opacity=".38"/>`}});
   if(nl===1){const yT=CY-RY-84,ex=70;F+=`<path d="M${f(xr+26)} ${CY}C${f(xr+26+ex)} ${CY} ${f(xr+ex*.6)} ${yT} ${CX} ${yT}C${f(xl-ex*.6)} ${yT} ${f(xl-26-ex)} ${CY} ${f(xl-26)} ${CY}" fill="none" stroke="${FIELD}" stroke-width="1.6" opacity=".38"/>`}
   g('mkField').innerHTML=F;
   /* labels */
   let Lb='';
   const yr=CY+RY+22;
   Lb+=`<path d="M${f(xl)} ${yr}H${f(xr)}M${f(xl)} ${yr-8}V${yr+8}M${f(xr)} ${yr-8}V${yr+8}" stroke="#ffd6a3" stroke-width="1.5"/>${head(xl+6,yr,180,'#ffd6a3',.8)}${head(xr-6,yr,0,'#ffd6a3',.8)}`;
   Lb+=`<rect x="${CX-52}" y="${yr+8}" width="104" height="22" rx="11" fill="#0f1d17" fill-opacity=".9" stroke="none"/>${T(CX,yr+24,`${ELL_S} = ${Lc} cm`,'#ffd6a3',13.5,800)}`;
   if(nl>0){Lb+=`<g>${T(xr+36,CY+6,'N','#ffc2b5',17,800,'start')}${T(xl-36,CY+6,'Z','#b9d8f5',17,800,'end')}</g>`}
      g('mkLab').innerHTML=Lb;
   return {xl,xr,nl,offs};
  }
  let geo=build();
  function ui(){
   rN.value=N;rI.value=I;rL.value=Lc;
   g('mkNOut').textContent=N;g('mkIOut').textContent=num(I,1)+' A';g('mkLOut').textContent=Lc+' cm';
   g('mkMMK').textContent=num(MMK())+' Aw';g('mkLm').textContent=num(Lc/100,2)+' m';g('mkH').textContent=num(H())+' A/m';
   g('mkPerCm').textContent=I>0?smart(MMK()/Lc)+' Aw per cm spoel':'geen stroom: H = 0';
   g('mkHBar').style.width=(I>0?Math.max(3,Math.min(100,100*Math.log(H()/150)/Math.log(20000/150))):0)+'%';
   info.innerHTML=msg||(I===0?'<b>Geen stroom.</b> Zonder stroom is de MMK nul en dus ook H. Er zijn geen veldlijnen.':`<b>H = ${N} · ${num(I,1)} / ${num(Lc/100,2)} = ${num(H())} A/m.</b> Probeer de knoppen: welke verandering laat H stijgen, welke laat H dalen?`);
   geo=build();
  }
  const cmp=(oM,oH,what)=>{const rM=MMK()/oM,rH=H()/oH,r=x=>Math.abs(x-1)<.01?'blijft gelijk':x>1?`× ${smart(x)}`:`÷ ${smart(1/x)}`;return `<b>${what}</b> MMK: ${num(oM)} → ${num(MMK())} Aw (${r(rM)}). H: ${num(oH)} → ${num(H())} A/m (${r(rH)}).`};
  const user=()=>{msg='';ui()};
  rN.oninput=e=>{N=+e.target.value;user()};rI.oninput=e=>{I=+e.target.value;user()};rL.oninput=e=>{Lc=+e.target.value;user()};
  document.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const k=b.dataset.mk;if(k==='R'){N=300;I=1;Lc=12;msg='';ui();return}
   if(I===0)I=1;
   if(k==='N'&&N*2>600)N=Math.max(100,Math.round(N/2/50)*50);
   if(k==='I'&&I*2>2)I=Math.max(.1,Math.round(I*5)/10);
   if(k==='L'&&Lc*2>30)Lc=Math.max(6,Math.round(Lc/2));
   const oM=MMK(),oH=H();
   if(k==='N'){N=Math.min(600,N*2);msg=cmp(oM,oH,'Dubbel zoveel windingen.')+' Meer windingen op dezelfde lengte: dichtere veldlijnen.'}
   if(k==='I'){I=Math.min(2,Math.round(I*20)/10);msg=cmp(oM,oH,'Dubbele stroom.')+' Elke winding duwt nu twee keer zo hard.'}
   if(k==='L'){Lc=Math.min(30,Lc*2);msg=cmp(oM,oH,'Dezelfde spoel uitgerekt tot de dubbele lengte.')+' Dezelfde MMK over een dubbele lengte: H halveert en de lijnen staan verder uit elkaar.'}
   ui()});
  ui();
  function frame(t){
   if(!svgEl.isConnected){cancelAnimationFrame(raf);return}
   if(t0===null)t0=t;const s=(t-t0)/1000;
   let A='';if(geo.nl>0&&I>0){const L=geo.xr-geo.xl+52,step=56,ph=(s*(18+28*I))%step;geo.offs.forEach((o,j)=>{for(let x=geo.xl-26+ph+(j%2)*step/2;x<geo.xr+26;x+=step)A+=head(x,CY+o,0,FIELD_A,.75)})}
   /* stroompijltjes op voorkant windingen (naar beneden: N rechts) */
   if(I>0){const n=Math.round(N/50),L=geo.xr-geo.xl,ph=(s*(.6+.5*I))%1;for(let k=0;k<n;k+=Math.max(1,Math.round(n/6))){const x=geo.xl+(k+.5)*L/n,a=Math.PI*(ph-.5)*.9,px=x+RX*Math.cos(a),py=CY+RY*Math.sin(a);A+=head(px,py,90-ph*20,SOL_I,.6)}}
   g('mkAnim').innerHTML=A;
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
})();
