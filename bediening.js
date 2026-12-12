/* Module 10 · Industriële bedienings- en signaaleenheden
   Inhoud volgt de leerstof "Industriële bedienings- en signaaleenheden" (vragen 1–30).
   Elektrische symbolen komen uit de aangeleverde symbolenlijst (assets/symbolen-bron). */
const chapters=['Stuurkring & functie','Drukknoppen opbouwen','Contacten & klemmen','Signaaleenheden','Noodstop & kleurcodes','Drukknopkast & standenschakelaar','Simuleer een bedieningspaneel','Oefenen & samenvatten'];
const N=chapters.length, KEY='tsm-bediening-progress-v2', MAIN='tsm-voltlab-v2-modules';
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){state={}}
let selected=0, cleanupPanel=null;
const $=s=>document.querySelector(s), S=i=>String(i+1).padStart(2,'0');
const intro=(i,h,p,v)=>`<div class="panel"><div class="chapter-line"><span>ONDERDEEL ${S(i)} / ${N}</span><span class="label">${v}</span></div><h2>${h}</h2><p class="lead">${p}</p></div>`;
const finish=()=>`<label class="finish"><input type="checkbox" id="finishChapter" ${state[selected]?'checked':''}> <span>Ik heb dit onderdeel doorgenomen</span></label>`;
const note=(h,p,w=false)=>`<div class="notice ${w?'warning':''}"><strong>${h}</strong>${p}</div>`;
const qa=(n,q,a)=>`<details class="qa"><summary><span>Vraag ${n}</span>${q}</summary><div class="qa-answer">${a}</div></details>`;
const qaHint='<p class="qa-hint">Vragen uit de leerstof: denk eerst na en klik daarna op + voor de uitleg en het antwoord.</p>';
const steps=items=>`<div class="dl-steps">${items.map(([n,h,p,img])=>`<article class="${img?'ib-part-step':''}"><span>${n}</span><div><h4>${h}</h4><p>${p}</p></div>${img?`<img class="ib-part-photo" src="assets/bediening/onderdelen/${img}" alt="Foto van ${h.toLowerCase()}" loading="lazy">`:''}</article>`).join('')}</div>`;
const cards=items=>`<div class="dl-cards">${items.map(([h,p])=>`<div><b>${h}</b><p>${p}</p></div>`).join('')}</div>`;
const sym=(file,code,alt,txt)=>`<figure class="ib-sym"><img src="assets/symbolen-bron/${file}.png" alt="Symbool ${code} uit de symbolenlijst: ${alt}" loading="lazy"><figcaption><b>Symbool ${code}</b> ${txt}</figcaption></figure>`;
const symMini=(file,code,alt)=>`<div class="ib-mini"><img src="assets/symbolen-bron/${file}.png" alt="Symbool ${code} uit de symbolenlijst: ${alt}" loading="lazy"><small>Symbool ${code}</small></div>`;
const eplan=(src,title,txt)=>`<article class="dl-source"><img src="assets/start-stop/symbolen/${src}" alt="${title}, uit de EPLAN-tekening start-stop" loading="lazy"><div><span>UIT JOUW EPLAN-TEKENING</span><h4>${title}</h4><p>${txt}</p></div></article>`;
const dot=c=>`<i class="ib-dot ib-c-${c}" aria-hidden="true"></i>`;

