/* TSmartLabs M24 · PLC Programmeren met Siemens LOGO! — digitale leeromgeving */
const chapters=[
  'Wat is een PLC?',
  'Siemens LOGO! Hardware',
  'Programmeertalen',
  'Ladder Diagram Basis',
  'Eerste Programma',
  'Zelfhoudschakeling',
  'Tijdrelais',
  'Tellers',
  'Veilig schakelen',
  'Virtuele PLC Simulator',
  'Industriële Oefeningen',
  'Evaluatie'
];
const stateKey='tsm-plc-logo-progress-v1';
const moduleKey='tsm-voltlab-v2-modules';
let progress={};
try{progress=JSON.parse(localStorage.getItem(stateKey)||'{}')||{}}catch(e){progress={}}
let selected=0;
const dashboard=document.body.dataset.dashboard||'index.html';
document.querySelectorAll('a[href="index.html"]').forEach(a=>a.href=dashboard);

const panel=(c)=>`<section class="panel">${c}</section>`;
const chapterLine=(n,label='THEORIE')=>`<div class="chapter-line"><span>HOOFDSTUK ${String(n+1).padStart(2,'0')} / ${chapters.length}</span><span>${label}</span></div>`;
const banner=(t,c,cls,ico)=>`<div class="plc-banner ${cls||''}"><div class="ico">${ico||'⚠'}</div><p><b>${t}</b> ${c}</p></div>`;
const note=(t,c)=>banner(t,c,'','●');
const finish=()=>`<div class="finish-box"><p><strong>Klaar met dit hoofdstuk?</strong><br>Markeer het als doorgenomen. Je voortgang blijft bewaard op dit toestel.</p><button class="complete-button ${progress[selected]?'done':''}" id="completeChapter" type="button">${progress[selected]?'✓ Hoofdstuk afgerond':'Hoofdstuk afronden'}</button></div>`;

/* ============ Siemens LOGO! LADDER SYMBOLEN (officiële symboliek) ============ */
/* NO = normaal gesloten ... no: normaal geopend. Siemens LAD-stijl. */
const symNO=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="NO-contact">
 <line x1="6" y1="17" x2="26" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="60" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="26" y="6" width="34" height="22" rx="2" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <line x1="30" y1="6" x2="30" y2="28" stroke="#8a95a1" stroke-width="2"/>
 <line x1="56" y1="6" x2="56" y2="28" stroke="#8a95a1" stroke-width="2"/>
</svg>`;
const symNC=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="NC-contact">
 <line x1="6" y1="17" x2="26" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="60" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="26" y="6" width="34" height="22" rx="2" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <line x1="30" y1="6" x2="30" y2="28" stroke="#8a95a1" stroke-width="2"/>
 <line x1="56" y1="6" x2="56" y2="28" stroke="#8a95a1" stroke-width="2"/>
 <line x1="30" y1="28" x2="56" y2="6" stroke="#8a95a1" stroke-width="2"/>
</svg>`;
const symCoil=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="Coil">
 <line x1="6" y1="17" x2="24" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="62" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="24" y="6" width="38" height="22" rx="11" fill="none" stroke="#8a95a1" stroke-width="2"/>
</svg>`;
const symSet=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="Set-coil">
 <line x1="6" y1="17" x2="24" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="62" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="24" y="6" width="38" height="22" rx="11" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <text x="43" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#8a95a1" font-family="Arial">S</text>
</svg>`;
const symReset=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="Reset-coil">
 <line x1="6" y1="17" x2="24" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="62" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="24" y="6" width="38" height="22" rx="11" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <text x="43" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#8a95a1" font-family="Arial">R</text>
</svg>`;
const symMarker=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="Merker">
 <line x1="6" y1="17" x2="24" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="62" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="24" y="6" width="38" height="22" rx="3" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <text x="43" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#8a95a1" font-family="Arial">M</text>
</svg>`;
const symOutput=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="Uitgang">
 <line x1="6" y1="17" x2="24" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="62" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="24" y="6" width="38" height="22" rx="11" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <text x="43" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#8a95a1" font-family="Arial">Q</text>
</svg>`;
const symInput=()=>`<svg width="86" height="34" viewBox="0 0 86 34" role="img" aria-label="Ingang">
 <line x1="6" y1="17" x2="26" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <line x1="60" y1="17" x2="80" y2="17" stroke="#8a95a1" stroke-width="2"/>
 <rect x="26" y="6" width="34" height="22" rx="2" fill="none" stroke="#8a95a1" stroke-width="2"/>
 <line x1="30" y1="6" x2="30" y2="28" stroke="#8a95a1" stroke-width="2"/>
 <line x1="56" y1="6" x2="56" y2="28" stroke="#8a95a1" stroke-width="2"/>
 <text x="43" y="22" text-anchor="middle" font-size="9" font-weight="900" fill="#8a95a1" font-family="Arial">I</text>
</svg>`;

/* ============ SYMBOL-INFO ============ */
const symData={
  NO:{svg:symNO,name:'NO-contact',code:'Normally Open',desc:'Een <b>NO-contact</b> (normally open) is gesloten als de aangesloten ingang actief is (1). Als het ingangsignaal 0 is, is het contact <b>open</b> en stroomt er geen stroom doorheen. In het ladderdiagram staat de logisch voorwaarde: stroom loopt alleen door als I = 1.'},
  NC:{svg:symNC,name:'NC-contact',code:'Normally Closed',desc:'Een <b>NC-contact</b> (normally closed) is gesloten als de aangesloten ingang <i>niet</i> actief is (0). Bij ingang = 1 opent het contact en stroomt de stroom weg. Gebruik NC voor stop- of noodfuncties die moeten werken als het signaal wegvalt.'},
  coil:{svg:symCoil,name:'Coil',code:'( )',desc:'Een <b>coil</b> zet stroom in een uitgangssignaal om. Wanneer alle voorwaardecontacten voor de coil gesloten zijn (stroom loopt), schakelt de coil actief en gaat de aangesloten uitgang of merker naar 1.'},
  set:{svg:symSet,name:'Set-coil',code:'(S)',desc:'Een <b>set-coil</b> zet het aangesloten merker of uitgang onmiddellijk op 1, zodra de voorwaarde waar is. De set blijft actief totdat een reset-coil het weghaalt — ideaal voor zelfhoudschakelingen.'},
  reset:{svg:symReset,name:'Reset-coil',code:'(R)',desc:'Een <b>reset-coil</b> schakelt het aangesloten merker of uitgang terug naar 0. Gebruik set en reset samen om een merker te laten vasthouden (zelfhouding) of om een functie te herstellen (bijvoorbeeld na een noodstop).'},
  marker:{svg:symMarker,name:'Merker',code:'M',desc:'Een <b>merker</b> is een intern geheugenplaatsje in de PLC. Merken hebben geen fysieke aansluiting — ze slaan een logische staat op die je tussen schakelingen kunt gebruiken, bijvoorbeeld om een eerdere schakeling op te slaan.'},
  output:{svg:symOutput,name:'Uitgang',code:'Q',desc:'Een <b>uitgang</b> schakelt een lichtje, motor, relais of ander apparaat. Uitgangen worden aangeduid met <b>Q</b> (Q1 t/m Q8 op de LOGO!). De uitgang is actief (1) als de voorwaarde van de coil waar is.'},
  input:{svg:symInput,name:'Ingang',code:'I',desc:'Een <b>ingang</b> meet een signaal van buitenaf: een knop, schakelaar, sensor of noodstop. Ingangen worden aangeduid met <b>I</b> (I1 t/m I8 op de LOGO!). De waarde 1 betekent actief, 0 betekent inactief.'}
};

/* ============ MODULE 1: WAT IS EEN PLC? ============ */
const m1=()=>`
${chapterLine(0)}
${panel(`
  <h3>Wat is een PLC?</h3>
  <p class="lead">Een <b>PLC</b> (Programmable Logic Controller) is een klein, robuust industrieel computertje dat schakelingen en machines automatisch bedient. In plaats van met tiendraden en relais schakelingen stijf te bouwen, schrijf je de schakellogica in een programma. Wil je de werking veranderen? Je herschrijft het programma — zonder opnieuw te wiren.</p>
  ${banner('PLC = Programmable Logic Controller','Een programmeerbare logische besturing. De middenman tussen sensoren, knoppen en machines — de kern van industriële automatisering.','tip','⚡')}
  <h4>De werking van een PLC in één blik</h4>
  <p>Een PLC werkt in een <b>scan-cyclus</b>, ontelbare malen per seconde:</p>
  <ol>
    <li><b>Inlezen (INPUT)</b> — de PLC leest de toestand van alle ingangen (knoppen, sensoren, noodstops).</li>
    <li><b>Verwerken (PROCESS)</b> — het programma wordt uitgevoerd: de ladderlogica beslist welke uitgangen actief moeten zijn.</li>
    <li><b>Uitschrijven (OUTPUT)</b> — de PLC schakelt de uitgangen (lampen, motoren, relais).</li>
    <li>De cyclus herhaalt zich — zo snel mogelijk, weer en weer.</li>
  </ol>
  <div class="viz">
    ${plcCycleSvg()}
    <p class="viz-caption">De PLC-cyclus: inlezen → verwerken → uitschrijven, herhaald met grote snelheid.</p>
  </div>
`)}
${panel(`
  <h3>Ingangen</h3>
  <p>Ingangen zijn de <b>sensoren</b> van de PLC: ze brengen informatie van de wereld naar binnen. Een PLC kan inlezen:</p>
  <div class="card-grid">
    <div class="card"><h5>Drukknoppen</h5><p>START, STOP, noodstop — fysieke bediening.</p></div>
    <div class="card"><h5>Schakelaars</h5><p>Positie- of werkingsschakelaars (I1–I8).</p></div>
    <div class="card"><h5>Sensoren</h5><p>Aan-/afvoerdetectie, temperatuur, licht.</p></div>
    <div class="card"><h5>Noodstop</h5><p>Directe, veilige beveiligingssignaal.</p></div>
  </div>
  <p>Een ingang is <b>actief (1)</b> of <b>inactief (0)</b>. Op de Siemens LOGO! zijn de digitale ingangen I1 t/m I8.</p>
  <h4>Uitgangen</h4>
  <p>Uitgangen zijn de <b>verbruikers</b> die de PLC bedient: alles wat de PLC aansteekt of aanstuurt. Op de LOGO! zijn de digitale uitgangen Q1 t/m Q8.</p>
  <div class="card-grid">
    <div class="card"><h5>Lampen</h5><p>Signaalverlichting, statusweergave.</p></div>
    <div class="card"><h5>Motoren</h5><p>Aansturing van motoren via relais.</p></div>
    <div class="card"><h5>Relais</h5><p>Afzonderlijke schakelingen met veel contacten.</p></div>
    <div class="card"><h5>Solenoiden</h5><p>Magneetspoelen, ventilen, kleppen.</p></div>
  </div>
  <h4>Verwerken van signalen</h4>
  <p>Tussen ingang en uitgang slaat de PLC de logica op. De PLC beslist op basis van de ingangstoestand welke uitgang actief moet zijn — dat besluit wordt in het <b>programma</b> vastgelegd. De programmatuur (ladderdiagram, FBD, ST, SFC) is de 'taal' waarin je die regels schrijft.</p>
`)}
${panel(`
  <h3>Verschil tussen klassieke relaissturing en PLC-sturing</h3>
  <table class="cmp-table">
    <tr><th>Klassieke relaissturing</th><th>PLC-sturing</th></tr>
    <tr><td>Schaltlogica zit <b>vast in de bedrading</b> — tiendraden en relais.</td><td>Schaltlogica zit <b>vast in het programma</b> — soft.</td></tr>
    <tr><td>Wijzigen = opnieuw wiren, veel werk.</td><td>Wijzigen = programma aanpassen, in één minuut.</td></tr>
    <tr><td>Veel ruimte, veel draden, veel onderhoud.</td><td>Kleine kast, weinig bedrading, centraal beheer.</td></tr>
    <tr><td>Snelle reactie via massa-schakelingen.</td><td>Scan-cyclus met kleine, voorspelbare vertraging.</td></tr>
    <tr><td>Weinig autonomie — stijf.</td><td>Grote autonomie — timers, tellers, reiksen etc. ingebouwd.</td></tr>
    <tr><td>Moeilijk uit te breiden.</td><td>Uitbreiding via modules en netwerken (Ethernet).</td></tr>
  </table>
  ${banner('Kort samengevat','Relaissturing is zoals een vast elektrisch schema op papier; een PLC is zoals een programma dat je herschreven kunt krijgen. Daarom is de PLC de standaard in moderne industrie.','info','🔁')}
`)}
${panel(`
  <h3>Animatie van de PLC-cyclus</h3>
  <p>Kijk hoe de PLC in de praktijk werkt: hij leest de ingang, beslist en schakelt de uitgang — allemaal in één razendsnelle cyclus.</p>
  <div class="viz">
    ${plcCycleAnimSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="cycleStart">▶ Start cyclus</button>
      <button class="sim-btn" id="cycleStop">■ Stop</button>
      <span class="sim-status" id="cycleStatus">Gestopt</span>
    </div>
  </div>
`)}
${finish()}`;

/* PLC-cyclus visual */
const plcCycleSvg=()=>`<svg class="viz-svg" width="720" height="200" viewBox="0 0 720 200" role="img" aria-label="PLC scan-cyclus">
 <defs>
  <marker id="cycArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00b0a0"/></marker>
 </defs>
 <rect x="10" y="20" width="170" height="160" rx="12" fill="#1c242c" stroke="#3a444e" stroke-width="2"/>
 <text x="95" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#00b0a0">INLEZEN</text>
 <text x="95" y="70" text-anchor="middle" font-size="10" fill="#9aa6b2">INPUT</text>
 <circle cx="95" cy="105" r="14" fill="none" stroke="#3a7fc4" stroke-width="3"/>
 <text x="95" y="110" text-anchor="middle" font-size="10" font-weight="900" fill="#3a7fc4">1</text>
 <text x="95" y="140" text-anchor="middle" font-size="9" fill="#9aa6b2">I1–I8</text>

 <rect x="275" y="20" width="170" height="160" rx="12" fill="#1c242c" stroke="#3a444e" stroke-width="2"/>
 <text x="360" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#00b0a0">VERWERKEN</text>
 <text x="360" y="70" text-anchor="middle" font-size="10" fill="#9aa6b2">PROCESS</text>
 <circle cx="360" cy="105" r="14" fill="none" stroke="#9b6fd4" stroke-width="3"/>
 <text x="360" y="110" text-anchor="middle" font-size="10" font-weight="900" fill="#9b6fd4">P</text>
 <text x="360" y="140" text-anchor="middle" font-size="9" fill="#9aa6b2">programma</text>

 <rect x="540" y="20" width="170" height="160" rx="12" fill="#1c242c" stroke="#3a444e" stroke-width="2"/>
 <text x="625" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#00b0a0">UITSCRIJVEN</text>
 <text x="625" y="70" text-anchor="middle" font-size="10" fill="#9aa6b2">OUTPUT</text>
 <circle cx="625" cy="105" r="14" fill="none" stroke="#ffd60a" stroke-width="3"/>
 <text x="625" y="110" text-anchor="middle" font-size="10" font-weight="900" fill="#ffd60a">Q</text>
 <text x="625" y="140" text-anchor="middle" font-size="9" fill="#9aa6b2">Q1–Q8</text>

 <path d="M242 105 L271 105" stroke="#00b0a0" stroke-width="2.5" marker-end="url(#cycArrow)"/>
 <path d="M447 105 L476 105" stroke="#00b0a0" stroke-width="2.5" marker-end="url(#cycArrow)"/>
 <path d="M615 105 C600 30 130 30 120 105" stroke="#00b0a0" stroke-width="2" stroke-dasharray="6 5" fill="none" marker-end="url(#cycArrow)"/>
 <text x="360" y="192" text-anchor="middle" font-size="10" fill="#9aa6b2">De cyclus herhaalt zich — ontelbare malen per seconde</text>
</svg>`;

/* Animatie PLC-cyclus */
const plcCycleAnimSvg=()=>`<svg class="viz-svg" id="cycleSvg" width="720" height="220" viewBox="0 0 720 220" role="img" aria-label="Animatie van de PLC-cyclus">
 <defs>
  <linearGradient id="cycGlow" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#00b0a0" stop-opacity="0"/>
    <stop offset="0.5" stop-color="#00b0a0" stop-opacity="1"/>
    <stop offset="1" stop-color="#00b0a0" stop-opacity="0"/>
  </linearGradient>
 </defs>
 <rect x="10" y="30" width="170" height="160" rx="12" fill="#1c242c" stroke="#3a444e" stroke-width="2"/>
 <text x="95" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#3a7fc4">INLEZEN</text>
 <rect x="35" y="80" width="120" height="40" rx="8" fill="#0a0e12" stroke="#3a444e"/>
 <text x="95" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#3a7fc4" id="cycInTxt">I1 START: 0</text>
 <circle cx="95" cy="150" r="10" fill="#3a444e" id="cycInDot"/>
 <text x="95" y="178" text-anchor="middle" font-size="9" fill="#9aa6b2">INPUT</text>

 <rect x="275" y="30" width="170" height="160" rx="12" fill="#1c242c" stroke="#3a444e" stroke-width="2"/>
 <text x="360" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#9b6fd4">VERWERKEN</text>
 <rect x="315" y="80" width="90" height="60" rx="8" fill="#0a0e12" stroke="#3a444e"/>
 <text x="360" y="100" text-anchor="middle" font-size="10" font-weight="800" fill="#9b6fd4">programma</text>
 <text x="360" y="118" text-anchor="middle" font-size="9" fill="#9aa6b2" id="cycProcTxt">logica…</text>
 <circle cx="360" cy="150" r="10" fill="#3a444e" id="cycProcDot"/>
 <text x="360" y="178" text-anchor="middle" font-size="9" fill="#9aa6b2">PROCESS</text>

 <rect x="540" y="30" width="170" height="160" rx="12" fill="#1c242c" stroke="#3a444e" stroke-width="2"/>
 <text x="625" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#ffd60a">UITSCRIJVEN</text>
 <rect x="565" y="80" width="120" height="40" rx="8" fill="#0a0e12" stroke="#3a444e"/>
 <text x="625" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#ffd60a" id="cycOutTxt">Q1 LAMP: 0</text>
 <circle cx="625" cy="150" r="10" fill="#3a444e" id="cycOutDot"/>
 <text x="625" y="178" text-anchor="middle" font-size="9" fill="#9aa6b2">OUTPUT</text>

 <path id="cycFlow" d="M180 110 L271 110 M450 110 L536 110" stroke="url(#cycGlow)" stroke-width="4" fill="none" stroke-dasharray="10 8"/>
 <path d="M610 110 C580 20 130 20 80 110" stroke="#3a444e" stroke-width="2" stroke-dasharray="5 6" fill="none"/>
