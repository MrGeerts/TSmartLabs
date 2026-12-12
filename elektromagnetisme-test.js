/* TSmartLabs · M13 – 11 Kennistest & samenvatting: samenvatting per onderdeel, formulekaart, begrippen,
   uitgebreide kennistest per thema met rekenvragen en een resultaat per thema. */
'use strict';
(()=>{
 const L='<i class="em-ell">l</i>';
 const C={line:'#8dffc0',cu:'#ffb347',fe:'#9aa5ad',n:'#d8573f',z:'#3f73a8',tx:'#e9f6e4'};
 const ico=body=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#13261c" stroke="none"/>${body}</svg>`;
 const arc=(cx,cy,r,col)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 4"/>`;
 const ICONS=[
  ico(`${arc(32,32,13,C.line)}${arc(32,32,22,C.line)}<circle cx="32" cy="32" r="6" fill="#c97a3f" stroke="#ffd09a" stroke-width="1.4"/><circle cx="32" cy="32" r="1.8" fill="#fff" stroke="none"/>`),
  ico(`<ellipse cx="32" cy="34" rx="20" ry="9" fill="none" stroke="${C.cu}" stroke-width="3"/><path d="M32 52V14" stroke="${C.line}" stroke-width="2.2"/><path d="M26 20L32 11L38 20Z" fill="${C.line}" stroke="none"/><text x="44" y="18" font-size="11" font-weight="800" fill="#ffc2b5" stroke="none">N</text>`),
  ico(`${[16,24,32,40,48].map(x=>`<ellipse cx="${x}" cy="32" rx="4" ry="13" fill="none" stroke="${C.cu}" stroke-width="2.6"/>`).join('')}<path d="M6 32H58" stroke="${C.line}" stroke-width="1.6" stroke-dasharray="4 3"/><text x="54" y="20" font-size="10" font-weight="800" fill="#ffc2b5" stroke="none">N</text><text x="5" y="20" font-size="10" font-weight="800" fill="#b9d8f5" stroke="none">Z</text>`),
  ico(`<rect x="10" y="27" width="44" height="10" rx="3" fill="${C.fe}" stroke="none"/>${[18,26,34,42].map(x=>`<ellipse cx="${x}" cy="32" rx="3.5" ry="11" fill="none" stroke="${C.cu}" stroke-width="2.6"/>`).join('')}<rect x="50" y="44" width="8" height="12" rx="2" fill="#c9d3cc" stroke="none"/><path d="M54 42V39" stroke="${C.line}" stroke-width="2"/>`),
  ico(`<path d="M14 14H50V50H14ZM22 22V42H42V22Z" fill="${C.fe}" fill-rule="evenodd" stroke="none"/><rect x="47" y="28" width="6" height="8" fill="#13261c" stroke="none"/><path d="M18 18H46V46H18Z" fill="none" stroke="${C.line}" stroke-width="1.6" stroke-dasharray="4 3"/>`),
  ico(`<text x="32" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="${C.tx}" stroke="none">N·I</text><path d="M14 35H50" stroke="${C.cu}" stroke-width="2"/><text x="32" y="51" text-anchor="middle" font-size="15" font-style="italic" font-family="Georgia,serif" fill="${C.tx}" stroke="none">l</text>`),
  ico(`<rect x="16" y="10" width="32" height="44" rx="5" fill="#2a3a32" stroke="#9fb8a6" stroke-width="1.4"/><rect x="21" y="15" width="22" height="9" rx="2" fill="#8dffc0" fill-opacity=".8" stroke="none"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${21+c*8}" y="${29+r*8}" width="6" height="6" rx="1.5" fill="#c9d3cc" stroke="none"/>`).join('')).join('')}`),
  ico(`<circle cx="30" cy="38" r="15" fill="#a9b8c4" stroke="none"/><circle cx="30" cy="38" r="9" fill="#8496a4" stroke="none"/><circle cx="30" cy="38" r="3" fill="#dfe8ee" stroke="none"/><path d="M48 12V30" stroke="#9aa5ad" stroke-width="4"/><circle cx="47" cy="33" r="4" fill="#4f6b8a" stroke="none"/><path d="M52 40l5 3M53 33h6" stroke="${C.cu}" stroke-width="2" stroke-linecap="round"/>`),
  ico(`<rect x="12" y="34" width="18" height="20" rx="2" fill="${C.fe}" stroke="none"/>${[38,43,48].map(y=>`<path d="M10 ${y}H32" stroke="${C.cu}" stroke-width="2.6"/>`).join('')}<path d="M10 30L44 24" stroke="#9aa5ad" stroke-width="4"/><path d="M38 25V14" stroke="#e8dcc0" stroke-width="3"/><path d="M30 12L52 10" stroke="#e0c070" stroke-width="3"/><circle cx="52" cy="10" r="2.5" fill="#f1d27a" stroke="none"/><circle cx="52" cy="44" r="7" fill="#6dff9a" fill-opacity=".8" stroke="#fff" stroke-width="1.4"/>`)
 ];
 const SUM=[
  ['02','Veld rond een geleider','Stroom door een draad geeft <b>cirkelvormige veldlijnen</b>. Rechterhand: duim in de stroomzin, de vingers geven de veldzin. ⊙ → tegen de klok in, ⊗ → met de klok mee.',1],
  ['03','Veld rond een winding','Binnen de winding wijzen alle veldlijnen <b>dezelfde kant</b> op. Vingers in de stroomzin, de duim wijst naar <b>N</b>. Stroom tegen de klok in = N-zijde.',2],
  ['04','De stroomvoerende spoel','Veel windingen samen geven een veld zoals een <b>staafmagneet</b>. Sterker met meer windingen <b>N</b> of een grotere stroom <b>I</b>. Stroomzin om → polen om.',3],
  ['05','De elektromagneet met kern','Een <b>weekijzeren kern</b> bundelt de veldlijnen: het veld wordt veel sterker. Weekijzer wordt door N <b>én</b> Z aangetrokken. Stroom uit → bijna geen magnetisme meer.',4],
  ['06','Magnetische kring & luchtspleet','De flux loopt het liefst door <b>ijzer</b>. Een luchtspleet heeft een grote <b>reluctantie</b>. Kleinere spleet → meer flux → grotere aantrekkingskracht.',5],
  ['07','MMK & veldsterkte H',`<b>MMK = N · I</b> in ampèrewindingen (Aw). <b>H = N · I / ${L}</b> in A/m: de MMK verdeeld over de lengte ${L} van de veldlijn.`,6],
  ['08','Rekenen met MMK en H','Zet eerst om: mA → A (÷ 1000) en cm → m (÷ 100). Schrijf de formule, vul in en geef de uitkomst <b>met eenheid</b>.',7],
  ['09','De gelijk- en wisselstroombel','Gelijkstroombel: het anker <b>onderbreekt zelf</b> de stroom via het contact. Wisselstroombel: de stroom wordt <b>vanzelf nul</b>, 100 keer per seconde bij 50 Hz.',8],
  ['10','Relais, automaat & motor','Relais: een kleine stuurstroom schakelt een grote stroom, <b>NO sluit</b> en <b>NC opent</b>. Automaat: <b>spoel</b> bij kortsluiting, <b>bimetaal</b> bij overbelasting. Motor: kracht op stroomvoerende geleiders.',9]
 ];
 const TERMS=[
  ['Magnetisch veld','de ruimte rond een magneet of stroom waarin magnetische krachten werken'],
  ['Veldlijn','een denkbeeldige lijn die de richting van het veld toont, buiten de magneet van N naar Z'],
  ['Flux Φ','de hoeveelheid veldlijnen door een oppervlak; eenheid weber (Wb)'],
  ['Reluctantie','de magnetische "weerstand" van een kring; lucht heeft een veel grotere reluctantie dan ijzer'],
  ['Luchtspleet','een stukje lucht in de magnetische kring, bijvoorbeeld tussen kern en anker'],
  ['MMK','magnetomotorische kracht: N · I, in ampèrewindingen (Aw)'],
  ['Veldsterkte H',`de MMK per meter veldlijn: N · I / ${L}, in A/m`],
  ['Weekijzer','ijzer dat makkelijk magnetisch wordt en zijn magnetisme bijna volledig verliest als de stroom wegvalt'],
  ['Anker','een beweegbaar stuk weekijzer dat door de elektromagneet wordt aangetrokken'],
  ['NO / NC','maakcontact (in rust open) / verbreekcontact (in rust gesloten)'],
  ['Stuur- en vermogenkring','kring met de relaisspoel / kring met de last die het relais schakelt'],
  ['Bimetaal','twee aan elkaar vastgemaakte metalen die verschillend uitzetten; buigt bij opwarming']
 ];

 /* thema's: naam, onderdelen, goto-index */
 const TH=[
  {k:'A',t:'Veld rond geleider en winding',parts:'02–03',go:1},
  {k:'B',t:'Spoel, kern en magnetische kring',parts:'04–06',go:3},
  {k:'C',t:'MMK en veldsterkte H',parts:'07–08',go:6},
  {k:'D',t:'Toepassingen',parts:'09–10',go:8}
 ];
 const MC=[
  {th:'A',q:'Wat veroorzaakt de stroom door een rechte geleider?',a:['Een magnetisch veld rond de geleider','Alleen een elektrisch veld, geen magnetisch veld','Niets, een draad heeft geen veld'],ok:0,why:'Elke stroomvoerende geleider wekt een magnetisch veld op met cirkelvormige veldlijnen.',hint:'Elke stroomvoerende geleider wekt een magnetisch veld op — dat is het principe van Ørsted.'},
  {th:'A',q:'De stroom komt naar je toe (⊙). Hoe lopen de veldlijnen?',a:['Tegen de klok in','Met de klok mee','Recht naar buiten'],ok:0,why:'Rechterduim naar je toe: je vingers draaien tegen de klok in.',hint:'Rechterhandregel: duim in de stroomzin (naar je toe), vingers geven de veldzin: tegen de klok in.'},
  {th:'A',q:'De stroom gaat van je af (⊗). Hoe lopen de veldlijnen?',a:['Tegen de klok in','Met de klok mee','Recht naar de draad toe'],ok:1,why:'Rechterduim van je af: je vingers draaien met de klok mee.',hint:'Duim van je af (⊗), dan draaien de vingers met de klok mee.'},
  {th:'A',q:'Je kijkt op een winding. De stroom loopt tegen de klok in. Welke pool zie je?',a:['N-pool','Z-pool','Geen pool'],ok:0,why:'Vingers in de stroomzin: de duim wijst naar je toe. Die zijde is de N-zijde.',hint:'Vingers volgen de stroom (tegen de klok in), dan wijst de duim naar je toe: dat is de noordzijde.'},
  {th:'A',q:'Hoe wissel je de N- en de Z-pool van een winding om?',a:['De winding groter maken','De stroomzin omkeren','Een dikkere draad gebruiken'],ok:1,why:'Keert de stroomzin om, dan keert ook de richting van het veld om: N en Z wisselen.',hint:'De poolrichting volgt de stroomzin: omkeren van de stroom keert N en Z om.'},
  {th:'B',q:'Hoe maak je het veld van een luchtspoel sterker?',a:['Meer windingen of een grotere stroom','Een kortere aansluitdraad','De spoel verven'],ok:0,why:'Het veld hangt af van N · I: meer windingen of meer stroom geeft een sterker veld.',hint:'Het veld hangt af van de magnetomotorische kracht MMK = N · I: meer windingen of meer stroom.'},
  {th:'B',q:'Wat doet een weekijzeren kern in een spoel?',a:['Ze bundelt de veldlijnen: het veld wordt veel sterker','Ze haalt het veld weg','Ze werkt als zekering'],ok:0,why:'Weekijzer geleidt de flux veel beter dan lucht en bundelt de veldlijnen.',hint:'Weekijzer geleidt de flux veel beter dan lucht en bundelt de veldlijnen — het veld wordt sterker.'},
  {th:'B',q:'Waarom wordt een stuk weekijzer door zowel N als Z aangetrokken?',a:['Weekijzer is altijd een N-pool','Het weekijzer wordt zelf tijdelijk magnetisch, met de tegengestelde pool naar de magneet','Weekijzer wordt alleen door Z aangetrokken'],ok:1,why:'De magneet magnetiseert het weekijzer. Er ontstaat altijd een tegengestelde pool aan de kant van de magneet, dus trekken ze elkaar aan.',hint:'De magneet magnetiseert het weekijzer; aan de kant van de magneet ontstaat een tegengestelde pool, dus trekken ze elkaar aan.'},
  {th:'B',q:'Wat gebeurt er als de luchtspleet in een magnetische kring kleiner wordt?',a:['De reluctantie daalt: meer flux en een grotere kracht','De stroom keert om','Er verandert niets'],ok:0,why:'Lucht heeft een grote reluctantie. Minder lucht → kleinere reluctantie → meer flux bij dezelfde MMK.',hint:'Lucht heeft een grote reluctantie; een kleiner luchtspleet betekent minder reluctantie → meer flux → grotere kracht.'},
  {th:'B',q:'Waarom wil je in een elektromagneet zo weinig mogelijk lucht in de magnetische kring?',a:['Lucht heeft een veel grotere reluctantie dan ijzer','Lucht geleidt de stroom','Lucht maakt de spoel warm'],ok:0,why:'Zelfs een kleine luchtspleet kan meer reluctantie hebben dan de hele ijzeren kern.',hint:'Lucht heeft een veel grotere reluctantie dan ijzer; zelfs een kleine luchtspleet beperk je de flux sterk.'},
  {th:'C',q:'Een spoel heeft 400 windingen en 0,25 A. Wat is de MMK?',a:['100 Aw','1 600 Aw','1,6 Aw'],ok:0,why:'MMK = N · I = 400 · 0,25 A = 100 Aw.',hint:'Reken MMK = N · I = 400 · 0,25 = 100 Aw.'},
  {th:'C',q:'Wat is de eenheid van de veldsterkte H?',a:['Aw','A/m','T'],ok:1,why:`H = N · I / ${L}: ampèrewindingen gedeeld door meter, dus A/m.`,hint:`H = MMK ÷ ${L}: ampèrewindingen per meter, dus A/m.`},
  {th:'C',q:'Je maakt de spoel twee keer zo lang. N en I blijven gelijk. Wat gebeurt er?',a:['MMK verdubbelt, H blijft gelijk','MMK blijft gelijk, H halveert','Beide halveren'],ok:1,why:`De MMK hangt alleen af van N en I. H = MMK / ${L}: met een dubbele lengte wordt H de helft.`,hint:'MMK hangt alleen van N en I af; H = MMK ÷ lengte, dus twee keer langer betekent H halveren.'},
  {th:'C',q:'Hoeveel is 250 mA in ampère?',a:['2,5 A','0,25 A','0,025 A'],ok:1,why:'250 mA ÷ 1000 = 0,25 A.',hint:'mA ÷ 1000 = A: 250 mA ÷ 1000 = 0,25 A.'},
  {th:'D',q:'Waarom blijft een gelijkstroombel rinkelen zolang je drukt?',a:['De batterij geeft pulsen','Het anker onderbreekt zelf de stroom via het contact en de veer sluit het weer','De drukknop trilt'],ok:1,why:'Anker aangetrokken → contact open → geen stroom → veer trekt terug → contact dicht → opnieuw.',hint:'Het anker onderbreekt zelf de stroom via het contact; de veer sluit het weer, dus het rinkelt herhaaldelijk.'},
  {th:'D',q:'Hoeveel keer per seconde trekt de kern van een wisselstroombel het weekijzeren anker aan bij 50 Hz?',a:['50 keer','100 keer','25 keer'],ok:1,why:'De stroom is twee keer per periode maximaal (één keer in elke richting): 2 × 50 = 100.',hint:'De stroom is twee keer per periode maximaal (één keer per richting): 2 × 50 Hz = 100 keer per seconde.'},
  {th:'D',q:'Een relais staat in rust (spoel spanningsloos). Welke contacten zijn gesloten?',a:['De NO-contacten','De NC-contacten','Geen enkel contact'],ok:1,why:'NC = normally closed: in rust gesloten. NO is in rust open.',hint:'NC = normally closed: in rust gesloten. NO is in rust open.'},
  {th:'D',q:'Waarom gebruik je een relais om met een kleine drukknop een grote last te schakelen?',a:['De drukknop schakelt alleen de kleine spoelstroom; de relaiscontacten schakelen de grote stroom','Het relais versterkt de stroom van de drukknop','De drukknop staat in de vermogenkring'],ok:0,why:'Stuurkring en vermogenkring zijn gescheiden. Alleen de contacten voeren de grote laststroom.',hint:'De stuurkring (kleine spoelstroom via drukknop) en vermogenkring (grote last via contacten) zijn gescheiden.'},
  {th:'D',q:'Welk deel van een automaat reageert op een kortsluiting?',a:['Het bimetaal','De spoel met het palletje','De bedieningsknop'],ok:1,why:'Bij een zeer grote stroom wordt de spoel een sterke elektromagneet die het palletje aantrekt en het mechanisme ontgrendelt.',hint:'Bij een grote kortsluitstroom trekt de spoel (elektromagnet) het palletje aan en ontgrendelt het mechanisme.'},
  {th:'D',q:'Welk deel van een automaat reageert op een langdurige overbelasting?',a:['Het bimetaal','De spoel','De vlamboogbluskamer'],ok:0,why:'Het bimetaal warmt op, buigt en schakelt vertraagd uit.',hint:'Bij langdurige overbelasting warmt het bimetaal op, buigt en schakelt vertraagd uit.'},
  {th:'D',q:'Wat zorgt ervoor dat de rotor van een elektromotor draait?',a:['Een kracht op stroomvoerende geleiders in een magnetisch veld','De wrijving van de borstels','De warmte van de wikkeling'],ok:0,why:'Een stroomvoerende geleider in een magnetisch veld ondervindt een kracht. Twee tegengestelde krachten geven een draaiend koppel.',hint:'Een stroomvoerende geleider in een magnetisch veld ondervindt een kracht; twee tegengestelde krachten geven een draaiend koppel.'},
  {th:'D',q:'Wat is belangrijk bij een echte proef met een spoel?',a:['Een geschikte, stroombegrensde voeding en begeleiding','De spoel rechtstreeks op het net aansluiten','De voeding kortsluiten met een kale draad'],ok:0,why:'Een spoel kan warm worden en een grote stroom trekken. Werk onder begeleiding met een begrensde laagspanningsvoeding.',hint:'Een spoel kan warm worden en grote stromen trekken: gebruik een stroombegrensde voeding en werk onder begeleiding.'}
 ];
 const NUM=[
  {th:'C',q:'Een spoel heeft <b>600 windingen</b>. Er loopt <b>0,5 A</b> door. Bereken de MMK.',unit:'Aw',ans:300,why:'MMK = N · I = 600 · 0,5 A = <b>300 Aw</b>.',hint:'Reken MMK = N · I = 600 · 0,5 = 300 Aw.'},
  {th:'C',q:`Een spoel heeft <b>200 windingen</b>, de stroom is <b>1,5 A</b> en de lengte ${L} is <b>10 cm</b>. Bereken H.`,unit:'A/m',ans:3000,why:`MMK = 200 · 1,5 = 300 Aw. ${L} = 10 cm = 0,10 m. H = 300 / 0,10 = <b>3 000 A/m</b>.`,hint:`Eerst MMK = 200 · 1,5 = 300 Aw. Zet ${L} om: 10 cm = 0,10 m. H = 300 ÷ 0,10 = 3 000 A/m.`},
  {th:'C',q:'Een spoel moet een MMK van <b>120 Aw</b> leveren met een stroom van <b>0,4 A</b>. Hoeveel windingen zijn nodig?',unit:'windingen',ans:300,why:'N = MMK / I = 120 / 0,4 = <b>300 windingen</b>.',hint:'Omvormen: N = MMK ÷ I = 120 ÷ 0,4 = 300 windingen.'},
  {th:'C',q:`Een spoel heeft <b>500 windingen</b>, de stroom is <b>80 mA</b> en de lengte ${L} is <b>20 cm</b>. Bereken H.`,unit:'A/m',ans:200,why:`I = 80 mA = 0,08 A. MMK = 500 · 0,08 = 40 Aw. ${L} = 0,20 m. H = 40 / 0,20 = <b>200 A/m</b>.`,hint:`Zet I om: 80 mA = 0,08 A. MMK = 500 · 0,08 = 40 Aw. ${L} = 20 cm = 0,20 m. H = 40 ÷ 0,20 = 200 A/m.`}
 ];
 const state={mc:{},num:{},numVal:{}};
 const total=()=>MC.length+NUM.length;

 const sumHtml=()=>`<section class="panel em-sum"><span class="em-visual-label">SAMENVATTING</span><h3>Elektromagnetisme in een oogopslag</h3><p class="mg-text">Per onderdeel de kern van de zaak. Twijfel je? Klik op <b>Herbekijk</b> om terug te gaan naar dat onderdeel.</p><div class="em-sum-grid">${SUM.map((s,i)=>`<article class="em-sum-card"><div class="em-sum-ico">${ICONS[i]}</div><div><span class="em-sum-nr">${s[0]}</span><h4>${s[1]}</h4><p>${s[2]}</p><button type="button" class="em-sum-go" data-goto="${s[3]}">Herbekijk ${s[0]} →</button></div></article>`).join('')}</div></section>`;
 const formHtml=()=>`<section class="panel em-sum-form"><span class="em-visual-label">FORMULEKAART</span><h3>Alles wat je nodig hebt om te rekenen</h3><div class="em-form-grid">
  <div class="em-form-box"><div class="em-form-eq">MMK = N · I</div><dl><dt>MMK</dt><dd>magnetomotorische kracht in <b>Aw</b> (ampèrewindingen)</dd><dt>N</dt><dd>aantal windingen (geen eenheid)</dd><dt>I</dt><dd>stroom in <b>A</b></dd></dl><p>Omvormen: N = MMK / I en I = MMK / N</p></div>
  <div class="em-form-box"><div class="em-form-eq">H = N · I / ${L}</div><dl><dt>H</dt><dd>magnetische veldsterkte in <b>A/m</b></dd><dt>${L}</dt><dd>gemiddelde lengte van de veldlijn in <b>m</b></dd></dl><p>Ook: H = MMK / ${L} en MMK = H · ${L}</p></div>
  <div class="em-form-box"><div class="em-form-eq em-form-eq-s">Omzetten</div><table class="em-form-conv"><tr><td>mA → A</td><td>÷ 1 000</td><td>250 mA = 0,25 A</td></tr><tr><td>cm → m</td><td>÷ 100</td><td>12 cm = 0,12 m</td></tr><tr><td>mm → m</td><td>÷ 1 000</td><td>5 mm = 0,005 m</td></tr></table><p>Werk in 3 stappen: <b>formule</b> → <b>invullen</b> (in A en m) → <b>uitkomst met eenheid</b>.</p></div></div></section>`;
 const termsHtml=()=>`<section class="panel em-sum-terms"><span class="em-visual-label">BEGRIPPEN</span><h3>Ken je deze woorden?</h3><dl class="em-terms">${TERMS.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join('')}</dl></section>`;
 const testHtml=()=>`<section class="panel em-test"><span class="em-visual-label">KENNISTEST</span><h3>Test jezelf</h3><p class="mg-text">${MC.length} meerkeuzevragen en ${NUM.length} rekenvragen, verdeeld over vier thema's. Je krijgt meteen feedback en kunt je antwoord verbeteren. Onderaan zie je per thema wat je al goed kent.</p>
  <div class="em-test-score" aria-live="polite"><div class="em-test-bar"><i id="emTestBar"></i></div><b id="emTestScore"></b></div>
  ${TH.map(th=>`<div class="em-test-theme"><h4><span>${th.k}</span>${th.t} <small>onderdelen ${th.parts}</small></h4>${MC.map((q,i)=>q.th!==th.k?'':`<article class="em-prompt" data-mcq="${i}"><h5>${i+1} · ${q.q}</h5><div class="em-controls">${q.a.map((_,k)=>{const j=(k+i)%q.a.length;return `<button type="button" data-tq="${i}" data-ta="${j}" aria-pressed="false">${q.a[j]}</button>`}).join('')}</div><div class="em-question-feedback" id="tq-fb-${i}" aria-live="polite"></div></article>`).join('')}${NUM.map((q,i)=>q.th!==th.k?'':`<article class="em-prompt em-test-num" data-numq="${i}"><h5>R${i+1} · ${q.q}</h5><div class="em-test-input"><input type="text" inputmode="decimal" id="tn-in-${i}" aria-label="Jouw antwoord voor rekenvraag ${i+1}" placeholder="jouw uitkomst"><span>${q.unit}</span><button type="button" data-tn="${i}">Controleer</button></div><div class="em-question-feedback" id="tn-fb-${i}" aria-live="polite"></div></article>`).join('')}</div>`).join('')}
  <div class="em-test-result" id="emTestResult"></div>
  <div class="em-controls"><button type="button" id="emTestReset">Begin opnieuw</button></div></section>`;

 window.emTestHtml=()=>sumHtml()+formHtml()+termsHtml()+testHtml();

 window.initEMTest=()=>{
  const g=id=>document.getElementById(id);if(!g('emTestScore'))return;
  const fbMC=(i,j)=>{const q=MC[i],art=document.querySelector(`[data-mcq="${i}"]`),good=j===q.ok,fb=g('tq-fb-'+i);art.querySelectorAll('button').forEach(x=>{const me=+x.dataset.ta===j;x.setAttribute('aria-pressed',String(me));x.classList.toggle('is-right',me&&good)});fb.innerHTML=good?`<b>✓ Juist!</b> ${q.why}`:`<b>Nog niet helemaal.</b> ${q.hint}`;fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good)};
  const parse=v=>{v=String(v||'').trim().replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');const n=parseFloat(v);return isFinite(n)?n:null};
  const fbNum=i=>{const q=NUM[i],art=document.querySelector(`[data-numq="${i}"]`),fb=g('tn-fb-'+i),v=parse(state.numVal[i]);const good=v!==null&&Math.abs(v-q.ans)<=Math.abs(q.ans)*.01;state.num[i]=good;fb.innerHTML=v===null?'<b>Vul eerst een getal in.</b>':good?`<b>✓ Juist!</b> ${q.why}`:`<b>Nog niet juist.</b> ${q.hint}`;fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good);art.querySelector('button').classList.toggle('is-right',good);art.querySelector('button').setAttribute('aria-pressed',String(good))};
  const score=()=>{
   const okMC=i=>state.mc[i]===MC[i].ok,okN=i=>state.num[i]===true;
   const n=MC.filter((_,i)=>okMC(i)).length+NUM.filter((_,i)=>okN(i)).length,tot=total();
   g('emTestScore').textContent=`Goed beantwoord: ${n} / ${tot}`;g('emTestBar').style.width=Math.round(n/tot*100)+'%';
   const rows=TH.map(th=>{const a=MC.map((q,i)=>[q,i]).filter(([q])=>q.th===th.k),b=NUM.map((q,i)=>[q,i]).filter(([q])=>q.th===th.k);const t=a.length+b.length,ok=a.filter(([,i])=>okMC(i)).length+b.filter(([,i])=>okN(i)).length,done=a.filter(([,i])=>state.mc[i]!==undefined).length+b.filter(([,i])=>state.num[i]!==undefined).length;const pct=Math.round(ok/t*100);const lvl=done<t?'is-open':pct>=80?'is-good':pct>=50?'is-mid':'is-low';const msg=done<t?`nog ${t-done} vraag${t-done===1?'':'en'} open`:pct>=80?'goed gekend':pct>=50?'bijna: herhaal even':'herbekijk dit thema';return `<div class="em-test-row ${lvl}"><span class="em-test-k">${th.k}</span><div><b>${th.t}</b><small>${ok} / ${t} · ${msg}</small><div class="em-test-bar sm"><i style="width:${pct}%"></i></div></div>${done===t&&pct<80?`<button type="button" class="em-sum-go" data-goto="${th.go}">Herbekijk ${th.parts} →</button>`:''}</div>`}).join('');
   const all=Object.keys(state.mc).length+Object.keys(state.num).length===tot;
   g('emTestResult').innerHTML=`<h4>Jouw resultaat per thema</h4>${rows}${all?`<p class="em-test-final ${n===tot?'is-good':''}">${n===tot?'🎉 Alles juist! Je beheerst elektromagnetisme. Vink dit onderdeel af hieronder.':n>=tot*.8?`Sterk: ${n} van de ${tot} juist. Verbeter de laatste vragen en je bent klaar.`:`${n} van de ${tot} juist. Herbekijk de thema's met een knop en probeer opnieuw.`}</p>`:''}`;
  };
  document.querySelectorAll('[data-tq]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tq,j=+b.dataset.ta;state.mc[i]=j;fbMC(i,j);score()});
  document.querySelectorAll('[data-tn]').forEach(b=>{const i=+b.dataset.tn,inp=g('tn-in-'+i);b.onclick=()=>{state.numVal[i]=inp.value;if(parse(inp.value)===null){fbNum(i);delete state.num[i];score();return}fbNum(i);score()};inp.onkeydown=e=>{if(e.key==='Enter')b.onclick()}});
  g('emTestReset').onclick=()=>{state.mc={};state.num={};state.numVal={};const sec=document.querySelector('.em-test');sec.querySelectorAll('.em-prompt').forEach(a=>a.classList.remove('is-solved'));sec.querySelectorAll('.em-question-feedback').forEach(f=>{f.innerHTML='';f.classList.remove('is-ok')});sec.querySelectorAll('.em-controls button,.em-test-input button').forEach(x=>{x.setAttribute('aria-pressed','false');x.classList.remove('is-right')});sec.querySelectorAll('input').forEach(x=>x.value='');score();sec.scrollIntoView({behavior:'smooth',block:'start'})};
  /* eerder gegeven antwoorden herstellen (binnen dezelfde sessie) */
  Object.keys(state.mc).forEach(i=>fbMC(+i,state.mc[i]));
  Object.keys(state.numVal).forEach(i=>{g('tn-in-'+i).value=state.numVal[i];if(state.num[i]!==undefined)fbNum(+i)});
  score();
 };
})();
