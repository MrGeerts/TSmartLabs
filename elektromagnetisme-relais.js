/* TSmartLabs · M13 – 10 Het relais: stap-voor-stap simulatie (stuurkring + vermogenkring), begrippen en controlevragen. */
'use strict';
(()=>{
 const FIELD='#8dffc0',CU='#c97a3f',WIRE='#d39a62',HL='#ffb347',ON='#ffcf8f';
 const f=n=>Math.round(n*10)/10;
 const T=(x,y,t,c,sz=12,w=700,anc='middle',extra='')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anc}" fill="${c}" font-size="${sz}" font-weight="${w}" stroke="none"${extra}>${t}</text>`;
 const pd=pts=>pts.map((p,i)=>(i?'L':'M')+f(p[0])+' '+f(p[1])).join('');
 const wire=(pts,on)=>`<path d="${pd(pts)}" fill="none" stroke="${on?ON:WIRE}" stroke-width="${on?3.4:2.6}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const tag=(x,y,t,anc='start')=>T(x,y,t,'#c9d3cc',11.5,700,anc);
 const term=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="#0d1a14" stroke="#e9f6e4" stroke-width="1.8"/>`;
 const ring=(x,y,r,ph)=>`<circle cx="${x}" cy="${y}" r="${f(r+3*Math.sin(ph*6))}" fill="none" stroke="${HL}" stroke-width="2.4" stroke-dasharray="6 5" opacity="${f(.65+.35*Math.sin(ph*6))}"/>`;
 const dotsOn=(pts,ph,dir=1)=>{let L=0;const seg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);L+=l}const gap=34,cnt=Math.floor(L/gap);let s='';for(let k=0;k<cnt;k++){let d=((k*gap+ph*dir)%L+L)%L,i=0;while(d>seg[i]&&i<seg.length-1){d-=seg[i];i++}const a=pts[i],b=pts[i+1],u=Math.min(1,d/seg[i]);s+=`<circle cx="${f(a[0]+(b[0]-a[0])*u)}" cy="${f(a[1]+(b[1]-a[1])*u)}" r="3.6" fill="#ffe1a8" stroke="none"/>`}return s};

 /* ───────── geometrie ───────── */
 const HINGE=[176,294],LIFT=22,ALEN=129;           /* anker draait rond HINGE, vrij uiteinde (x 305) komt 22 px omhoog in rust */
 const ROD=296,PIV=[175,128],TIPX=320,TIP0=116,TIPD=25;
 const anchorY=(x,p)=>HINGE[1]-(x-HINGE[0])/ALEN*LIFT*(1-p);   /* middellijn van het anker */
 const tipY=p=>TIP0+TIPD*p;
 const bladeY=(x,p)=>PIV[1]+(tipY(p)-PIV[1])*(x-PIV[0])/(TIPX-PIV[0]);
 const NC_Y=106,NO_Y=153,LAMP_X=432;

 function coilV(cx,rx,y0,y1,n,front){let s='';for(let k=0;k<n;k++){const y=y0+(k+.5)*(y1-y0)/n;s+=front?`<path d="M${f(cx-rx)} ${f(y-3)}Q${f(cx)} ${f(y+6)} ${f(cx+rx)} ${f(y+3)}" fill="none" stroke="${CU}" stroke-width="4.2" stroke-linecap="round"/><path d="M${f(cx-rx)} ${f(y-3)}Q${f(cx)} ${f(y+6)} ${f(cx+rx)} ${f(y+3)}" fill="none" stroke="#ffd09a" stroke-width="1" opacity=".6"/>`:`<path d="M${f(cx-rx)} ${f(y-3)}Q${f(cx)} ${f(y-9)} ${f(cx+rx)} ${f(y+3)}" fill="none" stroke="#7c4a26" stroke-width="3.4"/>`}return s}
 function buttonSvg(x0,x1,y,pressed,on){
  const lift=pressed?0:-13,c=on?ON:WIRE,m=(x0+x1)/2;
  let o=`<circle cx="${x0}" cy="${y}" r="3.5" fill="${c}" stroke="none"/><circle cx="${x1}" cy="${y}" r="3.5" fill="${c}" stroke="none"/><path d="M${x0-4} ${y+lift-3}H${x1+4}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><path d="M${m} ${y+lift-4}V${y+lift-16}" stroke="#c9d3cc" stroke-width="2"/><rect x="${m-11}" y="${y+lift-22}" width="22" height="7" rx="3" fill="#2f8a4f" stroke="none"/>`;
  if(pressed)o+=`<path d="M${m+22} ${y-36}L${m+10} ${y-24}M${m+10} ${y-24}l1 -8M${m+10} ${y-24}l8 -1" stroke="${HL}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${T(m+26,y-30,'druk','#ffd6a3',10.5,800,'start')}`;
  return o;
 }
 function lamp(x,y,on,col,glow){
  let s='';
  if(on)s+=`<circle cx="${x}" cy="${y}" r="27" fill="${glow}" fill-opacity=".28" stroke="none"/><circle cx="${x}" cy="${y}" r="19" fill="${glow}" fill-opacity=".35" stroke="none"/>`;
  s+=`<circle cx="${x}" cy="${y}" r="13" fill="${on?col:'#14241c'}" stroke="${on?'#fff':'#9fb8a6'}" stroke-width="2"/><path d="M${x-9} ${y-9}L${x+9} ${y+9}M${x+9} ${y-9}L${x-9} ${y+9}" stroke="${on?'#3a1a10':'#9fb8a6'}" stroke-width="2"/>`;
  return s;
 }

 function staticSvg(){
  let s='';
  /* scheiding stuurkring / vermogenkring */
  s+=`<path d="M20 228H482" stroke="#c9d3cc" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="14 5 3 5"/>`;
  s+=T(24,60,'vermogenkring (b)','#ffd6a3',12.5,800,'start')+T(24,76,'230 V ~ · grote stroom','#9fb8a6',10.5,600,'start');
  s+=T(24,252,'stuurkring (a)','#b6ffd6',12.5,800,'start')+T(24,268,'24 V = · kleine stroom','#9fb8a6',10.5,600,'start');
  /* relaisbehuizing */
  s+=`<rect x="140" y="88" width="220" height="324" rx="12" fill="#a9cdf2" fill-opacity=".06" stroke="#a9cdf2" stroke-opacity=".4" stroke-width="1.4"/>`+T(150,104,'relais K1','#a9cdf2',11,800,'start');
  /* juk + kern */
  s+=`<path d="M168 298H184V390H285V402H168Z" fill="#8e9aa3" stroke="#5d6870" stroke-width="1.2"/>`;
  s+=`<rect x="255" y="300" width="30" height="92" fill="#9aa5ad" stroke="#5d6870" stroke-width="1.2"/>`;
  /* veerhouder */
  s+=`<rect x="146" y="345" width="22" height="6" rx="2" fill="#5d6870" stroke="none"/>`;
  /* vaste contacten NC en NO */
  s+=`<path d="M318 ${NC_Y}H360M318 ${NO_Y}H360" stroke="#c9b06a" stroke-width="4" stroke-linecap="round"/><circle cx="${TIPX}" cy="${NC_Y+3}" r="3.6" fill="#f1d27a" stroke="none"/><circle cx="${TIPX}" cy="${NO_Y-4}" r="3.6" fill="#f1d27a" stroke="none"/>`;
  /* klemmen */
  s+=term(140,128)+term(360,NC_Y)+term(360,NO_Y)+term(360,322)+term(360,378);
  s+=T(132,118,'C (11)','#e9f6e4',11,800,'end')+T(354,NC_Y-9,'NC (12)','#e9f6e4',11,800,'end')+T(354,NO_Y+19,'NO (14)','#e9f6e4',11,800,'end');
  s+=T(368,318,'A1','#e9f6e4',11,800,'start')+T(368,394,'A2','#e9f6e4',11,800,'start');
  /* bronnen */
  s+=`<circle cx="60" cy="170" r="18" fill="#0d1a14" stroke="#e9f6e4" stroke-width="2.4"/><path d="M48 170c4 -10 8 -10 12 0s8 10 12 0" fill="none" stroke="#e9f6e4" stroke-width="2.2"/>${tag(84,166,'230 V ~')}`;
  s+=`<path d="M451 333H479" stroke="#e9f6e4" stroke-width="3"/><path d="M458 343H472" stroke="#e9f6e4" stroke-width="5"/>${T(482,330,'+','#ffc2b5',12,800,'start')}${T(482,352,'−','#b9d8f5',12,800,'start')}${tag(448,368,'24 V =','end')}`;
  /* labels mechaniek */
  s+=tag(214,334,'spoel','middle')+tag(214,350,'+ kern','middle')+tag(160,382,'juk','end')+tag(134,300,'anker','end')+tag(140,334,'veer','end')+tag(304,252,'duwstang (isolerend)')+tag(LAMP_X,NC_Y-24,'H1 · rood','middle')+tag(LAMP_X,NO_Y+33,'H2 · groen','middle')+tag(415,462,'S1','middle');
  return s;
 }

 const STEPS=[
  {s:{pr:0,i:0,m:0,p:0},hl:[322,128,32],h:'Rust',t:'S1 is open: in de stuurkring loopt <b>geen stroom</b>. De veer houdt het anker omhoog, dus ook de duwstang en het beweegbare contact <b>C</b>. C ligt tegen <b>NC</b>: het NC-contact is <b>gesloten</b> en de rode lamp H1 brandt. NO is open, dus H2 is uit. In een schema teken je een relais altijd in deze <b>rusttoestand</b>.'},
  {s:{pr:1,i:1,m:0,p:0},hl:[415,436,26],h:'Je drukt op S1',t:'De stuurkring is gesloten. Volg de bolletjes: een kleine stroom loopt van <b>+</b> naar klem <b>A1</b>, door de <b>spoel</b>, naar klem <b>A2</b> en via S1 terug naar <b>−</b>. Kijk naar de contacten: die staan nog in rust.'},
  {s:{pr:1,i:1,m:1,p:0},hl:[270,300,26],h:'De kern wordt een magneet',t:'De stroom door de spoel maakt van de kern een <b>elektromagneet</b> (05). Het veld loopt door kern, anker en juk: een <b>magnetische kring</b> met een kleine luchtspleet (06). De kern trekt het weekijzeren anker aan.'},
  {s:{pr:1,i:1,m:1,p:1},hl:[322,128,32],h:'Het relais schakelt',t:'Het anker valt op de kern en trekt de duwstang mee naar beneden. C komt los van NC: <b>NC gaat open</b> en H1 dooft. Daarna drukt C tegen NO: <b>NO sluit</b> en H2 brandt. Tussen de twee kringen is er <b>geen elektrische verbinding</b>, alleen de duwstang beweegt.'},
  {s:{pr:0,i:0,m:0,p:0},hl:[156,326,24],h:'Je laat S1 los',t:'De spoelstroom valt weg en de kern is geen magneet meer. De <b>veer</b> trekt het anker terug omhoog. Alle contacten keren terug naar rust: <b>NC opnieuw dicht</b>, <b>NO opnieuw open</b>.'},
  {s:{pr:1,i:1,m:1,p:1},hl:[300,228,30],h:'Besluit',t:'Met een <b>kleine stroom</b> in de stuurkring (24 V =) schakel je een <b>grote stroom</b> in de vermogenkring (230 V ~). De kringen zijn <b>galvanisch gescheiden</b>. NO heet ook <b>maakcontact</b>, NC <b>verbreekcontact</b>. Bij een wisselcontact: <b>11</b> = C, <b>12</b> = NC, <b>14</b> = NO.'}
 ];
 const CHIPS=['0 · Rust','1 · S1 in','2 · Magneet','3 · Schakelen','4 · S1 los','5 · Besluit'];
 const MARK=[null,.14,.18,.36,.7,.4];

 const QS=[
  {q:'De spoel van het relais wordt bekrachtigd. Wat gebeurt er met het NC-contact?',a:['Het gaat open','Het sluit','Er verandert niets'],ok:0,why:'NC is in rust gesloten. Als het anker aantrekt, duwt de duwstang C weg van NC: het contact gaat open.'},
  {q:'Waarom kan een kleine drukknop met een relais een grote last schakelen?',a:['Het relais versterkt de stroom van de drukknop','De drukknop schakelt alleen de kleine spoelstroom; de relaiscontacten schakelen de grote stroom','De drukknop staat in de vermogenkring'],ok:1,why:'S1 zit in de stuurkring en voert enkel de spoelstroom. De grote laststroom loopt alleen door de contacten C–NO of C–NC.'},
  {q:'Je laat S1 los. Wat brengt de contacten terug in rust?',a:['De magneet stoot het anker af','De veer','De stroom in de vermogenkring'],ok:1,why:'Zonder spoelstroom is er geen magnetische kracht meer. De veer trekt het anker terug, zodat NC sluit en NO opent.'},
  {q:'Is er een elektrische verbinding tussen stuurkring en vermogenkring?',a:['Ja, via de spoel','Ja, via klem C','Nee, alleen een mechanische verbinding via anker en duwstang'],ok:2,why:'De twee kringen zijn galvanisch gescheiden. Daarom kan je met 24 V veilig een kring van 230 V schakelen.'}
 ];

 const tableHtml=()=>`<section class="panel em-bel-cmp"><span class="em-visual-label">BEGRIPPEN OP EEN RIJ</span><h3>Wat zag je in de simulatie?</h3><table class="em-kr-table em-bel-table em-rl-table"><thead><tr><th>Begrip</th><th>Betekenis</th><th>In de simulatie</th></tr></thead><tbody>
 <tr><td><b>Stuurkring</b></td><td>de kring met de spoel: kleine spanning, kleine stroom</td><td>24 V =, S1 en spoel A1–A2</td></tr>
 <tr><td><b>Vermogenkring</b></td><td>de kring met de last: vaak netspanning, grote stroom</td><td>230 V ~, contacten en lampen H1 en H2</td></tr>
 <tr><td><b>NO · maakcontact</b></td><td>normally open: in rust open, sluit bij bekrachtiging</td><td>C–NO (11–14), groene lamp H2</td></tr>
 <tr><td><b>NC · verbreekcontact</b></td><td>normally closed: in rust gesloten, opent bij bekrachtiging</td><td>C–NC (11–12), rode lamp H1</td></tr>
 <tr><td><b>Anker en duwstang</b></td><td>brengen de beweging van de magneet over naar de contacten</td><td>het anker valt op de kern, de duwstang beweegt C</td></tr>
 <tr><td><b>Veer</b></td><td>brengt het anker terug als de spoel spanningsloos wordt</td><td>trekt het anker omhoog bij S1 los</td></tr></tbody></table></section>`;
 const quizHtml=()=>`<section class="panel em-bel-quiz"><span class="em-visual-label">CONTROLEER JEZELF</span><h3>Begrijp je hoe een relais werkt?</h3>${QS.map((q,i)=>`<article class="em-prompt"><h4>${i+1} · ${q.q}</h4><div class="em-controls">${q.a.map((a,j)=>`<button type="button" data-rl-q="${i}" data-rl-a="${j}" aria-pressed="false">${a}</button>`).join('')}</div><div class="em-question-feedback" id="rl-answer-${i}" aria-live="polite"></div></article>`).join('')}</section>`;

 window.emRelaisHtml=()=>`<section class="panel em-bel-intro"><span class="em-visual-label">TOEPASSING VAN DE ELEKTROMAGNEET</span><h3>Het relais: een spoel bedient contacten</h3><p class="mg-text">Een relais is een <b>schakelaar die je met een elektromagneet bedient</b>. Een kleine stroom door de spoel trekt een anker aan (05, 06). Dat anker verplaatst contacten in een <b>andere kring</b>. Zo schakel je met een kleine drukknop veilig een grote last.</p><div class="em-bel-how"><div><b>Werk zo</b><span>Klik de stappen één voor één door. De oranje cirkel toont waar je moet kijken. Bedien daarna S1 zelf en kijk wat er met de lampen gebeurt.</span></div><div><b>Kijk ook naar de grafieken</b><span>Rechts zie je de stroom door de spoel en de stand van de contacten NO en NC in de tijd.</span></div></div></section>
 <section class="panel em-hero3d em-bel em-rl"><div class="em-hero3d-head"><span class="em-visual-label">SIMULATIE · STAP VOOR STAP</span><h3>Het relais: wat gebeurt er allemaal?</h3><p>Onder de stippellijn zit de stuurkring met S1 en de relaisspoel, erboven de vermogenkring met twee lampen. Ontdek hoe de ene kring de andere schakelt.</p></div>
 <svg class="em-hero3d-svg" id="rlSvg" viewBox="0 0 720 470" role="img" aria-label="Simulatie van een relais: stuurkring met 24 V, drukknop S1 en spoel A1-A2 op een kern met juk en anker; vermogenkring met 230 V, wisselcontact C, NC en NO en een rode en een groene lamp. Rechts grafieken van de spoelstroom en de contacten."><defs><radialGradient id="rlBg" cx="40%" cy="45%" r="80%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="470" fill="url(#rlBg)" stroke="none"/><g id="rlWires"></g><g id="rlStatic">${staticSvg()}</g><g id="rlBack"></g><g id="rlField"></g><g id="rlFront"></g><g id="rlAnchor"></g><g id="rlLamps"></g><g id="rlDots"></g><g id="rlFx"></g><g id="rlMeter"></g></svg>
 <div class="l3d-controls em-bel-controls"><div class="em-bel-chips" role="group" aria-label="Stappen">${CHIPS.map((t,i)=>`<button type="button" data-rl-step="${i}">${t}</button>`).join('')}</div>
 <div class="em-bel-step" aria-live="polite"><b id="rlStepH"></b><span id="rlStepT"></span></div>
 <div class="l3d-btns em-bel-btns"><button type="button" id="rlPrev">◀ Vorige stap</button><button type="button" id="rlNext">Volgende stap ▶</button><button type="button" id="rlS1" aria-pressed="false">● Bedien S1 zelf (vertraagd)</button><button type="button" id="rlStop">↺ Terug naar rust</button></div></div></section>`+tableHtml()+quizHtml();

 /* ───────── simulatie ───────── */
 let rafId=0;
 window.initEMRelais=()=>{
  const g=id=>document.getElementById(id),svgEl=g('rlSvg');if(!svgEl)return;
  cancelAnimationFrame(rafId);
  let mode='step',step=0,st=Object.assign({},STEPS[0].s),sim={pr:0,i:0,p:0,pulled:false},hist=[],simT=0,lastT=null,ph=0,dotS=0,dotP=0;
  const chips=[...document.querySelectorAll('[data-rl-step]')];
  function s1Label(){const b=g('rlS1');const pressed=mode==='run'&&sim.pr;b.textContent=mode!=='run'?'● Bedien S1 zelf (vertraagd)':pressed?'○ Laat S1 los':'● Druk S1 in';b.setAttribute('aria-pressed',String(pressed))}
  function setStep(k){mode='step';step=Math.max(0,Math.min(STEPS.length-1,k));const S=STEPS[step];st=Object.assign({},S.s);g('rlStepH').innerHTML=`Stap ${step} · ${S.h}`;g('rlStepT').innerHTML=S.t;chips.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===step));b.classList.toggle('is-done',i<step)});g('rlPrev').disabled=step===0;g('rlNext').disabled=step===STEPS.length-1;s1Label()}
  function runText(){g('rlStepH').innerHTML=sim.pr?'Je bedient S1 · S1 ingedrukt':'Je bedient S1 · S1 losgelaten';g('rlStepT').innerHTML=sim.pr?'Kijk rechts: de spoelstroom stijgt <b>niet meteen</b> tot zijn maximum. Pas als de stroom groot genoeg is, valt het anker aan. Let op de volgorde: eerst gaat <b>NC open</b>, daarna sluit <b>NO</b>.':'De spoelstroom daalt. Bij een kleine stroom wint de veer: het anker valt af. Eerst gaat <b>NO open</b>, daarna sluit <b>NC</b>. Druk opnieuw op S1 om het nog eens te bekijken.'}
  function toggleS1(){if(mode!=='run'){mode='run';sim={pr:0,i:0,p:0,pulled:false};hist=[];simT=0;chips.forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('is-done')});g('rlPrev').disabled=false;g('rlNext').disabled=false}sim.pr=sim.pr?0:1;runText();s1Label()}
  chips.forEach(b=>b.onclick=()=>setStep(+b.dataset.rlStep));
  g('rlPrev').onclick=()=>setStep(mode==='step'?step-1:0);g('rlNext').onclick=()=>setStep(mode==='step'?step+1:1);
  g('rlS1').onclick=toggleS1;g('rlStop').onclick=()=>setStep(0);
  setStep(0);

  /* ideale tijdlijn voor de stapmodus: S1 in op u=.12, los op u=.6 */
  const TAU=.06;
  const ideal=u=>{let i=0;if(u>=.12&&u<.6)i=1-Math.exp(-(u-.12)/TAU);else if(u>=.6)i=(1-Math.exp(-.48/TAU))*Math.exp(-(u-.6)/TAU);const tOn=.12+TAU*Math.log(1/.3),tOff=.6+TAU*Math.log(1/.3);let p=0;if(u>tOn&&u<tOff+.02)p=Math.min(1,(u-tOn)/.03);if(u>=tOff)p=Math.max(0,1-(u-tOff)/.03);return [i,p]};
  const NCc=p=>p<.25?1:0,NOc=p=>p>.85?1:0;

  function meter(pr,iv,p){
   const X0=508,X1=700,W=X1-X0;
   let s=`<rect x="496" y="16" width="212" height="438" rx="11" fill="#0f1d17" fill-opacity=".9" stroke="#3c5c48" stroke-width="1"/>${T(510,38,'METINGEN','#9fc79a',10.5,800,'start',' letter-spacing="1.4"')}`;
   let A=[],N1=[],N2=[];
   if(mode==='step'){for(let k=0;k<=200;k++){const u=k/200,[i,pp]=ideal(u);A.push([u,i]);N1.push([u,NOc(pp)]);N2.push([u,NCc(pp)])}}
   else{const win=6,t0=Math.max(0,simT-win);hist.filter(h=>h[0]>=t0).forEach(h=>{const u=(h[0]-t0)/win;A.push([u,h[1]]);N1.push([u,h[2]]);N2.push([u,h[3]])})}
   /* grafiek 1: spoelstroom */
   const y1=62,h1=74,b1=y1+h1-6;
   s+=T(X0,y1-8,'Stroom door de spoel','#e9f6e4',11.5,800,'start')+`<rect x="${X0}" y="${y1}" width="${W}" height="${h1}" rx="4" fill="#ffffff" fill-opacity=".04" stroke="none"/><path d="M${X0} ${b1}H${X1}" stroke="#ffffff" stroke-opacity=".22"/>`;
   const yT=b1-.7*(h1-14);s+=`<path d="M${X0} ${f(yT)}H${X1}" stroke="#ffffff" stroke-opacity=".3" stroke-dasharray="3 4"/>`+T(X1,b1+20,'- - -  anker valt aan','#9fb8a6',9.5,600,'end');
   if(A.length>1)s+=`<path d="${pd(A.map(([u,v])=>[X0+u*W,b1-v*(h1-14)]))}" fill="none" stroke="${HL}" stroke-width="2.2" stroke-linejoin="round"/>`;
   /* grafiek 2: contacten */
   const y2=168,h2=74;
   s+=T(X0,y2-8,'Contacten','#e9f6e4',11.5,800,'start')+`<rect x="${X0}" y="${y2}" width="${W}" height="${h2}" rx="4" fill="#ffffff" fill-opacity=".04" stroke="none"/>`;
   const lane=(pts,top,col,lab)=>{const b=top+30;let o=`<path d="M${X0} ${b}H${X1}" stroke="#ffffff" stroke-opacity=".18"/>`+T(X0+4,top+10,lab,col,9.5,800,'start');if(pts.length>1)o+=`<path d="${pd(pts.map(([u,v])=>[X0+u*W,b-v*20]))}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>`;return o};
   s+=lane(N1,y2+2,'#8dffc0','NO')+lane(N2,y2+38,'#ffc2b5','NC');
   s+=T(X1,y2+h2+13,'hoog = gesloten · tijd →','#9fb8a6',9.5,600,'end');
   if(mode==='step'&&MARK[step]!==null){const x=X0+MARK[step]*W;s+=`<path d="M${f(x)} 58V${y2+h2}" stroke="${HL}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${f(x)}" cy="58" r="4" fill="${HL}" stroke="none"/>`}
   /* status */
   const row=(y,lab,val,on,col)=>`${T(X0,y,lab,'#c9d3cc',11.5,600,'start')}<rect x="${X1-86}" y="${y-13}" width="86" height="19" rx="9.5" fill="${on?col:'#2a3a32'}" stroke="none"/>${T(X1-43,y+1,val,on?'#10201a':'#9fb8a6',11,800)}`;
   const nc=NCc(p),no=NOc(p),coil=iv>.5;
   s+=row(286,'Drukknop S1',pr?'ingedrukt':'open',pr,'#ffb347')+row(314,'Spoel A1–A2',coil?'bekrachtigd':'uit',coil,'#ffb347')+row(342,'Contact NO',no?'gesloten':'open',no,'#8dffc0')+row(370,'Contact NC',nc?'gesloten':'open',nc,'#ffc2b5')+row(398,'Lamp H1 rood',nc?'brandt':'uit',nc,'#ff8a73')+row(426,'Lamp H2 groen',no?'brandt':'uit',no,'#8dffc0');
   return s;
  }

  function draw(){
   let pr,iv,mg,p;
   if(mode==='step'){pr=st.pr;iv=st.i;mg=st.m;p=st.p}
   else{pr=sim.pr;iv=sim.i;p=sim.p;mg=Math.min(1,sim.i*1.2)}
   const nc=NCc(p),no=NOc(p),ctrl=iv>.05;
   /* stuurkring */
   const SC=[[465,333],[465,322],[360,322],[295,322],[295,378],[360,378],[380,378],[380,440],[465,440],[465,343]];
   let w=wire([[465,333],[465,322],[360,322]],ctrl)+wire([[360,322],[295,322]],ctrl)+wire([[295,378],[360,378]],ctrl)+wire([[360,378],[380,378],[380,440],[395,440]],ctrl)+wire([[435,440],[465,440],[465,343]],ctrl);
   w+=buttonSvg(395,435,440,pr,ctrl);
   /* vermogenkring */
   const L1=[[60,152],[60,128],[140,128]],RET=[[470,205],[60,205],[60,188]];
   w+=wire(L1.concat([[175,128]]),nc||no)+wire([[360,NC_Y],[LAMP_X-13,NC_Y]],nc)+wire([[LAMP_X+13,NC_Y],[470,NC_Y],[470,NO_Y]],nc||no)+wire([[360,NO_Y],[LAMP_X-13,NO_Y]],no)+wire([[LAMP_X+13,NO_Y],[470,NO_Y]],no||nc)+wire([[470,NO_Y],[470,205],[60,205],[60,188]],nc||no);
   g('rlWires').innerHTML=w;
   g('rlBack').innerHTML=coilV(270,25,314,384,7,false);
   g('rlFront').innerHTML=coilV(270,25,314,384,7,true);
   /* veld */
   let F='';
   if(mg>.05){const op=f(.35+.6*mg),ay=anchorY(270,p);F+=`<path d="M270 384V${f(ay)}L${HINGE[0]} ${HINGE[1]}V396H270" fill="none" stroke="${FIELD}" stroke-width="2" stroke-dasharray="7 6" stroke-dashoffset="${f(-ph*40)}" opacity="${op}"/><g opacity="${op}"><rect x="294" y="${f(ay+8)}" width="18" height="15" rx="4" fill="#d8573f" stroke="none"/>${T(303,ay+19.5,'N','#fff',11,800)}${T(296,404,'Z','#b9d8f5',11,800,'start')}</g>`;
    if(p<.5)F+=`<g opacity="${op}"><path d="M232 262V278" stroke="${HL}" stroke-width="3" stroke-linecap="round"/><path d="M226 274L232 284L238 274Z" fill="${HL}" stroke="none"/>${T(226,262,'F','#ffd6a3',12,800,'end',' font-style="italic" font-family="Georgia,serif"')}</g>`}
   g('rlField').innerHTML=F;
   /* anker, veer, duwstang, wisselcontact */
   const th=Math.atan(LIFT*(1-p)/ALEN)*180/Math.PI;
   let a=`<g transform="rotate(${f(-th)} ${HINGE[0]} ${HINGE[1]})"><rect x="150" y="${HINGE[1]-5}" width="155" height="10" rx="2" fill="#9aa5ad" stroke="#5d6870" stroke-width="1.2"/></g><circle cx="${HINGE[0]}" cy="${HINGE[1]}" r="3" fill="#2a3a32" stroke="#c9d3cc" stroke-width="1"/>`;
   const sy=anchorY(156,p)+5;let z=`M156 ${f(sy)}`;const n=8;for(let k=1;k<=n;k++){const yy=sy+(345-sy)*k/n;z+=`L${k===n?156:(k%2?162:150)} ${f(yy)}`}
   a+=`<path d="${z}" fill="none" stroke="#e0c070" stroke-width="2" stroke-linejoin="round"/>`;
   const rt=bladeY(ROD,p),rb=anchorY(ROD,p)-5;
   a+=`<path d="M${ROD} ${f(rt+2)}V${f(rb)}" stroke="#e8dcc0" stroke-width="5" stroke-linecap="round"/>`;
   a+=`<path d="M${PIV[0]} ${PIV[1]}L${TIPX} ${f(tipY(p))}" stroke="#e0c070" stroke-width="4" stroke-linecap="round"/><circle cx="${PIV[0]}" cy="${PIV[1]}" r="4" fill="#c9b06a" stroke="none"/><circle cx="${TIPX}" cy="${f(tipY(p))}" r="3.8" fill="#f1d27a" stroke="none"/>`;
   g('rlAnchor').innerHTML=a;
   g('rlLamps').innerHTML=lamp(LAMP_X,NC_Y,nc,'#ff6b5a','#ff6b5a')+lamp(LAMP_X,NO_Y,no,'#6dff9a','#6dff9a');
   /* stroombolletjes */
   let D='';
   if(ctrl)D+=dotsOn(SC,dotS,1);
   const tip=[TIPX,tipY(p)];
   if(nc)D+=dotsOn(L1.concat([PIV,tip,[TIPX,NC_Y],[360,NC_Y],[470,NC_Y],[470,NO_Y]],RET),dotP,1);
   if(no)D+=dotsOn(L1.concat([PIV,tip,[TIPX,NO_Y],[360,NO_Y],[470,NO_Y]],RET),dotP,1);
   g('rlDots').innerHTML=D;
   g('rlFx').innerHTML=mode==='step'?ring(STEPS[step].hl[0],STEPS[step].hl[1],STEPS[step].hl[2],ph):'';
   g('rlMeter').innerHTML=meter(pr,iv,p);
  }

  function frame(t){
   if(!svgEl.isConnected){cancelAnimationFrame(rafId);return}
   if(lastT===null)lastT=t;const dt=Math.min(.05,(t-lastT)/1000);lastT=t;ph+=dt;
   if(mode==='run'){
    const sub=4,h=dt/sub;
    for(let k=0;k<sub;k++){
     simT+=h;sim.i+=(sim.pr-sim.i)*Math.min(1,h/.35);
     if(!sim.pulled&&sim.i>.7)sim.pulled=true;if(sim.pulled&&sim.i<.3)sim.pulled=false;
     sim.p=Math.max(0,Math.min(1,sim.p+(sim.pulled?3.2:-3.2)*h));
     if(k%2===0)hist.push([simT,sim.i,NOc(sim.p),NCc(sim.p)]);
    }
    if(hist.length>1600)hist.splice(0,hist.length-1600);
   }
   const s=mode==='step'?st:{i:sim.i};
   dotS+=dt*60*(s.i>.05?1:0);
   /* wisselstroom in de vermogenkring: bolletjes schuiven heen en weer */
   dotP+=dt*55*Math.sin(ph*2.2);
   draw();
   rafId=requestAnimationFrame(frame);
  }
  rafId=requestAnimationFrame(frame);

  document.querySelectorAll('[data-rl-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.rlQ,j=+b.dataset.rlA,q=QS[i],art=b.closest('.em-prompt'),fb=g('rl-answer-'+i),good=j===q.ok;art.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('is-right',x===b&&good)});fb.innerHTML=good?`<b>✓ Juist!</b> ${q.why}`:'<b>Nog niet helemaal.</b> Doorloop de stappen van de simulatie nog eens.';fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good)});
 };
})();