</svg>`;

/* ============ MODULE 2: SIEMENS LOGO! HARDWARE ============ */
const m2=()=>`
${chapterLine(1)}
${panel(`
  <h3>Siemens LOGO! Hardware</h3>
  <p class="lead">De <b>Siemens LOGO!</b> is een compact, betrouwbaar klein PLC voor kleine tot middelgrote automatiseringstaken. Je programmeert hem met <b>LOGO! Soft Comfort</b>, en simuleert en test direct op de computer — geen fysieke hardware nodig voor het ontwikkelen.</p>
  ${banner('De LOGO! in het kort','Een microPLC met 8 digitale ingangen, 4 digitale uitgangen (of 8 met uitbreiding), analoge ingangen via uitbreidingsmodules en Ethernet voor communicatie.','info','🧩')}
  <h4>Opbouw van een LOGO!</h4>
  <div class="viz">
    ${logoHardwareSvg()}
    <p class="viz-caption">De Siemens LOGO! 24RC — kompakte PLC met voeding, ingangen, uitgangen en netwerkaansluiting.</p>
  </div>
  <p>Klik op een onderdeel van het apparaat om de <b>naam en functie</b> te zien.</p>
  <div class="hw-info" id="hwInfo"><b>Kies een onderdeel</b> — klik op een deel van de LOGO! bovenaan om de naam en functie te ontdekken.</div>
`)}
${panel(`
  <h3>Fotorealistische LOGO!</h3>
  <p>Dit is hoe de echte Siemens LOGO! 24RC in het veld ziet: een kompakte microPLC in een robuust, industrie-grauw behuizing met LCD-display, status-LED's en de digitale I/O-aansluitingen.</p>
  <div class="viz">
    <img src="logo-photo.png" alt="Fotorealistische afbeelding van een Siemens LOGO! 24RC micro PLC" style="width:100%;max-width:460px;border-radius:10px;display:block;margin:0 auto;border:1px solid var(--plc-line)">
    <p class="viz-caption">De Siemens LOGO! 24RC in het veld — met LCD-display, status-LED's en de I/O-aansluitingen voor ingangen I1–I8 en uitgangen Q1–Q4.</p>
  </div>
`)}
${panel(`
  <h3>Digitale ingangen (I)</h3>
  <p>De digitale ingangen van de LOGO! meten <b>tweestanden</b>: actief (1) of inactief (0). Aangesloten apparaten: drukknoppen, schakelaars, sensoren.</p>
  <div class="card-grid">
    <div class="card"><h5>I1 – I8</h5><p>8 digitale ingangen op de basis-unit.</p></div>
    <div class="card"><h5>Werking</h5><p>24 V DC; actief bij aansluiting op 0 V (NPN) of 24 V (PNP).</p></div>
    <div class="card"><h5>Typen</h5><p>Spoelcontacten, drukknoppen, noodstops.</p></div>
  </div>
  <h4>Digitale uitgangen (Q)</h4>
  <p>Digitale uitgangen schakelen verbruikers: lampen, relays, motoren. Op de LOGO! 24RC: <b>Q1 – Q4</b> (of Q1 – Q8 met een uitbreidingsmodule).</p>
  <div class="card-grid">
    <div class="card"><h5>Q1 – Q8</h5><p>Digitale uitgangen (Reed- of transistor-relais).</p></div>
    <div class="card"><h5>Verbruikers</h5><p>Lampen, motoren, solenoiden, kleppen.</p></div>
    <div class="card"><h5>Vermogen</h5><p>Relais: max. 2 A per uitgang (afhankelijk van type).</p></div>
  </div>
  <h4>Analoge ingangen</h4>
  <p>Analoge ingangen meten een <b>continue waarde</b>: temperatuur, druk, niveau, spanning. De LOGO! basis heeft geen analoge ingangen — hiervoor gebruik je een <b>uitbreidingsmodule</b>.</p>
  <h4>Uitbreidingsmodules</h4>
  <p>De LOGO! is modulair: je koppelt extra modules aan via de aansluitingen. Modules zorgen voor meer ingangen/uitgangen, analoge functies of extra communicatie.</p>
  <h4>Ethernetverbinding</h4>
  <p>Via Ethernet sluit je de LOGO! aan op het netwerk — je programmeert, monitord en update op afstand, en je kunt data uitdelen naar HMI's, SCADA-systemen of andere PLC's.</p>
  ${banner('Praktijk','In deze module werk je met een virtuele LOGO! — alle I/O (I1 t/m I8, Q1 t/m Q8) en modules zijn gesimuleerd, veilig en altijd beschikbaar.','tip','🔌')}
`)}
${finish()}`;

/* LOGO! hardware visual (interactief) */
const logoHardwareSvg=()=>`<svg class="viz-svg" width="680" height="340" viewBox="0 0 680 340" role="img" aria-label="Siemens LOGO! hardware">
 <rect x="40" y="40" width="600" height="280" rx="16" fill="#1c242c" stroke="#3a444e" stroke-width="3"/>
 <rect x="40" y="40" width="600" height="40" rx="16" fill="#0e1216"/>
 <rect x="40" y="60" width="600" height="20" fill="#0e1216"/>
 <text x="340" y="66" text-anchor="middle" font-size="15" font-weight="900" fill="#00b0a0">SIEMENS LOGO! 24RC</text>

 <!-- voeding -->
 <g class="hw-part" data-part="voeding" tabindex="0">
  <rect x="70" y="100" width="150" height="60" rx="8" fill="#161c22" stroke="#3a444e" stroke-width="2"/>
  <text x="145" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#9aa6b2">VOEDING</text>
  <text x="145" y="152" text-anchor="middle" font-size="9" fill="#9aa6b2">24 V DC</text>
 </g>

  <!-- digitale ingangen -->
  <g class="hw-part" data-part="ingang" tabindex="0">
   <rect x="250" y="90" width="160" height="104" rx="8" fill="#161c22" stroke="#3a7fc4" stroke-width="2"/>
   <text x="330" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#3a7fc4">DIGITALE INGANGEN</text>
   ${[98,111,124,137,150,163,176,189].map((y,i)=>`<circle cx="285" cy="${y}" r="6" fill="none" stroke="#3a7fc4" stroke-width="1.5"/><text x="272" y="${y+3.5}" text-anchor="end" font-size="9" fill="#9aa6b2">I${i+1}</text><line x1="300" y1="${y}" x2="330" y2="${y}" stroke="#3a7fc4" stroke-width="1.5"/>`).join('')}
  </g>

  <!-- digitale uitgangen -->
  <g class="hw-part" data-part="uitgang" tabindex="0">
   <rect x="440" y="90" width="170" height="104" rx="8" fill="#161c22" stroke="#ffd60a" stroke-width="2"/>
   <text x="525" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#ffd60a">DIGITALE UITGANGEN</text>
   ${[110,138,166,194].map((y,i)=>`<circle cx="475" cy="${y}" r="6" fill="none" stroke="#ffd60a" stroke-width="1.5"/><text x="462" y="${y+3.5}" text-anchor="end" font-size="9" fill="#9aa6b2">Q${i+1}</text><line x1="490" y1="${y}" x2="520" y2="${y}" stroke="#ffd60a" stroke-width="1.5"/>`).join('')}
  </g>

 <!-- analoge module -->
 <g class="hw-part" data-part="analog" tabindex="0">
  <rect x="70" y="190" width="150" height="60" rx="8" fill="#161c22" stroke="#9b6fd4" stroke-width="2"/>
  <text x="145" y="215" text-anchor="middle" font-size="11" font-weight="800" fill="#9b6fd4">ANALOGE MODULE</text>
  <text x="145" y="232" text-anchor="middle" font-size="9" fill="#9aa6b2">AI1 – AI4</text>
 </g>

 <!-- ethernet -->
 <g class="hw-part" data-part="ethernet" tabindex="0">
  <rect x="250" y="210" width="160" height="50" rx="8" fill="#161c22" stroke="#00b0a0" stroke-width="2"/>
  <text x="330" y="230" text-anchor="middle" font-size="11" font-weight="800" fill="#00b0a0">ETHERNET</text>
  <rect x="300" y="238" width="30" height="14" rx="3" fill="#0a0e12" stroke="#00b0a0"/>
  <text x="315" y="248" text-anchor="middle" font-size="7" fill="#00b0a0">RJ45</text>
 </g>

 <!-- uitbreiding -->
 <g class="hw-part" data-part="uitbreiding" tabindex="0">
  <rect x="440" y="210" width="170" height="50" rx="8" fill="#161c22" stroke="#f59700" stroke-width="2"/>
  <text x="525" y="230" text-anchor="middle" font-size="11" font-weight="800" fill="#f59700">UITBREIDINGSM.</text>
  <text x="525" y="248" text-anchor="middle" font-size="9" fill="#9aa6b2">extra I/O + com.</text>
 </g>

 <!-- connector lijnen -->
 <line x1="220" y1="130" x2="250" y2="130" stroke="#3a444e" stroke-width="2"/>
 <line x1="410" y1="130" x2="440" y2="130" stroke="#3a444e" stroke-width="2"/>
</svg>`;

const hwData={
  voeding:{name:'Voeding (24 V DC)',desc:'De LOGO! werkt op <b>24 V DC</b>. De voeding zorgt voor de stroom voor de PLC, ingangen, uitgangen en modules. De voeding is de "krachtbron" van het hele systeem.'},
  ingang:{name:'Digitale ingangen I1 – I8',desc:'<b>8 digitale ingangen</b> op de basis-unit. Ze meten tweestanden (1 = actief, 0 = inactief). Hier sluiten knoppen, schakelaars, sensoren en noodstops aan. De waarde van een ingang leest de PLC aan het begin van elke scan-cyclus.'},
  uitgang:{name:'Digitale uitgangen Q1 – Q8',desc:'<b>Digitale uitgangen</b> schakelen verbruikers: lampen, relays, motoren. Q1 – Q4 staan op de basis-unit; met een uitbreidingsmodule kom je tot Q1 – Q8. Een actieve uitgang (1) voedt het verbruiker.'},
  analog:{name:'Analoge ingangen (AI)',desc:'Analoge ingangen meten een <b>continue waarde</b> — temperatuur, druk, niveau of spanning. De LOGO! heeft ze niet op de basis; een <b>uitbreidingsmodule</b> voegt AI1 – AI4 toe. Ideaal voor regelfuncties.'},
  ethernet:{name:'Ethernetverbinding',desc:'Via <b>Ethernet</b> sluit je de LOGO! aan op het netwerk. Je programmeert op afstand, monitord de status en kunt data delen met HMI\'s, SCADA-systemen en andere PLC\'s. Basis voor industriële communicatie.'},
  uitbreiding:{name:'Uitbreidingsmodules',desc:'De LOGO! is <b>modulair</b>. Uitbreidingsmodules voegen extra digitale/analoge ingangen en uitgangen toe, of extra communicatiemogelijkheden. Zo pas je de PLC aan aan je opdracht — zonder een andere basis te kopen.'}
};

/* ============ MODULE 3: PROGRAMMEERTALEN ============ */
const langData=[
  {code:'LAD',name:'Ladder Diagram',icon:'ladder',
   expl:'<b>Ladder Diagram (LAD)</b> is de visuele, grafische programmeertaal die lijkt op een elektrisch schema. Je werkt met contacten, coils en draden in horizontale ringen (rungs). Ideaal voor iedereen die met schakelschemas vertrouwd is.',
   example:'NO I1 → Q1 — zodra drukknop I1 gedrukt wordt, brandt lamp Q1.',
   use:'Logische schakelingen, relatief eenvoudige besturingen, nood- en veiligheidsfuncties, eenvoudig te lezen voor elektriciens.',
   pros:'Visibel en intuitief — lijkt op een elektrisch schema. Makkelijk te begrijpen en te onderhouden.',
   cons:'Moeilijker voor complexe wiskundige of dataverwerkende taken; minder compact voor grote programma\'s.'},
  {code:'FBD',name:'Function Block Diagram',icon:'block',
   expl:'<b>Function Block Diagram (FBD)</b> is een grafieke taal waarin je functies als blokken aaneenschakelt, met lijnen als signalen. Denk aan een stroomdiagram van functies.',
   example:'Een TON-blok met ingang I1 en uitgang Q1: I1 activeert een tijdvertraging die na 5 seconden Q1 aanzet.',
   use:'Complexe regelkringes, timers, tellers, wiskundige bewerkingen — alles wat met functieblokken opgelost kan worden.',
   pros:'Hoofdtekst voor functies en modules; logische dataflow is direct visible; goed voor herbruikbare functies.',
   cons:'Minder intuïtief voor pure schakellogica; kan onoverzichtelijk worden bij veel ingepliceerde functies.'},
  {code:'ST',name:'Structured Text',icon:'text',
   expl:'<b>Structured Text (ST)</b> is een text-gebaseerde taal die lijkt op Pascal. Je schrijft code in statementstructuur met IF/THEN, FOR, functies en variren — ideaal voor complexe regelingen.',
   example:'IF I1 = 1 THEN Q1 := 1; ELSE Q1 := 0; END_IF;',
   use:'Complexe algoritmen, wiskundige berekeningen, dataverwerking, grotere en gestuurde programma\'s.',
   pros:'Heel krachtig voor complexe taken; compact; gestroomlijnd zoals gewone programmering.',
   cons:'Geen visuele schakelweergave — moeilijker te lezen voor elektriciens die geen code schrijven.'},
  {code:'SFC',name:'Sequential Function Chart',icon:'seq',
   expl:'<b>Sequential Function Chart (SFC)</b> is een grafische taal voor <b>volgordebesturingen</b>. Je werkt met stappen (steps) en transities die bepalen wanneer de een stap naar de volgende gaat.',
   example:'Stap 1: inlezen → transities → Stap 2: verwerken → Stap 3: uitschrijven.',
   use:'Procesbesturingen met een duidelijke volgorde: machinecycli, productielijns, staatmachines.',
   pros:'Ideaal voor gesequentialeerde taken; overzichtelijk; makkelijk te aanpassen als de volgorde wijzigt.',
   cons:'Minder geschikt voor pure logische schakelingen; vereist inzicht in sequential logic.'}
];
const m3=()=>`
${chapterLine(2)}
${panel(`
  <h3>Programmeertalen</h3>
  <p class="lead">Binnen PLC-programmering zijn er vier veelgebruikte programmeertalen. Elk heeft zijn eigen kracht — je kiest de taal die bij de opdracht past. In deze module leer je ze allemaal kennen, met voorbeeld, toepassing en voor- en nadelen.</p>
  ${banner('IEC 61131-3','Deze vier talen zijn de internationale standaard (IEC 61131-3) voor PLC-programmering. Siemens LOGO! Soft Comfort werkt primair met <b>LAD</b> (ladder) en <b>FBD</b> (functieblokken); ST is er in nieuwere firmware als beperkte wiskundige subset, en SFC komt op de LOGO! niet voor — daar gebruikt LOGO! ingebouwde volgorde-functieblokken. We leren alle vier kennen, omdat ze in de bredere PLC-wereld (S7, Codesys) wél gebruikt worden.','info','🌐')}
  <div class="sym-grid">
    ${langData.map((l,i)=>`<div class="sym-card" data-lang="${i}"><div>${langIcon(l.icon)}</div><div class="sym-name">${l.name}</div><div class="sym-code">${l.code}</div></div>`).join('')}
  </div>
  <div class="sym-detail" id="langDetail"><b>Kies een programmeertaal</b> — klik op een kaart om uitleg, voorbeeld, toepassing en voor- en nadelen te zien.</div>
`)}
${panel(`
  <h3>Interactieve vergelijkingstabel</h3>
  <table class="cmp-table" id="cmpTable">
    <tr><th>Programmeertaal</th><th>Uitleg</th><th>Voorbeeld</th><th>Praktische toepassing</th><th>Voor</th><th>Na</th></tr>
    ${langData.map(l=>`<tr data-row="${l.code}">
      <td><b>${l.name}</b> <span class="hl-accent">(${l.code})</span></td>
      <td>${l.expl}</td>
      <td><span class="hl">${l.example}</span></td>
      <td>${l.use}</td>
      <td>${l.pros}</td>
      <td>${l.cons}</td>
    </tr>`).join('')}
  </table>
  <p class="viz-caption" style="text-align:left">Kies in de tabel de taal die het beste past bij je schakelopdracht.</p>
`)}
${finish()}`;
const langIcon=(icon)=>{
  const m={
    ladder:`<svg width="80" height="40" viewBox="0 0 80 40"><rect x="10" y="6" width="60" height="8" fill="#3a444e"/><rect x="10" y="26" width="60" height="8" fill="#3a444e"/><rect x="25" y="12" width="20" height="16" fill="none" stroke="#00b0a0" stroke-width="2"/><line x1="25" y1="14" x2="25" y2="26" stroke="#00b0a0"/><line x1="45" y1="14" x2="45" y2="26" stroke="#00b0a0"/></svg>`,
    block:`<svg width="80" height="40" viewBox="0 0 80 40"><rect x="6" y="14" width="24" height="16" rx="3" fill="none" stroke="#00b0a0" stroke-width="2"/><rect x="50" y="14" width="24" height="16" rx="3" fill="none" stroke="#00b0a0" stroke-width="2"/><line x1="30" y1="22" x2="50" y2="22" stroke="#00b0a0" stroke-width="2"/></svg>`,
    text:`<svg width="80" height="40" viewBox="0 0 80 40"><rect x="8" y="8" width="64" height="24" rx="4" fill="none" stroke="#00b0a0" stroke-width="2"/><text x="40" y="25" text-anchor="middle" font-size="11" font-weight="900" fill="#00b0a0" font-family="monospace">IF…THEN</text></svg>`,
    seq:`<svg width="80" height="40" viewBox="0 0 80 40"><rect x="6" y="6" width="20" height="14" rx="3" fill="none" stroke="#00b0a0" stroke-width="2"/><rect x="6" y="22" width="20" height="14" rx="3" fill="none" stroke="#00b0a0" stroke-width="2"/><rect x="54" y="14" width="20" height="14" rx="3" fill="none" stroke="#00b0a0" stroke-width="2"/><path d="M26 13 L54 21 M46 13 L26 27" stroke="#00b0a0" stroke-width="1.5" fill="none"/></svg>`
  };
  return m[icon]||'';
};

/* ============ MODULE 4: LADDER DIAGRAM BASIS ============ */
const m4=()=>`
${chapterLine(3)}
${panel(`
  <h3>Ladder Diagram Basis</h3>
  <p class="lead">De <b>ladderdiagram</b> is de grafische codetaal van een PLC. Het lijkt op een elektrisch schema: twee verticale rails (de voedingsrails) en horizontale 'ringen' met contacten en coils. Als stroom door een rung loopt, wordt de coil actief.</p>
  ${banner('Siemens LOGO! symboliek','Elk symbool volgt de officiële Siemens LOGO! Soft Comfort-weergave. In deze module zie je ze met een live animatie en interactieve voorbeelden.','tip','🏷️')}
  <h4>De symbolen</h4>
  <p>Klik op een symbool voor een uitleg.</p>
  <div class="sym-grid">
    <div class="sym-card" data-sym="NO"><div>${symNO()}</div><div class="sym-name">NO-contact</div><div class="sym-code">I = 1 → gesloten</div></div>
    <div class="sym-card" data-sym="NC"><div>${symNC()}</div><div class="sym-name">NC-contact</div><div class="sym-code">I = 0 → gesloten</div></div>
    <div class="sym-card" data-sym="coil"><div>${symCoil()}</div><div class="sym-name">Coil</div><div class="sym-code">stroom → actief</div></div>
    <div class="sym-card" data-sym="set"><div>${symSet()}</div><div class="sym-name">Set-coil</div><div class="sym-code">zet op 1</div></div>
    <div class="sym-card" data-sym="reset"><div>${symReset()}</div><div class="sym-name">Reset-coil</div><div class="sym-code">zet op 0</div></div>
    <div class="sym-card" data-sym="marker"><div>${symMarker()}</div><div class="sym-name">Merker</div><div class="sym-code">M — interne staat</div></div>
    <div class="sym-card" data-sym="output"><div>${symOutput()}</div><div class="sym-name">Uitgang</div><div class="sym-code">Q — verbruiker</div></div>
    <div class="sym-card" data-sym="input"><div>${symInput()}</div><div class="sym-name">Ingang</div><div class="sym-code">I — signaal</div></div>
  </div>
  <div class="sym-detail" id="symDetail"><b>Kies een symbool</b> — klik op een kaart om de werking en het siemenslogo-gebruik te zien.</div>
`)}
${panel(`
  <h3>Animatie: stroom door een ladder rung</h3>
  <p>Hier zie je een eenvoudige ladder: ingang I1 via een NO-contact naar coil Q1. Als I1 actief is, stroomt er stroom door de rung en wordt Q1 actief.</p>
  <div class="viz">
    ${ladderAnimSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="ladOn">I1 activeren (1)</button>
      <button class="sim-btn" id="ladOff">I1 uit (0)</button>
      <span class="sim-status" id="ladStatus">I1 = 0 · Q1 = 0</span>
    </div>
  </div>
`)}
${panel(`
  <h3>Interactieve voorbeelden</h3>
  <p>Probeer zelf: kies een symbool en zie direct hoe de waarde verandert.</p>
  <div class="viz">
    <div class="ladder" id="ladderDemo">
      <div class="ladder-row">
        <div class="ladder-rail"><i></i><i></i></div>
        <div class="ladder-rung">
          <span class="l-contact" id="dIn">I1</span>
          <span class="l-wire">——</span>
          <span class="l-contact" id="dC">NO</span>
          <span class="l-wire" id="dW1">——</span>
          <span class="l-coil" id="dOut">Q1</span>
        </div>
      </div>
    </div>
    <div class="sim-controls">
      <button class="sim-btn" id="dInB">I1 = 1</button>
      <button class="sim-btn" id="dInO">I1 = 0</button>
      <span class="sim-status" id="dStatus">I1 = 0 · stroom: nee · Q1 = 0</span>
    </div>
  </div>
  <h4>Zelftest</h4>
  <div class="ex-q">
    <div class="q-head"><span class="q-num">1</span><h5>Wat gebeurt er met de uitgang Q1 als de ingang I1 actief wordt, en het contact een NO-contact is?</h5></div>
    <div class="ans">
      <button data-a="0" data-ok="1">Q1 gaat op 1 (actief)</button>
      <button data-a="1" data-ok="0">Q1 gaat op 0</button>
      <button data-a="2" data-ok="0">Q1 blijft 0, tot I1 uitgaat</button>
    </div>
    <div class="fb" id="t1fb"></div>
  </div>
  <div class="ex-q">
    <div class="q-head"><span class="q-num">2</span><h5>Wanneer is een NC-contact gesloten?</h5></div>
    <div class="ans">
      <button data-a="0" data-ok="0">Als de ingang actief is (1)</button>
      <button data-a="1" data-ok="1">Als de ingang inactief is (0)</button>
      <button data-a="2" data-ok="0">Nog nooit</button>
    </div>
    <div class="fb" id="t2fb"></div>
  </div>
  <div class="ex-q">
    <div class="q-head"><span class="q-num">3</span><h5>Wat doet een reset-coil (R) op een merker M1?</h5></div>
    <div class="ans">
      <button data-a="0" data-ok="0">Zet M1 op 1</button>
      <button data-a="1" data-ok="1">Zet M1 op 0</button>
      <button data-a="2" data-ok="0">Verwijdert M1 uit het geheugen</button>
    </div>
    <div class="fb" id="t3fb"></div>
  </div>
  <div class="ex-q">
    <div class="q-head"><span class="q-num">4</span><h5>Je hebt een schakeling met NO I1 → (S M1) en (R M1). Wat gebeurt er als I1 kort actief wordt en vervolgens uitgaat?</h5></div>
    <div class="ans">
      <button data-a="0" data-ok="1">M1 wordt op 1 gezet en blijft op 1, tot een reset wordt activeerd</button>
      <button data-a="1" data-ok="0">M1 schakelt meteen terug naar 0 met I1</button>
      <button data-a="2" data-ok="0">M1 blijft op 0, omdat I1 niet lang genoeg actief was</button>
    </div>
    <div class="fb" id="t4fb"></div>
  </div>
  <div class="ex-q">
    <div class="q-head"><span class="q-num">5</span><h5>In een ladderdiagram zitten twee NO-contacten in serie op één rung. Wanneer is de coil op die rung actief?</h5></div>
    <div class="ans">
      <button data-a="0" data-ok="1">Allebei de contacten moeten gesloten zijn (beide ingangen = 1)</button>
      <button data-a="1" data-ok="0">Eén van de twee contacten moet gesloten zijn</button>
      <button data-a="2" data-ok="0">Geen van beide, contacten in serie zijn nooit gesloten</button>
    </div>
    <div class="fb" id="t5fb"></div>
  </div>
`)}
${finish()}`;
const ladderAnimSvg=()=>`<svg class="viz-svg" id="ladSvg" width="640" height="170" viewBox="0 0 640 170" role="img" aria-label="Animatie ladderdiagram">
 <line x1="60" y1="30" x2="60" y2="150" stroke="#3a444e" stroke-width="3"/>
 <line x1="600" y1="30" x2="600" y2="150" stroke="#3a444e" stroke-width="3"/>
 <line x1="60" y1="30" x2="600" y2="30" stroke="#3a444e" stroke-width="3"/>
 <line x1="60" y1="150" x2="600" y2="150" stroke="#3a444e" stroke-width="3"/>
 <text x="34" y="105" font-size="11" fill="#9aa6b2" font-weight="700">+</text>
 <text x="34" y="36" font-size="11" fill="#9aa6b2" font-weight="700">-</text>

 <line id="laWire1" x1="120" y1="90" x2="240" y2="90" stroke="#3a444e" stroke-width="4"/>
 <rect id="laNO" x="240" y="70" width="80" height="40" rx="3" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="255" y1="70" x2="255" y2="110" stroke="#8a95a1"/>
 <line x1="315" y1="70" x2="315" y2="110" stroke="#8a95a1"/>
 <text x="275" y="100" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">I1</text>
 <text x="275" y="66" text-anchor="middle" font-size="8" fill="#9aa6b2">NO</text>

 <line id="laWire2" x1="320" y1="90" x2="440" y2="90" stroke="#3a444e" stroke-width="4"/>
 <rect id="laCoil" x="440" y="70" width="80" height="40" rx="20" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <text x="480" y="98" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">Q1</text>

 <line x1="520" y1="90" x2="600" y2="90" stroke="#3a444e" stroke-width="4"/>

 <circle id="laDot1" cx="120" cy="90" r="4" fill="#3a444e"/>
 <circle id="laDot2" cx="520" cy="90" r="4" fill="#3a444e"/>