const pages=[
()=>`${intro(0,'Van bedienen naar signaleren','Lees de vragen en open de uitleg pas nadat je zelf hebt nagedacht.','Vragen 1 – 2')}
<section class="panel dl-hero"><span>MODULE 10 / INDUSTRIËLE BEDIENING</span><h2>Een opdracht geven.<br><em>Een toestand zien.</em></h2><p>Van drukknop en keuzeschakelaar tot signaallamp en standenschakelaar: herken de onderdelen en oefen op een virtueel paneel.</p><button id="beginLesson" type="button">Start het leerpad →</button></section>
<section class="panel"><div class="ib-keep"><h3>Na deze module kan je …</h3>${cards([['01 / HERKENNEN','Drukknoppen, keuzeschakelaars, signaallampen, standenschakelaars en microschakelaars onderscheiden.'],['02 / LEZEN','NO- en NC-contacten, klemnummers, kleurcodes en gebruikscategorieën lezen.'],['03 / KIEZEN','Functie, belasting en gebruikscategorie controleren voor je een toestel kiest.'],['04 / OEFENEN','Een eenvoudig paneel bedienen en de signalen juist interpreteren.']])}</div>
<h3>Waarom in de stuurkring?</h3>
<p class="text">Bedieningselementen en signaaleenheden worden meestal geschakeld in de stuurkring van een elektrische installatie. Ze zijn niet bedoeld om hoge bedrijfsstromen te schakelen. Ze bedienen andere schakelcomponenten, zoals contactoren, PLC’s en veiligheidsrelais.</p>
<div class="ib-flow"><div><b>Drukknop of keuzeschakelaar</b><span>geeft een opdracht in de stuurkring</span></div><i>→</i><div><b>Contactor, PLC of veiligheidsrelais</b><span>schakelt het vermogen</span></div><i>→</i><div><b>Motor of verbruiker</b><span>werkt via de hoofdstroomkring</span></div></div>
${qaHint}
${qa(1,'Waarom worden bedieningselementen en signaaleenheden meestal in de stuurkring geschakeld?','<p>Omdat ze niet bedoeld zijn voor hoge bedrijfsstromen, maar om andere schakelcomponenten te bedienen, zoals contactoren, PLC’s en veiligheidsrelais.</p>')}
${qa(2,'Wat is de functie van drukknoppen en signaaleenheden in een installatie?','<p>Ze worden gebruikt als bedieningselementen van elektrische industriële installaties: drukknoppen geven opdrachten, signaaleenheden tonen de toestand.</p>')}
${note('Veiligheid eerst','Dit leerpad en de simulatie zijn geen ontwerp of veiligheidsfunctie voor een echte machine. Werk aan echte installaties alleen na vrijschakelen, controle van spanningsloosheid en onder begeleiding van een bevoegd persoon.',true)}
</section>${finish()}`,

()=>`${intro(1,'Drukknoppen opbouwen','Denk na over de opbouw en montage. Open per vraag de uitleg met +.','Vragen 3 – 8')}
<section class="panel">
<h3>Drie onderdelen</h3>
${steps([['01','Bedieningskop','Het deel dat de operator bedient, zoals de knop, de paddenstoel, de draaiknop of de keuzeschakelaar.','bedieningskop.jpg'],['02','Lichaam','Verbindt de bedieningskop en de schakelcontacten en bevestigt het geheel op de frontplaat.','lichaam.png'],['03','Schakelcontact(en)','Schakelen de stroomketen. Het aantal contacten kies je volgens de toepassing.','schakelcontact.png']])}
<p class="text">Omdat de onderdelen los zijn, kan je ze naar behoefte combineren. Zo blijven er geen overbodige onderdelen op het bedieningselement.</p>
<div class="ib-viewer-card"><div class="ib-viewer-head"><div class="ib-viewer-icon" aria-hidden="true">360°</div><div><span>PRAKTIJKVOORBEELD · SCHNEIDER ELECTRIC</span><h4>Bekijk de drukknop rondom</h4><p>Harmony XB4 · XB4BA35 · 1 maakcontact en 1 verbreekcontact</p></div></div><p>Sleep over de drukknop om hem te draaien. Bekijk de bedieningskop, het lichaam en de contactblokken.</p><div class="ib-spin" id="xb4spin" aria-label="360-gradenweergave van de Schneider Electric XB4BA35 drukknop; sleep naar links of rechts"><img id="xb4image" alt="Schneider Electric Harmony XB4 drukknop, draaibaar overzicht" draggable="false"><span class="ib-spin-cue" aria-hidden="true">↔ Sleep om te draaien</span></div><div class="ib-spin-controls"><button id="xb4left" type="button" aria-label="Draai drukknop naar links">←</button><label for="xb4range">Draaien</label><input id="xb4range" type="range" min="0" max="47" value="0" aria-label="Draaihoek van de drukknop"><button id="xb4right" type="button" aria-label="Draai drukknop naar rechts">→</button><span id="xb4status" aria-live="polite">Beelden laden…</span></div><p class="ib-viewer-source">360°-weergave: Schneider Electric · Internetverbinding nodig.</p></div>
${qaHint}
${qa(3,'Waaruit zijn drukknoppen hoofdzakelijk samengesteld? Waarom uit verschillende componenten?','<p>Uit de bedieningsknop, het lichaam en het schakelcontact of de schakelcontacten. Zo kan je per toepassing verschillende configuraties maken en blijven er geen overbodige componenten op het bedieningselement.</p>')}
<h3>Montage in drie stappen</h3>
<p class="text">Zet de montagestappen in de juiste volgorde. Klik de stappen aan, te beginnen bij de eerste.</p>
<div class="ib-order" id="orderBox" aria-live="polite"></div>
<figure class="ib-body-figure"><img src="assets/bediening/lichaam-drie-beelden.jpg" alt="Drie beelden naast elkaar van de bedieningskop en het lichaam bij montage op de frontplaat" loading="lazy"></figure>
${qa(4,'Bespreek kort de montage van een drukknop die uit afzonderlijke componenten bestaat.','<p>Eerst breng je de bedieningskop aan in de voorziene opening van de frontplaat. Daarna klik je het lichaam op de achterzijde van de bedieningskop. Tot slot monteer je de schakelcontacten op het lichaam.</p>')}
<h3>Hoeveel schakelcontacten?</h3>
<div class="ib-stack-card">
  <div class="ib-stack-intro"><span>VOORBEELD · HARMONY XB4 / XB5</span><h4>Drie naast elkaar, drie niveaus diep</h4><p>Bij een standaard, niet-verlichte impulsdrukknop met enkelvoudige contactblokken.</p></div>
  <div class="ib-stack-visual" role="img" aria-label="Schematische opbouw: drie enkelvoudige contactblokken naast elkaar op elk van drie niveaus. In totaal negen contactblokken.">
    <div class="ib-stack-axis">← 3 contactblokken naast elkaar →</div>
    ${[1,2,3].map(n=>`<div class="ib-stack-row"><div class="ib-stack-level"><b>NIVEAU ${n}</b><span>${n===1?'bij het lichaam':n===2?'daarachter':'achteraan'}</span></div><div class="ib-stack-blocks">${[1,2,3].map(()=>'<img src="assets/bediening/onderdelen/schakelcontact.png" alt="" loading="lazy">').join('')}</div></div>`).join('')}
    <div class="ib-stack-depth">↓ Op elkaar geklikt: 3 niveaus in de diepte</div>
  </div>
  <div class="ib-stack-total"><strong>3 × 3 = 9</strong><span>maximaal 9 enkelvoudige contactblokken in dit voorbeeld</span></div>
  <p class="ib-stack-note">Schematische voorstelling: de rijen tonen de stapeldiepte. De foto toont telkens één ZBE101-contactblok, geen volledige montage.</p>
  <p class="ib-stack-note">Het maximum hangt af van het type bedieningskop en de contactblokken. Bij een verlichte drukknop neemt het lichtblok een positie in. Controleer altijd de gegevens van de fabrikant.</p>
  <a class="ib-stack-source" href="https://www.se.com/be/fr/faqs/FAQ000283684/" target="_blank" rel="noopener noreferrer">Bron: Schneider Electric ↗</a>
</div>
${qa(5,'Is het aantal schakelcontacten bij een drukknop onbeperkt? Verklaar.','<p>Nee. Bij een standaard niet-verlichte Harmony XB4/XB5-impulsdrukknop kunnen maximaal <b>9 enkelvoudige contactblokken</b> worden gemonteerd: drie naast elkaar en drie niveaus diep. Bij andere bedieningskoppen of een lichtblok kan het maximum lager zijn. Controleer de fabrikantgegevens.</p>')}
<h3>Bedieningskoppen</h3>
<div class="dl-cards ib-head-examples">
<div><b>VERZONKEN IMPULSDRUKKNOP</b><p>Een drukknop die na het loslaten terugkeert.</p><figure class="ib-head-photo"><img src="assets/bediening/bedieningskoppen/impuls.jpg" alt="Groene verzonken impulsdrukknop, Schneider Electric ZB4BA3" loading="lazy"><figcaption><a href="https://www.se.com/us/en/product/ZB4BA3/harmony-22mm-push-button-flush-push-button-head-spring-return-green-unmarked/" target="_blank" rel="noopener noreferrer">Schneider Electric · ZB4BA3 ↗</a></figcaption></figure>${symMini('027','4.7','drukknopbediening')}</div>
<div><b>VUISTSLAGDRUKKNOP · DRUKKEN–TREKKEN</b><p>Je drukt de paddenstoel in en trekt hem terug om te ontgrendelen.</p><figure class="ib-head-photo"><img src="assets/bediening/bedieningskoppen/druk-trek.jpg" alt="Rode vuistslagdrukknop met druk-trekontgrendeling, Schneider Electric ZB4BT84" loading="lazy"><figcaption><a href="https://www.se.com/us/en/product/ZB4BT84/harmony-22mm-push-button-emergency-stop-head-trigger-and-latching-push-pull-red-40-mm-mushroom-unmarked/" target="_blank" rel="noopener noreferrer">Schneider Electric · ZB4BT84 ↗</a></figcaption></figure>${symMini('036','4.16','noodstopbediening')}</div>
<div><b>VUISTSLAGDRUKKNOP · DRAAIEN</b><p>Je draait de paddenstoel om te ontgrendelen.</p><figure class="ib-head-photo"><img src="assets/bediening/bedieningskoppen/draai.jpg" alt="Rode vuistslagdrukknop met draai-ontgrendeling, Schneider Electric ZB4BS844" loading="lazy"><figcaption><a href="https://www.se.com/in/en/product/ZB4BS844/emergency-stop-head-switching-off-metal-red-mushroom-%C3%B840-%C3%B822-trigger-latching-turn-to-release/" target="_blank" rel="noopener noreferrer">Schneider Electric · ZB4BS844 ↗</a></figcaption></figure><div class="ib-mini ib-eplan-symbol"><img src="assets/bediening/bedieningskoppen/eplan-draai-bediening.png" alt="Uitsnede van het EPLAN-symbool SONOT2: bedieningskop met draai-ontgrendeling en streeplijn, zonder contact" loading="lazy"><small>EPLAN · SONOT2 — bediening met draai-ontgrendeling (uitsnede zonder contact)<br><a href="https://ww3.cad.de/foren/ubb/uploads/HOC/SymboleVers29_IEC.pdf" target="_blank" rel="noopener noreferrer">Bron: EPLAN-symbooloverzicht 2.9, p. 32 ↗</a></small></div></div>
<div><b>KEUZESCHAKELAAR</b><p>Een draaiknop met vaste standen.</p><figure class="ib-head-photo"><img src="assets/bediening/bedieningskoppen/keuze.jpg" alt="Zwarte keuzeschakelaar met drie vaste standen, Schneider Electric ZB4BD3" loading="lazy"><figcaption><a href="https://www.se.com/us/en/product/ZB4BD3/harmony-22mm-push-button-selector-switch-operating-head-3-position-maintained-black-unmarked/" target="_blank" rel="noopener noreferrer">Schneider Electric · ZB4BD3 ↗</a></figcaption></figure><div class="ib-mini ib-sym45"><img src="assets/bediening/bedieningskoppen/symbool-4-5-groot.png" alt="Symbool 4.5: drie stabiele standen, getekend in stand 0" loading="lazy"><small>Symbool 4.5</small></div>${symMini('029','4.9','roterende bediening')}</div>
</div>
${qa(6,'Geef een aantal voorbeelden van bedieningskoppen van een drukknop.','<p>Verzonken impulsdrukknop, vuistslagdrukknop (drukken–trekken voor ontgrendelen), vuistslagdrukknop (draaien voor ontgrendelen) en keuzeschakelaar.</p>')}
<h3>Het lichaam</h3>
<figure class="ib-body-product"><div class="ib-body-annotated"><img src="assets/bediening/vraag7-drukknop.jpg" alt="Groene drukknop met lichaam en schakelcontacten; het lichaam is met een pijl aangeduid in het midden" loading="lazy"><svg class="ib-body-pointer" viewBox="0 0 369 369" aria-hidden="true" focusable="false"><rect x="176" y="7" width="134" height="38" rx="7" fill="#e6f3d3" stroke="#73984b" stroke-width="1.5"/><text x="243" y="32" fill="#365824" text-anchor="middle" font-size="17" font-weight="800" font-family="Arial, sans-serif">LICHAAM</text><path d="M185 47 L156 84 L130 153" fill="none" stroke="#4f7f28" stroke-width="4" stroke-linecap="round"/><path d="M130 153 L130 137 L141 143 Z" fill="#4f7f28" stroke="none"/></svg></div></figure>
${qa(7,'Wat is de functie van het lichaam van een drukknop?','<p>Het lichaam verbindt de bedieningskop en de schakelcontacten met elkaar en bevestigt het samenstel op de frontplaat.</p>')}
<h3>Aansluiten</h3>
<div class="dl-cards ib-aansluitingen"><div><b>SCHROEFVERBINDING</b><p>De draad wordt in een klem vastgeschroefd. Dit is de meest voorkomende aansluitwijze.</p><figure><img src="assets/bediening/schroefverbinding.jpg" alt="Schakelcontact met schroefklemmen voor de aansluiting van draden" loading="lazy"></figure></div><div><b>CONNECTORVERBINDING</b><p>Het contact wordt met een connector aangesloten. Een faston-aansluiting is ook mogelijk bij geschikte uitvoeringen.</p></div><div><b>AANSLUITING OP EEN PRINTPLAAT</b><p>Het contact wordt op een printplaat aangesloten. Dit wordt bij specifieke toepassingen gebruikt.</p></div></div>
<p class="text">Connector- en printplaataansluitingen zijn meer specifieke oplossingen. Welke aansluiting mogelijk is, hangt af van de uitvoering van het contactblok.</p>
${qa(8,'Hoeveel manieren zijn er om schakelcontacten aan te sluiten bij drukknoppen?','<p>Drie hoofdvormen: een schroefverbinding, een connectorverbinding of een aansluiting op een printplaat. De schroefverbinding komt het meest voor. Bij geschikte contactblokken is ook een faston-aansluiting mogelijk: dat is een soort connectorverbinding.</p>')}
</section>${finish()}`,

()=>`${intro(2,'Contacten & klemmen','Denk na over contacten, klemnummers en elektrische kenmerken.','Vragen 9 – 11')}
<section class="panel">
<h3>NO en NC</h3>
<p class="text"><strong>NO</strong> (maakcontact) is open in rust en sluit bij bediening. <strong>NC</strong> (verbreekcontact) is gesloten in rust en opent bij bediening. Een drukknop kan NO- en NC-contacten combineren.</p>
<div class="ib-symbols">
<figure class="ib-sym ib-sym-example"><img src="assets/symbolen-bron/046.png" alt="Symbool 5.1 uit de symbolenlijst: maakcontact" loading="lazy"><figcaption><b>Symbool 5.1</b> NO-contact: open in rust.</figcaption><img class="ib-sym-product ib-small-contact" src="assets/bediening/zbe101-scherp.jpg" alt="ZBE101 maakcontact met groene aanduiding" loading="lazy"><div class="ib-sym-example-note">Voorbeeld: ZBE101 maakcontact (NO).</div></figure>
<figure class="ib-sym ib-sym-example"><img src="assets/symbolen-bron/047.png" alt="Symbool 5.2 uit de symbolenlijst: verbreekcontact" loading="lazy"><figcaption><b>Symbool 5.2</b> NC-contact: gesloten in rust.</figcaption><img class="ib-sym-product" src="assets/bediening/schroefverbinding.jpg" alt="ZBE102 verbreekcontact met rode aanduiding en schroefklemmen" loading="lazy"><div class="ib-sym-example-note">Voorbeeld: ZBE102 verbreekcontact (NC).</div></figure>
<figure class="ib-sym ib-sym-example"><img src="assets/symbolen-bron/054.png" alt="Symbool 6.2 uit de symbolenlijst: drukknop met automatische terugkeer" loading="lazy"><figcaption><b>Symbool 6.2</b> Drukknop met NO-contact 13–14.</figcaption><img class="ib-sym-product" src="assets/bediening/drukknop-no-62.jpg" alt="Gedemonteerde groene drukknop met NO-contactblok ZBE101, klemmen 3 en 4" loading="lazy"><div class="ib-sym-example-note">Op de foto: NO-contact met klemmen 3–4.</div></figure>
<figure class="ib-sym ib-sym-example"><img src="assets/symbolen-bron/056.png" alt="Symbool 6.4 uit de symbolenlijst: drukknop met een verbreekcontact" loading="lazy"><figcaption><b>Symbool 6.4</b> Drukknop met NC-contact 21–22.</figcaption><img class="ib-sym-product" src="assets/bediening/drukknop-nc-64.jpg" alt="Gedemonteerde drukknop met NC-contactblok ZBE102, klemmen 1 en 2" loading="lazy"><div class="ib-sym-example-note">Op de foto: NC-contact met klemmen 1–2.</div></figure>
<figure class="ib-sym ib-sym-example"><img src="assets/symbolen-bron/057.png" alt="Symbool 6.5 uit de symbolenlijst: drukknop met maak- en verbreekcontact" loading="lazy"><figcaption><b>Symbool 6.5</b> Drukknop met een maak- en een verbreekcontact.</figcaption><img class="ib-sym-product" src="assets/bediening/no-nc-drukknop.jpg" alt="Drukknop met groen NO-contact 3–4 en rood NC-contact 1–2" loading="lazy"><div class="ib-sym-example-note">Op de foto: NO 3–4 (groen) en NC 1–2 (rood).</div></figure>
</div>
<h3>Klemnummers: onthoud</h3>
<div class="notice"><strong>Onthoud</strong>
<p class="ib-rule"><b>1 en 2</b> → NC (verbreekcontact)</p>
<p class="ib-rule"><b>3 en 4</b> → NO (maakcontact)</p>
<p class="ib-rule"><b>Eerste cijfer</b> → volgnummer van het contact. Zo zijn 13–14 en 23–24 twee NO-contacten.</p>
</div>
<p class="text">Controleer de nummering altijd op het schema en in de technische fiche van het toestel. Andere toestellen gebruiken soms een andere nummering.</p>
<h3>Zo staan ze in jouw EPLAN-tekening</h3>
${eplan('blad1-s0-nc.png','S0 · NC-drukknop 11–12','In rust gesloten; indrukken opent het contact. In jouw start-stoptekening wordt dit contact voor STOP gebruikt.')}
${eplan('blad1-s1-no.png','S1 · NO-drukknop 13–14','In rust open; indrukken sluit het contact. In jouw start-stoptekening wordt dit contact voor START gebruikt.')}
${qa('extra','Hoe herken je NO- en NC-contacten en hun klemnummers?','<p>Bekijk de uitleg en de symbolen hierboven.</p>')}
<h3>Momentschakeling of gedwongen schakelend?</h3>
<div class="ib-scroll"><table class="ib-table"><thead><tr><th>Kenmerk</th><th>Contact met momentschakeling</th><th>Gedwongen schakelend contact</th></tr></thead>
<tbody><tr><th>Snelheid van de contacten</th><td>Onafhankelijk van de bedieningssnelheid van de kop.</td><td>Gelijk aan of in verhouding tot de snelheid van het bedieningsorgaan.</td></tr>
<tr><th>Werking</th><td>Een veer in het contactelement zorgt voor het snel openen of sluiten.</td><td>De contacten volgen de beweging van de bediening.</td></tr>
<tr><th>Voorbeeld uit de leerstof</th><td>Noodstop en HS-schakelen (bij uitvoering met momentschakeling)</td><td>Niko-schakelaar</td></tr></tbody></table></div>
${qaHint}
${qa(9,'Wat versta je onder een contact met momentschakeling?','<p>De verplaatsingssnelheid van de bewegende contacten is onafhankelijk van de bedieningssnelheid van het besturingsorgaan (kop). Een veer in het contactelement zorgt voor het snel openen of sluiten van de contacten.</p><p><strong>Voorbeelden uit de leerstof:</strong> een noodstop en HS-schakelen, bij uitvoeringen met momentschakeling.</p>')}
${qa(10,'Wat versta je onder een gedwongen schakelend contact?','<p>De verplaatsingssnelheid van de bewegende contacten is gelijk aan of staat in verhouding tot de snelheid van het besturingsorgaan. Voorbeeld: een Niko-schakelaar.</p><p>Hoewel er een klein veertje in de Niko-schakelaar zit, kun je bij zacht indrukken de schakelaar toch gedeeltelijk sluiten: het contact volgt de beweging van de bediening.</p>')}
<h3>Een drukknop kiezen: kijk verder dan de bedieningskop</h3>
<div class="ib-choice-intro"><img src="assets/bediening/zbe101-scherp.jpg" alt="Schneider Electric ZBE101 NO-contactblok met groene bediening" loading="lazy"><div><b>Voorbeeld uit de klas: Schneider Electric ZBE101</b><p>Dit groene contactblok heeft één maakcontact (NO). Om te weten of het geschikt is, kijken we naar de belasting, de draden en de beveiliging van de stuurkring.</p><p>De klemmen op het blok zijn aangeduid met <b>3 en 4</b>.</p></div></div>
<div class="ib-choice-cards">
<article><span>01</span><h4>Gebruikscategorie</h4><p><b>Wat wil je schakelen?</b> De categorie geeft aan voor welk soort belasting het contact beoordeeld is. Kijk ook naar de spanning en de bijbehorende toegelaten bedrijfsstroom.</p><p><b>AC-15</b> is voor elektromagnetische belastingen op wisselstroom, zoals een contactorspoel. <b>DC-13</b> is voor elektromagneten op gelijkstroom.</p><p><b>ZBE101:</b> bij AC-15 vermeldt de fabrikant bijvoorbeeld <b>3 A bij 240 V AC</b>. Bij DC-13 vermeldt hij <b>0,27 A bij 250 V DC</b>. Andere spanningen hebben andere waarden.</p></article>
<article><span>02</span><h4>Aansluitcapaciteit</h4><p><b>Welke draden passen veilig in de klem?</b> De aansluitcapaciteit geeft aan hoeveel geleiders en welke doorsnede je mag aansluiten.</p><p><b>ZBE101:</b> schroefklemmen, tot <b>2 geleiders van 1,5 mm² met adereindhuls</b>. Bijvoorbeeld: één draad van 1,5 mm² met geschikte adereindhuls in een klem.</p><p>Controleer ook de draadvoorbereiding en het aandraaimoment in de technische fiche.</p></article>
<article><span>03</span><h4>Maximale zekering</h4><p><b>Hoe beveilig je tegen kortsluiting?</b> De fabrikant geeft op welke kortsluitbeveiliging maximaal is toegelaten voor het contactblok.</p><p><b>ZBE101:</b> maximaal een <b>smeltzekering type gG van 10 A</b>. Dat betekent niet dat je altijd 10 A moet kiezen: de beveiliging moet ook passen bij de bedrading en de rest van de stuurkring.</p></article>
</div>
<div class="notice"><strong>Praktijkvoorbeeld</strong><p>Een START-knop met een ZBE101 schakelt de spoel van een contactor op 240 V AC. Is de spoelstroom bijvoorbeeld 0,1 A, dan ligt die onder de opgegeven 3 A bij 240 V AC-15. Controleer daarnaast de aansluitdraden en kies een geschikte beveiliging voor de volledige stuurkring.</p><p><b>Let op:</b> de aanduiding <b>Ith 10 A</b> op het contact is de thermische stroom, niet de toegelaten schakelstroom voor elke belasting. Die hangt af van categorie en spanning. Schakel een motor niet rechtstreeks met deze drukknop: gebruik daarvoor een geschikte contactor.</p></div>
<p class="text ib-datasheet-source">Bron en verdere gegevens: <a href="https://docs.rs-online.com/2ef4/0900766b816e9638.pdf" target="_blank" rel="noopener noreferrer">technische fiche Schneider Electric ZBE101 ↗</a>. Controleer altijd de fiche van het werkelijk gebruikte contactblok en de voorschriften voor de installatie.</p>
${qa(11,'Waarom moet je bij de keuze van een drukknop rekening houden met de gebruikscategorie, aansluitcapaciteit en maximale zekering?','<p>De <b>gebruikscategorie</b> vertelt welke belasting het contact bij een bepaalde spanning en stroom mag schakelen. De <b>aansluitcapaciteit</b> bepaalt welke draden in de klemmen passen. De <b>maximale zekering</b> begrenst de kortsluitbeveiliging die de fabrikant voor het contact opgeeft. Controleer daarnaast altijd de beveiliging van de volledige stuurkring.</p>')}
</section>${finish()}`,

()=>`${intro(3,'Signaaleenheden','Denk na over de opbouw en eigenschappen van signaaleenheden.','Vragen 12 – 17')}
<section class="panel">
<h3>Drie onderdelen van een signaallamp</h3>
${steps([['01','Signaallampkop','De gekleurde kap is zichtbaar op de frontplaat en laat het licht van de LED door.','signaallampkop.jpg'],['02','Lichaam','Verbindt de signaallampkop en de lamphouder en bevestigt het geheel op de frontplaat.','lichaam.png'],['03','LED-lamphouder','Het LED-blok zorgt voor het licht. De elektrische aansluiting gebeurt via de klemmen X1 en X2 op de lamphouder.','led-lamphouder.jpg']])}
<p class="text">Bij deze modulaire uitvoering worden de onderdelen samengebouwd. De aansluiting maakt deel uit van het LED-blok; in plaats van het schakelcontact bij de drukknop komt hier de LED-lamphouder.</p>
<div class="ib-choice-intro ib-lamp-integrated"><img src="assets/bediening/onderdelen/signaallamp-een-geheel.jpg" alt="Voorbeeld van een compacte groene signaallamp uit één geheel" loading="lazy"><div><b>Een andere uitvoering: één geheel</b><p>Niet alle signaallampen zijn modulair opgebouwd. Er zijn ook compacte signaallampen die als één geheel worden geleverd. Bij zo een uitvoering kan je de kop, het lichaam en de LED niet afzonderlijk combineren zoals bij de modulaire uitvoering hierboven.</p></div></div>
<p class="ib-datasheet-source">Voorbeeld signaallampkop: <a href="https://www.se.com/us/en/product/ZB4BV033E/head-for-pilot-light-harmony-xb4-green-%C3%B822-mm-with-plain-lens-universal-led/" target="_blank" rel="noopener noreferrer">Schneider Electric · Harmony XB4 ↗</a>. Onderdelen kunnen verschillen per uitvoering.</p>
${sym('072','7.2','signaallamp','Het symbool van een signaallamp in de symbolenlijst.')}
${qaHint}
${qa(12,'Waaruit zijn signaallampen voornamelijk samengesteld?','<p>Uit een <b>signaallampkop</b>, een <b>lichaam</b> en een <b>LED-lamphouder</b>. De lamphouder wordt via de aansluitklemmen X1 en X2 aangesloten.</p>')}
<h3>De signaallampkop</h3>
${cards([['BESCHERMING','Hij beschermt het lampje (LED).'],['KLEURINDICATIE','Bij een uitvoering met een witte LED geeft de LED wit licht. De kleur van de lampkop bepaalt dan de zichtbare kleur. Er bestaan ook uitvoeringen met een gekleurde LED.'],['BEVESTIGING','Hij maakt het mogelijk het lichaam met de lamphouder op de frontplaat te bevestigen.']])}
<figure class="ib-vraag11-kop"><img src="assets/bediening/onderdelen/signaallampkop-oranje.jpg" alt="Oranje signaallampkop met lens" loading="lazy"><figcaption>Voorbeeld van een signaallampkop</figcaption></figure>
<div class="ib-choice-intro"><img src="assets/bediening/onderdelen/vervangbare-lens.jpg" alt="Voorbeeld van een vervangbare groene lens voor een signaallamp" loading="lazy"><div><b>Vervangbare lens</b><p>Deze gekleurde lens kan bij een geschikte uitvoering vervangen worden. Zo kan je bijvoorbeeld een beschadigde lens vervangen of een andere kleur kiezen. Controleer altijd of de lens bij de signaallampkop past.</p></div></div>
${qa(13,'Welke functies heeft de signaallampkop?','<p>Bescherming van het lampje (LED), het geven van de kleurindicatie en het mogelijk maken het lichaam met de lamphouder op de frontplaat te bevestigen. Bij een witte LED bepaalt de kleur van de lampkop de zichtbare kleur; er bestaan ook gekleurde LEDs.</p>')}
<h3>De lamphouder</h3>
<p class="text">De LED-lamphouder wordt <strong>centraal op het lichaam</strong> geplaatst, in de middelste positie. Zo bevindt de LED zich recht achter de lens van de signaallampkop.</p>
<div class="ib-choice-intro"><img src="assets/bediening/onderdelen/led-centraal-lichaam.jpg" alt="LED-lamphouder centraal gemonteerd op het lichaam van een signaallamp" loading="lazy"><div><b>LED centraal in het lichaam</b><p>Op de foto zit de LED in het midden van het lichaam. Daar kan het licht door de lens naar voren schijnen.</p></div></div>
${eplan('blad1-e1-lamp.png','E1 · signaallamp','In jouw start-stoptekening wordt de lamp via een contact van K1 geschakeld.')}
${qa(14,'Waar wordt de lamphouder op het lichaam gemonteerd ? Verklaar.','<p>De LED-lamphouder wordt <b>centraal op het lichaam</b> gemonteerd, in de middelste positie. Zo zit de LED recht achter de lens van de signaallampkop en kan het licht naar voren schijnen.</p>')}
<h3>LED-lamphouder</h3>
<div class="ib-lamp-comparison">
<figure><img src="assets/bediening/onderdelen/led-centraal-lichaam.jpg" alt="Lichaam met LED-lamphouder" loading="lazy"><figcaption><strong>LED-uitvoering</strong><p>Bij deze uitvoering vormen LED en lamphouder één geheel. Bij een defect vervang je het LED-blok.</p></figcaption></figure>
<figure><img src="assets/bediening/onderdelen/gloeilamp-lichaam.jpg" alt="Oud model met een afzonderlijk vervangbaar gloeilampje in de lamphouder" loading="lazy"><figcaption><strong>Gloeilampje · oud model</strong><p>Het gloeilampje kon je apart vervangen; de lamphouder hoefde dan niet mee vervangen te worden.</p></figcaption></figure>
</div>
<div class="ib-two">
<div class="dl-cards"><div><b>VOORDELEN</b><p>Langere levensduur: 100 000 branduren, tegenover 1 000 bij een gloeilamp.</p><p>Ingebouwde overspanningsbeveiliging bij een inductieve belasting.</p></div></div>
<div class="dl-cards"><div><b>NADELEN</b><p>Hogere kostprijs.</p><p>Bij dit geïntegreerde LED-blok wordt bij defect het volledige LED-blok vervangen.</p></div></div>
</div>
${qa(15,'Welke voor- en nadelen heeft de lamphouder met beveiligde LED?','<p>Voordelen: langere levensduur (100 000 branduren, tegenover 1 000 bij een gloeilamp) en ingebouwde overspanningsbeveiliging bij een inductieve belasting. Nadelen: hogere kostprijs, en bij defect wordt bij dit geïntegreerde model het volledige LED-blok vervangen. Bij het oudere model met gloeilampje kon je het lampje afzonderlijk vervangen.</p>')}
<h3>Verlichte drukknop</h3>
<p class="text">Een verlichte drukknop combineert een drukknop met een signaallamp. De middelste positie op het lichaam is voor de lamphouder. De schakelcontacten komen links en rechts ervan. De bedieningsknop is verlicht.</p>
<figure class="ib-verlichte-foto"><div class="ib-verlichte-scroll"><div class="ib-verlichte-image"><img src="assets/bediening/onderdelen/verlichte-drukknop-onderdelen.jpg" alt="Onderdelen van een verlichte drukknop: bedieningskop, lichaam, NO-contact, LED-lamphouder en NC-contact" loading="lazy"><svg viewBox="0 0 893 595" aria-hidden="true" focusable="false">
<rect class="ib-verlichte-inzet-kader" x="700" y="5" width="180" height="150" rx="8"/><image href="assets/bediening/onderdelen/verlichte-drukknop-vooraanzicht-zonder-streep.png" x="710" y="10" width="160" height="118" preserveAspectRatio="xMidYMid meet"/><text class="ib-verlichte-inzet-titel" x="790" y="146">VOORAANZICHT</text>
<g class="ib-verlichte-pijlen"><path d="M125 165 L147 232"/><path d="M147 232 l-11 -9 M147 232 l3 -14"/><path d="M280 165 L290 213"/><path d="M290 213 l-10 -10 M290 213 l5 -13"/><path d="M405 507 L405 433"/><path d="M405 433 l-8 12 M405 433 l8 12"/><path d="M585 507 L585 443"/><path d="M585 443 l-8 12 M585 443 l8 12"/><path d="M771 507 L771 450"/><path d="M771 450 l-8 12 M771 450 l8 12"/></g>
<g class="ib-verlichte-labels"><rect x="34" y="118" width="185" height="43" rx="7"/><text x="126" y="136">DRUKKNOP</text><text x="126" y="152">MET LENS</text><rect x="231" y="118" width="102" height="43" rx="7"/><text x="282" y="145">LICHAAM</text><rect x="323" y="510" width="164" height="48" rx="7"/><text x="405" y="530">SCHAKELCONTACT</text><text x="405" y="548">NO · 3–4</text><rect x="506" y="510" width="158" height="48" rx="7"/><text x="585" y="530">LED-LAMPHOUDER</text><text x="585" y="548">CENTRAAL</text><rect x="689" y="510" width="164" height="48" rx="7"/><text x="771" y="530">SCHAKELCONTACT</text><text x="771" y="548">NC · 1–2</text></g>
</svg></div></div><figcaption>De onderdelen liggen los naast elkaar. Bij montage komt de LED-lamphouder centraal op het lichaam en komen de schakelcontacten ernaast. Rechtsboven zie je een voorbeeld van het vooraanzicht met blauwe lens.</figcaption></figure>

${sym('055','6.3','drukknop met ingebouwd lampje','Drukknop met ingebouwd lampje: de bedieningsknop wordt verlicht.')}
${qa(16,'Wat versta je onder een verlichte drukknop?','<p>Een combinatie van drukknop en signaallamp. De middelste positie op het lichaam wordt gebruikt voor de lamphouder, de schakelcontacten worden links en rechts van de lamphouder gemonteerd en de bedieningsknop is verlicht.</p>')}
<h3>Vermogen van een signaallampje</h3>
<p class="text">Het opgenomen vermogen van een signaallampje is beperkt. Je berekent het met <strong>P = U × I</strong>: spanning in volt maal stroom in ampère. Probeer het zelf.</p>
<div class="ib-presets" role="group" aria-label="Voorbeelden">
<button type="button" class="ib-light-btn" data-preset="24,18">24 V · 18 mA</button>
<button type="button" class="ib-light-btn" data-preset="120,14">120 V · 14 mA</button>
<button type="button" class="ib-light-btn" data-preset="240,10">240 V · 10 mA</button>
</div>
<div class="ib-calc">
<label>Spanning (V)<input id="calcU" type="number" value="24" min="0" step="any"></label>
<label>Stroom (mA)<input id="calcI" type="number" value="18" min="0" step="any"></label>
<div><span>Vermogen P = U × I</span><output id="calcP" for="calcU calcI">0,43 W</output></div>
</div>
<div class="ib-scroll"><table class="ib-table"><thead><tr><th>Spanning</th><th>Stroom</th><th>Vermogen (U × I)</th><th>Leerstof</th></tr></thead><tbody>
<tr><td>24 V</td><td>18 mA</td><td>0,43 W</td><td>0,5 W <em>(zie opmerking)</em></td></tr>
<tr><td>120 V</td><td>14 mA</td><td>1,68 W</td><td>1,7 W</td></tr>
<tr><td>240 V</td><td>10 mA</td><td>2,4 W</td><td>2,4 W</td></tr>
</tbody></table></div>
${note('Opmerking','De leerstof vermeldt 0,5 W bij 24 V en 18 mA. Met P = U × I is dat 0,43 W.')}
${qa(17,'Het opgenomen vermogen van een signaallampje is beperkt. Hoeveel bedraagt het vermogen bij 24 V – 18 mA, 120 V – 14 mA en 240 V – 10 mA?','<p>24 V × 0,018 A = 0,43 W; 120 V × 0,014 A = 1,68 W (≈ 1,7 W); 240 V × 0,010 A = 2,4 W.</p>')}
</section>${finish()}`,

()=>`${intro(4,'Noodstop & kleurcodes','Denk na over noodstop, veiligheid en kleurcodes.','Vragen 18 – 21')}
<section class="panel">
<h3>De noodstop</h3>
<div class="ib-alert"><div class="ib-estop" aria-hidden="true"><i></i></div><div><span>NOODSTOP</span><h3>Rode slagdrukknop op een gele achtergrond</h3><p>Een noodstop is noodzakelijk en wordt zelfs verplicht wanneer er een risico op ernstige ongevallen bestaat.</p></div></div>
<p class="text">Na het indrukken blijft de noodstop ingedrukt tot je hem ontgrendelt. Ontgrendelen start de machine niet automatisch: daarna is een afzonderlijke startopdracht nodig.</p>
<div class="ib-noodstop-voorbeelden"><figure><img src="assets/bediening/noodstop-draai-behuizing.jpg" alt="Rode noodstopdrukknop op een gele behuizing, met draai-ontgrendeling" loading="lazy"><figcaption>Noodstop met draai-ontgrendeling</figcaption></figure><figure><img src="assets/bediening/bedieningskoppen/eplan-sonot2.png" alt="EPLAN-symbool SONOT2: noodstop met verbreekcontact en draai-ontgrendeling" loading="lazy"><figcaption>EPLAN · SONOT2: noodstop met draai-ontgrendeling en NC-contact<br><a href="https://ww3.cad.de/foren/ubb/uploads/HOC/SymboleVers29_IEC.pdf" target="_blank" rel="noopener noreferrer">Bron: EPLAN-symbooloverzicht 2.9, p. 32 ↗</a></figcaption></figure></div>
${qaHint}
${qa(18,'Waaruit bestaat een noodstop en in welke omstandigheden is die noodzakelijk?','<p>Een noodstop bestaat uit een rode slagdrukknop op een gele achtergrond. Ze is noodzakelijk en wordt zelfs verplicht wanneer er een risico op ernstige ongevallen bestaat.</p>')}
${note('Veiligheid','Een noodstop is een aanvullende maatregel. Ze vervangt geen afscherming of andere veiligheidsmaatregelen. Laat de veiligheidsfunctie ontwerpen en controleren door een bevoegd persoon.',true)}
<h3>Positief openend</h3>
<p class="text">‘Positief openend’ wil zeggen dat NC-contacten met zekerheid in geopende stand kunnen worden gebracht. Dit zonder flexibele verbinding tussen de bewegende contacten en het bedieningsorgaan waarop de kracht wordt uitgeoefend.</p>
${cards([['NOODSTOPKNOPPEN','Dit is een klassiek voorbeeld van een toepassing met positief openende contacten. Bij het indrukken van de noodstopknop worden de contacten geforceerd geopend om de machine onmiddellijk en veilig te stoppen.'],['VEILIGHEIDSSCHAKELAARS','In andere veiligheidstoepassingen worden positief openende contacten gebruikt om te garanderen dat een gevaarlijke beweging wordt gestopt zodra een afscherming wordt geopend of een beveiliging wordt geactiveerd.']])}
<p class="text">De veilige stop hangt af van het volledige, correct ontworpen en gecontroleerde veiligheidssysteem; het positief openende contact op zichzelf garandeert dit niet.</p>
<p class="text">Het teken voor positief openen is een pijl in een cirkel. Het is ook te zien naast het verbreekcontact in het EPLAN-symbool bij vraag 18.</p>
<div class="ib-positive-sim" id="positiveSim">
  <div class="ib-positive-head"><div><span>INTERACTIEF · VRAAG 28</span><h4>Hoe opent een noodstop het NC-contact?</h4><p>Volg de beweging van de rode knop via de vaste verbinding naar het contact.</p></div><div class="ib-positive-symbol" aria-label="Symbool voor positief openen: pijl in een cirkel"><span aria-hidden="true">→</span><small>positief openen</small></div></div>
  <div class="ib-positive-visual"><svg viewBox="0 0 700 390" role="img" aria-labelledby="posTitle posDesc"><title id="posTitle">Werkingsprincipe van een positief openend NC-contact</title><desc id="posDesc">Een noodstopknop is via een vast, niet-verend onderdeel verbonden met een beweegbare contactbrug. Bij indrukken beweegt de brug weg van de vaste contacten.</desc>
    <rect class="pos-panel" x="5" y="5" width="690" height="380" rx="14"/>
    <rect x="200" y="170" width="300" height="175" rx="12" class="pos-housing"/>
    <text x="28" y="199" class="pos-label">Klem 1</text><text x="583" y="199" class="pos-label">Klem 2</text>
    <path class="pos-wire" d="M88 194 H242 V225 M570 194 H458 V225"/>
    <circle cx="242" cy="225" r="8" class="pos-dot"/><circle cx="458" cy="225" r="8" class="pos-dot"/>
    <text x="65" y="247" class="pos-small">Vast contact</text><path class="pos-guide" d="M165 242 L232 225"/>
    <text x="524" y="250" class="pos-small">Vast contact</text><path class="pos-guide" d="M468 225 L515 242"/>
    <g class="pos-moving-assembly"><rect x="336" y="90" width="28" height="140" rx="4" class="pos-rod"/><path d="M305 80 Q305 40 350 40 Q395 40 395 80 Z" class="pos-button"/><rect x="305" y="76" width="90" height="21" rx="6" class="pos-button"/><rect x="229" y="230" width="242" height="14" rx="5" class="pos-bridge"/><circle cx="242" cy="230" r="7" class="pos-moving-contact"/><circle cx="458" cy="230" r="7" class="pos-moving-contact"/></g>
    <g class="pos-weld"><path d="M224 224 l7 -7 6 6 7 -6 6 6 7 -6 5 7"/><text x="80" y="286" class="pos-weld-text">vastgekleefd</text><path d="M173 280 L226 228"/></g>
    <path d="M368 145 H520" class="pos-guide"/><text x="527" y="137" class="pos-small">Vaste verbinding</text><text x="527" y="155" class="pos-small">zonder veer</text>
    <text x="350" y="369" class="pos-caption">VEREENVOUDIGD WERKINGSPRINCIPE · NC-CONTACT</text>
  </svg></div>
  <div class="ib-positive-controls"><button type="button" class="ib-positive-act" id="positivePress">Druk noodstop in</button><button type="button" class="ib-light-btn" id="positiveReset" disabled>Ontgrendel · draai terug</button><button type="button" class="ib-light-btn" id="positiveFault" aria-pressed="false">Toon vastgekleefd contact</button></div>
  <div class="ib-positive-status" id="positiveStatus" aria-live="polite"><strong>In rust · NC-contact gesloten</strong><p>De beweegbare contactbrug raakt de vaste contacten. De knop is niet ingedrukt.</p></div>
  <p class="ib-positive-note"><b>Wat is positief openen?</b> Bij voldoende bedieningsweg en kracht wordt het contact door een vaste, niet-verende mechanische verbinding geopend. Een contact dat licht vastgelast is, kan zo geforceerd worden losgemaakt, binnen de opgegeven eisen van het toestel. De noodstop blijft ingedrukt tot hij bewust wordt ontgrendeld; ontgrendelen start de machine niet.</p>
  <p class="ib-positive-note"><b>Let op:</b> dit is een sterk vereenvoudigd principe, geen exacte doorsnede van een specifiek contactblok. Sommige noodstoppen gebruiken ook een veer voor een klik- of vergrendelmechanisme; de positieve opening zelf is niet afhankelijk van een verende verbinding. Beschadigde of vastgelaste contacten moeten door een bevoegd persoon worden beoordeeld en zo nodig vervangen. De veiligheid hangt af van de volledige veiligheidskring.</p>
  <p class="ib-positive-source">Bronnen: <a href="https://www.idec.com/en-eu/solutions/safety/guide/safety02" target="_blank" rel="noopener noreferrer">IDEC · noodstop en direct opening ↗</a> · <a href="https://www.ia.omron.com/support/faq/answer/21/faq02355/index.html" target="_blank" rel="noopener noreferrer">OMRON · directe opening en beproeving ↗</a> · <a href="https://www.se.com/uk/en/faqs/FA23719/" target="_blank" rel="noopener noreferrer">Schneider Electric · noodstopmechanismen ↗</a></p>
</div>
${qa(19,'<div class="ib-question-text">Een schakelaar heeft soms het symbool <svg class="ib-positive-inline" viewBox="0 0 20 20" role="img" aria-label="pijl in een cirkel"><circle cx="10" cy="10" r="8"/><path d="M5.5 10h9 M11.5 7l3 3-3 3"/></svg>. Wat betekent “positief openend”? Verklaar.</div>','<p>‘Positief openend’ wil zeggen dat NC-contacten met zekerheid in geopende stand kunnen worden gebracht. Dit zonder flexibele verbinding tussen de bewegende contacten en het bedieningsorgaan waarop de kracht wordt uitgeoefend.</p><p>Voorbeelden zijn noodstopknoppen en veiligheidsschakelaars. De veilige stop hangt af van het volledige, correct ontworpen en gecontroleerde veiligheidssysteem.</p>')}
<h3>Kleurcodes drukknoppen en signaallampen</h3>
<p class="text">Volgens EN 60204-1 (tabel 7.3 in de leerstof):</p>
<div class="ib-scroll"><table class="ib-table"><thead><tr><th>Drukknoppen · functie</th><th>Kleur</th></tr></thead><tbody>
<tr><th>Start</th><td>${dot('wit')}wit, groen (bij voorkeur wit); geen rood!</td></tr>
<tr><th>Stop</th><td>${dot('zwart')}zwart, grijs (bij voorkeur zwart); geen groen!</td></tr>
<tr><th>Noodstop</th><td>${dot('rood')}rood! (met gele achtergrond)</td></tr>
<tr><th>Terugstellen (resetten)</th><td>${dot('blauw')}blauw</td></tr>
<tr><th>Waarschuwing (abnormale toestand)</th><td>${dot('geel')}geel</td></tr>
</tbody></table></div>
<div class="ib-scroll"><table class="ib-table"><thead><tr><th>Signaallampen · functie</th><th>Kleur</th></tr></thead><tbody>
<tr><th>Gevaarlijke situatie</th><td>${dot('rood')}rood!</td></tr>
<tr><th>Abnormale situatie</th><td>${dot('geel')}geel</td></tr>
<tr><th>Normale situatie</th><td>${dot('groen')}groen</td></tr>
<tr><th>Ingrijpen noodzakelijk</th><td>${dot('blauw')}blauw</td></tr>
<tr><th>Neutraal</th><td>${dot('wit')}wit</td></tr>
</tbody></table></div>
${qa(20,'Ken je de voornaamste kleuren voor drukknoppen en signaallampen volgens EN 60204-1?','<p>Drukknoppen: start wit of groen (bij voorkeur wit, geen rood); stop zwart of grijs (bij voorkeur zwart, geen groen); noodstop rood met gele achtergrond; terugstellen blauw; waarschuwing bij een abnormale toestand geel. Signaallampen: rood voor een gevaarlijke situatie, geel voor een abnormale situatie, groen voor een normale situatie, blauw wanneer ingrijpen noodzakelijk is, wit voor neutraal.</p>')}
<h3>Kleurcodes voor bedrading</h3>
<div class="ib-scroll"><table class="ib-table"><thead><tr><th>Bedrading · functie</th><th>Kleur</th></tr></thead><tbody>
<tr><th>Beschermingsgeleider</th><td>${dot('geelgroen')}geel/groen</td></tr>
<tr><th>Nulleider (230 V AC)</th><td>${dot('lichtblauw')}lichtblauw</td></tr>
<tr><th>Hoofdstroomketens (vermogen) AC/DC</th><td>${dot('zwart')}zwart</td></tr>
<tr><th>Stuurstroomketens AC</th><td>${dot('rood')}rood</td></tr>
<tr><th>Stuurstroomketens DC</th><td>${dot('blauw')}blauw</td></tr>
<tr><th>Geleider onder spanning na onderbreking van de hoofdschakelaar</th><td>${dot('oranje')}oranje</td></tr>
</tbody></table></div>
${qa(21,'Wanneer gebruiken we volgens EN 60204-1 zwart, rood, lichtblauw en blauw als kleur voor bedrading?','<p>Zwart voor hoofdstroomketens (vermogen) AC/DC; rood voor stuurstroomketens AC; lichtblauw voor de nulleider (230 V AC); blauw voor stuurstroomketens DC.</p>')}
<p class="ib-source">Bron: leerstof “Industriële bedienings- en signaaleenheden”, tabel 7.3 (kleurcodes volgens EN 60204-1).</p>
</section>${finish()}`,

()=>`${intro(5,'Drukknopkast & standenschakelaar','Denk na over drukknopkasten en standenschakelaars.','Vragen 22 – 28')}
<section class="panel">
<h3>Drukknopkast</h3>
<p class="text">Een drukknopkast is een kunststof behuizing waarin drukknop- en signaallampelementen worden gemonteerd. Samen vormen ze de drukknopkast. Ze worden vooral gebruikt als vaste afstandsbediening voor een machine of installatie.</p>
<div class="ib-drukknopkast-vergelijk"><figure class="ib-drukknopkast-foto"><img src="assets/bediening/drukknopkast-onderdelen.jpg" alt="Onderdelen van een drukknopkast: behuizing, drukknoppen, signaallamp en contactblokken" loading="lazy"><figcaption>Onderdelen van een drukknopkast</figcaption></figure><figure class="ib-drukknopkast-foto"><img src="assets/bediening/drukknopkast-afgewerkt.jpg" alt="Afgewerkte drukknopkast met drie bedieningsknoppen" loading="lazy"><figcaption>Voorbeeld van een gemonteerde drukknopkast</figcaption></figure></div>
${qaHint}
${qa(22,'Wat versta je onder drukknopkasten?','<p>Een kunststof behuizing waarin drukknop- en signaallampelementen worden gemonteerd. Ze worden vooral gebruikt als vaste afstandsbediening voor een machine of installatie.</p>')}
<h3>Hangende drukknopkast (peerbediening)</h3>
<p class="text">Hangende drukknopkasten, ook peerbedieningen genoemd, gebruik je op plaatsen waar de bediener zich moet kunnen verplaatsen terwijl hij de installatie bedient. Denk aan rolbruggen, werfkranen en takels.</p>
<figure class="ib-peer-foto"><img src="assets/bediening/hangende-drukknopkast.jpg" alt="Hangende gele drukknopkast met noodstop en meerdere bedieningsknoppen" loading="lazy"><figcaption>Voorbeeld van een hangende drukknopkast (peerbediening).</figcaption></figure>
<figure class="ib-rolbrug-foto"><div class="ib-rolbrug-beeld"><img src="assets/bediening/rolbrug-peerbediening.jpg" alt="Rolbrug met bediener die een gele peerbediening vasthoudt" loading="lazy"><svg viewBox="0 0 1080 779" aria-hidden="true" focusable="false"><ellipse cx="226" cy="621" rx="49" ry="22" class="ib-rolbrug-ring"/><path d="M157 677 L203 637 M203 637 L190 641 M203 637 L199 650" class="ib-rolbrug-pijl"/><rect x="22" y="678" width="260" height="43" rx="7" class="ib-rolbrug-label"/><text x="152" y="706">PEERBEDIENING</text></svg></div><figcaption>Een rolbrug met een bediener. De gele peerbediening is met een pijl aangeduid.</figcaption><div class="ib-rolbrug-detail"><img src="assets/bediening/rolbrug-peerbediening-detail.jpg" alt="Vergroot detail van de gele peerbediening in de hand van de bediener" loading="lazy"><p><b>Van dichtbij</b><br>De bediener houdt de gele peerbediening vast.</p></div></figure>
${qa(23,'Waar worden hangende drukknopkasten toegepast?','<p>Op plaatsen waar de bediener zich moet kunnen verplaatsen tijdens het bedienen van de installatie, bijvoorbeeld rolbruggen, werfkranen, takels enz.</p>')}
<h3>Standenschakelaar</h3>
<p class="text">Een standenschakelaar detecteert automatisch een positie of een beweging.</p>
${cards([['AANWEZIGHEID / AFWEZIGHEID','Detecteert of iets aanwezig of afwezig is.'],['DOORGANG','Detecteert dat iets een bepaald punt passeert.'],['POSITIONERING','Detecteert of een onderdeel in de juiste positie staat.'],['EINDE VAN DE SLAG','Detecteert het einde van een beweging.']])}
<div class="ib-stand-examples"><article><img src="assets/bediening/standenschakelaars/rolhefboom.jpg" alt="Industriële standenschakelaar met rolhefboom" loading="lazy"><div><b>Standenschakelaar met rolhefboom</b><p>Een bewegend machineonderdeel duwt tegen het rolletje en beweegt de hefboom. Daardoor schakelen de contacten in de behuizing.</p><a href="https://us.wiautomation.com/schneider-electric/drives-motors-circuits-protection/XCKP2118G11" target="_blank" rel="noopener noreferrer">Voorbeeld · XCKP2118G11 ↗</a></div></article><article><img src="assets/bediening/standenschakelaars/rolplunjer.jpg" alt="Industriële standenschakelaar met rolplunjer" loading="lazy"><div><b>Standenschakelaar met rolplunjer</b><p>Een bewegend onderdeel drukt de rolplunjer in. De schakelaar geeft zo door dat een bepaalde positie bereikt is.</p><a href="https://royalwholesaleelectric.com/products/schneider-electric-square-d/limit-switch-xckp-steel-roller-plunger-1nc1no-snap-m16" target="_blank" rel="noopener noreferrer">Voorbeeld · XCKP met rolplunjer ↗</a></div></article></div>
<p class="text">Bijvoorbeeld: op een machine kan een standenschakelaar aangeven dat een bewegend onderdeel een eindpositie heeft bereikt. De geschikte bedieningskop hangt af van de beweging en de toepassing.</p>
${qa(24,'Wat is het doel van standenschakelaars?','<p>Ze zorgen voor het automatisch detecteren van aanwezigheid/afwezigheid, doorgang, positionering en het einde van de slag.</p>')}
<h3>Opbouw</h3>
${steps([['01','Bedieningskop','De kop die de beweging opvangt.','stand-bedieningskop.jpg'],['02','Lichaam of montagehuis','Het deel waarop de kop en het schakelelement bevestigd worden.','stand-lichaam.jpg'],['03','Schakelelement','Het deel dat het contact schakelt.','stand-schakelcontact.jpg']])}
${qa(25,'Waaruit is een standenschakelaar voornamelijk samengesteld?','<p>Uit de bedieningskop, het lichaam of montagehuis en het schakelelement.</p>')}
<h3>De bedieningskop hangt af van de beweging</h3>
<p class="text">Welke bedieningskop je gebruikt, hangt af van de beweging die moet worden gedetecteerd. Een rechtlijnige beweging vraagt een andere kop dan een beweging onder een hoek. De kop bevestig je met schroeven of bouten op het lichaam of montagehuis.</p>
<div class="ib-stand-examples ib-beweging-voorbeelden">
<article><b>Rechtlijnig indrukken · rolplunjer</b><div class="ib-beweging-foto ib-plunjer-foto"><img src="assets/bediening/standenschakelaars/rolplunjer.jpg" alt="Standenschakelaar met rolplunjer, die van boven wordt ingedrukt" loading="lazy"><span class="ib-beweging-pijl ib-pijl-boven" aria-hidden="true">↓</span></div><p>Een bewegend onderdeel drukt de rolplunjer <strong>recht naar beneden</strong>. De plunjer beweegt rechtlijnig en schakelt het contact.</p></article>
<article><b>Zijdelings bedienen · rolhefboom</b><div class="ib-beweging-foto"><img src="assets/bediening/standenschakelaars/rolhefboom.jpg" alt="Standenschakelaar met rolhefboom, zijdelings bediend" loading="lazy"><span class="ib-beweging-pijl ib-pijl-zij" aria-hidden="true">→</span></div><p>Een bewegend onderdeel duwt <strong>zijdelings tegen het rolletje</strong>. De hefboom draait rond zijn bevestigingspunt en schakelt het contact.</p></article>
</div>
<p class="text">De pijlen tonen een mogelijke bedieningsrichting voor deze voorbeelden. Controleer bij de keuze en montage de toegelaten benaderingsrichting en slag van het gekozen type.</p>
<div class="ib-symbols">
${sym('035','4.15','bediening door hefboom','Bediening door een hefboom.')}
</div>
${qa(26,'Waarvan is het type bedieningskop bij standenschakelaars afhankelijk? Leg uit met een tekening.','<p>Van de beweging en de richting waarmee het bewegende onderdeel de schakelaar kan bedienen. In de voorbeelden hierboven wordt de rolplunjer recht ingedrukt en draait de rolhefboom bij zijdelingse bediening. Controleer de toegelaten bedieningsrichting van het gekozen type.</p>')}
<h3>Montage</h3>
<div class="ib-montage-rijen">
<div class="ib-montage-rij">
${steps([['01','Kromming van de aansluitkabel','Let op de kromming van de kabel en vermijd scherpe knikken.']])}
<figure class="ib-montage-rij-figuur"><div class="ib-montage-kolomkoppen"><span>Aanbevolen</span><span>Te vermijden</span></div><img src="assets/bediening/standenschakelaars/montage-rij-01.jpg" alt="Montagevoorbeelden bij kromming van de aansluitkabel: aanbevolen links en te vermijden rechts" loading="lazy"></figure>
</div>
<div class="ib-montage-rij">
${steps([['02','Stand van de wartel','Let op de stand van de kabelwartel.']])}
<figure class="ib-montage-rij-figuur"><div class="ib-montage-kolomkoppen"><span>Aanbevolen</span><span>Te vermijden</span></div><img src="assets/bediening/standenschakelaars/montage-rij-02.jpg" alt="Montagevoorbeelden bij stand van de wartel: aanbevolen links en te vermijden rechts" loading="lazy"></figure>
</div>
<div class="ib-montage-rij">
${steps([['03','Type nokkenas','Kies het juiste type nokkenas, bv. een nok met aanloop.']])}
<figure class="ib-montage-rij-figuur"><div class="ib-montage-kolomkoppen"><span>Aanbevolen</span><span>Te vermijden</span></div><img src="assets/bediening/standenschakelaars/montage-rij-03.jpg" alt="Montagevoorbeelden bij type nokkenas: aanbevolen links en te vermijden rechts" loading="lazy"></figure>
</div>
<div class="ib-montage-rij">
${steps([['04','Montage en bevestiging','Monteer en bevestig de standenschakelaar zoals voorzien in de voorschriften.']])}
<figure class="ib-montage-rij-figuur"><div class="ib-montage-kolomkoppen"><span>Aanbevolen</span><span>Te vermijden</span></div><img src="assets/bediening/standenschakelaars/montage-rij-04.jpg" alt="Montagevoorbeelden bij montage en bevestiging: aanbevolen links en te vermijden rechts" loading="lazy"></figure>
</div>
</div>
${qa(27,'Welke punten dienen in acht genomen bij de montage van een standenschakelaar?','<p>De kromming van de aansluitkabel, de stand van de wartel, het type nokkenas (nok met aanloop) en de montage en bevestiging van de standenschakelaar zoals voorzien in de voorschriften.</p>')}
<h3>Microschakelaars</h3>
<p class="text">Microschakelaars zijn kleine standenschakelaars. Met een heel kleine kracht schakelen ze een intern contact, meestal een wisselcontact met 3 aansluitingen. Ondanks hun kleine afmetingen schakelen ze tot 10 A bij 250 V.</p>
${cards([['TOEPASSINGEN','Kopieermachines, printers, huishoudelijke toestellen en andere kleine toestellen.'],['SCHAKELING','Een wisselcontact met 3 aansluitingen.'],['VERMOGEN','10 A bij 250 V, ondanks de kleine afmetingen.']])}
<div class="ib-microschakelaar-fotos"><figure><img src="assets/bediening/standenschakelaars/microschakelaar-rolhefboom.jpg" alt="Microschakelaar met rolhefboom en drie aansluitingen" loading="lazy"><figcaption>Voorbeeld: microschakelaar met rolhefboom.</figcaption></figure><figure><img src="assets/bediening/standenschakelaars/microschakelaars-soorten.jpg" alt="Verschillende microschakelaars met uiteenlopende bedieningen en aansluitingen" loading="lazy"><figcaption>Microschakelaars bestaan in verschillende uitvoeringen.</figcaption></figure></div>
${qa(28,'Wat zijn microschakelaars? Welke toepassingen kennen ze?','<p>Kleine standenschakelaars die met een heel kleine kracht een intern contact schakelen, meestal een wisselcontact met 3 aansluitingen. Ze kunnen 10 A bij 250 V schakelen en worden vaak gebruikt in kopieermachines, printers en huishoudelijke toestellen.</p>')}
</section>${finish()}`,

()=>`${intro(6,'Simuleer een bedieningspaneel','Bedien een kleine rolbrug met het bedieningspaneel en volg de signaallampen.','Interactieve oefening')}
<section class="panel"><div class="ib-sim">
<span class="ib-kicker">OEFENPANEEL / DIDACTISCH MODEL</span>
<h3>Bedien de rolbrug</h3>
<p>Druk eerst op <strong>START</strong>. Houd daarna een richtingstoets ingedrukt om de loopkat of de last te bewegen. Laat los om te stoppen. De eindeloopschakelaars links en rechts stoppen de loopkat aan het einde van de rail.</p>
<p class="crane-limit-explanation"><strong>Een eindeloopschakelaar is een standenschakelaar.</strong> Hij detecteert dat de loopkat een eindpositie bereikt. In deze simulatie stopt de beweging in die richting; terugbewegen blijft mogelijk.</p>
<div class="crane-layout">
<div class="crane-scene"><div class="crane-scene-head"><span>WERKPLAATS / ROLBRUG</span><b id="craneState">GESTOPT</b></div>
<svg class="crane-svg" viewBox="0 0 720 440" role="img" aria-label="Vereenvoudigde rolbrug met beweegbare loopkat, hijskabel en last">
<rect width="720" height="440" fill="#e8f0e7"/><path d="M0 380H720V440H0Z" fill="#d0ddd0"/><path d="M0 380H720" stroke="#a4b8a4" stroke-width="3"/>
<path d="M63 380V92M657 380V92" stroke="#728b7c" stroke-width="16"/><path d="M52 98H668" stroke="#8ca494" stroke-width="30"/><path d="M52 112H668" stroke="#4d6b5a" stroke-width="7"/><path d="M60 380h78m444 0h78" stroke="#94a993" stroke-width="4"/>
<g id="craneLimitLeft" class="crane-limit"><rect class="crane-limit-body" x="44" y="116" width="23" height="29" rx="3"/><line x1="67" y1="129" x2="74" y2="129" class="crane-limit-lever"/><circle cx="76" cy="129" r="4" class="crane-limit-roller"/><text x="110" y="46" text-anchor="middle">EINDELOOP L</text></g>
<g id="craneLimitRight" class="crane-limit"><rect class="crane-limit-body" x="653" y="116" width="23" height="29" rx="3"/><line x1="653" y1="129" x2="646" y2="129" class="crane-limit-lever"/><circle cx="644" cy="129" r="4" class="crane-limit-roller"/><text x="610" y="46" text-anchor="middle">EINDELOOP R</text></g>
<g id="craneTrolley"><rect x="-34" y="112" width="68" height="30" rx="8" fill="#3d5948"/><circle cx="-21" cy="114" r="7" fill="#263d30"/><circle cx="21" cy="114" r="7" fill="#263d30"/><rect x="-12" y="140" width="24" height="13" rx="3" fill="#b2c97c"/><line id="craneCable" x1="0" y1="153" x2="0" y2="250" stroke="#475b50" stroke-width="4"/><g id="craneLoad" transform="translate(0 250)"><path d="M0 0v9c0 7 10 7 10 1" fill="none" stroke="#4d5c4f" stroke-width="5" stroke-linecap="round"/><path d="M-37 29L0 13L37 29" fill="none" stroke="#677c6c" stroke-width="3"/><rect x="-45" y="27" width="90" height="40" rx="4" fill="#dfa94e" stroke="#926c31" stroke-width="3"/><path d="M-29 31v32m29-32v32m29-32v32" stroke="#c48d3f" stroke-width="2"/></g></g>
<text x="360" y="425" text-anchor="middle" fill="#637b69" font-size="14" font-family="sans-serif">Vereenvoudigde didactische voorstelling</text></svg>
<div class="crane-limit-info"><span><i id="craneLimitLedLeft"></i> Eindeloop links: <b id="craneLimitTextLeft">niet bediend</b></span><span><i id="craneLimitLedRight"></i> Eindeloop rechts: <b id="craneLimitTextRight">niet bediend</b></span></div><div class="crane-status" id="cranePosition">Loopkat: midden · last: midden</div><div class="crane-message" id="craneMessage" aria-live="polite">Druk START om te beginnen.</div></div>
</div>
<div class="crane-control-panel">
<div class="crane-panel-head"><div><span class="crane-overline">ROLBRUG / OEFENPANEEL</span><h4>Bedieningspaneel</h4></div><span>BEDIENING &amp; SIGNALISATIE</span></div>
<div class="crane-panel-grid">
<div class="crane-panel-section"><span class="crane-section-label">START · STOP · NOODSTOP</span><div class="crane-safety"><button id="ibStart" class="ib-round start" type="button">START</button><button id="ibStop" class="ib-round stop" type="button">STOP</button><div class="ib-estop-plate"><button id="ibEstop" class="ib-mush" type="button">NOOD</button></div><button id="ibReset" class="ib-round reset" type="button">RESET</button></div><p>Na een noodstop moet je eerst resetten en opnieuw starten.</p></div>
<div class="crane-panel-section"><span class="crane-section-label">RICHTINGEN</span><div class="crane-controls"><button type="button" data-crane="up" aria-label="Last omhoog">↑<small>OMHOOG</small></button><button type="button" data-crane="down" aria-label="Last omlaag">↓<small>OMLAAG</small></button><button type="button" data-crane="left" aria-label="Loopkat naar links">←<small>LINKS</small></button><button type="button" data-crane="right" aria-label="Loopkat naar rechts">→<small>RECHTS</small></button></div><p>Houd ingedrukt om te bewegen. Loslaten stopt de beweging.</p></div>
<div class="crane-panel-section crane-panel-lamps"><span class="crane-section-label">SIGNAALLAMPEN</span><div class="ib-indicators">
<div><i id="ibRunLamp" class="ib-dot green"></i><b>IN BEDRIJF</b><small id="ibRunText">UIT</small></div>
<div><i id="ibFaultLamp" class="ib-dot yellow"></i><b>AFWIJKING</b><small id="ibFaultText">UIT</small></div>
<div><i id="ibStopLamp" class="ib-dot red"></i><b>NOODSTOP</b><small id="ibStopText">UIT</small></div>
<div><i id="ibResetLamp" class="ib-dot blue"></i><b>INGRIJPEN NODIG</b><small id="ibResetText">UIT</small></div>
</div></div></div></div>
<p>START blijft actief tot STOP of een noodstop, zoals in een zelfhoudende start-stopschakeling. Een noodstop blijft ingedrukt tot je hem terugstelt.</p>
<div class="ib-bottom"><button type="button" id="craneHome" class="dl-reset">Zet last terug in beginpositie</button><button id="ibFault" class="dl-reset" type="button">Simuleer afwijking</button><button id="ibAllReset" class="dl-reset" type="button">Paneel resetten</button></div>
<p id="ibFeedback" class="ib-feedback" aria-live="polite"></p>
</div>
<div class="dl-try"><b>Probeer het zelf</b><ol>
<li>Druk START en beweeg de loopkat helemaal naar links of rechts. Kijk hoe de eindeloopschakelaar wordt bediend. Wat gebeurt er? Beweeg daarna terug.</li>
<li>Druk de NOODSTOP. Welke lampen gaan aan? Lukt START nu nog?</li>
<li>Druk RESET. Start de machine daarna vanzelf opnieuw?</li>
<li>Druk START opnieuw. Simuleer daarna een afwijking. Welke lamp gaat aan, en verandert de bedrijfstoestand?</li>
</ol></div>
${note('Wat dit model wel en niet toont','Dit is een vereenvoudigde voorstelling van een bedieningspaneel, geen volledig elektrisch schema. De afwijking schakelt de bedrijfstoestand in dit model niet uit. De rolbrug, eindaanslagen en noodstop zijn alleen een oefening: er is geen echte veiligheidsfunctie of elektrisch schema gesimuleerd.',true)}
</section>${finish()}`,

()=>`${intro(7,'Oefenen & samenvatten','Controleer wat je geleerd hebt over bedieningselementen, contacten, kleuren en signaleren.','Kennischeck')}
<section class="panel"><h3>Kennischeck</h3><div id="quiz"></div></section>

<section class="panel"><h3>In een oogopslag</h3><div class="dl-cards">
<div><b>BEDIENEN</b><p>Een drukknop of keuzeschakelaar geeft een opdracht. Een drukknop bestaat uit kop, lichaam en contacten.</p></div>
<div><b>SIGNALEREN</b><p>Een signaallamp bestaat uit kop, lichaam, lamphouder met lampje en aansluiting. Een LED-lamphouder gaat lang mee, maar is duurder.</p></div>
<div><b>CONTACTEN</b><p>1–2 = NC · 3–4 = NO · het eerste cijfer is het volgnummer. Bij een standaard niet-verlichte Harmony XB4/XB5-impulsdrukknop: maximaal 9 enkelvoudige contactblokken (3 naast elkaar × 3 niveaus diep); het maximum hangt af van de uitvoering.</p></div>
<div><b>KLEUREN</b><p>Start wit of groen · stop zwart of grijs · noodstop rood op geel · reset blauw · waarschuwing geel.</p></div>
<div><b>VEILIGHEID</b><p>De noodstop blijft ingedrukt tot je hem terugstelt. Ontgrendelen start de machine niet vanzelf.</p></div>
<div><b>TOEPASSING</b><p>Drukknopkast = vaste afstandsbediening · peerbediening = de bediener beweegt mee · standenschakelaar = positie detecteren · microschakelaar = klein, 10 A bij 250 V.</p></div>
</div>
<button type="button" class="btn primary" data-go="6">Probeer het paneel opnieuw →</button></section>${finish()}`
];

