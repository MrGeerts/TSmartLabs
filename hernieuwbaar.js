/* TSmartLabs · Module 19 · volledige interactieve leerroute voor LPD 36 */
'use strict';

const CHAPTERS = [
  'De slimme energiewoning',
  'Zonnepanelen en PV-omvormers',
  'Thuisbatterijen en energieopslag',
  'Laadpalen en elektrische voertuigen',
  'Warmtepompen',
  'Elektrische beveiligingen',
  'Slim energiebeheer',
  'Virtuele technische werkplaats',
  'Eindproject: De slimme energiewoning'
];
const STEPS = ['Ontdek', 'Begrijp', 'Onderzoek', 'Lees het schema', 'Simuleer', 'Oefen', 'Controleer jezelf', 'Toon wat je kunt'];
const STORAGE_KEY = 'tsm-hernieuwbaar-progress-v2';
const REFLECTIONS_KEY = 'tsm-hernieuwbaar-reflections-v1';
const MAIN_STORAGE_KEY = 'tsm-voltlab-v2-modules';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let progress = {};
try { progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (_) { progress = {}; }
let reflections = {};
try { reflections = JSON.parse(localStorage.getItem(REFLECTIONS_KEY) || '{}') || {}; } catch (_) { reflections = {}; }
const chapterSteps = {};
for (let i=0; i<CHAPTERS.length; i++) {
  const saved = progress.chapterSteps && progress.chapterSteps[String(i)];
  const legacy = i===0 && Array.isArray(progress.chapter1Steps) ? progress.chapter1Steps : null;
  const source = Array.isArray(saved) && saved.length===8 ? saved : legacy && legacy.length===8 ? legacy : null;
  chapterSteps[String(i)] = source ? source.map(Boolean) : progress[String(i)]===true ? Array(8).fill(true) : Array(8).fill(false);
}
let currentChapter = 0;
let currentStep = 0;
let stepDone = chapterSteps['0'];
let toastTimer = null;

function chapterIsDone(index) { return Boolean(chapterSteps[String(index)] && chapterSteps[String(index)].every(Boolean)); }
function completedChapters() { return CHAPTERS.filter((_, i) => chapterIsDone(i)).length; }
function saveProgress() {
  chapterSteps[String(currentChapter)] = [...stepDone];
  const next = {...progress, chapter1Steps:[...chapterSteps['0']], chapterSteps:{...chapterSteps}};
  CHAPTERS.forEach((_,i) => { next[String(i)] = chapterIsDone(i); });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    progress = next;
    let main = {};
    try { main = JSON.parse(localStorage.getItem(MAIN_STORAGE_KEY) || '{}') || {}; } catch (_) { main = {}; }
    main.done = main.done || {};
    main.done.M19 = CHAPTERS.every((_, i) => chapterIsDone(i));
    localStorage.setItem(MAIN_STORAGE_KEY, JSON.stringify(main));
    return true;
  } catch (_) {
    progress = next;
    showToast('De voortgang kon niet op dit toestel bewaard worden.');
    return false;
  }
}
function showToast(message) {
  const el = $('#m19Toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}
function scrollTop() { window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }

function chapterHeading(step, title, lead, chip='LPD 36 · BASIS') {
  return `<section class="m19-panel m19-step-header"><div class="m19-chapter-head"><div><span class="m19-eyebrow">HOOFDSTUK 01 · ${String(step+1).padStart(2,'0')} / 08 · ${esc(STEPS[step].toUpperCase())}</span><h2>${title}</h2><p>${lead}</p></div><span class="m19-chip"><i class="m19-chip-dot"></i>${chip}</span></div></section>`;
}
function callout(title, text, type='') {
  return `<div class="m19-callout ${type}"><span class="m19-callout-mark">${type==='danger'?'!':type==='warning'?'!':'i'}</span><div><strong>${title}</strong>${text}</div></div>`;
}
function sourceLinks() {
  return `<div class="m19-ref-list" aria-label="Officiële informatie"><a href="https://pro.g-o.be/download/GOPRO-1830562155-27746/GO%20SO%203de%20graad%20arbeidsmarktgerichte%20finaliteit%20-%20leerplan%20Elektrische%20installaties%20wijzigingen" target="_blank" rel="noopener"><span>GO! · Leerplan Elektrische installaties, 3de graad</span><small>Leerplan ↗</small></a><a href="https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de" target="_blank" rel="noopener"><span>FOD Economie · actuele AREI-boeken</span><small>AREI ↗</small></a><a href="https://www.synergrid.be/nl/documentencentrum/technische-voorschriften/elektriciteit" target="_blank" rel="noopener"><span>Synergrid · technische voorschriften elektriciteit</span><small>Netkoppeling ↗</small></a><a href="https://www.synergrid.be/nl/homologatie/elektriciteit/decentrale-productie-eenheden" target="_blank" rel="noopener"><span>Synergrid · homologatie decentrale productie</span><small>C10/26 ↗</small></a><a href="https://www.fluvius.be/nl/groene-energie/zonnepanelen/verplichtingen" target="_blank" rel="noopener"><span>Fluvius · zonnepanelen aanmelden en veilig aansluiten</span><small>Netbeheer ↗</small></a></div>`;
}

const stepRenderers = [
  renderDiscover,
  renderUnderstand,
  renderInvestigate,
  renderConnect,
  renderSimulate,
  renderPractice,
  renderSelfCheck,
  renderShowWhatYouCan
];

function renderDiscover() {
  const sharedHome = window.TSMartHome
    ? window.TSMartHome.renderMarkup()
    : '<section class="m19-panel"><p>De interactieve woning wordt geladen. Vernieuw de pagina als de 3D-scène niet start.</p></section>';
  return `${chapterHeading(0,'Ontdek de slimme energiewoning','Verken de woning van buiten, stap via de voordeur de technische ruimte binnen en inspecteer de energie-installaties van dichtbij.')}
    <div class="m19-home-intro"><span class="m19-kicker">LPD 36 · ONDERZOEKEN IN EEN VEILIGE VIRTUELE OMGEVING</span><h2>Van nachtelijke woning tot open verdeelbord.</h2><p>Gebruik dag- en nachtlicht, draai rond de woning en ga echt door de deuropening naar de afzonderlijke technische ruimte. Klik daarna toestellen aan voor een 3D-focus, principeschema en interactieve modelproef.</p></div>
    ${sharedHome}
    <section class="m19-panel"><h3 class="m19-card-title">Na dit onderdeel kun je …</h3><div class="m19-two-col"><article class="m19-info-card"><div class="m19-iconline"><span class="m19-iconbox">01</span><div><h3>Herkennen</h3><p>de belangrijkste energievoorzieningen herkennen en hun functie benoemen.</p></div></div></article><article class="m19-info-card"><div class="m19-iconline"><span class="m19-iconbox">02</span><div><h3>Volgen</h3><p>de conceptuele energieroute naar verbruik, opslag en net beschrijven.</p></div></div></article><article class="m19-info-card"><div class="m19-iconline"><span class="m19-iconbox">03</span><div><h3>Redeneren</h3><p>vermogen in kW onderscheiden van energie in kWh en modelstromen verklaren.</p></div></div></article><article class="m19-info-card"><div class="m19-iconline"><span class="m19-iconbox">04</span><div><h3>Afbakenen</h3><p>een principeschema onderscheiden van een echt installatieontwerp.</p></div></div></article></div></section>`;
}
function renderUnderstand() {
  return `${chapterHeading(1,'Van zonlicht naar bruikbare energie','Eerst begrijpen we de hoofdfuncties. De werkelijke opbouw kan per toestel, fabrikant en installatie verschillen; we starten daarom met een blokschema, niet met klemmen of kabels.')}
    <section class="m19-panel"><h3 class="m19-card-title">De conceptuele energieketen</h3><div class="m19-flow"><article class="m19-flow-item"><span class="flow-n">01 · OPWEKKEN</span><b>PV-modules</b><small>Zonlicht wordt omgezet in elektrische energie; aan de PV-zijde is die gelijkstroom (DC).</small></article><article class="m19-flow-item"><span class="flow-n">02 · OMZETTEN</span><b>Omvormer</b><small>De omvormer verzorgt de omzetting en systeemfuncties die bij de gekozen installatie horen.</small></article><article class="m19-flow-item"><span class="flow-n">03 · GEBRUIKEN</span><b>Woning</b><small>Opwekking kan op hetzelfde moment een deel van de elektrische vraag dekken.</small></article><article class="m19-flow-item"><span class="flow-n">04 · UITWISSELEN</span><b>Opslag of net</b><small>Bij overschot of tekort kan de energieroute veranderen, afhankelijk van de configuratie.</small></article></div><p class="m19-muted" style="margin-top:12px">Functioneel schema op hoofdlijnen. Een batterij kan bijvoorbeeld op verschillende manieren deel uitmaken van het systeem; de tekening legt geen vaste koppeling vast.</p></section>
    <section class="m19-panel"><h3 class="m19-card-title">Twee begrippen die je niet mag verwarren</h3><div class="m19-two-col"><article class="m19-info-card"><div class="m19-iconline"><span class="m19-iconbox">kW</span><div><h3>Vermogen: op een moment</h3><p>Vermogen beschrijft hoe snel energie wordt omgezet of gebruikt. Een momentane waarde kan dus veranderen als zon, toestel of regeling verandert.</p></div></div></article><article class="m19-info-card"><div class="m19-iconline"><span class="m19-iconbox">kWh</span><div><h3>Energie: over een tijdsduur</h3><p>Energie telt het vermogen op over tijd. Een meter registreert energie-uitwisseling; een momentopname van vermogen is niet hetzelfde als een verbruik over een periode.</p></div></div></article></div><div class="m19-example"><span class="m19-eyebrow">EENVOUDIG REKENVOORBEELD · GEEN TOESTELSPECIFICATIE</span><div class="m19-example-equation"><b>1 kW</b><span>×</span><b>3 uur</b><span>=</span><b>3 kWh</b></div><p>Als een verbruiker in dit vereenvoudigde voorbeeld gedurende drie uur constant 1 kW gebruikt, komt dat overeen met 3 kWh energie. Verliezen en wisselende belasting zijn hier buiten beschouwing gelaten.</p></div></section>
    <section class="m19-panel"><div class="m19-two-col"><article class="m19-info-card"><h3>Digitale meter</h3><p>Meet en registreert de uitwisseling met het net volgens de geldende meetinrichting en regels. De meter alleen beslist niet wanneer toestellen starten.</p></article><article class="m19-info-card"><h3>Energiemanagement</h3><p>Een regeling kan informatie over productie en verbruik gebruiken om keuzes te ondersteunen. Welke signalen en toestellen gekoppeld zijn, verschilt per systeem.</p></article></div><div class="m19-separator"></div>${callout('Denk in functies, niet in universele aansluitschema’s.','Eerst benoem je bron, omzetting, verbruik, opslag en netuitwisseling. De exacte elektrische aansluiting controleer je later aan de hand van het echte toestel en de bijbehorende documentatie.','warning')}</section>`;
}

const investigations = {
  sunny: {correct:'a', feedback:'Juist. Opwekking kan eerst het gelijktijdige verbruik dekken. Een eventueel overschot kan, afhankelijk van systeem en regeling, naar opslag of het net gaan.'},
  evening: {correct:'b', feedback:'Juist. Zonder actuele PV-opwekking komt energie voor de woning uit beschikbare opslag als die kan leveren; de resterende vraag kan uit het net komen. Dat hangt af van laadstatus en regeling.'},
  busy: {correct:'c', feedback:'Juist. Als de vraag groter is dan de actuele PV-opwekking, is er een tekort in het momentane energiebalansmodel. Beschikbare opslag kan helpen; anders is netafname mogelijk.'}
};
function renderInvestigate() {
  return `${chapterHeading(2,'Onderzoek drie momenten in één dag','De energiewoning verandert voortdurend. Voorspel bij elk scenario welke route logisch is. Dit zijn kwalitatieve voorbeelden: er wordt geen installatievermogen of productgedrag gespecificeerd.')}
    <section class="m19-panel"><div class="m19-scenario-grid">
      ${scenarioCard('sunny','01 · ZONNIGE MIDDAG','De PV-opwekking is op dit moment groter dan het verbruik in huis. Wat is de beste uitleg?',[['a','PV kan eerst het gelijktijdige verbruik dekken; een overschot kan naar opslag of het net gaan.'],['b','De digitale meter slaat het overschot automatisch op in de batterij.'],['c','De panelen stoppen zodra de woning weinig verbruikt.']])}
      ${scenarioCard('evening','02 · AVOND','De zon levert op dit moment geen PV-opwekking. Er is een batterij aanwezig, maar de werkelijke laadstatus is niet gegeven. Wat concludeer je?',[['a','De batterij levert altijd alle benodigde energie, ongeacht laadstatus.'],['b','Opslag kan helpen als die beschikbaar is; anders of daarna kan energie uit het net komen.'],['c','De digitale meter zet opgeslagen gelijkstroom om naar wisselstroom.']])}
      ${scenarioCard('busy','03 · MEER VRAAG','Meerdere verbruikers werken tegelijk en de PV-opwekking dekt niet alles. Welke uitspraak klopt?',[['a','De woning kan geen energie gebruiken zolang er PV-panelen zijn.'],['b','Elk overschot en elk tekort wordt altijd door de batterij weggewerkt.'],['c','Er is een tekort tegenover de actuele PV-opwekking; opslag of netafname kan dat opvangen, afhankelijk van de situatie.']])}
    </div><div class="m19-separator"></div><div class="m19-skill-note"><b>Onderzoeksvraag:</b> waarom is het niet genoeg om alleen te weten dat er zonnepanelen zijn? Denk aan het tijdstip, de actuele verbruikers en de instellingen van het systeem.</div></section>
    <section class="m19-panel"><h3 class="m19-card-title">Kernidee</h3><div class="m19-facts"><div class="m19-fact"><b>PV ≥ vraag</b><span>De woning kan op dat moment PV-energie gebruiken; er kan overschot ontstaan.</span></div><div class="m19-fact"><b>PV &lt; vraag</b><span>Er blijft een vraag over; opslag of netafname kan een rol spelen.</span></div><div class="m19-fact"><b>Geen vaste route</b><span>Regeling, configuratie en toestand van toestellen zijn bepalend.</span></div></div></section>`;
}
function scenarioCard(id, label, question, answers) {
  return `<article class="m19-scenario-card" data-scenario="${id}"><span class="m19-eyebrow">${label}</span><h3>${question}</h3><div class="m19-scenario-answers">${answers.map(([value,text])=>`<button type="button" data-investigation="${id}" data-choice="${value}" aria-pressed="false">${text}</button>`).join('')}</div><p class="m19-answer-note" id="investigation-${id}" aria-live="polite"></p></article>`;
}

function renderConnect() {
  return `${chapterHeading(3,'Lees het principeschema: volg eerst de functies','Een installateur begint niet met “een draad ergens in steken”. Je leest de opdracht en documentatie, herkent wat elk blok doet en volgt de energieroute. Aansluitgegevens worden hier bewust niet verzonnen.')}
    <section class="m19-panel"><h3 class="m19-card-title">Blokschema: volg de energieroute</h3><p class="m19-body">Zo lees je de hoofdlijn van een netgekoppeld PV-systeem. De afbeelding toont functies en mogelijke systeemrelaties, geen toestelklemmen, geleiderkeuze of uitvoeringsdetails.</p><div class="m19-block-diagram" role="img" aria-label="Conceptueel blokschema: zonlicht, PV-modules, omvormer, woningverbruik en net; batterijconfiguratie afhankelijk van systeem"><div class="m19-block-node source"><span>BRON</span><b>Zonlicht</b><small>energiebron</small></div><span class="m19-block-arrow">→</span><div class="m19-block-node"><span>PV-ZIJDE</span><b>PV-modules</b><small>gelijkstroom · DC</small></div><span class="m19-block-arrow">→</span><div class="m19-block-node key"><span>OMZETTEN</span><b>Omvormer</b><small>functies volgens toestel</small></div><span class="m19-block-arrow">→</span><div class="m19-block-node"><span>INSTALLATIE</span><b>Woning</b><small>actuele verbruikers</small></div><div class="m19-block-branch"><div class="m19-branch-bubble"><b>Opslag</b><small>koppeling systeemafhankelijk</small></div><div class="m19-branch-bubble"><b>Net / meter</b><small>uitwisseling en registratie</small></div><div class="m19-branch-bubble"><b>EV · warmtepomp</b><small>verbruikers in de woning</small></div></div></div>
    <div class="m19-separator"></div><h3 class="m19-card-title">Zet de hoofdfuncties in volgorde</h3><p class="m19-body">Kies per vak de volgende stap in het eenvoudige PV-naar-verbruik-pad.</p><div class="m19-sequence-grid">${[1,2,3,4].map((n)=>`<label class="m19-sequence-slot"><span>${String(n).padStart(2,'0')}</span><select aria-label="Stap ${n}" data-sequence-step="${n-1}"><option value="">Kies een functie …</option><option value="pv">PV-modules leveren energie</option><option value="inverter">Omvormer verzorgt omzetting</option><option value="distribution">Energie komt beschikbaar voor de woninginstallatie</option><option value="loads">Verbruikers gebruiken energie</option></select></label>`).join('')}</div><button type="button" class="m19-btn m19-check-sequence" data-check-sequence>Controleer de volgorde</button><p class="m19-answer-note" id="sequenceFeedback" aria-live="polite"></p></section>
    <section class="m19-panel"><div class="m19-competency-split"><article><b>Wat je hier digitaal oefent</b><p>Functies herkennen, energieroutes lezen, vragen stellen en gegevens uit een documentatiebron zoeken.</p></article><article><b>Wat deze pagina niet doet</b><p>Geen kabelkeuze, klemnummers, beveiligingsselectie, installatieontwerp of beoordeling van een echte aansluiting.</p></article></div><div class="m19-separator"></div>${callout('Voor een echte aansluiting','Gebruik het schema en de installatiehandleiding van het exacte toestel, de actuele AREI-voorschriften en relevante aanwijzingen van fabrikant en netbeheerder. Een conceptueel blokschema is daarvoor onvoldoende.','danger')}<div style="margin-top:14px">${sourceLinks()}</div></section>`;
}

function renderSimulate() {
  return `${chapterHeading(4,'Simuleer de energiebalans','Verander het zonaanbod en de vraag. Kijk hoe de denkroute verschuift tussen rechtstreeks gebruik, mogelijke opslag en uitwisseling met het net.')}
    <section class="m19-panel"><div class="m19-activity-head"><div><span class="m19-eyebrow">INTERACTIEF · CONCEPTUEEL MODEL</span><h3>Wat gebeurt er als de woning meer of minder vraagt?</h3><p>De schuiven gebruiken alleen indexpunten om verhoudingen te tonen.</p></div><span class="m19-chip">GEEN INSTALLATIEWAARDEN</span></div>
      <div class="m19-preset-row"><button type="button" data-sim-preset="sun" class="selected">Zonmoment</button><button type="button" data-sim-preset="evening">Avondmoment</button><button type="button" data-sim-preset="demand">Hoge vraag</button><button type="button" data-sim-preset="reset" class="reset">Herstel</button></div>
      <div class="m19-sim-controls"><label class="m19-slider-row"><span>Zonaanbod <small>indexpunten</small><input id="simPv" type="range" min="0" max="100" value="65" aria-label="Zonaanbod, indexpunten"><b id="simPvValue">65</b></span></label><label class="m19-slider-row"><span>Vraag in de woning <small>indexpunten</small><input id="simLoad" type="range" min="0" max="100" value="40" aria-label="Vraag in de woning, indexpunten"><b id="simLoadValue">40</b></span></label></div>
      <div class="m19-storage-toggle"><div><b>Opslag meenemen in het denkmodel?</b><small>Dit vereenvoudigt de situatie; capaciteit, laadstatus, rendement en omvormerlimieten worden niet gemodelleerd.</small></div><button type="button" id="simStorage" data-storage="false" aria-pressed="false">Opslag: uit</button></div>
      <div class="m19-sim-visual"><div class="m19-sim-node"><span class="m19-sim-icon">PV</span><b>Opwekking</b><strong id="simPvReadout">65</strong><small>indexpunten</small></div><span class="m19-sim-arrow">↔</span><div class="m19-sim-node home"><span class="m19-sim-icon">⌂</span><b>Direct gebruik</b><strong id="simDirectReadout">40</strong><small>indexpunten</small></div><span class="m19-sim-arrow">↔</span><div class="m19-sim-node"><span class="m19-sim-icon">↔</span><b>Opslag / net</b><strong id="simBalanceReadout">25</strong><small>mogelijk overschot</small></div></div>
      <div class="m19-sim-bar" aria-hidden="true"><i id="simPvBar"></i><i id="simLoadBar"></i></div><div class="m19-sim-legend"><span><i></i>zonaanbod</span><span><i></i>vraag</span></div>
      <div class="m19-live-result" id="simResult" aria-live="polite"></div>
      <p class="m19-sim-disclaimer">Dit is een leerindex, geen kW of kWh en geen simulatie van een echt product, AREI-conformiteit, beveiliging, netvoorwaarden of dimensionering. Een echte installatie kan andere verliezen, limieten en regelingen hebben.</p>
    </section>
    <section class="m19-panel"><h3 class="m19-card-title">Reflecteer</h3><p class="m19-body">Welke verandering maakte dat er een tekort of overschot ontstond? Wat weet je nog niet om een echte installatie veilig te beoordelen?</p><div class="m19-reflect-prompts"><span>□ De toestand van opslag</span><span>□ De handleiding van de toestellen</span><span>□ Het actuele installatiedossier</span><span>□ De toepasselijke voorschriften</span></div></section>`;
}

function renderPractice() {
  const units = [
    ['Welke grootheid beschrijft het vermogen op een bepaald moment?','power'],
    ['Welke grootheid past bij een hoeveelheid energie over een periode?','energy'],
    ['Een display toont een momentane vermogenswaarde. Welke eenheid past bij die grootheid?','power']
  ];
  return `${chapterHeading(5,'Oefen de taal van de energiewoning','Kies de juiste begrippen en bouw daarna een hoofdlijn van het systeem op. De kleine getallen in de eenhedenvraag zijn rekenvoorbeelden, geen toestelspecificaties.')}
    <section class="m19-panel"><h3 class="m19-card-title">Oefening A · vermogen of energie?</h3><div class="m19-body"><p>Antwoord op elke vraag. Je krijgt meteen uitleg.</p></div>${units.map(([q, answer], i)=>`<article class="m19-question" data-unit-question data-answer="${answer}"><h4>${i+1}. ${q}</h4><div class="m19-answers"><button type="button" data-kind-choice="power" aria-pressed="false">Vermogen · kW</button><button type="button" data-kind-choice="energy" aria-pressed="false">Energie · kWh</button></div><p class="m19-answer-note" aria-live="polite"></p></article>`).join('')}</section>
    <section class="m19-panel"><h3 class="m19-card-title">Oefening B · volg de route</h3><p class="m19-body">Zet de vier blokken in een logische functionele volgorde, van bron naar verbruiker.</p><div class="m19-sequence-grid practice-sequence">${[1,2,3,4].map(n=>`<label class="m19-sequence-slot"><span>${n}</span><select aria-label="Oefening B, positie ${n}" data-practice-order="${n-1}"><option value="">Kies …</option><option value="source">PV-module</option><option value="converter">Omvormer</option><option value="home">Woninginstallatie</option><option value="consumer">Verbruiker</option></select></label>`).join('')}</div><button type="button" class="m19-btn m19-check-sequence" data-check-practice-order>Controleer</button><p class="m19-answer-note" id="practiceOrderFeedback" aria-live="polite"></p></section>
    <section class="m19-panel"><h3 class="m19-card-title">Oefening C · op dit moment is de vraag groter dan de PV-opwekking</h3><p class="m19-body">Welke uitspraak houdt het best rekening met een echte installatie?</p><div class="m19-choice-grid" id="practiceBalance"><button class="m19-choice" type="button" data-practice-balance="wrong" aria-pressed="false"><b>“De woning stopt met energie gebruiken.”</b><span>Dat is geen correcte beschrijving van de energieroute.</span></button><button class="m19-choice" type="button" data-practice-balance="right" aria-pressed="false"><b>“Opslag kan helpen als die beschikbaar is; het resterende tekort kan uit het net komen.”</b><span>De toestand, instelling en configuratie blijven bepalend.</span></button></div><p class="m19-answer-note" id="practiceBalanceFeedback" aria-live="polite"></p></section>`;
}

const quizQuestions = [
  {q:'Welke energie komt uit de PV-modules aan de PV-zijde?', answers:['Gelijkstroom (DC)','Wisselstroom (AC)','Altijd thermische energie'], correct:0, why:'PV-modules leveren gelijkstroom aan hun DC-zijde; de systeemconfiguratie en omzetting horen bij de verdere installatie.'},
  {q:'Wat is een kernfunctie van een PV-omvormer?', answers:['Energie meten zonder andere functie','Elektrische energie omzetten volgens de systeemtoepassing','De batterij altijd eerst opladen'], correct:1, why:'De omvormer verzorgt omzettings- en systeemfuncties die bij het specifieke toestel horen.'},
  {q:'Wat beschrijft kWh het best?', answers:['Een hoeveelheid energie over een tijdsduur','Een instantane momentane vermogenswaarde','Een type kabel'], correct:0, why:'kWh is een eenheid voor energie; kW is een eenheid voor vermogen.'},
  {q:'De woning vraagt op een moment meer vermogen dan PV op dat moment levert. Wat is mogelijk?', answers:['Opslag kan helpen als beschikbaar; anders kan netafname nodig zijn','De digitale meter maakt het verschil zelf','Er kan nooit energie van het net komen zolang PV-panelen aanwezig zijn'], correct:0, why:'Opslag en netuitwisseling zijn afhankelijk van de werkelijke toestand en systeemregeling.'},
  {q:'Waar haal je de aansluitgegevens van een echt toestel?', answers:['Uit dit digitale blokschema','Uit de handleiding van het exacte toestel, samen met geldende voorschriften','Uit een schatting op basis van de woningtekening'], correct:1, why:'Een conceptueel schema geeft geen klemmen, kabels of beschermingen. Gebruik de actuele documentatie voor het echte toestel en de installatie.'}
];
function renderSelfCheck() {
  return `${chapterHeading(6,'Controleer jezelf','Beantwoord de vragen zonder terug te scrollen. Je krijgt feedback op je digitale kennis. Dit is geen beoordeling van een echte montage- of aansluitvaardigheid.')}
    <section class="m19-panel"><div class="m19-activity-head"><div><span class="m19-eyebrow">DIGITALE ZELFTEST · HOOFDSTUK 1</span><h3>Wat heb je begrepen?</h3><p>Kies per vraag één antwoord en controleer daarna je keuzes.</p></div><span class="m19-chip">5 VRAGEN</span></div>
      <div class="m19-quiz">${quizQuestions.map((item, i)=>`<fieldset class="m19-quiz-question" data-quiz-question="${i}"><legend><span>${String(i+1).padStart(2,'0')}</span>${item.q}</legend><div>${item.answers.map((answer, j)=>`<label><input type="radio" name="m19-q-${i}" value="${j}"><span>${answer}</span></label>`).join('')}</div><p class="m19-quiz-feedback" aria-live="polite"></p></fieldset>`).join('')}</div>
      <div class="m19-quiz-bottom"><button type="button" class="m19-btn" data-submit-quiz>Controleer mijn antwoorden</button><div class="m19-score" id="quizScore" aria-live="polite">Nog niet gecontroleerd <span>—</span></div></div>
    </section><section class="m19-panel"><div class="m19-competency-split"><article><b>Digitale kennis</b><p>Deze zelftest controleert begrippen en redeneringen in een vereenvoudigd model.</p></article><article><b>Echte praktijkvaardigheid</b><p>Wordt niet uit deze quiz afgeleid. Praktische competenties vraagt een leerkracht afzonderlijk te observeren in de werkplaats.</p></article></div></section>`;
}

function renderShowWhatYouCan() {
  return `${chapterHeading(7,'Leg uit wat er gebeurt — en wat je nog moet controleren','Gebruik de kennis van dit hoofdstuk om een praktijksituatie uit te leggen. De digitale opdracht geeft zelfreflectie; echte aansluiting en praktijkbeoordeling blijven apart.')}
    <section class="m19-panel"><div class="m19-activity-head"><div><span class="m19-eyebrow">DIGITALE OPDRACHT · CASUS</span><h3>Een zonnige middag in de woning</h3><p>De PV-opwekking is groter dan het gelijktijdige verbruik. Er is een batterij, maar je kent de configuratie en laadstatus niet.</p></div><span class="m19-chip">LEERUITKOMST · UITLEGGEN</span></div>
      <div class="m19-final-choices"><button type="button" data-final-choice="wrong" aria-pressed="false"><b>A</b><span>De batterij ontvangt altijd alle energie en de meter regelt dat.</span></button><button type="button" data-final-choice="right" aria-pressed="false"><b>B</b><span>PV kan het gelijktijdige verbruik dekken; wat daarna gebeurt hangt af van opslag, regeling en systeemconfiguratie.</span></button><button type="button" data-final-choice="wrong" aria-pressed="false"><b>C</b><span>De PV-modules leveren rechtstreeks dezelfde energie aan elk toestel, zonder verdere systeemfuncties.</span></button></div><p id="finalChoiceFeedback" class="m19-answer-note" aria-live="polite"></p>
      <label class="m19-explanation-label" for="finalExplanation">Leg je antwoord in twee à drie zinnen uit. Wat zou je bij een echt toestel eerst raadplegen?</label><textarea id="finalExplanation" rows="4" placeholder="Ik volg de route van … Voor een echte aansluiting controleer ik eerst …"></textarea><button type="button" class="m19-btn secondary" data-final-selfcheck aria-expanded="false" aria-controls="finalSelfCheck">Toon zelfcontrolepunten</button><div id="finalSelfCheck" class="m19-final-rubric" hidden><b>Zelfcontrole — geen score:</b><ul><li>Ik volg de functie van PV-modules naar omvormer en woningverbruik.</li><li>Ik benoem dat opslag en netuitwisseling afhankelijk zijn van de werkelijke configuratie en toestand.</li><li>Ik verwijs bij een echte aansluiting naar de handleiding van het exacte toestel en actuele voorschriften.</li></ul></div>
    </section>
    <section class="m19-panel m19-practical-assessment"><div class="m19-assessment-heading"><span class="m19-assessment-icon">P</span><div><span class="m19-eyebrow">APARTE PRAKTIJKBEOORDELING</span><h3>Echte aansluitvaardigheid wordt live beoordeeld</h3><p>Deze browser slaat geen praktijkresultaat op en kent geen score toe voor echte aansluitingen.</p></div></div><div class="m19-observation-list"><div><span>01</span><p>De leerling leest de opdracht en raadpleegt de documentatie van het exacte toestel.</p></div><div><span>02</span><p>De leerling benoemt welke gegevens nog ontbreken en vraagt hulp wanneer de informatie niet volstaat.</p></div><div><span>03</span><p>De leerling volgt de veiligheidsafspraken van de werkplaats en de instructies van de leerkracht.</p></div><div><span>04</span><p>De leerling toont de gevraagde handelingen op een daarvoor voorziene oefenopstelling; beoordeling gebeurt door de leerkracht.</p></div></div><p class="m19-muted">In de vervolghoofdstukken worden de leerdoelen rond warmtepompaansluitingen (LE36.7) en beveiligingscomponenten (LE36.8) afzonderlijk opgebouwd en getoetst. Hoofdstuk 1 biedt daarvoor alleen de basis; deze digitale route dekt die praktijkdoelen niet af.</p>${callout('Niet afleiden uit een simulator.','Een goed digitaal antwoord bewijst geen beheersing van een echte elektrische aansluiting. De leerkracht beoordeelt die competentie afzonderlijk volgens de opdracht, actuele voorschriften en fabrikantdocumentatie.','warning')}</section>
    <section class="m19-panel"><h3 class="m19-card-title">Officiële informatie om later te raadplegen</h3><p class="m19-body">Regelgeving en netvoorwaarden kunnen wijzigen. Controleer de actuele publicaties en vraag bij een echte installatie na wat voor die concrete situatie geldt.</p><div style="margin-top:14px">${sourceLinks()}</div></section>`;
}

function renderCurrentStep() {
  if (currentChapter === 0 && stepRenderers[currentStep]) return stepRenderers[currentStep]();
  if (window.M19Course) return window.M19Course.renderStep(currentChapter,currentStep);
  return `<section class="m19-panel"><h2>${esc(CHAPTERS[currentChapter]||'Module 19')}</h2><p>De lesinhoud wordt geladen. Vernieuw de pagina als dit bericht blijft staan.</p></section>`;
}

function updateProgressUI() {
  const completed = completedChapters();
  const percent = Math.round(completed / CHAPTERS.length * 100);
  $('#sideCount').textContent = `${completed} / ${CHAPTERS.length}`;
  $('#rightCount').textContent = `${percent}%`;
  $('#sideBar').style.width = `${percent}%`;
  $('#rightBar').style.width = `${percent}%`;
  const stepCount = stepDone.filter(Boolean).length;
  $('#chapterEyebrow').textContent = `HOOFDSTUK ${String(currentChapter+1).padStart(2,'0')} / ${String(CHAPTERS.length).padStart(2,'0')}`;
  $('#chapterProgressText').textContent = `${stepCount} van ${STEPS.length} stappen afgerond`;
  $('#chapterProgressBar').style.width = `${Math.round(stepCount / STEPS.length * 100)}%`;
  $('#stepTrack').innerHTML = STEPS.map((name, i) => `<button type="button" data-step="${i}" class="${i===currentStep?'active ':''}${stepDone[i]?'done':''}" aria-label="${esc(name)}${stepDone[i]?', afgerond':''}" aria-current="${i===currentStep?'step':'false'}"><span></span><span class="step-name">${esc(name)}</span></button>`).join('');
  $('#rightChapterIndex').textContent = String(currentChapter+1).padStart(2,'0');
  $('#rightChapterTitle').textContent = CHAPTERS[currentChapter];
  const courseChapter = currentChapter>0 && window.M19Course ? window.M19Course.chapters[currentChapter-1] : null;
  $('#rightChapterDescription').textContent = courseChapter ? courseChapter.description : 'Verken de energieketen en ontdek de rol van elk toestel.';
}
function renderNavigation() {
  $('#lessonNav').innerHTML = CHAPTERS.map((title, i) => {
    const done = chapterIsDone(i);
    return `<button type="button" class="${i===currentChapter?'active ':''}${done?'done':''}" data-chapter="${i}" ${i===currentChapter?'aria-current="step"':''}><span class="number">${String(i+1).padStart(2,'0')}</span><span>${esc(title)}</span><span class="navcheck">${done?'✓':''}</span></button>`;
  }).join('');
}
function render() {
  updateProgressUI();
  renderNavigation();
  document.title = `${CHAPTERS[currentChapter]} · Hernieuwbare energie | TSmartLabs`;
  $('#lessonContent').innerHTML = renderCurrentStep();
  const reflectionInput = $('#m19CourseExplain');
  if (reflectionInput) reflectionInput.value = typeof reflections[String(currentChapter)] === 'string' ? reflections[String(currentChapter)] : '';
  const previous = $('#previous');
  previous.textContent = currentStep === 0 ? '← Vorig hoofdstuk' : '← Vorige stap';
  previous.disabled = currentChapter === 0 && currentStep === 0;
  const next = $('#next');
  if (currentStep < STEPS.length-1) {
    next.disabled = false;
    next.innerHTML = `${stepDone[currentStep]?'Volgende stap':'Stap doorlopen & verder'} <svg><use href="#m19-arrow"/></svg>`;
  } else if (currentChapter < CHAPTERS.length-1) {
    next.disabled = false;
    next.innerHTML = `${stepDone[currentStep]?'Volgend hoofdstuk':'Stap afronden & volgend hoofdstuk'} <svg><use href="#m19-arrow"/></svg>`;
  } else {
    next.disabled = stepDone[currentStep];
    next.textContent = stepDone[currentStep] ? 'Module 19 afgerond ✓' : 'Markeer de laatste digitale stap';
  }
  setupStep(currentChapter,currentStep);
}
function setupStep(chapter,step) {
  if (chapter === 0 && step === 0 && window.TSMartHome) window.TSMartHome.mount();
  else if (window.TSMartHome) window.TSMartHome.destroy();
  if (chapter === 0 && step === 4) updateSimulator();
  else if (chapter > 0 && step === 4 && window.M19Course) window.M19Course.refreshSimulation($('#lessonContent'),chapter);
}
function focusStepHeading() {
  const heading = $('#lessonContent h2');
  if (!heading) return;
  heading.setAttribute('tabindex','-1');
  heading.focus({preventScroll:true});
}
function navigateStep(index) {
  if (index < 0 || index >= STEPS.length) return;
  currentStep = index;
  render();
  scrollTop();
  focusStepHeading();
}
function navigateChapter(index,step=0) {
  if (index < 0 || index >= CHAPTERS.length) return;
  currentChapter = index;
  currentStep = Math.max(0,Math.min(STEPS.length-1,step));
  stepDone = chapterSteps[String(currentChapter)];
  render();
  scrollTop();
  focusStepHeading();
}
function nextStep() {
  if (!stepDone[currentStep]) {
    stepDone[currentStep] = true;
    chapterSteps[String(currentChapter)] = [...stepDone];
    saveProgress();
  }
  if (currentStep < STEPS.length - 1) {
    currentStep++;
    render();
    scrollTop();
    focusStepHeading();
  } else if (currentChapter < CHAPTERS.length - 1) {
    navigateChapter(currentChapter+1,0);
  } else {
    render();
    focusStepHeading();
    showToast('Module 19 is afgerond. Digitale leerstappen zijn geregistreerd; praktijkvaardigheden worden apart beoordeeld.');
  }
}
function previousStep() {
  if (currentStep > 0) navigateStep(currentStep-1);
  else if (currentChapter > 0) navigateChapter(currentChapter-1,STEPS.length-1);
}

function checkSequence(selector, feedbackEl, answer, correctMessage, wrongMessage) {
  const values = $$(selector).map(el => el.value);
  const feedback = $(feedbackEl);
  if (values.some(v => !v)) {
    feedback.className = 'm19-answer-note incorrect';
    feedback.textContent = 'Vul eerst alle vier de plaatsen in.';
    return;
  }
  const good = values.every((v, i) => v === answer[i]);
  feedback.className = `m19-answer-note ${good?'correct':'incorrect'}`;
  feedback.textContent = good ? correctMessage : wrongMessage;
}

function updateSimulator() {
  const pv = $('#simPv');
  const load = $('#simLoad');
  const storageBtn = $('#simStorage');
  if (!pv || !load || !storageBtn) return;
  const supply = Number(pv.value);
  const demand = Number(load.value);
  const storage = storageBtn.dataset.storage === 'true';
  const direct = Math.min(supply, demand);
  const surplus = Math.max(0, supply-demand);
  const deficit = Math.max(0, demand-supply);
  $('#simPvValue').textContent = String(supply);
  $('#simLoadValue').textContent = String(demand);
  $('#simPvReadout').textContent = String(supply);
  $('#simDirectReadout').textContent = String(direct);
  $('#simBalanceReadout').textContent = String(surplus || deficit);
  const label = surplus ? 'mogelijk overschot' : deficit ? 'nog nodig' : 'in balans';
  $('#simBalanceReadout').nextElementSibling.textContent = label;
  $('#simPvBar').style.width = `${supply}%`;
  $('#simLoadBar').style.width = `${demand}%`;
  const result = $('#simResult');
  if (supply === demand) {
    result.innerHTML = '<b>In dit vereenvoudigde model:</b> het zonaanbod en de vraag zijn gelijk. De berekening laat geen verschil zien om op te slaan of uit te wisselen.';
  } else if (surplus > 0 && storage) {
    result.innerHTML = '<b>Overschot in dit model:</b> het zonaanbod dekt de vraag. De ingeschakelde opslag neemt het resterende indexverschil op. Een echte batterij heeft eigen laadstatus, grenzen, omzettingsverliezen en regeling.';
  } else if (surplus > 0) {
    result.innerHTML = '<b>Overschot in dit model:</b> het zonaanbod dekt de vraag. Het resterende indexverschil kan in een echte installatie naar opslag of het net gaan, afhankelijk van configuratie en regels.';
  } else if (storage) {
    result.innerHTML = '<b>Tekort in dit model:</b> het zonaanbod dekt een deel van de vraag; de ingeschakelde opslag vult in dit vereenvoudigde model het verschil aan. Dit veronderstelt dat opslag voldoende beschikbaar is.';
  } else {
    result.innerHTML = '<b>Tekort in dit model:</b> het zonaanbod dekt een deel van de vraag. De rest kan in een echte situatie uit het net komen, afhankelijk van de installatie.';
  }
  storageBtn.setAttribute('aria-pressed', String(storage));
  storageBtn.textContent = `Opslag: ${storage?'aan':'uit'}`;
}

function checkQuiz() {
  let score = 0;
  let answered = 0;
  quizQuestions.forEach((item, i) => {
    const question = $(`[data-quiz-question="${i}"]`);
    const choice = $(`input[name="m19-q-${i}"]:checked`, question);
    const feedback = $('.m19-quiz-feedback', question);
    if (!choice) {
      feedback.className = 'm19-quiz-feedback unanswered';
      feedback.textContent = 'Kies eerst een antwoord.';
      return;
    }
    answered++;
    const correct = Number(choice.value) === item.correct;
    if (correct) score++;
    feedback.className = `m19-quiz-feedback ${correct?'correct':'incorrect'}`;
    feedback.textContent = `${correct?'Juist.':'Nog niet.'} ${item.why}`;
  });
  const output = $('#quizScore');
  if (answered < quizQuestions.length) {
    output.innerHTML = `Beantwoord alle vragen <span>${answered}/${quizQuestions.length} ingevuld</span>`;
  } else {
    output.innerHTML = `Digitale zelftest <span>${score} / ${quizQuestions.length} juist · geen praktijkcijfer</span>`;
  }
}

$('#previous').addEventListener('click', previousStep);
$('#next').addEventListener('click', nextStep);
$('#stepTrack').addEventListener('click', event => {
  const button = event.target.closest('[data-step]');
  if (button) navigateStep(Number(button.dataset.step));
});
$('#lessonNav').addEventListener('click', event => {
  const button = event.target.closest('[data-chapter]');
  if (!button || button.disabled) return;
  navigateChapter(Number(button.dataset.chapter),0);
});
$('#lessonContent').addEventListener('click', event => {
  if (window.TSMartHome && window.TSMartHome.handleClick(event)) return;
  if (window.M19Course && window.M19Course.handleClick(event,currentChapter,currentStep)) return;
  const jump = event.target.closest('[data-jump-step]');
  if (jump) { navigateStep(Number(jump.dataset.jumpStep)); return; }
  const investigation = event.target.closest('[data-investigation]');
  if (investigation) {
    const {investigation: id, choice} = investigation.dataset;
    const scenario = investigation.closest('.m19-scenario-card');
    const correct = investigations[id].correct === choice;
    $$('button[data-investigation]', scenario).forEach(button => button.setAttribute('aria-pressed', String(button === investigation)));
    const feedback = $(`#investigation-${id}`);
    feedback.className = `m19-answer-note ${correct?'correct':'incorrect'}`;
    feedback.textContent = correct ? investigations[id].feedback : 'Denk opnieuw aan wat er op dit moment wordt opgewekt en gevraagd. Opslag en meter hebben niet automatisch dezelfde functie.';
    return;
  }
  const kindChoice = event.target.closest('[data-kind-choice]');
  if (kindChoice) {
    const question = kindChoice.closest('[data-unit-question]');
    const correct = kindChoice.dataset.kindChoice === question.dataset.answer;
    const options = $$('[data-kind-choice]', question);
    options.forEach(button => { button.setAttribute('aria-pressed', String(button === kindChoice)); button.classList.toggle('selected', button === kindChoice); });
    const feedback = $('.m19-answer-note', question);
    feedback.className = `m19-answer-note ${correct?'correct':'incorrect'}`;
    const explanations = [
      'Vermogen beschrijft hoeveel energie per tijdseenheid wordt omgezet of gebruikt; kW is een eenheid van vermogen.',
      'Energie over een periode kan je uitdrukken in kWh.',
      'kW is de eenheid van vermogen; kWh is de eenheid van energie. Een momentane kW-waarde is dus geen energietotaal.'
    ];
    const index = $$('.m19-question[data-unit-question]').indexOf(question);
    feedback.textContent = correct ? `Juist. ${explanations[index]}` : `Kijk nog eens naar de eenheid. ${explanations[index]}`;
    return;
  }
  const balance = event.target.closest('[data-practice-balance]');
  if (balance) {
    const correct = balance.dataset.practiceBalance === 'right';
    $$('#practiceBalance button').forEach(button => { button.classList.toggle('selected', button === balance); button.setAttribute('aria-pressed', String(button === balance)); });
    const feedback = $('#practiceBalanceFeedback');
    feedback.className = `m19-answer-note ${correct?'correct':'incorrect'}`;
    feedback.textContent = correct ? 'Juist. Dit is een kwalitatieve redenering; de werkelijke opslag en netuitwisseling zijn installatieafhankelijk.' : 'Niet helemaal. Verbruik stopt niet automatisch. Denk aan mogelijke opslag en netuitwisseling.';
    return;
  }
  const finalChoice = event.target.closest('[data-final-choice]');
  if (finalChoice) {
    const correct = finalChoice.dataset.finalChoice === 'right';
    $$('[data-final-choice]').forEach(button => { button.setAttribute('aria-pressed', String(button === finalChoice)); button.classList.toggle('selected', button === finalChoice); });
    const feedback = $('#finalChoiceFeedback');
    feedback.className = `m19-answer-note ${correct?'correct':'incorrect'}`;
    feedback.textContent = correct ? 'Juist. Je koppelt de energie aan de gelijktijdige vraag en benoemt wat nog onzeker is over het systeem.' : 'Kijk opnieuw naar de functies: meten, opslaan, omzetten en verbruiken zijn verschillende rollen.';
    return;
  }
  if (event.target.closest('[data-check-sequence]')) {
    checkSequence('[data-sequence-step]', '#sequenceFeedback', ['pv','inverter','distribution','loads'], 'Goed gelezen. Van PV-modules via de omvormer komt energie beschikbaar voor de woning en haar verbruikers.', 'Controleer de rol van de omvormer en zet de stappen van bron naar verbruiker.');
    return;
  }
  if (event.target.closest('[data-check-practice-order]')) {
    checkSequence('[data-practice-order]', '#practiceOrderFeedback', ['source','converter','home','consumer'], 'Correct. Bron → omzetting → woninginstallatie → verbruiker.', 'Zet eerst de bron, daarna de omzetting en vervolgens de installatie en verbruiker.');
    return;
  }
  if (event.target.closest('[data-sim-preset]')) {
    const preset = event.target.closest('[data-sim-preset]').dataset.simPreset;
    const values = {sun:[75,35], evening:[0,45], demand:[35,75], reset:[65,40]}[preset];
    $('#simPv').value = values[0]; $('#simLoad').value = values[1];
    $$('#lessonContent [data-sim-preset]').forEach(button => button.classList.toggle('selected', button.dataset.simPreset === preset));
    updateSimulator();
    return;
  }
  if (event.target.closest('#simStorage')) {
    const button = event.target.closest('#simStorage');
    button.dataset.storage = String(button.dataset.storage !== 'true');
    updateSimulator();
    return;
  }
  if (event.target.closest('[data-submit-quiz]')) { checkQuiz(); return; }
  if (event.target.closest('[data-final-selfcheck]')) {
    const rubric = $('#finalSelfCheck');
    rubric.hidden = !rubric.hidden;
    const button = event.target.closest('[data-final-selfcheck]');
    button.textContent = rubric.hidden ? 'Toon zelfcontrolepunten' : 'Verberg zelfcontrolepunten';
    button.setAttribute('aria-expanded', String(!rubric.hidden));
    return;
  }
});
$('#lessonContent').addEventListener('input', event => {
  if (window.TSMartHome && window.TSMartHome.handleInput(event)) return;
  if (window.M19Course && window.M19Course.handleInput(event,currentChapter,currentStep)) return;
  if (event.target.matches('#m19CourseExplain')) {
    reflections[String(currentChapter)] = event.target.value;
    try { localStorage.setItem(REFLECTIONS_KEY, JSON.stringify(reflections)); }
    catch (_) { showToast('Je reflectie kon niet op dit toestel bewaard worden.'); }
    return;
  }
  if (event.target.matches('#simPv, #simLoad')) {
    $$('.m19-preset-row button[data-sim-preset]').forEach(button => button.classList.remove('selected'));
    updateSimulator();
  }
});
$('#lessonContent').addEventListener('change', event => {
  if (window.TSMartHome) window.TSMartHome.handleInput(event);
});
$('#menuBtn').addEventListener('click', () => {
  const sidebar = $('#sidebar');
  const open = sidebar.classList.toggle('open');
  $('#menuBtn').setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', event => {
  if (window.innerWidth <= 800 && !event.target.closest('#sidebar') && !event.target.closest('#menuBtn')) {
    $('#sidebar').classList.remove('open');
    $('#menuBtn').setAttribute('aria-expanded','false');
  }
});

render();