</svg>`;

/* ============ MODULE 5: EERSTE PROGRAMMA ============ */
const m5=()=>`
${chapterLine(4,'PRAKTIEK')}
${panel(`
  <h3>Eerste Programma: START → Lamp</h3>
  <p class="lead">Je eerste ladderprogramma: een <b>START</b>-knop (I1) die een <b>lamp H1</b> (Q1) aanstuurt. Zodra je op START drukt, brandt de lamp. Zodra je START weer loslaat, gaat de lamp uit — een eenvoudige aan/uit-schakeling.</p>
  ${banner('Opbouw','START-knop op ingang I1, lamp H1 op uitgang Q1. In het ladderprogramma: NO-contact I1 met coil Q1 op een rung.','tip','💡')}
  <div class="viz">
    ${firstProgSchemaSvg()}
    <p class="viz-caption">Elektrisch schema: START-knop (I1) sluit het circuit voor lamp H1 (Q1).</p>
  </div>
  <div class="viz">
    <h4>Ladderdiagram</h4>
    <div class="ladder">
      <div class="ladder-row">
        <div class="ladder-rail"><i></i><i></i></div>
        <div class="ladder-rung">
          <span class="l-contact" id="fpNO">NO I1</span>
          <span class="l-wire" id="fpW1">——</span>
          <span class="l-coil" id="fpCoil">( Q1 )</span>
        </div>
      </div>
      <div class="l-label" style="margin-left:22px">— stroom loopt door de rung als I1 actief is → Q1 actief</div>
    </div>
  </div>
`)}
${panel(`
  <h3>Simulatie: START → Lamp H1</h3>
  <p>Druk op START en zie in real-time de stroomloop en de lamp branden.</p>
  <div class="viz">
    ${firstProgSimSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="fpStart">▶ START</button>
      <button class="sim-btn" id="fpStop">■ UIT</button>
      <span class="sim-status" id="fpStatus">I1 = 0 · Q1 = 0 · lamp uit</span>
    </div>
  </div>
  ${banner('Observeer','Let op de stroomloop: zodra I1 actief is, wordt de NO-contact gesloten, stroom loopt door de rung en Q1 (de lamp) wordt actief.','info','👀')}
`)}
${finish()}`;
const firstProgSchemaSvg=()=>`<svg class="viz-svg" width="640" height="200" viewBox="0 0 640 200" role="img" aria-label="Elektrisch schema START-lamp">
 <line x1="40" y1="50" x2="600" y2="50" stroke="#8a95a1" stroke-width="2"/>
 <line x1="40" y1="160" x2="600" y2="160" stroke="#8a95a1" stroke-width="2"/>
 <line x1="40" y1="50" x2="40" y2="160" stroke="#8a95a1" stroke-width="2"/>
 <line x1="600" y1="50" x2="600" y2="160" stroke="#8a95a1" stroke-width="2"/>
 <!-- START knop -->
 <rect x="120" y="40" width="80" height="20" rx="10" fill="none" stroke="#3a7fc4" stroke-width="2"/>
 <text x="160" y="54" text-anchor="middle" font-size="10" fill="#3a7fc4" font-weight="800">START (I1)</text>
 <line x1="160" y1="60" x2="160" y2="90" stroke="#8a95a1"/>
 <line x1="120" y1="50" x2="120" y2="90" stroke="#8a95a1"/>
 <line x1="200" y1="90" x2="200" y2="160" stroke="#8a95a1"/>
 <line x1="120" y1="90" x2="120" y2="160" stroke="#8a95a1"/>
 <!-- lamp -->
 <circle cx="420" cy="120" r="34" fill="none" stroke="#ffd60a" stroke-width="3"/>
 <text x="420" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#ffd60a">H1</text>
 <line x1="200" y1="120" x2="386" y2="120" stroke="#8a95a1"/>
 <line x1="454" y1="120" x2="600" y2="120" stroke="#8a95a1"/>
 <!-- stroombron -->
 <text x="40" y="44" font-size="10" fill="#9aa6b2">+</text>
 <text x="40" y="176" font-size="10" fill="#9aa6b2">−</text>
</svg>`;
const firstProgSimSvg=()=>`<svg class="viz-svg" id="fpSimSvg" width="640" height="230" viewBox="0 0 640 230" role="img" aria-label="Simulatie START-lamp">
 <line x1="60" y1="60" x2="60" y2="200" stroke="#3a444e" stroke-width="3"/>
 <line x1="580" y1="60" x2="580" y2="200" stroke="#3a444e" stroke-width="3"/>
 <line x1="60" y1="60" x2="580" y2="60" stroke="#3a444e" stroke-width="3"/>
 <line x1="60" y1="200" x2="580" y2="200" stroke="#3a444e" stroke-width="3"/>
 <text x="48" y="135" font-size="12" fill="#9aa6b2" font-weight="700">+</text>
 <text x="48" y="56" font-size="12" fill="#9aa6b2" font-weight="700">−</text>

 <rect id="fpNObox" x="150" y="110" width="100" height="40" rx="4" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="165" y1="110" x2="165" y2="150" stroke="#8a95a1"/>
 <line x1="245" y1="110" x2="245" y2="150" stroke="#8a95a1"/>
 <text x="200" y="136" text-anchor="middle" font-size="11" fill="#8a95a1" font-weight="800">NO I1</text>

 <line id="fpW1" x1="60" y1="130" x2="150" y2="130" stroke="#3a444e" stroke-width="4"/>
 <line id="fpW2" x1="250" y1="130" x2="420" y2="130" stroke="#3a444e" stroke-width="4"/>

 <circle id="fpLamp" cx="480" cy="130" r="30" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="480" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#ffd60a">H1</text>
 <line id="fpW3" x1="450" y1="130" x2="580" y2="130" stroke="#3a444e" stroke-width="4"/>

 <!-- stroom dots -->
 <circle id="fpDot1" cx="60" cy="130" r="4" fill="#3a444e"/>
 <circle id="fpDot2" cx="580" cy="130" r="4" fill="#3a444e"/>

 <text x="320" y="222" text-anchor="middle" font-size="11" fill="#9aa6b2">Ladder: NO I1 → ( Q1 ) — stroom loopt door als I1 actief is</text>
</svg>`;

/* ============ MODULE 6: ZELFHOUDSCHAKELING ============ */
const m6=()=>`
${chapterLine(5,'PRAKTIEK')}
${panel(`
  <h3>Zelfhoudschakeling</h3>
  <p class="lead">Een <b>zelfhoudschakeling</b> houdt een apparaat aan nadat je de START-knop loslaat. Ideaal voor motoren, verlichting of pompen: START zet het aan, STOP schakelt het uit. De schakeling 'houdt zichzelf' via een merker.</p>
  ${banner('Werking','START (I1) zet een merker M1 op 1. De schakeling sluit zichzelf via een NC-contact van M1, zodat de lamp blijft branden. STOP (I2) reset M1 naar 0 en schakelt de lamp uit.','tip','🔒')}
  <div class="viz">
    ${selfHoldSchemaSvg()}
    <p class="viz-caption">Elektrisch schema: START (I1) zet relay/merker M1 aan; M1 sluit zichzelf via een NC-contact; STOP (I2) reset M1.</p>
  </div>
  <div class="viz">
    <h4>Ladderdiagram</h4>
    <div class="ladder">
      <div class="ladder-row">
        <div class="ladder-rail"><i></i><i></i></div>
        <div class="ladder-rung">
          <span class="l-contact">NO I1</span>
          <span class="l-wire">——</span>
          <span class="l-coil">(S M1)</span>
        </div>
      </div>
      <div class="ladder-row">
        <div class="ladder-rail"><i></i><i></i></div>
        <div class="ladder-rung">
          <span class="l-contact">NC I2</span>
          <span class="l-wire">——</span>
          <span class="l-coil">(R M1)</span>
        </div>
      </div>
      <div class="ladder-row">
        <div class="ladder-rail"><i></i><i></i></div>
        <div class="ladder-rung">
          <span class="l-contact">NO M1</span>
          <span class="l-wire">——</span>
          <span class="l-coil">( Q1 )</span>
        </div>
      </div>
      <div class="l-label" style="margin-left:22px">— M1 houdt zichzelf vast via NO M1; STOP (I2) reset M1 via (R)</div>
    </div>
    <h4>Waarom de reset-coil (R M1) cruciaal is</h4>
    <p>De <b>reset-coil</b> op rung 2 is het <i>einde</i> van de zelfhouding. Zonder reset zou M1 één keer op 1 gaan bij START en voor altijd op 1 blijven — STOP zou dan niet werken en het apparaat kon niet meer uitgeschakeld worden. De reset-coil schakelt M1 <b>terug naar 0</b> zodra STOP (I2) actief is. Omdat STOP via een <b>NC-contact</b> is aangesloten, werkt de reset ook bij een stroomstoring: bij een breuk gaat het contact open, en wordt M1 veilig gereset. Dat maakt de zelfhoudschakeling betrouwbaar en veilig.</p>
    ${banner('Set vs. reset','Set (S) en reset (R) vormen een paar: set zet de staat op 1, reset zet hem op 0. Samen geven ze een merker een <b>vasthoudende</b> eigenschap — precies wat een zelfhoudschakeling nodig heeft.','info','🔄')}
  </div>
`)}
${panel(`
  <h3>Werkende simulatie</h3>
  <p>Probeer het zelf: START schakelt aan en houdt vast; STOP schakelt uit.</p>
  <div class="viz">
    ${selfHoldSimSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="shStart">▶ START</button>
      <button class="sim-btn danger" id="shStop">■ STOP</button>
      <span class="sim-status" id="shStatus">I1 = 0 · I2 = 0 · M1 = 0 · Q1 = uit</span>
    </div>
  </div>
  ${banner('Let op','Na START blijft de lamp branden — dat is de zelfhouding via M1. STOP reset M1, en de lamp gaat uit. Een noodstop (zie module 9) moet dit ook kunnen stopzetten.','info','🔒')}
`)}
${finish()}`;
const selfHoldSchemaSvg=()=>`<svg class="viz-svg" width="640" height="220" viewBox="0 0 640 220" role="img" aria-label="Elektrisch schema zelfhoudschakeling">
 <line x1="40" y1="50" x2="600" y2="50" stroke="#8a95a1" stroke-width="2"/>
 <line x1="40" y1="180" x2="600" y2="180" stroke="#8a95a1" stroke-width="2"/>
 <line x1="40" y1="50" x2="40" y2="180" stroke="#8a95a1" stroke-width="2"/>
 <line x1="600" y1="50" x2="600" y2="180" stroke="#8a95a1" stroke-width="2"/>
 <!-- START -->
 <rect x="90" y="38" width="80" height="20" rx="10" fill="none" stroke="#3a7fc4" stroke-width="2"/>
 <text x="130" y="52" text-anchor="middle" font-size="9" fill="#3a7fc4" font-weight="800">START I1</text>
 <line x1="130" y1="58" x2="130" y2="90" stroke="#8a95a1"/>
 <line x1="130" y1="90" x2="130" y2="160" stroke="#8a95a1"/>
 <!-- STOP -->
 <rect x="250" y="38" width="80" height="20" rx="10" fill="none" stroke="#e0494a" stroke-width="2"/>
 <text x="290" y="52" text-anchor="middle" font-size="9" fill="#e0494a" font-weight="800">STOP I2</text>
 <line x1="290" y1="58" x2="290" y2="90" stroke="#8a95a1"/>
 <line x1="290" y1="90" x2="290" y2="160" stroke="#8a95a1"/>
 <!-- merker M1 (relay) -->
 <rect x="150" y="100" width="90" height="40" rx="6" fill="none" stroke="#9b6fd4" stroke-width="2"/>
 <text x="195" y="126" text-anchor="middle" font-size="10" fill="#9b6fd4" font-weight="800">M1</text>
 <!-- lamp -->
 <circle cx="470" cy="130" r="30" fill="none" stroke="#ffd60a" stroke-width="3"/>
 <text x="470" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>
 <line x1="130" y1="160" x2="195" y2="160" stroke="#8a95a1"/>
 <line x1="195" y1="140" x2="195" y2="160" stroke="#8a95a1"/>
 <line x1="290" y1="140" x2="290" y2="160" stroke="#8a95a1"/>
 <line x1="195" y1="160" x2="440" y2="160" stroke="#8a95a1"/>
 <line x1="500" y1="130" x2="600" y2="130" stroke="#8a95a1"/>
 <text x="40" y="44" font-size="10" fill="#9aa6b2">+</text>
 <text x="40" y="196" font-size="10" fill="#9aa6b2">−</text>
</svg>`;
const selfHoldSimSvg=()=>`<svg class="viz-svg" id="shSimSvg" width="640" height="260" viewBox="0 0 640 260" role="img" aria-label="Simulatie zelfhoudschakeling">
 <line x1="70" y1="70" x2="70" y2="230" stroke="#3a444e" stroke-width="3"/>
 <line x1="570" y1="70" x2="570" y2="230" stroke="#3a444e" stroke-width="3"/>
 <line x1="70" y1="70" x2="570" y2="70" stroke="#3a444e" stroke-width="3"/>
 <line x1="70" y1="230" x2="570" y2="230" stroke="#3a444e" stroke-width="3"/>

 <!-- START knop -->
 <rect id="shStartBtn" x="100" y="90" width="80" height="34" rx="8" fill="#161c22" stroke="#3a7fc4" stroke-width="2"/>
 <text x="140" y="112" text-anchor="middle" font-size="11" fill="#3a7fc4" font-weight="800">START I1</text>
 <!-- STOP knop -->
 <rect id="shStopBtn" x="220" y="90" width="80" height="34" rx="8" fill="#161c22" stroke="#e0494a" stroke-width="2"/>
 <text x="260" y="112" text-anchor="middle" font-size="11" fill="#e0494a" font-weight="800">STOP I2</text>

 <!-- rung 1: NO I1 -> (S M1) -->
 <line id="shW1" x1="70" y1="160" x2="100" y2="160" stroke="#3a444e" stroke-width="4"/>
 <line id="shW1b" x1="180" y1="160" x2="220" y2="160" stroke="#3a444e" stroke-width="4"/>
 <rect id="shNO" x="100" y="140" width="80" height="40" rx="4" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="112" y1="140" x2="112" y2="180" stroke="#8a95a1"/>
 <line x1="178" y1="140" x2="178" y2="180" stroke="#8a95a1"/>
 <text x="140" y="164" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">NO I1</text>
 <rect id="shSet" x="220" y="140" width="80" height="40" rx="20" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <text x="260" y="164" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">S M1</text>

 <!-- rung 2: NC I2 -> (R M1) -->
 <line id="shW2" x1="220" y1="210" x2="260" y2="210" stroke="#3a444e" stroke-width="4"/>
 <rect id="shNC" x="260" y="190" width="80" height="40" rx="4" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="272" y1="190" x2="272" y2="230" stroke="#8a95a1"/>
 <line x1="338" y1="190" x2="338" y2="230" stroke="#8a95a1"/>
 <line x1="272" y1="230" x2="338" y2="190" stroke="#8a95a1"/>
 <text x="300" y="214" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">NC I2</text>
 <rect id="shReset" x="340" y="190" width="80" height="40" rx="20" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <text x="380" y="214" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">R M1</text>

 <!-- rung 3: NO M1 -> ( Q1 ) -->
 <line id="shW3" x1="70" y1="160" x2="100" y2="160" stroke="#3a444e" stroke-width="4"/>
 <rect id="shNOM" x="430" y="140" width="80" height="40" rx="4" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="442" y1="140" x2="442" y2="180" stroke="#8a95a1"/>
 <line x1="508" y1="140" x2="508" y2="180" stroke="#8a95a1"/>
 <text x="470" y="164" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">NO M1</text>
 <circle id="shLamp" cx="570" cy="160" r="24" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="570" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>

 <line id="shW4" x1="510" y1="160" x2="546" y2="160" stroke="#3a444e" stroke-width="4"/>
 <text x="320" y="252" text-anchor="middle" font-size="11" fill="#9aa6b2">START zet M1 → M1 houdt zichzelf → Q1 brandt; STOP reset M1</text>