const quiz=[
{q:'Waarom worden bedieningselementen meestal in de stuurkring geschakeld?',o:['Omdat ze hoge bedrijfsstromen moeten schakelen','Omdat ze contactoren, PLC’s en veiligheidsrelais bedienen zonder zelf hoge bedrijfsstromen te schakelen','Omdat ze alleen met gelijkstroom werken'],a:1,why:'Bedieningselementen zijn niet bedoeld voor hoge bedrijfsstromen. Ze geven een opdracht aan andere schakelcomponenten.',hint:'Bedieningselementen schakelen geen grote bedrijfsstromen zelf; ze geven een opdracht aan andere schakelcomponenten.'},
{q:'Hoeveel enkelvoudige contactblokken passen maximaal op een standaard niet-verlichte Harmony XB4/XB5-impulsdrukknop?',o:['Drie','Zes','Negen'],a:2,why:'Drie naast elkaar en drie niveaus diep: 3 × 3 = 9. Bij andere uitvoeringen kan het maximum lager zijn.',hint:'Deel het antwoord op in 3 contacten naast elkaar en 3 niveaus diep: wat is 3 × 3?'},
{q:'In welke volgorde monteer je een drukknop?',o:['Schakelcontacten, dan lichaam, dan bedieningskop','Bedieningskop in de frontplaat, dan lichaam op de bedieningskop klikken, dan schakelcontacten','Lichaam in de frontplaat, dan bedieningskop, dan contacten'],a:1,why:'Eerst de bedieningskop in de frontplaat, dan het lichaam, dan de schakelcontacten.',hint:'Denk aan de montagerichting: wat steek je eerst in de frontplaat?'},
{q:'Hoe ziet een noodstop eruit volgens de leerstof?',o:['Een groene knop op een blauwe achtergrond','Een rode slagdrukknop op een gele achtergrond','Een gele knop op een rode achtergrond'],a:1,why:'Een noodstop is een rode slagdrukknop op een gele achtergrond.',hint:'Een noodstop is een rode slagdrukknop; op welke achtergrondkleur staat die?'},
{q:'Wat is een voordeel van een lamphouder met beveiligde LED?',o:['Een langere levensduur en ingebouwde overspanningsbeveiliging','Lampje en lamphouder zijn los van elkaar vervangbaar','Een lagere kostprijs'],a:0,why:'De leerstof noemt 100 000 branduren, tegenover 1 000 bij een gloeilamp. Nadelen zijn de hogere kostprijs en het vervangen van lampje en lamphouder bij defect.',hint:'Denk aan de levensduur en de beveiliging; wat is een groot voordeel tegenover een gloeilamp?'},
{q:'Welke positie op het lichaam gebruik je voor de lamphouder bij een verlichte drukknop?',o:['De linker positie','De middelste positie, met de schakelcontacten links en rechts ervan','De onderste positie'],a:1,why:'Bij een verlichte drukknop komt de lamphouder in het midden. De schakelcontacten komen links en rechts ervan.',hint:'De schakelcontacten komen links en rechts; waar zit de lamphouder dan?'},
{q:'Welke kleur hoort volgens de leerstof bij een STOP-drukknop?',o:['Groen','Zwart of grijs, bij voorkeur zwart','Geel'],a:1,why:'Voor STOP: zwart of grijs, bij voorkeur zwart. Geen groen.',hint:'STOP is geen groen; denk aan de donkere, opdracht gevende kleur.'},
{q:'Wat betekent “positief openend” bij een NC-contact?',o:['Het contact sluit sneller','De NC-contacten kunnen met zekerheid geopend worden, zonder flexibele verbinding met het bedieningsorgaan','Het contact is altijd gesloten'],a:1,why:'Bij positief openende contacten is er geen flexibele verbinding tussen de bewegende contacten en het bedieningsorgaan.',hint:'Positief openend betekent dat het contact met zekerheid geopend kan worden; wat betekent dat voor de verbinding met het bedieningsorgaan?'},
{q:'Wat is het verschil tussen een contact met momentschakeling en een gedwongen schakelend contact?',o:['Bij momentschakeling is de snelheid van de contacten onafhankelijk van de bediening; bij gedwongen schakelend volgt het contact de bediening','Er is geen verschil','Bij gedwongen schakelend zit altijd een veer in het contact'],a:0,why:'Bij momentschakeling zorgt een veer voor het snel schakelen. Bij gedwongen schakelend is de snelheid gelijk aan of in verhouding tot de bediening.',hint:'Bij momentschakeling zorgt een veer voor snelle schakeling; bij gedwongen schakelend volgt het contact de bediening.'},
{q:'Welke punten neem je mee bij de montage van een standenschakelaar?',o:['De kleur van de bedieningskop','De kromming van de aansluitkabel, de stand van de wartel en het type nokkenas','Dat de schakelaar nooit mag worden vastgeschroefd'],a:1,why:'Let op de kromming van de aansluitkabel, de stand van de wartel, het type nokkenas (nok met aanloop) en de montage volgens de voorschriften.',hint:'Denk aan de aansluitkabel, de wartel en de nokkenas; wat is er specifiek aan hun montering?'},
{q:'Wat is een microschakelaar?',o:['Een kleine standenschakelaar die met weinig kracht een wisselcontact schakelt, bv. 10 A bij 250 V','Een grote noodstopknop','Een signaallamp met LED'],a:0,why:'Een microschakelaar is klein, schakelt met een heel kleine kracht een wisselcontact en kan toch 10 A bij 250 V schakelen.',hint:'Een microschakelaar is klein en schakelt met heel weinig kracht; wat kan het toch schakelen?'},
{q:'Welk vermogen heeft een signaallampje van 240 V en 10 mA? (P = U × I)',o:['0,024 W','2,4 W','24 W'],a:1,why:'P = 240 V × 0,010 A = 2,4 W.',hint:'Reken P = U × I, maar zet de stroom om naar ampère: 10 mA = ... A?'}
];