</svg>`;

/* ============ MODULE 7: TIJDRELAIS ============ */
const m7=()=>`
${chapterLine(6,'PRAKTIEK')}
${panel(`
  <h3>Tijdrelais</h3>
  <p class="lead">Tijdrelais voegen een <b>tijdcomponent</b> toe aan je schakeling. De LOGO! heeft drie belangrijkste tijdrelais: <b>TON</b> (time-on delay), <b>TOF</b> (time-off delay) en het <b>pulsrelais</b>. Met tijdrelais bouw je tijdvertragingen, pauzes en pulsen.</p>
  ${banner('De drie tijdrelais','TON zet de uitgang na een ingestelde tijd aan; TOF laat de uitgang na een ingestelde tijd uitgaan; het pulsrelais geeft een kort pulsen van een vaste lengte.','tip','⏱️')}
  <div class="card-grid">
    <div class="card"><h5>TON</h5><p>Time-On-Delay: uitgang gaat <b>na</b> ingestelde tijd aan.</p></div>
    <div class="card"><h5>TOF</h5><p>Time-Off-Delay: uitgang blijft <b>na</b> ingestelde tijd nog aan.</p></div>
    <div class="card"><h5>Pulserelais</h5><p>Geeft een <b>vast tempopuls</b> van ingestelde lengte.</p></div>
  </div>
`)}
${panel(`
  <h3>TON — Time-On-Delay</h3>
  <p>TON activeert de uitgang nadat de ingang al een ingestelde tijd actief is geweest. Een wand- of trapverlichting die 5 seconden na beweging blijft branden is een voorbeeld.</p>
  <div class="viz">
    ${tonSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="tonOn">I1 activeren</button>
      <button class="sim-btn" id="tonOff">I1 uit</button>
      <span class="sim-status" id="tonStatus">I1 = 0 · timer: 0.0 s · Q1 = 0</span>
    </div>
    <div class="timer-bar"><i id="tonBar"></i><span id="tonBarTxt">0.0 s</span></div>
  </div>
  <h4>Tijdlijn: wat gebeurt er over de tijd?</h4>
  <div class="viz">${tonTimelineSvg()}<p class="viz-caption">De ingang (groen) wordt actief vanaf t=2 s. De uitgang (geel) gaat pas aan na de 5 s vertraging — bij t=7 s. Zolang de ingang actief blijft, blijft de uitgang aan.</p></div>
  <h4>Ladderdiagram (TON)</h4>
  <div class="ladder">
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I1</span>
        <span class="l-wire">——</span>
        <span class="l-coil">[ TON, 5 s ]</span>
        <span class="l-wire">——</span>
        <span class="l-coil">( Q1 )</span>
      </div>
    </div>
    <div class="l-label" style="margin-left:22px">— TON zet Q1 aan nadat I1 5 seconden actief is geweest</div>
  </div>
`)}
${panel(`
  <h3>TOF — Time-Off-Delay</h3>
  <p>TOF laat de uitgang <b>uitgaan</b> met vertraging: zodra de ingang inactief wordt, blijft de uitgang nog de ingestelde tijd actief, en gaat pas daarna uit. Bijvoorbeeld een verlichting die 10 seconden na vertrek uitgaat.</p>
  <div class="viz">
    ${tofSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="tofOn">I1 activeren</button>
      <button class="sim-btn" id="tofOff">I1 uit</button>
      <span class="sim-status" id="tofStatus">I1 = 0 · timer: 0.0 s · Q1 = 0</span>
    </div>
    <div class="timer-bar"><i id="tofBar"></i><span id="tofBarTxt">0.0 s</span></div>
  </div>
  <h4>Tijdlijn: wat gebeurt er over de tijd?</h4>
  <div class="viz">${tofTimelineSvg()}<p class="viz-caption">De ingang (groen) is actief vanaf t=2 s tot t=8 s. De uitgang (geel) gaat meteen aan bij t=2 s en blijft nog 8 s aan na t=8 s — tot t=16 s — voor hij uitgaat.</p></div>
  <h4>Ladderdiagram (TOF)</h4>
  <div class="ladder">
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I1</span>
        <span class="l-wire">——</span>
        <span class="l-coil">[ TOF, 8 s ]</span>
        <span class="l-wire">——</span>
        <span class="l-coil">( Q1 )</span>
      </div>
    </div>
    <div class="l-label" style="margin-left:22px">— TOF zet Q1 aan meteen bij I1, en laat Q1 pas uitgaan 8 s nadat I1 uitgaat</div>
  </div>
`)}
${panel(`
  <h3>Pulsrelais</h3>
  <p>Het <b>pulsrelais</b> zet de uitgang voor een instelbare tijd actief, ongeacht hoe lang de ingang actief is. Zodra de ingang actief wordt, pulsen de uitgang voor de ingestelde tijd en gaat daarna terug. Ideaal voor een kort signaal, een inruktimpuls of een éénmalige actie.</p>
  <div class="viz">
    ${pulseSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="pulseGo">I1 pulsen</button>
      <span class="sim-status" id="pulseStatus">I1 = 0 · Q1 = 0 · pulse: niet actief</span>
    </div>
    <div class="timer-bar"><i id="pulseBar"></i><span id="pulseBarTxt">0.0 s</span></div>
  </div>
  <h4>Tijdlijn: wat gebeurt er over de tijd?</h4>
  <div class="viz">${pulseTimelineSvg()}<p class="viz-caption">De ingang (groen) geeft een korte pulse van 1 s. De uitgang (geel) pulsen precies 2 s — van t=2 s tot t=4 s — en gaat daarna meteen terug, ongeacht hoe lang de ingang actief blijft.</p></div>
  <h4>Ladderdiagram (Pulsrelais)</h4>
  <div class="ladder">
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I1</span>
        <span class="l-wire">——</span>
        <span class="l-coil">[ PULSE, 2 s ]</span>
        <span class="l-wire">——</span>
        <span class="l-coil">( Q1 )</span>
      </div>
    </div>
    <div class="l-label" style="margin-left:22px">— PULSE zet Q1 voor 2 s aan zodra I1 actief wordt, en laat Q1 meteen teruggaan na de pulse</div>
  </div>
  ${banner('Praktische toepassing','TON: verlichting na beweging; TOF: trapverlichting die uitgaat na vertrek; pulsrelais: een eenmalige inruktimpuls of een kort pulse.','info','💡')}
`)}
${finish()}`;
const tonSvg=()=>`<svg class="viz-svg" width="520" height="180" viewBox="0 0 520 180" role="img" aria-label="TON simulatie">
 <line x1="40" y1="60" x2="40" y2="130" stroke="#3a444e" stroke-width="3"/>
 <line x1="480" y1="60" x2="480" y2="130" stroke="#3a444e" stroke-width="3"/>
 <line x1="40" y1="60" x2="480" y2="60" stroke="#3a444e" stroke-width="3"/>
 <line x1="40" y1="130" x2="480" y2="130" stroke="#3a444e" stroke-width="3"/>
 <rect id="tonIn" x="100" y="78" width="80" height="24" rx="6" fill="#10151a" stroke="#3a7fc4" stroke-width="2"/>
 <text x="140" y="96" text-anchor="middle" font-size="10" fill="#3a7fc4" font-weight="800">I1</text>
 <rect id="tonBox" x="240" y="70" width="120" height="40" rx="6" fill="#10151a" stroke="#9b6fd4" stroke-width="2"/>
 <text x="300" y="96" text-anchor="middle" font-size="11" fill="#9b6fd4" font-weight="800">TON 5 s</text>
 <circle id="tonOut" cx="440" cy="100" r="20" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="440" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>
 <line x1="40" y1="100" x2="100" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="180" y1="100" x2="240" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="360" y1="100" x2="420" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="460" y1="100" x2="480" y2="100" stroke="#3a444e" stroke-width="4"/>
</svg>`;
const tofSvg=()=>`<svg class="viz-svg" width="520" height="180" viewBox="0 0 520 180" role="img" aria-label="TOF simulatie">
 <line x1="40" y1="60" x2="40" y2="130" stroke="#3a444e" stroke-width="3"/>
 <line x1="480" y1="60" x2="480" y2="130" stroke="#3a444e" stroke-width="3"/>
 <line x1="40" y1="60" x2="480" y2="60" stroke="#3a444e" stroke-width="3"/>
 <line x1="40" y1="130" x2="480" y2="130" stroke="#3a444e" stroke-width="3"/>
 <rect id="tofIn" x="100" y="78" width="80" height="24" rx="6" fill="#10151a" stroke="#3a7fc4" stroke-width="2"/>
 <text x="140" y="96" text-anchor="middle" font-size="10" fill="#3a7fc4" font-weight="800">I1</text>
 <rect id="tofBox" x="240" y="70" width="120" height="40" rx="6" fill="#10151a" stroke="#9b6fd4" stroke-width="2"/>
 <text x="300" y="96" text-anchor="middle" font-size="11" fill="#9b6fd4" font-weight="800">TOF 8 s</text>
 <circle id="tofOut" cx="440" cy="100" r="20" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="440" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>
 <line x1="40" y1="100" x2="100" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="180" y1="100" x2="240" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="360" y1="100" x2="420" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="460" y1="100" x2="480" y2="100" stroke="#3a444e" stroke-width="4"/>
</svg>`;
const pulseSvg=()=>`<svg class="viz-svg" width="520" height="180" viewBox="0 0 520 180" role="img" aria-label="Pulsrelais simulatie">
 <line x1="40" y1="60" x2="40" y2="130" stroke="#3a444e" stroke-width="3"/>
 <line x1="480" y1="60" x2="480" y2="130" stroke="#3a444e" stroke-width="3"/>
 <line x1="40" y1="60" x2="480" y2="60" stroke="#3a444e" stroke-width="3"/>
 <line x1="40" y1="130" x2="480" y2="130" stroke="#3a444e" stroke-width="3"/>
 <rect id="pulseIn" x="100" y="78" width="80" height="24" rx="6" fill="#10151a" stroke="#3a7fc4" stroke-width="2"/>
 <text x="140" y="96" text-anchor="middle" font-size="10" fill="#3a7fc4" font-weight="800">I1</text>
 <rect id="pulseBox" x="240" y="70" width="120" height="40" rx="6" fill="#10151a" stroke="#9b6fd4" stroke-width="2"/>
 <text x="300" y="96" text-anchor="middle" font-size="11" fill="#9b6fd4" font-weight="800">PULSE 2 s</text>
 <circle id="pulseOut" cx="440" cy="100" r="20" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="440" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>
 <line x1="40" y1="100" x2="100" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="180" y1="100" x2="240" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="360" y1="100" x2="420" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="460" y1="100" x2="480" y2="100" stroke="#3a444e" stroke-width="4"/>
</svg>`;

/* Tijdlijn-infographics: ingangssignaal (groen) vs uitgangssignaal (geel) over de tijd */
const timelineSvg=(title,inputSteps,outputSteps,tMax,unit)=>`<svg class="viz-svg" width="560" height="200" viewBox="0 0 560 200" role="img" aria-label="Tijdlijn ${title}">
 <rect x="10" y="10" width="540" height="180" rx="10" fill="#0a0e12" stroke="#3a444e" stroke-width="1.5"/>
 <text x="280" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#9aa6b2">${title} — tijdlijn</text>
 <!-- tijdas -->
 <line x1="40" y1="170" x2="540" y2="170" stroke="#3a444e" stroke-width="2"/>
 ${Array.from({length:tMax+1},(_,t)=>{const x=40+(t/tMax)*500;return`<line x1="${x}" y1="166" x2="${x}" y2="174" stroke="#3a444e"/><text x="${x}" y="186" text-anchor="middle" font-size="9" fill="#9aa6b2">${t}${unit}</text>`}).join('')}
 <text x="540" y="186" text-anchor="end" font-size="9" fill="#9aa6b2" opacity="0">t</text>
 <!-- ingangssignaal groen (boven, y=80) -->
 <text x="40" y="74" font-size="9" font-weight="800" fill="#00b080">INPUT I1</text>
 ${inputSteps.map(s=>`<rect x="${s.x}" y="${s.y1}" width="${s.w}" height="${s.h}" fill="${s.on?'#00b080':'#1c242c'}"/>`).join('')}
 <line x1="40" y1="88" x2="540" y2="88" stroke="#2a323a" stroke-dasharray="3 4"/>
 <!-- uitgangssignaal geel (onder, y=130) -->
 <text x="40" y="124" font-size="9" font-weight="800" fill="#ffd60a">OUTPUT Q1</text>
 ${outputSteps.map(s=>`<rect x="${s.x}" y="${s.y1}" width="${s.w}" height="${s.h}" fill="${s.on?'#ffd60a':'#1c242c'}"/>`).join('')}
 <line x1="40" y1="138" x2="540" y2="138" stroke="#2a323a" stroke-dasharray="3 4"/>
</svg>`;
/* TON: ingang actief vanaf t=2, uitgang gaat aan vanaf t=2+5=7 (na 5s), uitgang gaat uit met ingang */
const tonTimelineSvg=()=>timelineSvg('TON (5 s)',[
  {x:40,y1:68,w:460,h:20,on:false},{x:140,y1:68,w:360,h:20,on:true}
],[
  {x:40,y1:118,w:300,h:20,on:false},{x:340,y1:118,w:200,h:20,on:true}
],16,'s');
/* TOF: ingang actief t=2..8, uitgang meteen aan, blijft 8s na t=8 aan (tot t=16) */
const tofTimelineSvg=()=>timelineSvg('TOF (8 s)',[
  {x:40,y1:68,w:180,h:20,on:false},{x:220,y1:68,w:180,h:20,on:true},{x:400,y1:68,w:140,h:20,on:false}
],[
  {x:40,y1:118,w:180,h:20,on:false},{x:220,y1:118,w:320,h:20,on:true}
],16,'s');
/* Puls: ingang pulse t=2..3, uitgang pulse 2s t=2..4 */
const pulseTimelineSvg=()=>timelineSvg('PULSE (2 s)',[
  {x:40,y1:68,w:330,h:20,on:false},{x:370,y1:68,w:30,h:20,on:true},{x:400,y1:68,w:140,h:20,on:false}
],[
  {x:40,y1:118,w:330,h:20,on:false},{x:370,y1:118,w:60,h:20,on:true},{x:430,y1:118,w:110,h:20,on:false}
],16,'s');

/* ============ MODULE 8: TELLERS ============ */
const m8=()=>`
${chapterLine(7,'PRAKTIEK')}
${panel(`
  <h3>Tellers</h3>
  <p class="lead">Met <b>tellers</b> telt je PLC gebeurtenissen. Denk aan het aantal producten op een transportband, het aantal slagen van een pomp, of de posities van een motor. De LOGO! heeft <b>opwaartsteller</b> en <b>neerwaartteller</b> met een resetfunctie.</p>
  ${banner('De werking','Een teller gaat tellen op als zijn ingang actief wordt. Opwaarts: 0 → 1 → 2 …; neerwaarts: startwaarde → … → 0. Een reset schakelt de teller terug naar 0.','tip','🔢')}
  <div class="card-grid">
    <div class="card"><h5>Opwaartsteller</h5><p>Telt op: 0, 1, 2, 3 … op elk signaal.</p></div>
    <div class="card"><h5>Neerwaartteller</h5><p>Telt af: 5, 4, 3, 2, 1, 0 op elk signaal.</p></div>
    <div class="card"><h5>Reset</h5><p>Schakel de teller terug naar 0 (of beginwaarde).</p></div>
  </div>
`)}
${panel(`
  <h3>Opwaartsteller — interactieve simulatie</h3>
  <p>Druk op 'product passeren' om 1 te tellen. Reset om terug naar 0 te gaan.</p>
  <div class="viz">
    <div style="display:flex;gap:20px;align-items:center;justify-content:center;flex-wrap:wrap">
      <div class="counter-display"><span class="tag">OPW</span><span id="upCount">0</span></div>
      <div class="sim-controls" style="margin:0">
        <button class="sim-btn primary" id="upInc">+1 product</button>
        <button class="sim-btn" id="upReset">Reset</button>
      </div>
    </div>
    <p class="viz-caption">Opwaartsteller: tel produkten die de sensor (I1) zien.</p>
  </div>
  <h4>Ladderdiagram (opwaartsteller)</h4>
  <div class="ladder">
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I1</span>
        <span class="l-wire">——</span>
        <span class="l-coil">[ CNT, op ]</span>
        <span class="l-wire">——</span>
        <span class="l-coil">( Q1 )</span>
      </div>
    </div>
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I2</span>
        <span class="l-wire">——</span>
        <span class="l-coil">[ RESET ]</span>
      </div>
    </div>
    <div class="l-label" style="margin-left:22px">— I1 telt op; I2 reset de teller</div>
  </div>
`)}
${panel(`
  <h3>Neerwaartteller — interactieve simulatie</h3>
  <p>Een neerwaartteller neemt een beginwaarde en telt af naar 0. Druk op 'af tellen' om 1 af te halen. Reset om naar de beginwaarde te gaan.</p>
  <div class="viz">
    <div style="display:flex;gap:20px;align-items:center;justify-content:center;flex-wrap:wrap">
      <div class="counter-display"><span class="tag">NEER</span><span id="downCount">5</span></div>
      <div class="sim-controls" style="margin:0">
        <button class="sim-btn primary" id="downDec">−1 slag</button>
        <button class="sim-btn" id="downReset">Reset</button>
      </div>
    </div>
    <p class="viz-caption">Neerwaartteller: tel slagen van een pomp of aantal posities.</p>
  </div>
`)}
${finish()}`;

/* ============ MODULE 9: VEILIG SCHAKELEN ============ */
const m9=()=>`
${chapterLine(8,'VEILIGHEID')}
${panel(`
  <h3>Veilig schakelen</h3>
  <p class="lead">Veilig schakelen betekent dat de PLC de machines en mensen beschermt. Drie belangrijke elementen: <b>noodstop</b>, <b>prioritaire stop</b> en <b>beveiligingen</b>. Veilige schakelingen moeten altijd <b>fail-safe</b> werken: bij een storing of wegvallen van een signaal moet het systeem in een veilige toestand staan.</p>
  ${banner('Belangrijk','Veilighedsfuncties hebben altijd prioriteit boven de normale werking. Ze worden uitgevoerd via NC-contacten: als het signaal wegvalt, opent het contact en schakelt het systeem veilig uit.','warn','🛡️')}
  <div class="card-grid">
    <div class="card"><h5>Noodstop</h5><p>Directe, menselijke nooduitschakeling. Rode knop met Nh-NC-contact.</p></div>
    <div class="card"><h5>Prioritaire stop</h5><p>Stop met prioriteit: normaal uitschakelen voor de veiligheid.</p></div>
    <div class="card"><h5>Beveiligingen</h5><p>Deuren, schakelaars, sensoren die toegang voorkomen.</p></div>
  </div>
  <div class="viz">
    ${safeSchemaSvg()}
    <p class="viz-caption">Noodstop (I8) en beveiliging (I7) met NC-contacten: wegvallen = veilig uit.</p>
  </div>
`)}
${panel(`
  <h3>Praktijkgerichte oefening: noodstop</h3>
  <p>Probeer de noodstop. De lamp Q1 brandt als I1 (START) actief is. Zodra de noodstop I8 wordt ingedrukt, gaat de lamp onmiddellijk uit — onafhankelijk van I1.</p>
  <div class="viz">
    ${safeSimSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn primary" id="sfStart">▶ START (I1)</button>
      <button class="sim-btn danger" id="sfStop">■ Noodstop (I8)</button>
      <button class="sim-btn" id="sfReset">Reset noodstop</button>
      <span class="sim-status" id="sfStatus">I1 = 0 · I8 = 0 · Q1 = uit</span>
    </div>
  </div>
  ${banner('Les van de noodstop','Noodstops gebruiken <b>NC-contacten</b>: als de draad breekt of het contact sturk gaat, opent het contact en schakelt de installatie veilig uit. Dit is fail-safe — de veiligheid werkt zelfs bij storing.','warn','⚠️')}
`)}
${finish()}`;
const safeSchemaSvg=()=>`<svg class="viz-svg" width="640" height="200" viewBox="0 0 640 200" role="img" aria-label="Veilig schakelschema">
 <line x1="40" y1="50" x2="600" y2="50" stroke="#8a95a1" stroke-width="2"/>
 <line x1="40" y1="160" x2="600" y2="160" stroke="#8a95a1" stroke-width="2"/>
 <line x1="40" y1="50" x2="40" y2="160" stroke="#8a95a1" stroke-width="2"/>
 <line x1="600" y1="50" x2="600" y2="160" stroke="#8a95a1" stroke-width="2"/>
 <!-- START -->
 <rect x="80" y="38" width="70" height="20" rx="10" fill="none" stroke="#3a7fc4" stroke-width="2"/>
 <text x="115" y="52" text-anchor="middle" font-size="9" fill="#3a7fc4" font-weight="800">START I1</text>
 <line x1="115" y1="58" x2="115" y2="90" stroke="#8a95a1"/>
 <line x1="115" y1="90" x2="115" y2="160" stroke="#8a95a1"/>
 <!-- noodstop I8 -->
 <circle cx="240" cy="70" r="20" fill="none" stroke="#e0494a" stroke-width="3"/>
 <text x="240" y="75" text-anchor="middle" font-size="9" fill="#e0494a" font-weight="900">ES</text>
 <text x="240" y="100" text-anchor="middle" font-size="9" fill="#e0494a" font-weight="800">I8</text>
 <line x1="240" y1="90" x2="240" y2="160" stroke="#8a95a1"/>
 <!-- beveiliging I7 -->
 <rect x="320" y="50" width="60" height="24" rx="6" fill="none" stroke="#f59700" stroke-width="2"/>
 <text x="350" y="67" text-anchor="middle" font-size="9" fill="#f59700" font-weight="800">I7</text>
 <line x1="350" y1="74" x2="350" y2="160" stroke="#8a95a1"/>
 <!-- lamp -->
 <circle cx="520" cy="110" r="30" fill="none" stroke="#ffd60a" stroke-width="3"/>
 <text x="520" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>
 <line x1="115" y1="160" x2="240" y2="160" stroke="#8a95a1"/>
 <line x1="240" y1="160" x2="590" y2="160" stroke="#8a95a1"/>
 <line x1="550" y1="110" x2="600" y2="110" stroke="#8a95a1"/>
 <text x="40" y="44" font-size="10" fill="#9aa6b2">+</text>
 <text x="40" y="176" font-size="10" fill="#9aa6b2">−</text>
</svg>`;
const safeSimSvg=()=>`<svg class="viz-svg" id="sfSimSvg" width="640" height="240" viewBox="0 0 640 240" role="img" aria-label="Simulatie noodstop">
 <line x1="70" y1="70" x2="70" y2="210" stroke="#3a444e" stroke-width="3"/>
 <line x1="570" y1="70" x2="570" y2="210" stroke="#3a444e" stroke-width="3"/>
 <line x1="70" y1="70" x2="570" y2="70" stroke="#3a444e" stroke-width="3"/>
 <line x1="70" y1="210" x2="570" y2="210" stroke="#3a444e" stroke-width="3"/>

 <rect id="sfStartBtn" x="100" y="90" width="80" height="34" rx="8" fill="#161c22" stroke="#3a7fc4" stroke-width="2"/>
 <text x="140" y="112" text-anchor="middle" font-size="11" fill="#3a7fc4" font-weight="800">START I1</text>
 <circle id="sfES" cx="260" cy="107" r="22" fill="#161c22" stroke="#e0494a" stroke-width="3"/>
 <text x="260" y="112" text-anchor="middle" font-size="9" fill="#e0494a" font-weight="900">ES</text>

 <line id="sfW1" x1="70" y1="160" x2="100" y2="160" stroke="#3a444e" stroke-width="4"/>
 <rect id="sfNO" x="100" y="140" width="80" height="40" rx="4" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="112" y1="140" x2="112" y2="180" stroke="#8a95a1"/>
 <line x1="178" y1="140" x2="178" y2="180" stroke="#8a95a1"/>
 <text x="140" y="164" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">NO I1</text>
 <rect id="sfNC" x="220" y="140" width="80" height="40" rx="4" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <line x1="232" y1="140" x2="232" y2="180" stroke="#8a95a1"/>
 <line x1="298" y1="140" x2="298" y2="180" stroke="#8a95a1"/>
 <line x1="232" y1="180" x2="298" y2="140" stroke="#8a95a1"/>
 <text x="260" y="164" text-anchor="middle" font-size="10" fill="#8a95a1" font-weight="800">NC I8</text>

 <line id="sfW2" x1="180" y1="160" x2="220" y2="160" stroke="#3a444e" stroke-width="4"/>
 <line id="sfW3" x1="300" y1="160" x2="430" y2="160" stroke="#3a444e" stroke-width="4"/>

 <circle id="sfLamp" cx="480" cy="160" r="26" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="480" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#ffd60a">Q1</text>
 <line id="sfW4" x1="506" y1="160" x2="570" y2="160" stroke="#3a444e" stroke-width="4"/>
 <text x="320" y="232" text-anchor="middle" font-size="11" fill="#9aa6b2">Noodstop (I8) opent het NC-contact → Q1 gaat altijd veilig uit</text>