function initPositiveSim(){
  const sim=$('#positiveSim'), press=$('#positivePress'), reset=$('#positiveReset'), fault=$('#positiveFault'), status=$('#positiveStatus');
  if(!sim||!press||!reset||!fault||!status)return;
  let stuck=false;
  function faultLabel(){fault.setAttribute('aria-pressed',String(stuck));fault.textContent=stuck?'Vastgekleefd contact uitzetten':'Toon vastgekleefd contact';sim.classList.toggle('has-weld',stuck);}
  fault.onclick=()=>{stuck=!stuck;faultLabel();status.innerHTML=stuck?'<strong>Voorbeeld storing · contact vastgekleefd</strong><p>De contactpunten zijn in dit voorbeeld aan elkaar gehecht. Druk nu op de noodstop en volg de vaste verbinding.</p>':'<strong>In rust · NC-contact gesloten</strong><p>De beweegbare contactbrug raakt de vaste contacten. De knop is niet ingedrukt.</p>';};
  press.onclick=()=>{sim.classList.add('is-open');press.disabled=true;reset.disabled=false;fault.disabled=true;status.innerHTML=stuck?'<strong>Ingedrukt en vergrendeld · contact geforceerd open</strong><p>De vaste verbinding duwt de contactbrug weg. In dit voorbeeld wordt de lichte contacthechting mechanisch verbroken. Laat een echt beschadigd contact beoordelen en zo nodig vervangen.</p>':'<strong>Ingedrukt en vergrendeld · contact open</strong><p>De vaste verbinding duwt de contactbrug van de vaste contacten weg. De stroomweg is onderbroken.</p>';};
  reset.onclick=()=>{sim.classList.remove('is-open');press.disabled=false;reset.disabled=true;fault.disabled=false;stuck=false;faultLabel();status.innerHTML='<strong>Teruggesteld · contact gesloten</strong><p>In de simulatie staat het contact opnieuw in rust. Een machine start niet automatisch na ontgrendeling.</p>';};
}