</svg>`;

/* ============ MODULE 10: VIRTUELE PLC-SIMULATOR ============ */
const simComponents=[
  {id:'btn_start',name:'START-knop',io:'I1',kind:'in',icon:'🟦'},
  {id:'btn_stop',name:'STOP-knop',io:'I2',kind:'in',icon:'🟦'},
  {id:'sw',name:'Schakelaar',io:'I3',kind:'in',icon:'🟦'},
  {id:'sensor',name:'Sensor',io:'I4',kind:'in',icon:'🟦'},
  {id:'lamp',name:'Lamp',io:'Q1',kind:'out',icon:'🟨'},
  {id:'motor',name:'Motor',io:'Q2',kind:'out',icon:'🟨'},
  {id:'valve',name:'Klep (solenoid)',io:'Q3',kind:'out',icon:'🟨'},
  {id:'relay',name:'Relais',io:'Q4',kind:'out',icon:'🟨'}
];
let simPlaced=[];        /* {elId, compId, x, y, io} */
let simSelectedIO=null;  /* geselecteerde I/O-pint voor verbinding */
let simProgram=[];       /* [{from, to}] verbindingen */
/* Ladder-rung: {contacts:[{type,io}], out:{type,target,time,preset,id}} */
let simLadder=[];
let simI=[0,0,0,0,0,0,0,0];   /* digitale ingangen I1-I8 */
let simQ=[0,0,0,0,0,0,0,0];   /* digitale uitgangen Q1-Q8 */
let simM=[0,0,0,0];           /* merkers M1-M4 */
let simTimers={};             /* id → {type,time,elapsed,out,prevEn} */
let simCounters={};           /* id → {type,preset,count,out,prevEn} */
let simTimerSeq=0,simCounterSeq=0;
let simLoop=null;             /* setInterval-handle voor de simulatie-tick */
const simStartIds={};
simComponents.forEach(c=>simStartIds[c.io]=false);

const m10=()=>`
${chapterLine(9,'SIMULATOR')}
${panel(`
  <h3>Virtuele PLC-simulator</h3>
  <p class="lead">Dit is een volledige <b>virtuele Siemens LOGO! PLC</b>. Sleep componenten (knoppen, schakelaars, sensoren, verbruikers) naar het werkvlak, sluit ze aan op de PLC-ingangen en -uitgangen, programmeer een ladderdiagram en simuleer de werking in real-time.</p>
  ${banner('Hoe het werkt','1. Sleep componenten (knoppen, schakelaars, sensoren, verbruikers) uit de palette naar het werkvlak. 2. Klik een I/O-pint (links I1–I8, rechts Q1–Q8) om het te selecteren, dan klik een geplaatst component om een verbinding te maken. 3. Bouw een ladderprogramma. 4. Start de simulatie: actieve contacten worden groen, actieve uitgangen geel, fouten worden gemeld.','tip','🎛️')}
  <div class="viz">
    <div class="sim-controls">
      <button class="sim-btn primary" id="simRun">▶ Simuleer</button>
      <button class="sim-btn" id="simPause">⏸ Pause</button>
      <button class="sim-btn danger" id="simClear">✕ Clear alles</button>
      <span class="sim-status" id="simStatus">Simulatie gestopt</span>
    </div>
    <div class="sim-palette" id="simPalette">
      ${simComponents.map(c=>`<div class="palette-item" draggable="true" data-comp="${c.id}"><span>${c.icon}</span>${c.name} <span class="hl-accent">${c.io}</span></div>`).join('')}
    </div>
    <div class="sim-canvas" id="simCanvas" style="min-height:380px"></div>
    <p class="viz-caption">Sleep een component uit de palette naar het werkvlak. Klik een I/O-pint (links I1–I8, rechts Q1–Q8) om het te selecteren, dan klik een geplaatst component om een verbinding te maken — de lijn wordt getekend.</p>
  </div>
`)}
${panel(`
  <h3>Online status I/O</h3>
  <p>Hier zie je de live status van alle ingangen I1 t/m I8 en uitgangen Q1 t/m Q8.</p>
  <div class="io-grid" id="ioGrid">
    ${Array.from({length:8},(_,i)=>`<div class="io-led" id="ioI${i+1}"><div class="dot"></div><b>I${i+1}</b><small>${simComponents.find(c=>c.io==='I'+(i+1))?.name||'—'}</small></div>`).join('')}
    ${Array.from({length:8},(_,i)=>`<div class="io-led q" id="ioQ${i+1}"><div class="dot"></div><b>Q${i+1}</b><small>${simComponents.find(c=>c.io==='Q'+(i+1))?.name||'—'}</small></div>`).join('')}
  </div>
`)}
${panel(`
  <h3>Merkers, timers en tellers</h3>
  <p>Interne functies van de PLC: <b>merkers</b> (M) slaan een bit op — ideaal voor zelfhouding. <b>Timers</b> voegen tijdvertraging toe. <b>Tellers</b> tellen gebeurtenissen. De waarden updaten live tijdens de simulatie.</p>
  <div class="io-grid">
    ${Array.from({length:4},(_,i)=>`<div class="io-led m" id="ioM${i+1}"><div class="dot"></div><b>M${i+1}</b><small>merker</small></div>`).join('')}
  </div>
  <h4>Timers</h4>
  <div class="io-grid">
    ${Array.from({length:4},(_,i)=>`<div class="io-led t" id="timerVal${i+1}"><div class="dot"></div><b>T${i+1}</b><small>elapsed: <span class="val">—</span></small></div>`).join('')}
  </div>
  <h4>Tellers</h4>
  <div class="io-grid">
    ${Array.from({length:4},(_,i)=>`<div class="io-led c" id="counterVal${i+1}"><div class="dot"></div><b>C${i+1}</b><small>count: <span class="val">—</span></small></div>`).join('')}
  </div>
`)}
${panel(`
  <h3>Programmeer een ladderprogramma</h3>
  <p>Bouw een ladderprogramma: kies per rung het contacttype (NO/NC), de I/O-referentie en de coil. De simulatie evalueert je ladder live — actieve contacten worden groen, actieve coils geel. Een voorbeeldladder staat al ingeladen, zodat je meteen ziet hoe het werkt.</p>
  <div class="viz">
    <div class="ladder" id="simLadder" style="min-height:160px">
      <div class="l-label" style="margin-left:22px">— Voorbeeldladder geladen. Klik "Clear programma" om leeg te beginnen, of bouw zelf een rung.</div>
    </div>
    <div class="sim-controls">
      <button class="sim-btn primary" id="simAddRung">+ Rung toevoegen</button>
      <button class="sim-btn" id="simLoadExample">Voorbeeldladder laden</button>
      <button class="sim-btn danger" id="simClearProg">Clear programma</button>
    </div>
    <div class="sim-rung-builder" id="rungBuilder"></div>
    <p class="viz-caption" style="text-align:left"><b>Het voorbeeldprogramma:</b> <b>Rung 1</b> — NO I1 (START) zet lamp <b>Q1</b> aan; <b>Rung 2</b> — NO I2 zet ventilator <b>Q2</b> aan; <b>Rung 3</b> — NO I3 zet een <b>TON timer (3 s)</b> in gang die lamp <b>Q3</b> aanstuurt. Kies per rung een <b>coil, set/reset (merker), timer (TON/TOF/PULSE) of teller (op/neerwaarts)</b>. Tip: een <b>NO-contact</b> is gesloten als de ingang = 1; een <b>NC-contact</b> is gesloten als de ingang = 0. Als alle contacten van een rung gesloten zijn, wordt het blok actief.</p>
  </div>
  ${banner('Fouten en veiligheid','Bij het starten van de simulatie worden fouten gedetecteerd: rung zonder coil, coil zonder voorwaarde, onbekende I/O, of een onmogelijke schakeling (zoals beide motorrichtingen tegelijk). De simulatie meldt dit duidelijk.','warn','⚠️')}
`)}
${panel(`
  <h3>Oefening: vind de fout in het ladderprogramma</h3>
  <p>Een ladderprogramma is klaar, maar het <b>bevat</b> een logische fout. Bekijk de ladder en kies de juiste beschrijving van de fout.</p>
  <div class="viz">
    <div class="ladder" style="margin-left:36px">
      <div class="ladder-row"><div class="ladder-rail"><i></i><i></i></div><div class="ladder-rung">
        <span class="l-contact nc">NC I1</span><span class="l-wire">——</span>
        <span class="l-contact">NO I2</span><span class="l-wire">——</span>
        <span class="l-coil">( Q1 )</span></div></div>
      <div class="ladder-row"><div class="ladder-rail"><i></i><i></i></div><div class="ladder-rung">
        <span class="l-contact">NO Q1</span><span class="l-wire">——</span>
        <span class="l-coil">( Q2 )</span></div></div>
    </div>
    <div class="ans" id="simBugAns">
      <button data-a="0" data-ok="1">De noodstop I1 zit op een NO-contact, maar moet NC zijn om veilig uit te schakelen</button>
      <button data-a="1" data-ok="0">De coil Q2 ontbreekt op rung 2</button>
      <button data-a="2" data-ok="0">Er is geen fout — dit programma werkt perfect</button>
      <button data-a="3" data-ok="0">De rung-rails zijn niet verbonden met de geleiders</button>
    </div>
    <div class="fb" id="simBugFb"></div>
  </div>
  <p class="viz-caption" style="text-align:left">De noodstop moet altijd via een <b>NC-contact</b> schakelen: bij een stroomstoring of gebroken kabel gaat het contact open en schakelt de schakeling veilig uit. Met een NO-contact zou een breuk betekenen dat de noodstop <i>niet</i> schakelt — een veiligheidsfout.</p>
`)}
${finish()}`;

/* ============ MODULE 11: INDUSTRIËLE OEFENINGEN ============ */
// Helper: bouw een ladderdiagram van ringen. rungs = [{contacts:[{t:'NO'|'NC',io:'I1'|'Q1'|'M1'}],out:{t:'coil'|'s'|'r'|'ton',io:'Q1'|'M1',label:'TON 30s'}}]
function ladderHtml(rungs){
  return `<div class="ladder">`+rungs.map(r=>`
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        ${r.contacts.map(c=>`<span class="l-contact ${c.t==='NC'?'nc':''}">${c.t} ${c.io}</span><span class="l-wire">——</span>`).join('')}
        <span class="l-coil">${r.out.t==='coil'?'('+r.out.io+')':r.out.t.toUpperCase()+' '+r.out.io+(r.out.label?' ['+r.out.label+']':'')}</span>
      </div>
    </div>`).join('')+`</div>`;
}
const exercises=[
  {n:1,name:'Start-stop schakeling'},
  {n:2,name:'Zelfhoudschakeling'},
  {n:3,name:'Garagepoort'},
  {n:4,name:'Verlichting met tijdrelais'},
  {n:5,name:'Transportband'},
  {n:6,name:'Pompsturing'},
  {n:7,name:'Verkeerslichten'},
  {n:8,name:'Links-Rechts Motorschakeling'}
];
// ---- Oefening-definities: inputs, outputs, ladder-ringen, berekening, uitleg ----
const exDefs={
 1:{
   in:[{id:'I1',label:'START'},{id:'I2',label:'STOP',nc:true}],
   out:[{id:'Q1',label:'Lampe'}],
   rungs:[{contacts:[{t:'NO',io:'I1'},{t:'NC',io:'I2'}],out:{t:'coil',io:'Q1'}}],
   compute(io){return {Q1: io.I1 && !io.I2}},
   explain:'START (I1) sluit het NO-contact; STOP (I2) opent het NC-contact. Q1 wordt alleen aangesloten wanneer START gedrukt is <i>en</i> STOP niet: Q1 = I1 ∧ ¬I2. Zodra je STOP indrukt, stroomt devoeding weg en gaat de lamp uit —ook al houdt je START nog ingedrukt. Dit is de eenvoudigste veilige schakeling.'
 },
 2:{
   in:[{id:'I1',label:'START'},{id:'I2',label:'STOP',nc:true}],
   out:[{id:'M1',label:'Merker'},{id:'Q1',label:'Lampe'}],
   rungs:[
    {contacts:[{t:'NO',io:'I1'}],out:{t:'s',io:'M1'}},
    {contacts:[{t:'NC',io:'I2'}],out:{t:'r',io:'M1'}},
    {contacts:[{t:'NO',io:'M1'}],out:{t:'coil',io:'Q1'}}
   ],
   compute(io,st){ let m=st.M1; if(io.I1)m=true; if(io.I2)m=false; st.M1=m; return {M1:m, Q1:m}},
   explain:'START (I1) zet de <b>merker M1</b> via een set-coil (S). STOP (I2) reset M1 via een reset-coil (R). De lamp Q1 wordt rechtstreeks door M1 gestuurd. Het altijd-verbintnis van M1 zorgt voor de <b>zelfhouding</b>: na START blijft de lamp aan, ook al laat je START los. Alleen STOP breekt de selfhold.'
 },
 3:{
   in:[{id:'I1',label:'OPEN'},{id:'I2',label:'SLUIT'},{id:'I3',label:'Limit gesloten',nc:true},{id:'I4',label:'Limit open',nc:true}],
   out:[{id:'Q1',label:'Motor open'},{id:'Q2',label:'Motor sluit'}],
   rungs:[
    {contacts:[{t:'NO',io:'I1'},{t:'NC',io:'I4'}],out:{t:'coil',io:'Q1'}},
    {contacts:[{t:'NO',io:'I2'},{t:'NC',io:'I3'}],out:{t:'coil',io:'Q2'}}
   ],
   compute(io){return {Q1: io.I1 && !io.I4, Q2: io.I2 && !io.I3}},
   explain:'Openen met START (I1) zet motor Q1 aan — <i>echter</i> alleen als het <b>open-limit</b> I4 niet al actief is (poort volledig geopend). Sluiten met STOP (I2) zet Q2 aan, alleen als het <b>gesloten-limit</b> I3 niet actief is (poort volledig gesloten). De NC-limitcontacten beschermen tegen overlopen: zodra de poort in eindstand is, opent het limitcontact en stopt de motor.'
 },
 4:{
   in:[{id:'I1',label:'START'}],
   out:[{id:'Q1',label:'Verlichting'}],
   rungs:[{contacts:[{t:'NO',io:'I1'}],out:{t:'ton',io:'Q1',label:'30s'}}],
   compute(io,st,t){
     let elapsed=st._t||0;
     if(io.I1 && st._on===false){st._t=0;st._on=true}
     if(st._on){st._t=(st._t||0)+t;}
     if(st._on && st._t>=30){st._on=false;st._t=0}
     return {Q1: st._on};
   },
   explain:'START (I1) start een <b>TON (time-on-delay)</b> van 30 seconden. De timer stroomt Q1 direct door zolang I1 actief is, maar schakelt Q1 <b>automatisch uit</b> na 30 s — ook al houdt je START ingedrukt. Pas als je START opnieuw indrukt, start de timer opnieuw. Typisch voor verlichting die na een bepaalde tijd uitgaat.'
 },
 5:{
   in:[{id:'I1',label:'START'},{id:'I8',label:'Noodstop',nc:true}],
   out:[{id:'Q1',label:'Transportband'}],
   rungs:[{contacts:[{t:'NO',io:'I1'},{t:'NC',io:'I8'}],out:{t:'coil',io:'Q1'}}],
   compute(io){return {Q1: io.I1 && !io.I8}},
   explain:'START (I1) start de band Q1. De <b>noodstop I8</b> is een NC-contact: zolang I8 niet ingedrukt is, stroomt devoeding door. Draai je de noodstop, opent het contact onmiddellijk en valt de band <b>direct</b> uit — dat gaat boven START. Dit is een veiligheidsfunctie: een gebroken kabel of noodstop moet altijd tot directe uitschakeling leiden.'
 },
 6:{
   in:[{id:'I1',label:'START'},{id:'I3',label:'Vloeistofniveau',nc:true}],
   out:[{id:'Q1',label:'Pomp'}],
   rungs:[{contacts:[{t:'NO',io:'I1'},{t:'NC',io:'I3'}],out:{t:'coil',io:'Q1'}}],
   compute(io){return {Q1: io.I1 && !io.I3}},
   explain:'START (I1) zet de pomp Q1 aan. De <b>vloersensor I3</b> is een NC-contact: zolang het niveau laag is, stroomt devoeding door en loopt de pomp. Bij een hoog vloeistofniveau sluit de sensor het NC-contact open en stopt de pomp automatisch — ook al staat START ingedrukt. Zo voorkom je overlopen.'
 },
 7:{
   in:[{id:'I1',label:'START'}],
   out:[{id:'Q1',label:'Groen'},{id:'Q2',label:'Geel'},{id:'Q3',label:'Rood'}],
   rungs:[
    {contacts:[{t:'NO',io:'M1'}],out:{t:'coil',io:'Q1'}},
    {contacts:[{t:'NO',io:'M2'}],out:{t:'coil',io:'Q2'}},
    {contacts:[{t:'NO',io:'M3'}],out:{t:'coil',io:'Q3'}}
   ],
   compute(io,st,t){
     if(io.I1 && !st._run){st._phase=0;st._t=0;st._run=true}
     if(!st._run)return {Q1:false,Q2:false,Q3:false};
     st._t+=t;
     const dur=[5,2,5];
     if(st._t>=dur[st._phase]){st._t=0;st._phase=(st._phase+1)%3}
     return {Q1:st._phase===0,Q2:st._phase===1,Q3:st._phase===2};
   },
   explain:'START (I1) start de <b>lichtcyclus</b> met drie TON-timers en drie merkers: <b>groen</b> (M1) 5 s → <b>geel</b> (M2) 2 s → <b>rood</b> (M3) 5 s → weer groen. Elke fase wordt door een timer afgebroken; op het einde springt de cyclus naar de volgende fase. Een echte verkeerslichtcontroller gebruikt precies deze timer-op-merker-opzet.'
 }
};
// ---- Generiek elektrisch schema: rails + invoerschakelaars + uitvoerlasten ----
function exSchema(n,def){
  const W=520,H=210,L=70,R=W-70;
  let s=`<svg class="viz-svg" id="ex${n}Svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="elektrisch schema oefening ${n}">`;
  // rails
  s+=`<line x1="${L}" y1="30" x2="${L}" y2="${H-30}" stroke="#3a444e" stroke-width="3"/>`;
  s+=`<line x1="${R}" y1="30" x2="${R}" y2="${H-30}" stroke="#3a444e" stroke-width="3"/>`;
  s+=`<text x="${L-8}" y="24" text-anchor="end" font-size="11" fill="#8a95a1" font-weight="800">+24V</text>`;
  s+=`<text x="${R+8}" y="24" font-size="11" fill="#8a95a1" font-weight="800">0V</text>`;
  // inputs op links, outputs op rechts
  const inY=55, outY=150;
  def.in.forEach((inp,i)=>{
    const y=inY+i*38;
    const cls=inp.nc?'ex-nc':'ex-no';
    s+=`<rect class="ex-node" id="ex${n}_in_${inp.id}" x="${L+20}" y="${y-14}" width="140" height="28" rx="6" fill="#161c22" stroke="#3a7fc4" stroke-width="2" rx="6"/>`;
    s+=`<text x="${L+90}" y="${y+4}" text-anchor="middle" font-size="11" fill="#3a7fc4" font-weight="800">${inp.label} ${inp.id}</text>`;
    // wire left rail -> button -> right (to input terminal)
    s+=`<line x1="${L}" y1="${y}" x2="${L+20}" y2="${y}" stroke="#3a444e" stroke-width="4"/>`;
    s+=`<line x1="${L+160}" y1="${y}" x2="${L+180}" y2="${y}" stroke="#3a444e" stroke-width="2" stroke-dasharray="3 3"/>`;
    s+=`<text x="${L+188}" y="${y+4}" font-size="10" fill="#6b7785">→ ${inp.id}</text>`;
  });
  def.out.forEach((o,i)=>{
    const y=outY+i*38;
    s+=`<rect class="ex-out" id="ex${n}_out_${o.id}" x="${R-160}" y="${y-14}" width="140" height="28" rx="6" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>`;
    s+=`<text x="${R-90}" y="${y+4}" text-anchor="middle" font-size="11" fill="#8a95a1" font-weight="800">${o.label} ${o.id}</text>`;
    s+=`<line x1="${R-180}" y1="${y}" x2="${R-160}" y2="${y}" stroke="#3a444e" stroke-width="2" stroke-dasharray="3 3"/>`;
    s+=`<text x="${R-188}" y="${y+4}" text-anchor="end" font-size="10" fill="#6b7785">${o.id} →</text>`;
    s+=`<line x1="${R}" y1="${y}" x2="${R-160}" y2="${y}" stroke="#3a444e" stroke-width="4"/>`;
  });
  s+=`</svg>`;
  return s;
}
// ---- Generieke oefening-panel HTML ----
function exPanel(n){
  const d=exDefs[n];
  if(!d)return '';
  const inBtns=d.in.map(inp=>`<button class="sim-btn" data-ex-in="${n}:${inp.id}" data-nc="${inp.nc?1:0}">${inp.label} ${inp.id}</button>`).join('');
  return `
  <div class="ex-panel" id="exPanel${n}">
    <h3>Oefening ${n} — ${exDefs[n]?exDefs[n].name||exercises[n-1].name:''}</h3>
    <div class="viz">
      ${exSchema(n,d)}
      <div class="sim-controls" style="justify-content:center;flex-wrap:wrap">
        ${inBtns}
        ${n!==4&&n!==7?'<button class="sim-btn" data-ex-reset="'+n+'">↺ Reset</button>':''}
        <span class="sim-status" id="ex${n}Status"></span>
      </div>
      <div class="fb" id="ex${n}Fb" style="display:none"></div>
    </div>
    <h4>PLC-programma</h4>
    ${ladderHtml(d.rungs)}
    <p class="viz-caption" style="text-align:left">${d.explain}</p>
  </div>`;
}
const m11=()=>`
${chapterLine(10,'PRAKTIEK')}
${panel(`
  <h3>Industriële Oefeningen</h3>
  <p class="lead">Acht praktijkoefeningen, allemaal volledig uitgewerkt. Elke oefening bevat een <b>elektrisch schema</b>, een <b>PLC-ladderprogramma</b>, een <b>werkende simulatie</b> (indrukken van de schakelaars en direct resultaat op de uitvoer) en een uitleg. Tik op een kaart om direct naar die oefening te springen.</p>
  ${banner('Oefening 8: links-rechts motorschakeling','Deze oefening is volledig interactief: elektrisch schema, PLC-programma, status van alle contacten, simulatie van beide motoren, elektrische en softwarematige vergrendeling, en foutdetectie bij gelijktijdige activering.','tip','🔄')}
  <div class="card-grid">
    ${exercises.map(e=>`<div class="card" data-ex="${e.n}"><h5>Oefening ${e.n}</h5><p>${e.name}</p></div>`).join('')}
  </div>
`)}
${[1,2,3,4,5,6,7].map(n=>panel(exPanel(n))).join('')}
${panel(`
  <h3>Oefening 8 — Links-Rechts Motorschakeling (interactief)</h3>
  <p>Probeer de links-rechts motorschakeling. De motor kan links (Q1) of rechts (Q2) draaien. De schakeling bevat <b>elektrische</b> en <b>softwarematige</b> vergrendeling: beide richtingen kunnen niet tegelijk actief zijn. Als je beide in tegelijk activeert, krijg je een foutmelding.</p>
  <div class="viz">
    ${lrMotorSvg()}
    <div class="sim-controls" style="justify-content:center">
      <button class="sim-btn" id="lrLeft">◀ LINKS (I1)</button>
      <button class="sim-btn" id="lrRight">RECHTS ▶ (I2)</button>
      <button class="sim-btn danger" id="lrBoth">Beide tegelijk (fout)</button>
      <button class="sim-btn" id="lrStop">■ STOP</button>
      <span class="sim-status" id="lrStatus">I1 = 0 · I2 = 0 · Q1 = 0 · Q2 = 0</span>
    </div>
    <div class="fb ${''}" id="lrFb" style="display:none"></div>
  </div>
  <h4>PLC-programma</h4>
  <div class="ladder">
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I1</span>
        <span class="l-wire">——</span>
        <span class="l-contact nc">NC Q2</span>
        <span class="l-wire">——</span>
        <span class="l-coil">( Q1 )</span>
      </div>
    </div>
    <div class="ladder-row">
      <div class="ladder-rail"><i></i><i></i></div>
      <div class="ladder-rung">
        <span class="l-contact">NO I2</span>
        <span class="l-wire">——</span>
        <span class="l-contact nc">NC Q1</span>
        <span class="l-wire">——</span>
        <span class="l-coil">( Q2 )</span>
      </div>
    </div>
    <div class="l-label" style="margin-left:22px">— I1: motor links; I2: motor rechts. Vergrendeling via <b>NC Q2</b> (rung 1) en <b>NC Q1</b> (rung 2): zodra één richting actief is, opent het NC-contact van de andere rung en kan de tegenovergestelde motor niet meer aanspringen.</div>
  </div>
`)}
${finish()}`;
const lrMotorSvg=()=>`<svg class="viz-svg" id="lrMotorSvg" width="600" height="220" viewBox="0 0 600 220" role="img" aria-label="Links-rechts motorschakeling">
 <line x1="60" y1="50" x2="60" y2="190" stroke="#3a444e" stroke-width="3"/>
 <line x1="540" y1="50" x2="540" y2="190" stroke="#3a444e" stroke-width="3"/>
 <line x1="60" y1="50" x2="540" y2="50" stroke="#3a444e" stroke-width="3"/>
 <line x1="60" y1="190" x2="540" y2="190" stroke="#3a444e" stroke-width="3"/>

 <!-- LINKS -->
 <rect id="lrBtnL" x="100" y="70" width="90" height="30" rx="8" fill="#161c22" stroke="#3a7fc4" stroke-width="2"/>
 <text x="145" y="90" text-anchor="middle" font-size="11" fill="#3a7fc4" font-weight="800">LINKS I1</text>
 <rect id="lrCoilL" x="100" y="140" width="90" height="34" rx="17" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <text x="145" y="162" text-anchor="middle" font-size="11" fill="#8a95a1" font-weight="800">( Q1 )</text>

 <!-- RECHTS -->
 <rect id="lrBtnR" x="410" y="70" width="90" height="30" rx="8" fill="#161c22" stroke="#3a7fc4" stroke-width="2"/>
 <text x="455" y="90" text-anchor="middle" font-size="11" fill="#3a7fc4" font-weight="800">RECHTS I2</text>
 <rect id="lrCoilR" x="410" y="140" width="90" height="34" rx="17" fill="#10151a" stroke="#8a95a1" stroke-width="2"/>
 <text x="455" y="162" text-anchor="middle" font-size="11" fill="#8a95a1" font-weight="800">( Q2 )</text>

 <line x1="60" y1="100" x2="100" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="190" y1="100" x2="190" y2="157" stroke="#3a444e" stroke-width="4"/>
 <line x1="60" y1="100" x2="410" y2="100" stroke="#3a444e" stroke-width="4"/>
 <line x1="500" y1="100" x2="500" y2="157" stroke="#3a444e" stroke-width="4"/>

 <!-- motor -->
 <circle id="lrMotor" cx="300" cy="130" r="34" fill="#161c22" stroke="#ffd60a" stroke-width="3"/>
 <text x="300" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#ffd60a">MOTOR</text>
 <path id="lrArrow" d="M288 130 L312 130 M306 122 L314 130 L306 138" stroke="#ffd60a" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>
 <text x="300" y="212" text-anchor="middle" font-size="10" fill="#9aa6b2">Vergrendeling: Q1 en Q2 kunnen niet tegelijk actief zijn</text>
</svg>`;

/* ============ MODULE 12: EVALUATIE ============ */
const evalQ=[
  {type:'mc',q:'Wat is het hoofddoel van een PLC?',a:['Het wiren van machines met tiendraden','Een programmeerbare besturing die schakellogica in software vastlegt','Een rack met relays voor grote installaties','Een sensor die de omgeving meet'],ok:1},
  {type:'mc',q:'In de Siemens LOGO! wordt een digitale uitgang aangeduid met…',a:['I','Q','M','A'],ok:1},
  {type:'mc',q:'Wat doet een NO-contact in een ladderdiagram?',a:['Sluit als de ingang 0 is','Sluit als de ingang 1 is','Is altijd gesloten','Is altijd open'],ok:1},
  {type:'mc',q:'Een zelfhoudschakeling behoudt haar werking door middel van…',a:['Een extra voeding','Een merker (M) die zichzelf vasthoudt','Een timer','Een relay met twee contacten'],ok:1},
  {type:'mc',q:'Wat is het principe van een noodstop?',a:['De noodstop sluit als de machine draait','De noodstop opent het NC-contact: wegvallen = veilig uit','De noodstop reset het programma','De noodstop telt tellen'],ok:1},
  {type:'mc',q:'TON is een…',a:['Neerwaartteller','Time-On-Delay: zet de uitgang na een ingestelde tijd aan','Een type contact','Een merker'],ok:1},
  {type:'mc',q:'Waarvoor gebruik je een merker (M)?',a:['Als uitgang voor lampen','Als intern geheugenplaats voor logische toestanden','Als voeding','Als netwerkpoort'],ok:1},
  {type:'mc',q:'De PLC-scan-cyclus bestaat uit…',a:['Inleiden, verwerken, uitschrijven','Opstarten, sluiten, resetten','Inleiden, tellen, visualiseren','Inleiden, verwerken, uitschrijven, herhalen'],ok:3},
  {type:'mc',q:'In een ladderdiagram geeft een coil ( ) aan…',a:['Een ingang','Een uitgang of merker die actief wordt als stroom doorloopt','Een voedingsrail','Een timer'],ok:1},
  {type:'mc',q:'Een pulsrelais geeft…',a:['Een aan-uitschakeling','Een pulsen van een vaste lengte','Een opwaartsteller','Een noodsignaal'],ok:1}
];
const evalSort=[
  {id:'s1',text:'LAD — laddertaal, stroomloop in ringen',rank:0},
  {id:'s3',text:'FBD — functieblokken met signalen',rank:1},
  {id:'s4',text:'SFC — stappen en transities voor volgordebesturingen',rank:2},
  {id:'s2',text:'ST — tekstbased, lijkt op Pascal',rank:3}
];
const evalBug=[
  {q:'De ladderdiagram hieronder heeft een fout. Wat is er mis?',ladder:`
    <div class="ladder-row"><div class="ladder-rail"><i></i><i></i></div><div class="ladder-rung">
      <span class="l-contact">NO I1</span><span class="l-wire">——</span>
      <span class="l-coil">( Q1 )</span><span class="l-wire">——</span>
      <span class="l-coil">( Q2 )</span></div></div>`,
   a:['Q2 kan niet achter Q1 op dezelfde rung','Er is geen fout — dit is een perfecte schakeling','I1 moet een NC-contact zijn','De rails ontbreken'],ok:0}
];
const m12=()=>`
${chapterLine(11,'EVALUATIE')}
${panel(`
  <h3>Evaluatie</h3>
  <p class="lead">De eindtoets van module 24: meerkeuzevragen, een sleepoefening, programma-analyse en het zoeken van fouten in een ladderdiagram. Je slaagt door de vragen correct te beantwoorden.</p>
  ${banner('Tip','De evaluatie is educatief — je kunt onbeperkt herhalen. De voortgang wordt bewaard op dit toestel.','info','📝')}
  <div class="viz">
    <h4>1 · Meerkeuzevragen</h4>
    ${evalQ.map((q,i)=>`
      <div class="ex-q" data-q="${i}">
        <div class="q-head"><span class="q-num">${i+1}</span><h5>${q.q}</h5></div>
        <div class="ans">
          ${q.a.map((o,j)=>`<button data-a="${j}" data-ok="${j===q.ok?1:0}">${o}</button>`).join('')}
        </div>
        <div class="fb" id="ev${i}fb"></div>
      </div>`).join('')}
  </div>
`)}
${panel(`
  <h3>2 · Sleepoefening: programmeertalen</h3>
  <p>Sleep de programmeertalen in de juiste volgorde: van de laddertaal (stroomloop) via functieblokken en stappen naar de tekstgebaseerde taal.</p>
  <div class="viz">
    <div class="drag-zone">
      <div class="dz-label">DEZE TALEN — sleep in volgorde van ladder → blokken → stappen → tekst</div>
      ${evalSort.map(s=>`<div class="drag-item" draggable="true" data-id="${s.id}"><span class="grip">⋮⋮</span>${s.text}</div>`).join('')}
    </div>
    <div class="dz-label">Volgorde (van boven naar beneden)</div>
    <div class="drop-slot" id="sortSlot"></div>
    <button class="sim-btn primary" id="sortCheck" style="margin-top:10px">Controleer volgorde</button>
    <div class="fb" id="sortFb"></div>
  </div>
`)}
${panel(`
  <h3>3 · Programma-analyse</h3>
  <p>Analyseer het ladderprogramma en beantwoord de vraag.</p>
  <div class="viz">
    ${evalBug.map((b,i)=>`
      <div class="ex-q">
        <div class="q-head"><span class="q-num">${i+1}</span><h5>${b.q}</h5></div>
        <div class="ladder" style="margin:10px 0 0 36px">${b.ladder}</div>
        <div class="ans" style="margin-left:36px">
          ${b.a.map((o,j)=>`<button data-a="${j}" data-ok="${j===b.ok?1:0}">${o}</button>`).join('')}
        </div>
        <div class="fb" id="bug${i}fb"></div>
      </div>`).join('')}
  </div>
  <h4>4 · Praktijkopdracht</h4>
  <div class="ex-q">
    <div class="q-head"><span class="q-num">P</span><h5>Bouw een zelfhoudschakeling in de virtuele PLC-simulator (module 10).</h5></div>
    <p style="margin-left:36px;color:#c6cdd4;font-size:13px">Gebruik: NO I1 → (S M1); NC I2 → (R M1); NO M1 → ( Q1 ). Start de simulatie en controleer: START zet de lamp aan en houdt vast; STOP schakelt uit. Sla het hoofdstuk af als je het hebt getest.</p>
  </div>
`)}
${finish()}`;

/* ============ PAGES + NAVIGATION ============ */
const pages=[m1,m2,m3,m4,m5,m6,m7,m8,m9,m10,m11,m12];

/* ===== Render & navigation ===== */
const navEl=document.getElementById('lessonNav');
const contentEl=document.getElementById('lessonContent');
const sideCount=document.getElementById('sideCount');
const sideBar=document.getElementById('sideBar');

function renderNav(){
  navEl.innerHTML=chapters.map((c,i)=>`<button data-i="${i}" class="${i===selected?'active':''}"><span class="n">${String(i+1).padStart(2,'0')}</span><span class="t">${c}</span></button>`).join('');
  navEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=+b.dataset.i;render();window.scrollTo({top:0,behavior:'smooth'})});
}
function updateProgress(){
  const done=chapters.filter((_,i)=>progress[i]).length;
  sideCount.textContent=`${done} / ${chapters.length}`;
  sideBar.style.width=(done/chapters.length*100)+'%';
}
function render(){
  renderNav();
  updateProgress();
  contentEl.innerHTML=pages[selected]();
  bindLesson();
  document.getElementById('previous').disabled=selected===0;
  document.getElementById('next').disabled=selected===chapters.length-1;
}
document.getElementById('previous').onclick=()=>{if(selected>0){selected--;render();window.scrollTo({top:0,behavior:'smooth'})}};
document.getElementById('next').onclick=()=>{if(selected<chapters.length-1){selected++;render();window.scrollTo({top:0,behavior:'smooth'})}};

/* ===== Per-lesson bindings ===== */
function bindLesson(){
  /* Complete chapter */
  const cc=document.getElementById('completeChapter');
  if(cc)cc.onclick=()=>{progress[selected]=true;try{localStorage.setItem(stateKey,JSON.stringify(progress))}catch(e){};render()};

  switch(selected){
    case 0: bindM1(); break;
    case 1: bindM2(); break;
    case 2: bindM3(); break;
    case 3: bindM4(); break;
    case 4: bindM5(); break;
    case 5: bindM6(); break;
    case 6: bindM7(); break;
    case 7: bindM8(); break;
    case 8: bindM9(); break;
    case 9: bindM10(); break;
    case 10: bindM11(); break;
    case 11: bindM12(); break;
  }
}

/* ---- M1: cycle animation ---- */
function bindM1(){
  const start=document.getElementById('cycleStart'),stop=document.getElementById('cycleStop'),status=document.getElementById('cycleStatus');
  let timer=null,phase=0;
  const dots=[document.getElementById('cycInDot'),document.getElementById('cycProcDot'),document.getElementById('cycOutDot')];
  const txts=[document.getElementById('cycInTxt'),document.getElementById('cycProcTxt'),document.getElementById('cycOutTxt')];
  start.onclick=()=>{
    if(timer)return;
    status.innerHTML='<b>Cyclus draait…</b>';
    timer=setInterval(()=>{
      phase=(phase+1)%3;
      dots.forEach((d,i)=>{if(d){d.style.fill=i===phase?'#00b0a0':'#3a444e'}});
      txts[0].textContent='I1 START: 1';txts[1].textContent='logica…';txts[2].textContent='Q1 LAMP: '+(phase===2?'1':'0');
    },700);
  };
  stop.onclick=()=>{if(timer){clearInterval(timer);timer=null;phase=0;dots.forEach(d=>{if(d)d.style.fill='#3a444e'});txts[0].textContent='I1 START: 0';txts[1].textContent='logica…';txts[2].textContent='Q1 LAMP: 0';status.textContent='Gestopt'}};
}

/* ---- M2: hardware click ---- */
function bindM2(){
  const parts=document.querySelectorAll('.hw-part');
  const info=document.getElementById('hwInfo');
  parts.forEach(p=>{
    const act=()=>{
      parts.forEach(x=>x.classList.remove('active'));
      p.classList.add('active');
      const d=hwData[p.dataset.part];
      info.innerHTML=`<b>${d.name}</b><br>${d.desc}`;
      info.classList.add('show');
    };
    p.onclick=act;
    p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}};
  });
}

/* ---- M3: language cards ---- */
function bindM3(){
  const cards=document.querySelectorAll('[data-lang]');
  const detail=document.getElementById('langDetail');
  cards.forEach(c=>{
    c.onclick=()=>{
      cards.forEach(x=>x.classList.remove('active'));
      c.classList.add('active');
      const d=langData[+c.dataset.lang];
      detail.innerHTML=`<b>${d.name} (${d.code})</b><br>${d.expl}<br><b>Voorbeeld:</b> ${d.example}<br><b>Toepassing:</b> ${d.use}<br><b>Voor:</b> ${d.pros}<br><b>Na:</b> ${d.cons}`;
      detail.classList.add('show');
    };
  });
}

/* ---- M4: symbols + ladder animation + quiz ---- */
function bindM4(){
  const cards=document.querySelectorAll('[data-sym]');
  const detail=document.getElementById('symDetail');
  cards.forEach(c=>{
    c.onclick=()=>{
      cards.forEach(x=>x.classList.remove('active'));
      c.classList.add('active');
      const d=symData[c.dataset.sym];
      detail.innerHTML=`<b>${d.name}</b> <span class="hl-accent">(${d.code})</span><br>${d.desc}`;
      detail.classList.add('show');
    };
  });
  /* ladder anim */
  const on=document.getElementById('ladOn'),off=document.getElementById('ladOff'),status=document.getElementById('ladStatus');
  const wires=[document.getElementById('laWire1'),document.getElementById('laWire2')];
  const no=document.getElementById('laNO'),coil=document.getElementById('laCoil');
  const dot1=document.getElementById('laDot1'),dot2=document.getElementById('laDot2');
  const setSt=(i)=>{
    const on=i===1;
    wires.forEach(w=>{if(w)w.style.stroke=on?'#00b080':'#3a444e'});
    if(no){no.style.stroke=on?'#00b080':'#8a95a1';no.style.fill=on?'rgba(0,176,80,.15)':'#10151a'}
    if(coil){coil.style.stroke=on?'#ffd60a':'#8a95a1';coil.style.fill=on?'rgba(255,214,10,.15)':'#10151a'}
    if(dot1)dot1.style.fill=on?'#00b080':'#3a444e';
    if(dot2)dot2.style.fill=on?'#00b080':'#3a444e';
    status.innerHTML=`I1 = ${i} · Q1 = ${i}`;
  };
  on.onclick=()=>setSt(1);
  off.onclick=()=>setSt(0);
  /* interactive demo */
  const dIn=document.getElementById('dIn'),dC=document.getElementById('dC'),dOut=document.getElementById('dOut');
  const dW1=document.getElementById('dW1'),dStatus=document.getElementById('dStatus');
  const dOn=()=>{dIn.classList.add('active');dC.classList.add('active');dOut.classList.add('active');dW1.classList.add('on');dStatus.innerHTML='I1 = 1 · stroom: ja · Q1 = 1'};
  const dOff=()=>{dIn.classList.remove('active');dC.classList.remove('active');dOut.classList.remove('active');dW1.classList.remove('on');dStatus.innerHTML='I1 = 0 · stroom: nee · Q1 = 0'};
  document.getElementById('dInB').onclick=dOn;
  document.getElementById('dInO').onclick=dOff;
  /* quiz */
  bindMC('t');
}

/* Generic quiz binder */
function bindMC(prefix){
  document.querySelectorAll(`.ex-q [data-a]`).forEach(btn=>{
    if(btn.closest('.ex-q').dataset.bound)return;
    btn.onclick=()=>{
      const q=btn.closest('.ex-q');
      q.dataset.bound='1';
      const ok=btn.dataset.ok==='1';
      q.querySelectorAll('.ans button').forEach(b=>{
        b.classList.remove('correct','wrong');
        if(b.dataset.ok==='1')b.classList.add('correct');
      });
      if(!ok){btn.classList.add('wrong')}
      const fb=q.querySelector('.fb');
      fb.className='fb show '+(ok?'ok':'no');
      fb.textContent=ok?'Juist.':'Nog niet. Bekijk de uitleg in deze les.';
    };
  });
}

/* ---- M5: first program simulation ---- */
function bindM5(){
  const on=document.getElementById('fpStart'),off=document.getElementById('fpStop'),status=document.getElementById('fpStatus');
  const w1=document.getElementById('fpW1'),w2=document.getElementById('fpW2'),w3=document.getElementById('fpW3');
  const no=document.getElementById('fpNObox'),lamp=document.getElementById('fpLamp');
  const dot1=document.getElementById('fpDot1'),dot2=document.getElementById('fpDot2');
  const setSt=(i)=>{
    const on=i===1;
    [w1,w2,w3].forEach(w=>{if(w)w.style.stroke=on?'#00b080':'#3a444e'});
    if(no){no.style.stroke=on?'#00b080':'#8a95a1';no.style.fill=on?'rgba(0,176,80,.15)':'#10151a'}
    if(lamp){lamp.style.fill=on?'rgba(255,214,10,.5)':'#161c22';lamp.style.stroke=on?'#ffd60a':'#ffd60a'}
    if(dot1)dot1.style.fill=on?'#00b080':'#3a444e';
    if(dot2)dot2.style.fill=on?'#00b080':'#3a444e';
    status.innerHTML=`I1 = ${i} · Q1 = ${i} · lamp ${i?'brandt':'uit'}`;
  };
  on.onclick=()=>setSt(1);
  off.onclick=()=>setSt(0);
}