function initQuiz(){
  const el=$('#quiz'); if(!el) return;
  el.innerHTML=quiz.map((q,i)=>`<details class="qa ib-quiz-question"><summary><span>Quizvraag ${String(i+1).padStart(2,'0')}</span>${q.q}</summary><div class="qa-answer"><article class="dl-question"><div>${q.o.map((v,j)=>`<button type="button" data-q="${i}" data-a="${j}">${v}</button>`).join('')}</div><p id="feedback${i}" aria-live="polite"></p></article></div></details>`).join('');
  el.onclick=e=>{
    const b=e.target.closest('[data-q]'); if(!b) return;
    const q=quiz[+b.dataset.q], good=+b.dataset.a===q.a, f=$('#feedback'+b.dataset.q);
    b.parentElement.querySelectorAll('button').forEach(x=>x.classList.remove('chosen'));
    b.classList.add('chosen');
    f.className=good?'good':'bad';
    f.textContent=good?'Juist. '+q.why:'Nog niet juist. '+q.hint;
  };
}

function initOrder(){
  const box=$('#orderBox'); if(!box) return;
  const items=[{id:1,t:'Bedieningskop in de frontplaat steken'},{id:2,t:'Lichaam op de achterzijde van de bedieningskop klikken'},{id:3,t:'Schakelcontacten op het lichaam monteren'}];
  const shuffled=[items[2],items[0],items[1]];
  let next=1;
  const draw=msg=>{
    box.innerHTML=shuffled.map(s=>`<button type="button" data-step="${s.id}" ${s.id<next?'class="done" disabled':''}>${s.id<next?'✓ ':''}${s.t}</button>`).join('')+
      `<p class="ib-msg" id="orderMsg">${msg||'Klik de stappen aan in de juiste volgorde.'}</p><button type="button" class="ib-light-btn" id="orderReset">Opnieuw beginnen</button>`;
  };
  box.onclick=e=>{
    if(e.target.id==='orderReset'){ next=1; draw(); return; }
    const b=e.target.closest('[data-step]'); if(!b) return;
    const id=+b.dataset.step;
    if(id===next){
      next++;
      draw(next>3?'Juist: eerst de bedieningskop in de frontplaat, dan het lichaam en daarna de schakelcontacten.':'Goed. Ga door met de volgende stap.');
      if(next>3){ const m=$('#orderMsg'); if(m) m.classList.add('good'); }
    } else {
      draw('Nog niet. Begin met de eerste stap: bedieningskop in de frontplaat steken.');
      const m=$('#orderMsg'); if(m) m.classList.add('bad');
    }
  };
  draw();
}