/* ---- M6: self-hold simulation ---- */
function bindM6(){
  const start=document.getElementById('shStart'),stop=document.getElementById('shStop'),status=document.getElementById('shStatus');
  let m1=false;
  const w1=document.getElementById('shW1'),w1b=document.getElementById('shW1b'),w2=document.getElementById('shW2'),w3=document.getElementById('shW3'),w4=document.getElementById('shW4');
  const no=document.getElementById('shNO'),nc=document.getElementById('shNC'),set=document.getElementById('shSet'),reset=document.getElementById('shReset');
  const noM=document.getElementById('shNOM'),lamp=document.getElementById('shLamp');
  const btnStart=document.getElementById('shStartBtn'),btnStop=document.getElementById('shStopBtn');
  const setSt=()=>{
    const q1=m1;
    /* rung1: NO I1 -> (S M1): stroom loopt als I1 actief is */
    const s1=simI&&simI[0]; /* placeholder; use actual state */
    /* We track m1 directly here */
    const rung1=!!simI1;
    [w1,w1b].forEach(w=>{if(w)w.style.stroke=rung1?'#00b080':'#3a444e'});
    if(no){no.style.stroke=rung1?'#00b080':'#8a95a1';no.style.fill=rung1?'rgba(0,176,80,.15)':'#10151a'}
    if(set){set.style.stroke=rung1?'#00b080':'#8a95a1';set.style.fill=rung1?'rgba(0,176,80,.15)':'#10151a'}
    /* rung2: NC I2 -> (R M1): stroom loopt als I2 NIET actief is */
    const rung2=!simI2;
    if(w2)w2.style.stroke=rung2?'#00b080':'#3a444e';
    if(nc){nc.style.stroke=rung2?'#00b080':'#8a95a1';nc.style.fill=rung2?'rgba(0,176,80,.15)':'#10151a'}
    if(reset){reset.style.stroke=rung2?'#00b080':'#8a95a1';reset.style.fill=rung2?'rgba(0,176,80,.15)':'#10151a'}
    /* rung3: NO M1 -> ( Q1 ) */
    [w3,w4].forEach(w=>{if(w)w.style.stroke=q1?'#00b080':'#3a444e'});
    if(noM){noM.style.stroke=q1?'#00b080':'#8a95a1';noM.style.fill=q1?'rgba(0,176,80,.15)':'#10151a'}
    if(lamp){lamp.style.fill=q1?'rgba(255,214,10,.5)':'#161c22'}
    if(btnStart){btnStart.style.borderColor=simI1?'#00b0a0':'#3a7fc4';btnStart.style.fill=simI1?'rgba(0,176,160,.2)':'#161c22'}
    if(btnStop){btnStop.style.borderColor=simI2?'#e0494a':'#e0494a'}
    status.innerHTML=`I1 = ${simI1} · I2 = ${simI2} · M1 = ${m1} · Q1 = ${m1?'brandt':'uit'}`;
  };
  let simI1=false,simI2=false;
  start.onclick=()=>{simI1=true;m1=true;setSt()};
  stop.onclick=()=>{simI2=true;m1=false;setSt()};
  /* reset stop button after release */
  stop.addEventListener('mouseup',()=>{simI2=false;setSt()});
  stop.addEventListener('touchend',()=>{simI2=false;setSt()});
  start.addEventListener('mouseup',()=>{simI1=false;setSt()});
  start.addEventListener('touchend',()=>{simI1=false;setSt()});
  setSt();
}

/* ---- M7: timers ---- */
function bindM7(){
  /* TON */
  const tonOn=document.getElementById('tonOn'),tonOff=document.getElementById('tonOff'),tonStatus=document.getElementById('tonStatus');
  const tonBar=document.getElementById('tonBar'),tonBarTxt=document.getElementById('tonBarTxt');
  const tonIn=document.getElementById('tonIn'),tonBox=document.getElementById('tonBox'),tonOut=document.getElementById('tonOut');
  let tonI=false,tonT=0,tonTimer=null;
  const tonTick=()=>{
    if(tonI&&tonT<5){tonT+=0.25;if(tonT>5)tonT=5}
    else if(!tonI&&tonT>0){tonT=0}
    const pct=Math.min(tonT/5,1)*100;
    tonBar.style.width=pct+'%';
    tonBarTxt.textContent=tonT.toFixed(1)+' s';
    if(tonT>=5){tonOut.style.fill='rgba(255,214,10,.5)';tonBox.style.stroke='#ffd60a'}
    else{tonOut.style.fill='#161c22';tonBox.style.stroke='#9b6fd4'}
    tonStatus.innerHTML=`I1 = ${tonI?1:0} · timer: ${tonT.toFixed(1)} s · Q1 = ${tonT>=5?1:0}`;
  };
  tonOn.onclick=()=>{tonI=true;if(!tonTimer)tonTimer=setInterval(tonTick,250)};
  tonOff.onclick=()=>{tonI=false;tonT=0;if(tonTimer){clearInterval(tonTimer);tonTimer=null}tonTick()};
  /* TOF */
  const tofOn=document.getElementById('tofOn'),tofOff=document.getElementById('tofOff'),tofStatus=document.getElementById('tofStatus');
  const tofBar=document.getElementById('tofBar'),tofBarTxt=document.getElementById('tofBarTxt');
  const tofIn=document.getElementById('tofIn'),tofBox=document.getElementById('tofBox'),tofOut=document.getElementById('tofOut');
  let tofI=true,tofT=0,tofTimer=null;
  const tofTick=()=>{
    if(tofI){tofT=0;tofOut.style.fill='rgba(255,214,10,.5)';tofBox.style.stroke='#ffd60a'}
    else if(tofT<8){tofT+=0.25;if(tofT>8)tofT=8}
    const pct=Math.min(tofT/8,1)*100;
    tofBar.style.width=pct+'%';
    tofBarTxt.textContent=tofT.toFixed(1)+' s';
    if(tofT>=8){tofOut.style.fill='#161c22';tofBox.style.stroke='#9b6fd4'}
    tofStatus.innerHTML=`I1 = ${tofI?1:0} · timer: ${tofT.toFixed(1)} s · Q1 = ${(tofI||tofT<8)?1:0}`;
  };
  tofOn.onclick=()=>{tofI=true;if(!tofTimer)tofTimer=setInterval(tofTick,250);tofTick()};
  tofOff.onclick=()=>{tofI=false;if(!tofTimer)tofTimer=setInterval(tofTick,250)};
  /* pulse */
  const pGo=document.getElementById('pulseGo'),pStatus=document.getElementById('pulseStatus');
  const pBar=document.getElementById('pulseBar'),pBarTxt=document.getElementById('pulseBarTxt');
  const pIn=document.getElementById('pulseIn'),pBox=document.getElementById('pulseBox'),pOut=document.getElementById('pulseOut');
  let pT=0,pTimer=null;
  const pTick=()=>{
    if(pT>=2){clearInterval(pTimer);pTimer=null;pT=0;pOut.style.fill='#161c22';pBox.style.stroke='#9b6fd4';pBar.style.width='0%';pBarTxt.textContent='0.0 s';pStatus.innerHTML='I1 = 0 · Q1 = 0 · pulse: niet actief';return}
    pT+=0.2;
    pBar.style.width=Math.min(pT/2,1)*100+'%';
    pBarTxt.textContent=pT.toFixed(1)+' s';
    pOut.style.fill='rgba(255,214,10,.5)';
    pStatus.innerHTML=`I1 = 1 · Q1 = 1 · pulse: actief (${pT.toFixed(1)} s)`;
  };
  pGo.onclick=()=>{if(!pTimer){pT=0;pTimer=setInterval(pTick,200)}};
}

/* ---- M8: counters ---- */
function bindM8(){
  let up=0;
  const upEl=document.getElementById('upCount');
  document.getElementById('upInc').onclick=()=>{up++;upEl.textContent=up};
  document.getElementById('upReset').onclick=()=>{up=0;upEl.textContent=up};
  let down=5;
  const downEl=document.getElementById('downCount');
  document.getElementById('downDec').onclick=()=>{if(down>0){down--;downEl.textContent=down}};
  document.getElementById('downReset').onclick=()=>{down=5;downEl.textContent=down};
}

/* ---- M9: safe switching ---- */
function bindM9(){
  const start=document.getElementById('sfStart'),es=document.getElementById('sfStop'),reset=document.getElementById('sfReset'),status=document.getElementById('sfStatus');
  let i1=false,i8=false;
  const w1=document.getElementById('sfW1'),w2=document.getElementById('sfW2'),w3=document.getElementById('sfW3'),w4=document.getElementById('sfW4');
  const no=document.getElementById('sfNO'),nc=document.getElementById('sfNC'),lamp=document.getElementById('sfLamp');
  const btnStart=document.getElementById('sfStartBtn'),btnES=document.getElementById('sfES');
  const setSt=()=>{
    const q1=i1&&!i8;
    [w1,w2,w3,w4].forEach(w=>{if(w)w.style.stroke=q1?'#00b080':'#3a444e'});
    if(no){no.style.stroke=q1?'#00b080':'#8a95a1';no.style.fill=q1?'rgba(0,176,80,.15)':'#10151a'}
    if(nc){nc.style.stroke=q1?'#00b080':'#8a95a1';nc.style.fill=q1?'rgba(0,176,80,.15)':'#10151a'}
    if(lamp)lamp.style.fill=q1?'rgba(255,214,10,.5)':'#161c22';
    if(btnStart){btnStart.style.borderColor=i1?'#00b0a0':'#3a7fc4';btnStart.style.fill=i1?'rgba(0,176,160,.2)':'#161c22'}
    if(btnES)btnES.style.fill=i8?'#e0494a':'#161c22';
    status.innerHTML=`I1 = ${i1} · I8 = ${i8} · Q1 = ${q1?'brandt':'uit'}`;
  };
  start.onclick=()=>{i1=true;setSt()};
  start.addEventListener('mouseup',()=>{i1=false;setSt()});
  start.addEventListener('touchend',()=>{i1=false;setSt()});
  es.onclick=()=>{i8=true;setSt()};
  reset.onclick=()=>{i8=false;setSt()};
  setSt();
}

/* ---- M10: virtual PLC simulator ---- */
let simStatusEl=null;
let dragComp=null,dragIO=null,dragFrom=null;
function bindM10(){
  const canvas=document.getElementById('simCanvas');
  const palette=document.getElementById('simPalette');
  simStatusEl=document.getElementById('simStatus');

  /* palette drag start */
  palette.querySelectorAll('.palette-item').forEach(item=>{
    item.addEventListener('dragstart',e=>{
      dragComp=item.dataset.comp;
      e.dataTransfer.setData('text/plain','comp:'+dragComp);
      e.dataTransfer.effectAllowed='copy';
    });
  });
  /* canvas drop: place components dragged from the palette */
  canvas.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy'});
  canvas.addEventListener('drop',e=>{
    e.preventDefault();
    if(dragComp){
      const rect=canvas.getBoundingClientRect();
      const x=e.clientX-rect.left-40,y=e.clientY-rect.top-20;
      addPlaced(dragComp,x,y);
      dragComp=null;
    }
    dragIO=null;dragFrom=null;
  });
  renderIOPins(canvas);
  /* click handling: select an I/O pin to connect, or toggle a pin/component when running */
  canvas.addEventListener('click',e=>{
    const pinEl=e.target.closest('.io-pin');
    if(pinEl){
      if(simRunning){toggleIO(pinEl.dataset.io)}
      else{selectPin(pinEl.dataset.io)}
      return;
    }
    const compEl=e.target.closest('.placed');
    if(compEl){
      if(simSelectedIO){
        addConnection(simSelectedIO,compEl.dataset.io);
        simSelectedIO=null;
        clearPinSelection();
      }else if(simRunning){
        toggleIO(compEl.dataset.io);
      }
    }
  });
  /* run/pause/clear */
  document.getElementById('simRun').onclick=()=>{simRunning=true;simStatusEl.innerHTML='<b>Simulatie actief</b>';runSim();startSimLoop()};
  document.getElementById('simPause').onclick=()=>{simRunning=false;stopSimLoop();simStatusEl.textContent='Simulatie gestopt'};
  document.getElementById('simClear').onclick=()=>{simRunning=false;stopSimLoop();simPlaced=[];simProgram=[];simLadder=[];simSelectedIO=null;simI=[0,0,0,0,0,0,0,0];simQ=[0,0,0,0,0,0,0,0];simM=[0,0,0,0];simTimers={};simCounters={};simTimerSeq=0;simCounterSeq=0;canvas.innerHTML='';renderIOPins(canvas);renderLadderBuilder();updateIO();simStatusEl.textContent='Simulatie gestopt'};
  /* ladder builder */
  document.getElementById('simAddRung').onclick=()=>addLadderRung();
  document.getElementById('simLoadExample').onclick=()=>loadSimExample();
  document.getElementById('simClearProg').onclick=()=>{simLadder=[];renderLadderBuilder();simProgram=[];drawConnections();};
  document.getElementById('rungBuilder').addEventListener('change',e=>{if(e.target.tagName==='SELECT')onRungBuilderChange(e.target)});
  document.getElementById('rungBuilder').addEventListener('input',e=>{if(e.target.tagName==='INPUT')onRungBuilderChange(e.target)});
  document.getElementById('rungBuilder').addEventListener('click',e=>{if(e.target.classList.contains('sim-btn')||e.target.classList.contains('rb-del'))onRungBuilderChange(e.target)});
  /* Oefening: vind de fout in het ladderprogramma */
  const bugAns=document.getElementById('simBugAns');
  if(bugAns&&!bugAns.dataset.bound){
    bugAns.dataset.bound='1';
    bugAns.querySelectorAll('button').forEach(btn=>{
      btn.onclick=()=>{
        const ok=btn.dataset.ok==='1';
        bugAns.querySelectorAll('button').forEach(b=>{b.classList.remove('correct','wrong');if(b.dataset.ok==='1')b.classList.add('correct')});
        if(!ok)btn.classList.add('wrong');
        const fb=document.getElementById('simBugFb');
        fb.className='fb show '+(ok?'ok':'no');
        fb.textContent=ok?'Juist. Een noodstop hoort op een NC-contact: bij een breuk schakelt hij veilig uit.':'Nog niet. Bekijk de uitleg onder de ladder.';
      };
    });
  }
  updateIO();
  loadSimExample();
}
let simRunning=false;
function renderIOPins(canvas){
  /* left: inputs I1-I8, right: outputs Q1-Q8 as draggable pins */
  const pins=[
    ...Array.from({length:8},(_,i)=>({io:'I'+(i+1),kind:'in',x:8,y:30+i*46})),
    ...Array.from({length:8},(_,i)=>({io:'Q'+(i+1),kind:'out',x:canvas.clientWidth-68,y:30+i*22}))
  ];
  pins.forEach(p=>{
    const el=document.createElement('div');
    el.className='placed io-pin '+(p.kind==='in'?'io-in':'io-out');
    el.dataset.io=p.io;
    el.style.left=p.x+'px';el.style.top=p.y+'px';
    el.style.padding='4px 8px';el.style.fontSize='10px';
    el.style.borderRadius='6px';
    el.innerHTML=`<span class="p-name" style="font-size:10px">${p.io}</span>`;
    el.draggable=true;
    el.addEventListener('dragstart',e=>{
      dragIO=p.io;dragFrom=p.io;
      e.dataTransfer.setData('text/plain','io:'+p.io);
      e.dataTransfer.effectAllowed='copy';
    });
    el.addEventListener('click',e=>{e.stopPropagation();if(simRunning)toggleIO(p.io);else selectPin(p.io)});
    canvas.appendChild(el);
  });
}
function selectPin(io){
  simSelectedIO=io;
  document.querySelectorAll('#simCanvas .io-pin').forEach(p=>{
    p.classList.toggle('selected',p.dataset.io===io);
  });
  document.querySelectorAll('#simCanvas .placed:not(.io-pin)').forEach(c=>{
    c.classList.toggle('conn-target',!!io);
  });
}
function clearPinSelection(){
  simSelectedIO=null;
  document.querySelectorAll('#simCanvas .io-pin.selected').forEach(p=>p.classList.remove('selected'));
  document.querySelectorAll('#simCanvas .placed.conn-target').forEach(c=>c.classList.remove('conn-target'));
}
function addPlaced(compId,x,y){
  const comp=simComponents.find(c=>c.id===compId);
  if(!comp)return;
  const el=document.createElement('div');
  el.className='placed '+(comp.kind==='in'?'io-in':'io-out');
  el.dataset.io=comp.io;
  el.dataset.comp=compId;
  el.style.left=Math.max(0,x)+'px';el.style.top=Math.max(0,y)+'px';
  el.innerHTML=`<span class="p-name">${comp.icon} ${comp.name}</span><span class="p-io">${comp.io}</span>`;
  document.getElementById('simCanvas').appendChild(el);
  simPlaced.push({el,compId,io:comp.io});
  drawConnections();
}
function addConnection(from,to){
  if(!from||!to)return;
  if(from===to)return;
  if(simProgram.some(c=>c.from===from&&c.to===to))return;
  simProgram.push({from,to});
  drawConnections();
}
function drawConnections(){
  const canvas=document.getElementById('simCanvas');
  let svg=canvas.querySelector('svg.conn-svg');
  if(!svg){
    const ns='http://www.w3.org/2000/svg';
    svg=document.createElementNS(ns,'svg');
    svg.setAttribute('class','conn-svg');
    svg.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1;width:100%;height:100%';
    svg.setAttribute('viewBox',`0 0 ${canvas.clientWidth} ${canvas.clientHeight}`);
    svg.setAttribute('preserveAspectRatio','none');
    canvas.appendChild(svg);
  }
  svg.innerHTML='';
  const pins={};
  canvas.querySelectorAll('.io-pin').forEach(p=>{pins[p.dataset.io]=p});
  const placed={};
  canvas.querySelectorAll('.placed:not(.io-pin)').forEach(p=>{placed[p.dataset.io]=p});
  const rc=canvas.getBoundingClientRect();
  simProgram.forEach(c=>{
    const a=pins[c.from],b=placed[c.to];
    if(!a||!b)return;
    const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
    const x1=ra.left-rc.left+ra.width/2,y1=ra.top-rc.top+ra.height/2;
    const x2=rb.left-rc.left+rb.width/2,y2=rb.top-rc.top+rb.height/2;
    const ns='http://www.w3.org/2000/svg';
    const line=document.createElementNS(ns,'line');
    line.setAttribute('x1',x1);line.setAttribute('y1',y1);
    line.setAttribute('x2',x2);line.setAttribute('y2',y2);
    line.setAttribute('stroke','var(--plc-accent)');
    line.setAttribute('stroke-width','2.5');
    line.setAttribute('stroke-dasharray','7 5');
    line.setAttribute('stroke-linecap','round');
    svg.appendChild(line);
    const dot=document.createElementNS(ns,'circle');
    dot.setAttribute('cx',x2);dot.setAttribute('cy',y2);dot.setAttribute('r','4');
    dot.setAttribute('fill','var(--plc-accent)');
    svg.appendChild(dot);
  });
}
function toggleIO(io){
  if(io.startsWith('I')){
    const n=+io.slice(1)-1;
    if(n<simI.length)simI[n]=simI[n]?0:1;
  }else if(io.startsWith('Q')){
    const n=+io.slice(1)-1;
    if(n<simQ.length)simQ[n]=simQ[n]?0:1;
  }
  if(simRunning)runSim();
  updateIO();
}
function ioValue(io){
  if(!io)return 0;
  if(io.startsWith('I')){const n=+io.slice(1)-1;return n<simI.length?(simI[n]||0):0}
  if(io.startsWith('M')){const n=+io.slice(1)-1;return n<simM.length?(simM[n]||0):0}
  if(io.startsWith('Q')){const n=+io.slice(1)-1;return n<simQ.length?(simQ[n]||0):0}
  return 0;
}
function updateIO(){
  for(let i=0;i<8;i++){
    const eI=document.getElementById('ioI'+(i+1));
    if(eI)eI.classList.toggle('on',!!simI[i]);
    const eQ=document.getElementById('ioQ'+(i+1));
    if(eQ)eQ.classList.toggle('on',!!simQ[i]);
  }
  for(let i=0;i<4;i++){
    const eM=document.getElementById('ioM'+(i+1));
    if(eM)eM.classList.toggle('on',!!simM[i]);
    const et=document.getElementById('timerVal'+(i+1));
    if(et){const tv=et.querySelector('.val');if(tv)tv.textContent=simTimers['t'+(i+1)]?simTimers['t'+(i+1)].elapsed.toFixed(1)+' s':'—'}
    const ec=document.getElementById('counterVal'+(i+1));
    if(ec){const cv=ec.querySelector('.val');if(cv)cv.textContent=simCounters['c'+(i+1)]?simCounters['c'+(i+1)].count:'—'}
  }
}
function runSim(dt){
  if(!simRunning)return;
  dt=dt||0;
  /* Fase 1: bereken per-rung 'closed' status met oude I/O- en M-waarden (scan-cyclus) */
  const closedArr=simLadder.map(rung=>{
    let closed=true;
    rung.contacts.forEach(ct=>{
      const val=ioValue(ct.io);
      if(ct.type==='NO'&&val!==1)closed=false;
      if(ct.type==='NC'&&val!==0)closed=false;
    });
    return closed;
  });
  /* Fase 2: apply outputs */
  simLadder.forEach((rung,ri)=>{
    const closed=closedArr[ri];
    const out=rung.out;
    if(!out||!out.type)return;
    if(out.type==='coil'){
      setTarget(out.target,closed?1:0);
    }else if(out.type==='set'){
      if(closed)setTarget(out.target,1);
    }else if(out.type==='reset'){
      if(closed)setTarget(out.target,0);
    }else if(out.type==='ton'||out.type==='tof'||out.type==='pulse'){
      updateTimer(out,closed,dt);
      setTarget(out.target,simTimers[out.id]?(simTimers[out.id].out?1:0):0);
    }else if(out.type==='ctu'||out.type==='ctd'){
      updateCounter(out,closed);
      setTarget(out.target,simCounters[out.id]?(simCounters[out.id].out?1:0):0);
    }
  });
  /* Canvas-verbindingen (I→Q direct) blijven werken */
  simProgram.forEach(c=>{
    if(c.from.startsWith('I')&&c.to.startsWith('Q')){
      const n=+c.from.slice(1)-1,m=+c.to.slice(1)-1;
      if(simI[n])simQ[m]=1;
    }
  });
  updateIO();
  renderLadderVisual();
  /* detect faults: both motors active simultaneously */
  if(simQ[0]&&simQ[1]){
    simStatusEl.innerHTML='<b style="color:#e0494a">FOUT: beide uitgangen actief tegelijk</b>';
  }else{
    simStatusEl.innerHTML='<b>Simulatie actief</b> — ladder geëvalueerd';
  }
}
function setTarget(target,val){
  if(!target)return;
  if(target.startsWith('Q')){const n=+target.slice(1)-1;if(n<simQ.length)simQ[n]=val}
  else if(target.startsWith('M')){const n=+target.slice(1)-1;if(n<simM.length)simM[n]=val}
}
function updateTimer(out,en,dt){
  let t=simTimers[out.id];
  if(!t){t={type:out.type,time:out.time||5,elapsed:0,out:0,prevEn:false};simTimers[out.id]=t}
  if(t.type!==out.type)t.type=out.type;
  if(out.time)t.time=out.time;
  if(t.type==='ton'){
    if(en){t.elapsed+=dt;t.out=t.elapsed>=t.time?1:0}
    else{t.elapsed=0;t.out=0}
  }else if(t.type==='tof'){
    if(en){t.elapsed=0;t.out=1}
    else{t.elapsed+=dt;t.out=t.elapsed>=t.time?0:1}
  }else if(t.type==='pulse'){
    if(en&&!t.prevEn){t.elapsed=0}
    if(en){t.elapsed+=dt;t.out=t.elapsed<t.time?1:0}
    else{t.out=0}
  }
  t.prevEn=en;
}
function updateCounter(out,en){
  let c=simCounters[out.id];
  if(!c){c={type:out.type,preset:out.preset||5,count:0,out:0,prevEn:false};simCounters[out.id]=c}
  if(c.type!==out.type)c.type=out.type;
  if(out.preset)c.preset=out.preset;
  if(en&&!c.prevEn){
    if(c.type==='ctu'){c.count++;c.out=c.count>0?1:0}
    else if(c.type==='ctd'){c.count--;if(c.count<0)c.count=0;c.out=c.count>0?1:0}
  }
  c.prevEn=en;
}
function startSimLoop(){
  stopSimLoop();
  simLoop=setInterval(()=>runSim(0.25),250);
}
function stopSimLoop(){
  if(simLoop){clearInterval(simLoop);simLoop=null}
}
/* Ladder-builder: voeg een rung toe met contacttype-keuze en I/O-referentie */
function addLadderRung(){
  simLadder.push({contacts:[],out:{type:'coil',target:'Q1'}});
  renderLadderBuilder();
}
/* Laad het voorbeeldladderprogramma: START I1 → lamp Q1; I2 → ventilator Q2; I3 → TON 3s → Q3 */
function loadSimExample(){
  simLadder=[
    {contacts:[{type:'NO',io:'I1'}],out:{type:'coil',target:'Q1'}},
    {contacts:[{type:'NO',io:'I2'}],out:{type:'coil',target:'Q2'}},
    {contacts:[{type:'NO',io:'I3'}],out:{type:'ton',target:'Q3',time:3,id:'t1'}}
  ];
  renderLadderBuilder();
}
const BLOCK_TYPES=[
  {v:'coil',l:'Coil'},
  {v:'set',l:'Set (S)'},
  {v:'reset',l:'Reset (R)'},
  {v:'ton',l:'TON timer'},
  {v:'tof',l:'TOF timer'},
  {v:'pulse',l:'PULSE timer'},
  {v:'ctu',l:'Opwaartsteller'},
  {v:'ctd',l:'Neerwaartteller'}
];
const COIL_TARGETS=['Q1','Q2','Q3','Q4','M1','M2','M3','M4'];
const MARK_TARGETS=['M1','M2','M3','M4'];
const CONTACT_IOS=['I1','I2','I3','I4','I5','I6','I7','I8','M1','M2','M3','M4'];
function renderLadderBuilder(){
  const box=document.getElementById('rungBuilder');
  if(!box)return;
  if(simLadder.length===0){box.innerHTML='<div class="l-label" style="margin-left:22px">— Geen ringen. Klik "+ Rung toevoegen" om te beginnen.</div>';renderLadderVisual();return;}
  box.innerHTML=simLadder.map((rung,ri)=>{
    const out=rung.out||{type:'coil',target:'Q1'};
    const isTimer=out.type==='ton'||out.type==='tof'||out.type==='pulse';
    const isCounter=out.type==='ctu'||out.type==='ctd';
    const targets=(out.type==='set'||out.type==='reset')?MARK_TARGETS:COIL_TARGETS;
    return `
    <div class="rung-build-row" data-ri="${ri}">
      <span class="rb-label">Rung ${ri+1}</span>
      <button class="sim-btn" data-act="addNO" data-ri="${ri}">+ NO</button>
      <button class="sim-btn" data-act="addNC" data-ri="${ri}">+ NC</button>
      ${rung.contacts.map((ct,ci)=>`<select data-ri="${ri}" data-ci="${ci}" data-field="type" style="width:70px">
        <option value="NO" ${ct.type==='NO'?'selected':''}>NO</option>
        <option value="NC" ${ct.type==='NC'?'selected':''}>NC</option>
      </select><select data-ri="${ri}" data-ci="${ci}" data-field="io" style="width:64px">
        ${CONTACT_IOS.map(io=>`<option value="${io}" ${ct.io===io?'selected':''}>${io}</option>`).join('')}
      </select><button class="rb-del" data-act="delContact" data-ri="${ri}" data-ci="${ci}" title="Verwijder contact">✕</button>`).join('')}
      <span class="rb-label">→</span>
      <select data-ri="${ri}" data-field="btype" style="width:104px">
        ${BLOCK_TYPES.map(b=>`<option value="${b.v}" ${out.type===b.v?'selected':''}>${b.l}</option>`).join('')}
      </select>
      ${isTimer?`<input type="number" data-ri="${ri}" data-field="time" min="0.1" step="0.5" value="${out.time||5}" style="width:52px" title="Tijd in seconden">s`:''}
      ${isCounter?`<input type="number" data-ri="${ri}" data-field="preset" min="0" step="1" value="${out.preset||5}" style="width:52px" title="Preset-waarde">`:''}
      <select data-ri="${ri}" data-field="target" style="width:54px">
        ${targets.map(t=>`<option value="${t}" ${out.target===t?'selected':''}>${t}</option>`).join('')}
      </select>
      <button class="rb-del" data-act="delRung" data-ri="${ri}" title="Verwijder rung">✕ rung</button>
    </div>`;
  }).join('');
  renderLadderVisual();
}
/* Render de visuele ladder met live status-kleuren */
function renderLadderVisual(){
  const ladder=document.getElementById('simLadder');
  if(!ladder)return;
  if(simLadder.length===0){ladder.innerHTML='<div class="l-label" style="margin-left:22px">— Geen ringen. Klik "+ Rung toevoegen" om te beginnen.</div>';return;}
  ladder.innerHTML=simLadder.map((rung,ri)=>{
    const parts=rung.contacts.map(ct=>{
      const active=ct.type==='NO'?ioValue(ct.io)===1:ioValue(ct.io)===0;
      return `<span class="l-contact ${ct.type==='NC'?'nc':''} ${active?'active':''}">${ct.type} ${ct.io}</span><span class="l-wire">——</span>`;
    }).join('');
    const out=rung.out;
    let outHtml;
    if(out&&out.type){
      const active=getOutActive(out);
      if(out.type==='coil')outHtml=`<span class="l-coil ${active?'active':''}">( ${out.target} )</span>`;
      else if(out.type==='set')outHtml=`<span class="l-coil ${active?'active':''}">(S ${out.target})</span>`;
      else if(out.type==='reset')outHtml=`<span class="l-coil ${active?'active':''}">(R ${out.target})</span>`;
      else if(out.type==='ton'||out.type==='tof'||out.type==='pulse')outHtml=`<span class="l-fb ${active?'active':''}">[ ${out.type.toUpperCase()}, ${out.time||5}s ]</span><span class="l-wire">——</span><span class="l-coil ${active?'active':''}">( ${out.target} )</span>`;
      else if(out.type==='ctu'||out.type==='ctd')outHtml=`<span class="l-fb ${active?'active':''}">[ ${out.type.toUpperCase()}, ${out.preset||5} ]</span><span class="l-wire">——</span><span class="l-coil ${active?'active':''}">( ${out.target} )</span>`;
      else outHtml=`<span class="l-coil dim">( ? )</span>`;
    }else{
      outHtml=`<span class="l-coil dim">( ? )</span>`;
    }
    return `<div class="ladder-row"><div class="ladder-rail"><i></i><i></i></div><div class="ladder-rung">${parts}${outHtml}</div></div>`;
  }).join('');
}
function getOutActive(out){
  if(!out||!out.type)return false;
  if(out.type==='coil')return ioValue(out.target)===1;
  if(out.type==='set')return ioValue(out.target)===1;
  if(out.type==='reset')return ioValue(out.target)===0;
  if(out.type==='ton'||out.type==='tof'||out.type==='pulse')return simTimers[out.id]?simTimers[out.id].out:0;
  if(out.type==='ctu'||out.type==='ctd')return simCounters[out.id]?simCounters[out.id].out:0;
  return false;
}
/* Handle de rung-builder events (gebonden door bindM10) */
function onRungBuilderChange(target){
  const act=target.dataset.act,ri=+target.dataset.ri,ci=+target.dataset.ci;
  if(act==='addNO'){simLadder[ri].contacts.push({type:'NO',io:'I1'});renderLadderBuilder();return;}
  if(act==='addNC'){simLadder[ri].contacts.push({type:'NC',io:'I1'});renderLadderBuilder();return;}
  if(act==='delContact'){simLadder[ri].contacts.splice(ci,1);renderLadderBuilder();return;}
  if(act==='delRung'){simLadder.splice(ri,1);renderLadderBuilder();return;}
  /* select/input change */
  const field=target.dataset.field;
  if(field==='type')simLadder[ri].contacts[ci].type=target.value;
  else if(field==='io')simLadder[ri].contacts[ci].io=target.value;
  else if(field==='btype'){
    const out=simLadder[ri].out||(simLadder[ri].out={type:'coil',target:'Q1'});
    out.type=target.value;
    if(out.type==='ton'||out.type==='tof'||out.type==='pulse'){if(!out.id)out.id='t'+(++simTimerSeq);out.time=out.time||5}
    if(out.type==='ctu'||out.type==='ctd'){if(!out.id)out.id='c'+(++simCounterSeq);out.preset=out.preset||5}
    if(out.type==='set'||out.type==='reset'){out.target='M1'}
  }
  else if(field==='time')simLadder[ri].out.time=Math.max(0.1,+target.value||5);
  else if(field==='preset')simLadder[ri].out.preset=Math.max(0,+target.value||5);
  else if(field==='target')simLadder[ri].out.target=target.value;
  renderLadderBuilder();
}