function initCalc(){
  const u=$('#calcU'), i=$('#calcI'), out=$('#calcP'); if(!u||!i||!out) return;
  const num=v=>parseFloat(String(v).replace(',','.'));
  const calc=()=>{
    const U=num(u.value), I=num(i.value);
    if(isNaN(U)||isNaN(I)){ out.textContent='Vul spanning en stroom in.'; return; }
    out.textContent=(U*I/1000).toFixed(2).replace('.',',')+' W';
  };
  u.oninput=calc; i.oninput=calc;
  document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{
    const [pu,pi]=b.dataset.preset.split(',');
    u.value=pu; i.value=pi; calc();
  });
  calc();
}

function initPanel(){
  let running=false, estop=false, fault=false;
  let craneX=360, craneY=250, direction=null, frame=null, previous=null;
  const limits={left:110,right:610,up:185,down:310};
  const scene=$('.crane-scene');
  function drawCrane(){
    if(!scene.isConnected) return;
    $('#craneTrolley').setAttribute('transform',`translate(${craneX} 0)`);
    $('#craneCable').setAttribute('y2',craneY);
    $('#craneLoad').setAttribute('transform',`translate(0 ${craneY})`);
    const leftHit=craneX<=limits.left,rightHit=craneX>=limits.right;
    [['Left',leftHit],['Right',rightHit]].forEach(([side,hit])=>{ $('#craneLimit'+side).classList.toggle('active',hit); $('#craneLimitLed'+side).classList.toggle('active',hit); $('#craneLimitText'+side).textContent=hit?'bediend · beweging gestopt':'niet bediend'; });
    $('#craneState').textContent=estop?'NOODSTOP':running?'GEREED':'GESTOPT';
    $('#craneState').classList.toggle('ready',running&&!estop);
    const xp=craneX<=limits.left?'linker eindaanslag':craneX>=limits.right?'rechter eindaanslag':Math.round((craneX-limits.left)/(limits.right-limits.left)*100)+'%';
    const yp=craneY<=limits.up?'bovenste eindaanslag':craneY>=limits.down?'onderste eindaanslag':Math.round((craneY-limits.up)/(limits.down-limits.up)*100)+'%';
    $('#cranePosition').textContent=`Loopkat: ${xp} · last: ${yp}`;
  }
  function stopMove(){direction=null;previous=null;if(frame!==null) cancelAnimationFrame(frame);frame=null;document.querySelectorAll('[data-crane]').forEach(b=>b.classList.remove('active'));}
  function moveStep(dt){
    const step=130*dt;
    if(direction==='left')craneX=Math.max(limits.left,craneX-step);
    if(direction==='right')craneX=Math.min(limits.right,craneX+step);
    if(direction==='up')craneY=Math.max(limits.up,craneY-step);
    if(direction==='down')craneY=Math.min(limits.down,craneY+step);
    drawCrane();
    if((direction==='left'&&craneX===limits.left)||(direction==='right'&&craneX===limits.right)||(direction==='up'&&craneY===limits.up)||(direction==='down'&&craneY===limits.down)){const horizontal=direction==='left'||direction==='right';stopMove();update(horizontal?'Eindeloopschakelaar bediend: de loopkat stopt in deze richting. Laat los en beweeg terug.':'Hijshoogte bereikt: laat los en beweeg in de andere richting.');}
  }
  function tick(time){if(!scene.isConnected||!direction||!running||estop){stopMove();return;}if(previous!==null)moveStep(Math.min((time-previous)/1000,.05));previous=time;if(direction)frame=requestAnimationFrame(tick);}
  function startMove(button){if(direction)return;if(!running||estop){update(estop?'Beweging geblokkeerd: stel eerst de noodstop terug en druk START.':'Druk eerst START om de kraan te bedienen.');return;} direction=button.dataset.crane;button.classList.add('active');moveStep(.035);if(direction)frame=requestAnimationFrame(tick);}
  scene.ownerDocument.querySelectorAll('[data-crane]').forEach(button=>{
    button.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();button.focus({preventScroll:true});button.setPointerCapture(e.pointerId);startMove(button);});
    button.addEventListener('pointerup',stopMove);button.addEventListener('pointercancel',stopMove);button.addEventListener('lostpointercapture',stopMove);
    button.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();startMove(button);}});
    button.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();stopMove();}});
    button.addEventListener('blur',stopMove);
  });
  $('#craneHome').onclick=()=>{stopMove();craneX=360;craneY=250;drawCrane();update('Oefening: last teruggezet naar de beginpositie.');};
  const onVisibility=()=>{if(document.hidden)stopMove();};
  window.addEventListener('blur',stopMove);document.addEventListener('visibilitychange',onVisibility);
  cleanupPanel=()=>{stopMove();window.removeEventListener('blur',stopMove);document.removeEventListener('visibilitychange',onVisibility);};
  const lamp=(id,on)=>$(id).classList.toggle('lit',on);
  function update(msg){
    const run=running&&!estop;
    if(!run) stopMove();
    drawCrane();
    $('#ibStart').classList.toggle('lit',run);
    lamp('#ibRunLamp',run); lamp('#ibFaultLamp',fault); lamp('#ibStopLamp',estop); lamp('#ibResetLamp',estop);
    $('#ibRunText').textContent=run?'AAN':'UIT';
    $('#ibFaultText').textContent=fault?'AAN':'UIT';
    $('#ibStopText').textContent=estop?'AAN':'UIT';
    $('#ibResetText').textContent=estop?'AAN':'UIT';
    $('#ibFault').textContent=fault?'Wis afwijking':'Simuleer afwijking';
    $('#ibFault').setAttribute('aria-pressed',String(fault));
    $('#ibFeedback').textContent=msg||`${run?'in bedrijf':'gestopt'} · ${fault?'afwijking actief':'geen afwijking'}${estop?' · noodstop ingedrukt':''}.`;
    $('#craneMessage').textContent=msg||'Druk START om te beginnen.';
  }
  $('#ibStart').onclick=()=>{
    if(estop){ update('START geweigerd: de noodstop is nog ingedrukt. Stel de noodstop eerst terug met RESET.'); return; }
    running=true; update('START gegeven: de machine blijft in bedrijf tot STOP of een noodstop.');
  };
  $('#ibStop').onclick=()=>{ running=false; update('STOP gegeven: de groene lamp gaat uit.'); };
  $('#ibEstop').onclick=()=>{ estop=true; running=false; update('Noodstop ingedrukt: de machine stopt. Het rode lampje brandt; het blauwe lampje vraagt om ingrijpen.'); };
  $('#ibReset').onclick=()=>{
    if(!estop){ update('RESET: er is geen noodstop om terug te stellen.'); return; }
    estop=false; update('Noodstop teruggesteld. De machine start niet vanzelf: druk START om opnieuw te starten.');
  };
  $('#ibFault').onclick=()=>{ fault=!fault; update(fault?'Afwijking gesimuleerd: de gele lamp brandt. De bedrijfstoestand verandert in dit model niet.':'Afwijking gewist: de gele lamp dooft.'); };
  $('#ibAllReset').onclick=()=>{ running=false; estop=false; fault=false; craneX=360; craneY=250; update('Paneel teruggezet: gestopt, geen noodstop, geen afwijking.'); };
  update();
}

function notify(msg){let el=$('#lessonNotify');if(!el){el=document.createElement('div');el.id='lessonNotify';el.className='lesson-notify';const wrap=$('.lesson-wrap');(wrap||document.body).appendChild(el)}el.textContent=msg;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),4000)}
function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify(state));
    const main=JSON.parse(localStorage.getItem(MAIN)||'{}')||{};
    main.done=main.done||{};
    main.done.M10=chapters.every((_,i)=>!!state[i]);
    localStorage.setItem(MAIN,JSON.stringify(main));
    return true;
  }catch(e){ notify('Voortgang bewaren is niet gelukt. Controleer je browserinstellingen.'); return false; }
}
(function syncMain(){
  try{
    const main=JSON.parse(localStorage.getItem(MAIN)||'{}')||{};
    main.done=main.done||{};
    const all=chapters.every((_,i)=>!!state[i]);
    if(!!main.done.M10!==all){ main.done.M10=all; localStorage.setItem(MAIN,JSON.stringify(main)); }
  }catch(e){}
})();


/* Toon enkel de vragen: alle uitleg, afbeeldingen en oefeningen bij een vraag gaan achter de +. */
function groupQuestions(root){
  root.querySelectorAll('section.panel').forEach(sec=>{
    let buffer=[];
    [...sec.children].forEach(el=>{
      if(el.matches('details.qa')){
        if(buffer.length){
          const box=document.createElement('div'); box.className='qa-extra';
          buffer.forEach(n=>box.appendChild(n));
          const ans=el.querySelector('.qa-answer');
          const lab=document.createElement('div'); lab.className='qa-label'; lab.textContent='Antwoord';
          ans.prepend(box, lab);
        }
        buffer=[];
      } else if(!el.matches('.qa-hint,.ib-keep,.notice.warning')) buffer.push(el);
    });
    const last=[...sec.querySelectorAll(':scope > details.qa')].pop();
    if(last&&buffer.length){
      const ans=last.querySelector('.qa-answer');
      let box=ans.querySelector(':scope > .qa-extra');
      if(!box){ box=document.createElement('div'); box.className='qa-extra'; const lab=document.createElement('div'); lab.className='qa-label'; lab.textContent='Antwoord'; ans.prepend(box,lab); }
      buffer.forEach(n=>box.appendChild(n));
    }
  });
}
function tuckBehindQuestion(title,nodes){
  const items=nodes.filter(Boolean); if(!items.length)return;
  const details=document.createElement('details');details.className='qa ib-extra-info';
  const summary=document.createElement('summary');summary.textContent=title;
  const body=document.createElement('div');body.className='qa-answer';
  items[0].parentElement.insertBefore(details,items[0]);details.append(summary,body);items.forEach(n=>body.appendChild(n));
}
function tidyQuestionViews(root){
  if(selected===0){
    const hero=root.querySelector('.dl-hero'), goals=root.querySelector('.ib-keep');
    if(hero&&goals){
      const details=document.createElement('details');details.className='qa ib-extra-info';
      const summary=document.createElement('summary');summary.textContent='Meer over deze module';
      const body=document.createElement('div');body.className='qa-answer';
      root.insertBefore(details,goals.closest('section.panel'));details.append(summary,body);body.append(hero,goals);
    }
  }
  if(selected===6){
    // Het interactieve oefenpaneel is meteen zichtbaar.
  }
  if(selected===7){
    const section=[...root.querySelectorAll('section.panel')].find(el=>el.querySelector('h3')?.textContent==='In een oogopslag');
    if(section)tuckBehindQuestion('Bekijk de samenvatting', [...section.children]);
  }
}
function render(){
  if(cleanupPanel){cleanupPanel();cleanupPanel=null;}
  const count=chapters.filter((_,i)=>state[i]).length, pct=Math.round(count/N*100);
  document.title=chapters[selected]+' · Industriële bedienings- en signaaleenheden | TSmartLabs';
  $('#sideCount').textContent=count+' / '+N;
  $('#rightCount').textContent=pct+'%';
  $('#sideBar').style.width=pct+'%';
  $('#rightBar').style.width=pct+'%';
  $('#lessonNav').innerHTML=chapters.map((c,i)=>`<button class="${selected===i?'active':''}" data-chapter="${i}" ${selected===i?'aria-current="step"':''}><span class="number">${S(i)}</span><span>${c}</span><span class="navcheck">${state[i]?'✓':''}</span></button>`).join('');
  $('#lessonContent').innerHTML=pages[selected]();
  groupQuestions($('#lessonContent'));
  tidyQuestionViews($('#lessonContent'));
  $('#finishChapter').onchange=e=>{ const old=state[selected]; state[selected]=e.target.checked; if(!save()) state[selected]=old; render(); };
  $('#prev').disabled=selected===0;
  $('#next').textContent=selected===N-1?'Terug naar dashboard →':'Volgend onderdeel →';
  if(selected===0) $('#beginLesson').onclick=()=>go(1);
  if(selected===1){ initOrder(); initXB4Spin(); }
  if(selected===3) initCalc();
  if(selected===4) initPositiveSim();
  if(selected===6) initPanel();
  if(selected===7) initQuiz();
}
function go(i){
  selected=Math.max(0,Math.min(N-1,i));
  render();
  window.scrollTo({top:0,behavior:'smooth'});
  $('#sidebar').classList.remove('open');
}
$('#lessonNav').onclick=e=>{ const b=e.target.closest('[data-chapter]'); if(b) go(+b.dataset.chapter); };
$('#lessonContent').onclick=e=>{ const b=e.target.closest('[data-go]'); if(b) go(+b.dataset.go); };
$('#prev').onclick=()=>go(selected-1);
$('#next').onclick=()=>{ if(selected===N-1) location.href=document.querySelector('.back').getAttribute('href'); else go(selected+1); };
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
document.addEventListener('click',e=>{ if(innerWidth<=800&&!e.target.closest('#sidebar')&&!e.target.closest('#menuBtn')) $('#sidebar').classList.remove('open'); });
render();