/* ---- M11: left-right motor ---- */
function bindM11(){
  const left=document.getElementById('lrLeft'),right=document.getElementById('lrRight'),both=document.getElementById('lrBoth'),stop=document.getElementById('lrStop'),status=document.getElementById('lrStatus'),fb=document.getElementById('lrFb');
  const coilL=document.getElementById('lrCoilL'),coilR=document.getElementById('lrCoilR'),btnL=document.getElementById('lrBtnL'),btnR=document.getElementById('lrBtnR');
  const motor=document.getElementById('lrMotor'),arrow=document.getElementById('lrArrow');
  let i1=false,i2=false,q1=false,q2=false;
  const setSt=(fault)=>{
    q1=i1&&!i2;
    q2=i2&&!i1;
    coilL.style.stroke=q1?'#ffd60a':'#8a95a1';coilL.style.fill=q1?'rgba(255,214,10,.15)':'#10151a';
    coilR.style.stroke=q2?'#ffd60a':'#8a95a1';coilR.style.fill=q2?'rgba(255,214,10,.15)':'#10151a';
    btnL.style.borderColor=i1?'#00b0a0':'#3a7fc4';btnL.style.fill=i1?'rgba(0,176,160,.2)':'#161c22';
    btnR.style.borderColor=i2?'#00b0a0':'#3a7fc4';btnR.style.fill=i2?'rgba(0,176,160,.2)':'#161c22';
    motor.style.fill=q1||q2?'rgba(255,214,10,.4)':'#161c22';
    if(q1){arrow.style.opacity='1';arrow.setAttribute('d','M288 130 L312 130 M306 122 L314 130 L306 138')}
    else if(q2){arrow.style.opacity='1';arrow.setAttribute('d','M312 130 L288 130 M294 122 L286 130 L294 138')}
    else{arrow.style.opacity='0.5'}
    status.innerHTML=`I1 = ${i1} · I2 = ${i2} · Q1 = ${q1} · Q2 = ${q2}`;
    if(fault){fb.style.display='block';fb.className='fb no show';fb.textContent='FOUT: beide richtingen gelijktijdig geactiveerd — vergrendeling activeert, beide motoren uit.'}
    else{fb.style.display=i1&&i2?'block':'none';fb.className='fb no show';fb.textContent='FOUT: beide richtingen gelijktijdig geactiveerd — vergrendeling activeert, beide motoren uit.'}
  };
  left.onclick=()=>{i1=true;i2=false;setSt(false)};
  right.onclick=()=>{i2=true;i1=false;setSt(false)};
  both.onclick=()=>{i1=true;i2=true;setSt(true)};
  stop.onclick=()=>{i1=false;i2=false;setSt(false)};
  /* release semantics */
  left.addEventListener('mouseup',()=>{if(i1&&!i2){i1=false;setSt(false)}});
  right.addEventListener('mouseup',()=>{if(i2&&!i1){i2=false;setSt(false)}});
  setSt(false);
  /* ---- Generieke oefening-simulaties (1 t/m 7) ---- */
  const exState={};
  function exInit(n){
    if(!exState[n])exState[n]={io:{},st:{}};
    const d=exDefs[n];
    // inputs initialiseren
    d.in.forEach(inp=>{exState[n].io[inp.id]=false});
    // state-defaults initialiseren zodat compute geen undefined oplevert
    if(n===2)exState[n].st.M1=false;
    if(n===4){exState[n].st._on=false;exState[n].st._t=0;}
    if(n===7){exState[n].st._run=false;exState[n].st._phase=0;exState[n].st._t=0;}
    exRenderEx(n);
  }
  function exRenderEx(n){
    const d=exDefs[n];
    const s=exState[n];
    const st=s.st;
    const out=d.compute(s.io,st,0.016);
    // status
    const statusEl=document.getElementById('ex'+n+'Status');
    const parts=[];
    d.in.forEach(inp=>parts.push(`${inp.id} = ${s.io[inp.id]}`));
    d.out.forEach(o=>parts.push(`${o.id} = ${out[o.id]}`));
    if(statusEl)statusEl.textContent=parts.join(' · ');
    // outputs visual
    d.out.forEach(o=>{
      const el=document.getElementById('ex'+n+'_out_'+o.id);
      if(el){
        if(out[o.id]){el.style.stroke='#ffd60a';el.style.fill='rgba(255,214,10,.18)';}
        else{el.style.stroke='#8a95a1';el.style.fill='#10151a';}
      }
    });
    // input buttons visual
    d.in.forEach(inp=>{
      const btn=document.querySelector('[data-ex-in="'+n+':'+inp.id+'"]');
      if(btn){
        if(s.io[inp.id]){btn.style.borderColor='#00b0a0';btn.style.fill='rgba(0,176,160,.2)';}
        else{btn.style.borderColor='#3a7fc4';btn.style.fill='#161c22';}
      }
      const node=document.getElementById('ex'+n+'_in_'+inp.id);
      if(node){
        if(s.io[inp.id]){node.style.stroke='#00b0a0';node.style.fill='rgba(0,176,160,.2)';}
        else{node.style.stroke='#3a7fc4';node.style.fill='#161c22';}
      }
    });
  }
  // timer/cyclic loop voor oefeningen 4 en 7
  function exTick(){
    [4,7].forEach(n=>{
      if(!exState[n])return;
      const s=exState[n];
      exRenderExWithT(n,0.05);
    });
  }
  function exRenderExWithT(n,t){
    const d=exDefs[n];
    const s=exState[n];
    const out=d.compute(s.io,s.st,t);
    const statusEl=document.getElementById('ex'+n+'Status');
    const parts=[];
    d.in.forEach(inp=>parts.push(`${inp.id} = ${s.io[inp.id]}`));
    d.out.forEach(o=>parts.push(`${o.id} = ${out[o.id]}`));
    if(n===4){parts.push('timer = '+(s.st._t||0).toFixed(1)+'s');}
    if(statusEl)statusEl.textContent=parts.join(' · ');
    d.out.forEach(o=>{
      const el=document.getElementById('ex'+n+'_out_'+o.id);
      if(el){if(out[o.id]){el.style.stroke='#ffd60a';el.style.fill='rgba(255,214,10,.18)';}else{el.style.stroke='#8a95a1';el.style.fill='#10151a';}}
    });
    d.in.forEach(inp=>{
      const btn=document.querySelector('[data-ex-in="'+n+':'+inp.id+'"]');
      if(btn){if(s.io[inp.id]){btn.style.borderColor='#00b0a0';btn.style.fill='rgba(0,176,160,.2)';}else{btn.style.borderColor='#3a7fc4';btn.style.fill='#161c22';}}
    });
  }
  // bind invoerbuttons
  document.querySelectorAll('[data-ex-in]').forEach(btn=>{
    btn.onclick=()=>{
      const [n,id]=btn.dataset.exIn.split(':');
      const nN=+n;
      if(!exState[nN])exInit(nN);
      const d=exDefs[nN];
      // toggle: NC inputs indrukken = true (contact opent), NO = true (sluit)
      exState[nN].io[id]=!exState[nN].io[id];
      exRenderEx(nN);
    };
  });
  // bind reset
  document.querySelectorAll('[data-ex-reset]').forEach(btn=>{
    btn.onclick=()=>{
      const n=+btn.dataset.exReset;
      if(!exState[n])return;
      const d=exDefs[n];
      d.in.forEach(inp=>{exState[n].io[inp.id]=false});
      exState[n].st={};
      exRenderEx(n);
    };
  });
  // initialiseer alle panels
  [1,2,3,4,5,6,7].forEach(exInit);
  // cyclische timer-update voor 4 en 7
  if(window._ex11Timer)clearInterval(window._ex11Timer);
  window._ex11Timer=setInterval(exTick,50);
  /* exercise cards — navigeer naar het juiste panel */
  document.querySelectorAll('[data-ex]').forEach(c=>{
    c.onclick=()=>{
      const n=+c.dataset.ex;
      selected=10;render();
      // scrollen naar panel van oefening n (8 staat apart, anders het panel)
      setTimeout(()=>{
        if(n<8){
          const el=document.getElementById('exPanel'+n);
          if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
        } else {
          window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
        }
      },60);
    };
  });
}

/* ---- M12: evaluation ---- */
function bindM12(){
  bindMC('ev');
  /* sort exercise */
  const items=document.querySelectorAll('.drag-item');
  const slot=document.getElementById('sortSlot');
  let dragEl=null;
  items.forEach(item=>{
    item.addEventListener('dragstart',e=>{dragEl=item;item.classList.add('dragging');e.dataTransfer.effectAllowed='move'});
    item.addEventListener('dragend',()=>{item.classList.remove('dragging')});
  });
  slot.addEventListener('dragover',e=>{e.preventDefault();slot.classList.add('over')});
  slot.addEventListener('dragleave',()=>slot.classList.remove('over'));
  slot.addEventListener('drop',e=>{
    e.preventDefault();slot.classList.remove('over');
    if(dragEl){
      const clone=dragEl.cloneNode(true);
      clone.classList.remove('dragging');
      clone.draggable=false;
      slot.appendChild(clone);
      dragEl.style.display='none';
    }
  });
  document.getElementById('sortCheck').onclick=()=>{
    const fb=document.getElementById('sortFb');
    const seq=Array.from(slot.querySelectorAll('.drag-item')).map(el=>el.dataset.id);
    const correct=['s1','s3','s4','s2'];
    const ok=seq.length===4&&seq.every((id,i)=>id===correct[i]);
    fb.className='fb show '+(ok?'ok':'no');
    fb.textContent=ok?'Juist — de volgorde is correct: LAD → FBD → SFC → ST.':'Nog niet. De volgorde moet zijn: LAD (ladder) → FBD (functieblokken) → SFC (stappen) → ST (tekst).';
  };
  /* bug analysis */
  document.querySelectorAll('.ex-q [data-a]').forEach(btn=>{
    if(btn.closest('.ex-q').dataset.bound)return;
    btn.onclick=()=>{
      const q=btn.closest('.ex-q');
      q.dataset.bound='1';
      const ok=btn.dataset.ok==='1';
      q.querySelectorAll('.ans button').forEach(b=>{b.classList.remove('correct','wrong');if(b.dataset.ok==='1')b.classList.add('correct')});
      if(!ok)btn.classList.add('wrong');
      const fb=q.querySelector('.fb');
      fb.className='fb show '+(ok?'ok':'no');
      fb.textContent=ok?'Juist.':'Nog niet.';
    };
  });
}

/* ===== Init ===== */
render();