// De officiële productbeelden van Schneider Electric vormen samen een 360°-reeks.
function initXB4Spin(){
  const box=$('#xb4spin'), image=$('#xb4image'), range=$('#xb4range'), status=$('#xb4status');
  const total=48, frames=[], loaded=Array(total).fill(false), failed=Array(total).fill(false);
  let current=0, startX=0, startFrame=0, finished=0, errors=0;
  const url=i=>`https://visuals.se.com/XB4BA35_360/20211220T1353/XB4BA35_360_${String(i+1).padStart(3,'0')}.webp?resize=600,null`;
  function display(i){current=(i+total)%total;range.value=current;if(loaded[current]) image.src=frames[current].src;}
  function finish(i,ok){loaded[i]=ok;failed[i]=!ok;finished++;if(!ok)errors++;if(current===i&&ok)image.src=frames[i].src;if(finished===total){status.textContent=errors?'Sommige beelden konden niet laden.':'Sleep of gebruik de pijlen.';} }
  for(let i=0;i<total;i++){const frame=new Image();frames.push(frame);frame.onload=()=>finish(i,true);frame.onerror=()=>finish(i,false);frame.src=url(i);}
  box.addEventListener('pointerdown',e=>{if(e.button!==0)return;startX=e.clientX;startFrame=current;box.setPointerCapture(e.pointerId);box.classList.add('dragging');e.preventDefault()});
  box.addEventListener('pointermove',e=>{if(!box.hasPointerCapture(e.pointerId))return;display(startFrame-Math.round((e.clientX-startX)/8));});
  box.addEventListener('pointerup',()=>box.classList.remove('dragging'));
  box.addEventListener('pointercancel',()=>box.classList.remove('dragging'));
  range.addEventListener('input',()=>display(Number(range.value)));
  $('#xb4left').addEventListener('click',()=>display(current-1));
  $('#xb4right').addEventListener('click',()=>display(current+1));
}
