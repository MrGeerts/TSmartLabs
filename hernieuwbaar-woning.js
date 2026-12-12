/*
 * Module 19 · interactieve, volledig ondoorzichtige slimme woning
 * De 3D-scène is een generiek leerobject. Principeschema's tonen functies,
 * geen merkgebonden bedrading, klemnummers of uitvoeringsadvies.
 */
(function (global) {
  'use strict';

  const ENVIRONMENT_ID = 'tsm-m19-virtual-home-v2';
  const STORAGE_KEY = 'tsm-m19-smart-home-model-v2';
  const BASE_MODEL = {
    pvKw: 3.6, baseLoadKw: 0.8, heatPumpKw: 1.2, evKw: 2.4,
    batteryCapacityKWh: 8, batterySocPct: 62, batteryMaxChargeKw: 3,
    batteryMaxDischargeKw: 3, chargeEfficiencyPct: 95, dischargeEfficiencyPct: 95,
    stepMinutes: 15, elapsedMinutes: 0, batteryEnabled: true, inverterOn: true,
    gridConnected: true, loadsEnabled: true, heatPumpEnabled: true,
    evConnected: true, autoMode: true
  };
  const RANGE_INPUTS = {
    pvKw: {min:0,max:8,step:.1,unit:'kW',label:'PV-opwekking'},
    baseLoadKw: {min:0,max:5,step:.1,unit:'kW',label:'Overige woningvraag'},
    heatPumpKw: {min:0,max:5,step:.1,unit:'kW',label:'Warmtepompvraag'},
    evKw: {min:0,max:8,step:.1,unit:'kW',label:'Laadvermogen wagen'},
    batterySocPct: {min:0,max:100,step:1,unit:'%',label:'Batterij-laadtoestand'}
  };
  const DEVICES = {
    pv:{title:'PV-modules',short:'PV-modules',abbr:'PV',role:'Opwekking',view:'outside',
      description:'De PV-modules zetten een deel van het invallende licht om in elektrische energie. De slider in de simulatie is een modelwaarde, geen typeplaat- of installatiegegeven.',
      parts:['Afzonderlijke moduleframes en celvlakken','Ondoorzichtige, donkerblauwe moduleoppervlakken','Dakbevestiging als generiek 3D-detail'],
      connection:'PV-modules leveren gelijkstroom aan de PV-zijde van een systeem. De werkelijke stringopbouw en aansluiting hangen af van modules, omvormer en installatie.'},
    inverter:{title:'PV-omvormer',short:'Omvormer',abbr:'INV',role:'Systeemomzetting',view:'room',
      description:'De omvormer verzorgt de omzetting en systeemfuncties die bij het gekozen toestel horen. Het model toont een gesloten toestelbehuizing met scherm, koelribben en afgedekte aansluitzone.',
      parts:['Gesloten metalen behuizing','Statusscherm en bedieningszone','Koelribben en afgedekte onderzijde'],
      connection:'Principeschema: PV-systeemzijde ↔ omvormer ↔ woninginstallatie/netinterface. Geen terminals, polariteit, kabelmaten of fabrikant-layout afgebeeld.'},
    battery:{title:'Thuisbatterij',short:'Thuisbatterij',abbr:'BAT',role:'Energieopslag',view:'room',
      description:'De demo-batterij kan bij een modeloverschot laden en bij een tekort ontladen. De laadtoestand, capaciteit en vermogensgrenzen zijn instelbare leerparameters.',
      parts:['Gestapelde, gesloten batterijmodules','Statuspaneel en laadindicator','Stevige sokkel en ventilatiezones'],
      connection:'De batterij-interface verschilt per systeem. Dit schema laat alleen een functionele systeemrelatie zien, geen DC-klemmen, BMS-pinout of beveiligingskeuze.'},
    board:{title:'Elektrisch verdeelbord',short:'Verdeelbord',abbr:'BORD',role:'Verdeling en bescherming',view:'room',
      description:'Het open inspectiebord toont herkenbare generieke componenttypes op DIN-rails. De lay-out is uitsluitend illustratief en is geen AREI-schema of ontwerp voor een echte woning.',
      parts:['Gesloten kast met fysiek open, ondoorzichtig deurblad','DIN-rails en generieke hoofdschakelaar','Differentieelbeveiliging en installatieautomaten als componenttypes','Overspanningsbeveiligingsmodule als illustratief componenttype','Afzonderlijke N- en PE-rail met zichtbare bevestigingspunten','Kabelkanaal en afgedekte aansluitzone, zonder terminalplan'],
      connection:'Functioneel schema: voeding en meetpunt → verdeelbord → generieke beveiligingsgroepen → verbruikers. Geen waarden, kringenplan, terminalnummers of interne bedradingsinstructies.'},
    meter:{title:'Digitale elektriciteitsmeter',short:'Digitale meter',abbr:'kWh',role:'Meten van netuitwisseling',view:'room',
      description:'De meter wordt weergegeven als een afzonderlijk meettoestel met display. In het model tonen afname en teruglevering de berekende momentane energiestroom.',
      parts:['Afgesloten meterbehuizing','Ondoorzichtig displayvlak met segmenten','Aparte montagezone aan de technische wand'],
      connection:'Principe: openbaar net ↔ meetinrichting ↔ installatie. Dit is geen aansluitschema voor een specifieke meter of netbeheerder.'},
    ems:{title:'Energiemanagement',short:'Energieregeling',abbr:'EMS',role:'Monitoren en regelen',view:'room',
      description:'Een energiemanagementsysteem kan meet- en toestelinformatie gebruiken om verbruik of opslag te sturen. De demo laat alleen een algemene automatische of handmatige strategie zien.',
      parts:['Compacte regelunit','Ondoorzichtig bedieningsscherm','Conceptuele informatiekoppeling met meet- en systeemgegevens'],
      connection:'Principe: meetinformatie → energieregeling → ondersteunde toestellen. Geen merkprotocol, buspinout of productspecifieke poortindeling afgebeeld.'},
    heatpump:{title:'Warmtepomp',short:'Warmtepomp',abbr:'WP',role:'Elektrische verbruiker',view:'room',
      description:'De buitenunit en de binnenmodule tonen twee generieke delen van een warmtepompsysteem. De elektrische vermogensschuif is alleen een modelvraag.',
      parts:['Buitenunit met ventilator, rooster en voetsteunen','Binnenmodule met leidingsaansluitingen als vormdetail','Gesloten behuizingen zonder transparante wanden'],
      connection:'Functionele relatie: elektrische voeding en regeling → warmtepomp → warmteafgiftesysteem. Geen klemmen, kabelroute of productspecifieke regeling weergegeven.'},
    charger:{title:'Laadpunt',short:'Laadpunt',abbr:'EVSE',role:'Regelbare verbruiker',view:'outside',
      description:'Het laadpunt is als afzonderlijk, gesloten toestel gemodelleerd. Het laadvermogen in de simulator is een gekozen demo-waarde, geen laadpaalconfiguratie.',
      parts:['Laadpuntbehuizing met statusvenster','Steun en bevestigingsdetails','Losse laadkabel als fysiek, ondoorzichtig object'],
      connection:'Principe: installatie en beveiligde voedingskring → laadpunt → voertuig. Geen fase-indeling, klemmen, kabeltype of beveiligingskeuze afgebeeld.'},
    ev:{title:'Elektrische wagen',short:'Elektrische wagen',abbr:'EV',role:'Energieverbruiker',view:'outside',
      description:'De wagen is de eindverbruiker van de laadstroom. Het model simuleert geen voertuigaccu, laadsnelheidskromme, temperatuur of laadprotocol.',
      parts:['Carrosserie met afzonderlijke panelen','Ondoorzichtige ruiten en herkenbare laadpoort','Wielen, velgen, koplampen en laadkabel'],
      connection:'De voertuigzijde wordt alleen als functionele belasting voorgesteld. De interface en laadspecificaties zijn voertuig- en laadpuntgebonden.'},
    loads:{title:'Woningverbruikers',short:'Woninglast',abbr:'LOAD',role:'Gelijktijdige energievraag',view:'room',
      description:'De woninglast bestaat uit overige verbruikers plus afzonderlijk instelbare warmtepomp en EV-lader. Zo is zichtbaar welke deelvraag de totale balans beïnvloedt.',
      parts:['Generieke eindgroepen als gesloten modules','Woninglast als samengevoegde modelwaarde','Warmtepomp- en laadlast afzonderlijk instelbaar'],
      connection:'Principe: verdeelbord → verbruikersgroepen → toestellen. De totale modelvraag is niet gekoppeld aan echte kringen of een woningontwerp.'},
    grid:{title:'Openbaar elektriciteitsnet',short:'Openbaar net',abbr:'NET',role:'Afname en teruglevering',view:'outside',
      description:'Het net vult in de demo een resterend tekort aan of ontvangt een overschot. De visualisatie specificeert geen netaansluiting, capaciteit of toelatingsvoorwaarden.',
      parts:['Conceptuele openbare netomgeving','Afname en teruglevering als modelstromen','Digitale meter afzonderlijk herkenbaar in de technische ruimte'],
      connection:'Principe: openbaar net ↔ meetinrichting ↔ woninginstallatie. Geen aansluitvermogen, netcode-keuze of Synergrid-/AREI-ontwerp weergegeven.'}
  };
  const ROOM_DEVICE_IDS = new Set(['inverter','battery','board','meter','ems','heatpump','loads']);
  const CONNECTION_BLOCKS = {
    pv:[['pv','PV-modules','DC-bron'],['inverter','Omvormer','systeemomzetting'],['board','Woninginstallatie','functionele verdeling'],['loads','Verbruikers','modelvraag']],
    inverter:[['pv','PV-systeemzijde','bron'],['inverter','Omvormer','omzetting'],['board','Woninginstallatie','AC-systeemzijde'],['grid','Net / opslag','configuratieafhankelijk']],
    battery:[['pv','Opwekking','beschikbaar'],['inverter','Systeeminterface','configuratieafhankelijk'],['battery','Batterij','laden ↔ ontladen'],['loads','Woningvraag','modelbelasting']],
    board:[['grid','Net / omzetter','systeembronnen'],['meter','Meetpunt','conceptueel'],['board','Verdeelbord','generieke componenttypes'],['loads','Verbruikers','modelgroepen']],
    meter:[['grid','Openbaar net','uitwisseling'],['meter','Digitale meter','meting'],['board','Installatie','woningzijde']],
    ems:[['meter','Meetinformatie','beschikbaar'],['ems','Energieregeling','modelstrategie'],['battery','Opslag','toestelinterface'],['loads','Verbruikers','modelvraag']],
    heatpump:[['board','Installatie','voeding / regeling'],['heatpump','Warmtepomp','modelvraag'],['loads','Warmteafgifte','thermisch systeem']],
    charger:[['board','Installatie','voedingskring'],['charger','Laadpunt','EVSE'],['ev','Elektrische wagen','modelvraag']],
    ev:[['charger','Laadpunt','laadinterface'],['ev','Elektrische wagen','eindverbruiker']],
    loads:[['board','Verdeelbord','groepen'],['loads','Woningverbruikers','samengevoegde vraag'],['heatpump','Warmtepomp / EV','deelbelastingen']],
    grid:[['grid','Openbaar net','uitwisseling'],['meter','Meetinrichting','meting'],['board','Woninginstallatie','systeemzijde']]
  };
  const BOARD_COMPONENTS={
    switch:{title:'Hoofdschakelaar · generiek componenttype',text:'Een hoofdschakelaar is een herkenbaar bediening- en scheidingselement. De getoonde vorm zegt niets over nominale stroom, pole count, aansluitrichting of plaatsing in een echte kast.'},
    rcd:{title:'Differentieelbeveiliging · generiek componenttype',text:'Een differentieelbeveiliging vergelijkt de relevante stromen volgens de werking van het gekozen toestel. De 3D-vorm toont geen gevoeligheid, type, aansluitwijze of ontwerpkeuze.'},
    breaker:{title:'Installatieautomaat · generiek componenttype',text:'Installatieautomaten worden hier als afzonderlijke modulaire componenten getoond. Er zijn geen karakteristiek, nominale waarde, kabeldoorsnede of kringtoewijzing vastgelegd.'},
    spd:{title:'Overspanningsbeveiliging · generiek componenttype',text:'De gele module markeert een overspanningsbeveiliging als componentcategorie. Type, beveiligingsniveau, backup-protection en aansluitlengtes zijn niet gespecificeerd.'}
  };

  function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
  function finite(v,fallback){const n=Number(v);return Number.isFinite(n)?n:fallback;}
  function fmt(v,d=1){return Number(v).toFixed(d);}
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function setText(root,id,value){const el=root&&root.querySelector(`#${id}`);if(el)el.textContent=value;}
  function loadModel(){
    let saved={};try{saved=JSON.parse(global.localStorage.getItem(STORAGE_KEY)||'{}')||{};}catch(_){saved={};}
    const m={...BASE_MODEL,...saved};
    for(const [key,spec] of Object.entries(RANGE_INPUTS))m[key]=clamp(finite(m[key],BASE_MODEL[key]),spec.min,spec.max);
    for(const key of ['batteryEnabled','inverterOn','gridConnected','loadsEnabled','heatPumpEnabled','evConnected','autoMode'])m[key]=m[key]!==false;
    m.batteryCapacityKWh=clamp(finite(m.batteryCapacityKWh,BASE_MODEL.batteryCapacityKWh),2,20);
    m.batteryMaxChargeKw=clamp(finite(m.batteryMaxChargeKw,3),0,5);
    m.batteryMaxDischargeKw=clamp(finite(m.batteryMaxDischargeKw,3),0,5);
    m.chargeEfficiencyPct=clamp(finite(m.chargeEfficiencyPct,95),85,100);
    m.dischargeEfficiencyPct=clamp(finite(m.dischargeEfficiencyPct,95),85,100);
    m.stepMinutes=[1,15,60].includes(Number(m.stepMinutes))?Number(m.stepMinutes):15;
    m.elapsedMinutes=Math.max(0,finite(m.elapsedMinutes,0));
    return m;
  }
  let model=loadModel();
  let selectedDevice='pv';
  let selectedComponent=null;
  let activeView='outside';
  let activeStudy='3d';
  let isNight=true;
  let activeRoot=null;
  let engine=null;

  function calculate(){
    const load=(model.loadsEnabled?model.baseLoadKw:0)+(model.heatPumpEnabled?model.heatPumpKw:0)+(model.evConnected?model.evKw:0);
    const pv=model.inverterOn?model.pvKw:0;
    const direct=Math.min(pv,load);
    const surplus=Math.max(0,pv-direct);
    const deficit=Math.max(0,load-direct);
    const dt=model.stepMinutes/60;
    const capacity=model.batteryCapacityKWh;
    const stored=capacity*model.batterySocPct/100;
    const etaC=model.chargeEfficiencyPct/100,etaD=model.dischargeEfficiencyPct/100;
    let charge=0,discharge=0;
    if(model.batteryEnabled&&model.autoMode&&dt>0){
      if(surplus>0&&etaC>0){const headroom=Math.max(0,capacity-stored)/(etaC*dt);charge=Math.min(surplus,model.batteryMaxChargeKw,headroom);}
      else if(deficit>0&&etaD>0){const available=stored*etaD/dt;discharge=Math.min(deficit,model.batteryMaxDischargeKw,available);}
    }
    const nextStored=clamp(stored+charge*dt*etaC-discharge*dt/etaD,0,capacity);
    const remainingSurplus=Math.max(0,surplus-charge);
    const remainingDeficit=Math.max(0,deficit-discharge);
    const importKw=model.gridConnected?remainingDeficit:0;
    const exportKw=model.gridConnected?remainingSurplus:0;
    const unservedKw=model.gridConnected?0:remainingDeficit;
    const curtailedKw=model.gridConnected?0:remainingSurplus;
    const balance=(pv+discharge+importKw+unservedKw)-(load+charge+exportKw+curtailedKw);
    return {pvKw:pv,loadKw:load,directPvKw:direct,chargeKw:charge,dischargeKw:discharge,importKw,exportKw,unservedKw,curtailedKw,
      storedKWh:stored,nextStoredKWh:nextStored,socPct:model.batterySocPct,nextSocPct:capacity?nextStored/capacity*100:0,
      dtHours:dt,stepMinutes:model.stepMinutes,balanceErrorKw:balance,surplusKw:surplus,deficitKw:deficit};
  }
  function saveModel(){try{global.localStorage.setItem(STORAGE_KEY,JSON.stringify(model));}catch(_){} }

  function deviceButtons(){
    return Object.entries(DEVICES).map(([id,d])=>`<button type="button" class="m19-device-chip ${id===selectedDevice?'selected':''}" data-home-device="${id}" aria-pressed="${id===selectedDevice}" title="Focus op ${esc(d.title)}"><span>${d.abbr}</span><b>${d.short}</b></button>`).join('');
  }
  function renderMarkup(){
    return `<section id="m19HomeEnvironment" class="m19-home-environment" data-environment-id="${ENVIRONMENT_ID}" aria-labelledby="m19HomeHeading">
      <header class="m19-home-header"><div><span class="m19-home-kicker"><i></i> VIRTUELE WONING · MODULE 19</span><h3 id="m19HomeHeading">Bekijk de woning. Ga naar binnen. Onderzoek elk toestel.</h3><p>Start buiten in de nachtelijke architectuurweergave. Open de deur voor een aparte, volledig ondoorzichtige technische ruimte. Sleep om te draaien, scroll om te zoomen en klik op een installatie.</p></div><div class="m19-home-theme" role="group" aria-label="Kies dag- of nachtverlichting"><button type="button" data-home-theme="night" aria-pressed="true">☾ Nacht</button><button type="button" data-home-theme="day" aria-pressed="false">☀ Dag</button></div></header>
      <div class="m19-home-layout">
          <div class="m19-home-scene-column">
          <div class="m19-home-scene-toolbar" role="group" aria-label="Woningweergave"><button type="button" data-home-view="outside" aria-pressed="true">Buitenaanzicht</button><button type="button" data-home-view="room" aria-pressed="false">Technische ruimte</button><span id="m19WebglStatus" class="m19-webgl-status"><i></i>3D wordt voorbereid</span></div>
          <div class="m19-home-scene-stage" id="m19HomeSceneStage" data-view="outside">
            <canvas id="m19HomeCanvas" role="img" aria-label="Interactieve, volledig ondoorzichtige 3D-woning. Sleep om te draaien, scroll om te zoomen en klik op de woning of een toestel."></canvas>
            <div id="m19HomeFallback" class="m19-home-fallback" hidden><div class="m19-home-fallback-house"><span>PV</span><span>OMVORMER</span><span>VERDEELBORD</span><span>BATTERIJ</span><span>METER</span></div><h4>3D is niet beschikbaar op dit toestel</h4><p>De toestelbeschrijvingen, principeschema's en simulatie blijven bruikbaar.</p></div>
            <div class="m19-scene-badge" id="m19SceneBadge">MODERNE WONING · NACHT</div>
            <div class="m19-scene-hint" id="m19SceneHint">Sleep om te draaien · scroll om te zoomen · klik op de woning om binnen te gaan</div>
            <div class="m19-camera-controls" role="group" aria-label="Camerabediening"><button type="button" data-home-camera="zoom-in" aria-label="Inzoomen">+</button><button type="button" data-home-camera="zoom-out" aria-label="Uitzoomen">−</button><button type="button" data-home-camera="reset" aria-label="Camera resetten">⌂</button></div>
            <button type="button" class="m19-enter-room" data-home-enter>Ga de woning binnen <span>→</span></button>
            <button type="button" class="m19-exit-room" data-home-exit hidden><span>←</span> Terug naar buiten</button>
          </div>
          <div class="m19-home-live-strip" aria-label="Live modelwaarden"><div><span>PV</span><b id="homeStatPv">3,6 kW</b></div><div><span>WONINGVRAAG</span><b id="homeStatLoad">4,4 kW</b></div><div><span>NET</span><b id="homeStatGrid">0,0 kW</b></div><div><span>BATTERIJ</span><b id="homeStatSoc">62%</b></div></div>
          <p class="m19-home-scene-note">Alle 3D-oppervlakken zijn ondoorzichtig. De technische ruimte is een afzonderlijke binnenweergave, geen transparante doorsnede. Waarden en componenten zijn generiek en uitsluitend didactisch.</p>
        </div>
        <aside class="m19-home-inspector" aria-label="Toestelinspectie">
          <div class="m19-inspector-heading"><div><span class="m19-eyebrow" id="homeDeviceRole">OPWEKKING</span><h4 id="homeDeviceTitle">PV-modules</h4></div><button type="button" data-home-focus aria-label="Focus op geselecteerd toestel">Focus ↗</button></div>
          <nav class="m19-device-selector" aria-label="Selecteer installatie">${deviceButtons()}</nav>
          <div class="m19-device-summary"><p id="homeDeviceDescription"></p></div>
          <div class="m19-home-study-tabs" role="tablist" aria-label="Onderzoek geselecteerd toestel"><button id="homeTab3d" type="button" role="tab" data-home-study="3d" aria-controls="homeStudyPanel" aria-selected="true">3D-inspectie</button><button id="homeTabConnections" type="button" role="tab" data-home-study="connections" aria-controls="homeStudyPanel" aria-selected="false">Principeschema</button><button id="homeTabSimulation" type="button" role="tab" data-home-study="simulation" aria-controls="homeStudyPanel" aria-selected="false">Simulatie</button></div>
          <div id="homeStudyPanel" class="m19-home-study-panel" role="tabpanel"></div>
          <div class="m19-home-safety-note"><b>Veiligheidsgrens</b><span>Schema's tonen systeemfuncties, geen uitvoerbare bedrading, beveiligingswaarden of terminalkeuzes.</span></div>
        </aside>
      </div>
    </section>`;
  }

  function renderPartsPanel(device){
    const parts=device.parts.map((part,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${esc(part)}</li>`).join('');
    const component=selectedDevice==='board'&&selectedComponent?BOARD_COMPONENTS[selectedComponent]:null;
    const focused=component?`<div class="m19-board-part-focus"><span>GESELECTEERD IN HET 3D-VERDEELBORD</span><b>${esc(component.title)}</b><p>${esc(component.text)}</p></div>`:'';
    const tip=selectedDevice==='board'&&!component?'<p class="m19-home-small-note">Klik in het 3D-bord op een module om het componenttype afzonderlijk te onderzoeken.</p>':'';
    return `<div class="m19-inspection-copy"><div class="m19-inspection-caption"><span>LIVE 3D-MODEL</span><b>Sleep om te draaien, zoom in en klik op afzonderlijke onderdelen.</b></div>${focused}${tip}<h5>Herkenbare details</h5><ol class="m19-inspection-parts">${parts}</ol><button type="button" class="m19-panel-action" data-home-focus>Focus op ${esc(device.short)} in 3D <span>↗</span></button></div>`;
  }
  function renderSchematic(deviceId){
    const nodes=CONNECTION_BLOCKS[deviceId]||CONNECTION_BLOCKS.board;
    const width=680,height=250,pad=24,gap=14,nodeW=(width-pad*2-gap*(nodes.length-1))/nodes.length;
    const nodeY=67,nodeH=92;
    const boxes=nodes.map(([id,title,sub],i)=>{
      const x=pad+i*(nodeW+gap),active=id===deviceId;
      const flowActive=(id==='pv'&&model.inverterOn&&model.pvKw>0)||(id==='loads'&&(model.baseLoadKw+model.heatPumpKw+model.evKw)>0)||(id==='battery'&&model.batteryEnabled)||(id==='grid'&&model.gridConnected);
      return `<g class="m19-schematic-node ${active?'selected':''} ${flowActive?'energized':''}"><rect x="${x}" y="${nodeY}" width="${nodeW}" height="${nodeH}" rx="11"/><text x="${x+nodeW/2}" y="${nodeY+34}" text-anchor="middle" class="main">${esc(title)}</text><text x="${x+nodeW/2}" y="${nodeY+58}" text-anchor="middle" class="sub">${esc(sub)}</text></g>${i<nodes.length-1?`<path class="m19-schematic-link" d="M${x+nodeW+2} ${nodeY+nodeH/2} H${x+nodeW+gap-3}" marker-end="url(#m19Arrow)"/>`:''}`;
    }).join('');
    const label=deviceId==='board'?'Functionele route door het verdeelbord':'Principiële energieroute';
    return `<svg class="m19-device-schematic" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)} voor ${esc(DEVICES[deviceId].title)}"><defs><marker id="m19Arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#829a83"/></marker></defs><text class="m19-schematic-title" x="24" y="31">${esc(label.toUpperCase())}</text>${boxes}<text class="m19-schematic-foot" x="24" y="205">PRINCIPESCHEMA · geen klemmen, waarden, kabelmaten of uitvoeringsvolgorde</text></svg><p class="m19-schematic-explanation">${esc(DEVICES[deviceId].connection)}</p>`;
  }
  function rangeMarkup(key){
    const spec=RANGE_INPUTS[key];
    return `<label class="m19-home-range"><span><b>${esc(spec.label)}</b><strong><span data-home-output="${key}">${fmt(model[key],key==='batterySocPct'?0:1)}</span> ${spec.unit}</strong></span><input type="range" min="${spec.min}" max="${spec.max}" step="${spec.step}" value="${model[key]}" data-home-input="${key}" aria-label="${esc(spec.label)}"></label>`;
  }
  function toggleMarkup(key,label){
    const active=Boolean(model[key]);
    return `<button type="button" class="m19-home-toggle" data-home-toggle="${key}" aria-pressed="${active}"><span>${esc(label)}</span><b>${active?'AAN':'UIT'}</b></button>`;
  }
  function simulationControls(deviceId){
    if(deviceId==='pv')return rangeMarkup('pvKw')+toggleMarkup('inverterOn','PV-omvormer online');
    if(deviceId==='inverter')return toggleMarkup('inverterOn','Omvormer actief')+rangeMarkup('pvKw');
    if(deviceId==='battery')return rangeMarkup('batterySocPct')+toggleMarkup('batteryEnabled','Batterij beschikbaar')+toggleMarkup('autoMode','Automatisch laden / ontladen');
    if(deviceId==='board')return toggleMarkup('loadsEnabled','Woninggroepen actief')+toggleMarkup('heatPumpEnabled','Warmtepompgroep actief')+toggleMarkup('evConnected','Laadgroep verbonden');
    if(deviceId==='meter')return `<div class="m19-meter-readouts"><div><span>AFNAME</span><b id="homeMeterImport">0,0 kW</b></div><div><span>TERUGLEVERING</span><b id="homeMeterExport">0,0 kW</b></div></div><p class="m19-home-small-note">Verander een modelwaarde en vergelijk de meetrichting.</p>`;
    if(deviceId==='ems')return toggleMarkup('autoMode','Automatische zelfconsumptie')+toggleMarkup('batteryEnabled','Opslag beschikbaar');
    if(deviceId==='heatpump')return toggleMarkup('heatPumpEnabled','Warmtepomp actief')+rangeMarkup('heatPumpKw');
    if(deviceId==='charger')return toggleMarkup('evConnected','Wagen verbonden')+rangeMarkup('evKw');
    if(deviceId==='ev')return toggleMarkup('evConnected','Laadkabel aangesloten')+rangeMarkup('evKw');
    if(deviceId==='loads')return toggleMarkup('loadsEnabled','Woninggroepen actief')+rangeMarkup('baseLoadKw');
    if(deviceId==='grid')return toggleMarkup('gridConnected','Netverbinding beschikbaar');
    return '';
  }
  function renderSimulationPanel(deviceId){
    return `<div class="m19-simulation-panel"><div class="m19-sim-summary"><div><span>MODELVERMOGEN</span><b id="homeSimLoad">0,0 kW</b></div><div><span>NETBALANS</span><b id="homeSimBalance">In balans</b></div></div><div class="m19-device-sim-controls">${simulationControls(deviceId)}</div><label class="m19-home-step-control">Tijdstap <select data-home-input="stepMinutes" aria-label="Simulatietijdstap"><option value="1" ${model.stepMinutes===1?'selected':''}>1 minuut</option><option value="15" ${model.stepMinutes===15?'selected':''}>15 minuten</option><option value="60" ${model.stepMinutes===60?'selected':''}>60 minuten</option></select></label><div class="m19-sim-actions"><button type="button" class="m19-home-run" data-home-sim-step>Simuleer volgende tijdstap <span>▶</span></button><button type="button" class="m19-home-reset" data-home-reset>Herstel startwaarden</button></div><p id="homeSimResult" class="m19-home-small-note" aria-live="polite"></p><div class="m19-home-equation">PV + batterij uit + netafname + niet-gedekte vraag = woningvraag + batterij in + teruglevering + PV-afregeling</div></div>`;
  }
  function updateStudyPanel(root){
    const panel=root.querySelector('#homeStudyPanel');if(!panel)return;
    const tabId=activeStudy==='connections'?'homeTabConnections':activeStudy==='simulation'?'homeTabSimulation':'homeTab3d';
    panel.setAttribute('aria-labelledby',tabId);
    const device=DEVICES[selectedDevice]||DEVICES.pv;
    if(activeStudy==='connections')panel.innerHTML=`<div class="m19-schematic-wrap">${renderSchematic(selectedDevice)}</div>`;
    else if(activeStudy==='simulation')panel.innerHTML=renderSimulationPanel(selectedDevice);
    else panel.innerHTML=renderPartsPanel(device);
    root.querySelectorAll('[data-home-study]').forEach(button=>{
      const active=button.dataset.homeStudy===activeStudy;
      button.setAttribute('aria-selected',String(active));button.classList.toggle('selected',active);
    });
    updateSimulationOutputs(root);
  }
  function updateDevicePanel(root){
    const d=DEVICES[selectedDevice]||DEVICES.pv;
    setText(root,'homeDeviceTitle',d.title);setText(root,'homeDeviceRole',d.role.toUpperCase());setText(root,'homeDeviceDescription',d.description);
    root.querySelectorAll('[data-home-device]').forEach(button=>{
      const active=button.dataset.homeDevice===selectedDevice;
      button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));
    });
    updateStudyPanel(root);
    updateDashboard(root);
  }
  function updateSimulationOutputs(root){
    const c=calculate();
    setText(root,'homeSimLoad',`${fmt(c.loadKw)} kW`);
    setText(root,'homeMeterImport',`${fmt(c.importKw)} kW`);setText(root,'homeMeterExport',`${fmt(c.exportKw)} kW`);
    const balance=c.importKw>0?'Netafname':c.exportKw>0?'Teruglevering':c.unservedKw>0?'Tekort — net uit':c.curtailedKw>0?'PV-afregeling':'In balans';
    setText(root,'homeSimBalance',balance);
    const result=root.querySelector('#homeSimResult');
    if(result){
      result.textContent=c.unservedKw>0?`Niet-gedekte modelvraag: ${fmt(c.unservedKw)} kW. De netverbinding staat uit.`:
        c.importKw>0?`Het model neemt ${fmt(c.importKw)} kW van het net af.`:
        c.exportKw>0?`Het model levert ${fmt(c.exportKw)} kW terug.`:
        c.chargeKw>0?`Het PV-overschot laadt de batterij met ${fmt(c.chargeKw)} kW.`:
        c.dischargeKw>0?`De batterij levert ${fmt(c.dischargeKw)} kW aan de woningvraag.`:
        c.curtailedKw>0?`PV-afregeling: ${fmt(c.curtailedKw)} kW is niet lokaal gebruikt en kan zonder netverbinding niet worden teruggeleverd.`:'Op dit moment is er geen resterend modelvermogen voor opslag of netuitwisseling.';
    }
    root.querySelectorAll('[data-home-toggle]').forEach(button=>{
      const active=Boolean(model[button.dataset.homeToggle]);button.setAttribute('aria-pressed',String(active));
      const state=button.querySelector('b');if(state)state.textContent=active?'AAN':'UIT';
    });
    root.querySelectorAll('[data-home-output]').forEach(output=>{
      const key=output.dataset.homeOutput;if(key in model)output.textContent=fmt(model[key],key==='batterySocPct'?0:1);
    });
  }
  function updateDashboard(root){
    const c=calculate();
    setText(root,'homeStatPv',`${fmt(c.pvKw)} kW`);setText(root,'homeStatLoad',`${fmt(c.loadKw)} kW`);
    setText(root,'homeStatGrid',c.importKw>0?`↓ ${fmt(c.importKw)} kW`:c.exportKw>0?`↑ ${fmt(c.exportKw)} kW`:c.unservedKw>0?`! ${fmt(c.unservedKw)} kW`:c.curtailedKw>0?`AFR ${fmt(c.curtailedKw)} kW`:'0,0 kW');
    setText(root,'homeStatSoc',`${fmt(model.batterySocPct,0)}%`);
    updateSimulationOutputs(root);
    if(engine)engine.updateIndicators(c,model);
  }
  function updateViewUI(root){
    root.querySelectorAll('[data-home-view]').forEach(button=>{
      const active=button.dataset.homeView===activeView;button.setAttribute('aria-pressed',String(active));button.classList.toggle('selected',active);
    });
    const stage=root.querySelector('#m19HomeSceneStage');if(stage)stage.dataset.view=activeView;
    const enter=root.querySelector('[data-home-enter]'),exit=root.querySelector('[data-home-exit]');
    if(enter)enter.hidden=activeView!=='outside';if(exit)exit.hidden=activeView!=='room';
    const subtitle=activeView==='room'?'TECHNISCHE RUIMTE · INTERIEUR':'MODERNE WONING · '+(isNight?'NACHT':'DAG');
    setText(root,'m19SceneBadge',subtitle);
    setText(root,'m19SceneHint',activeView==='room'?'Je staat binnen · sleep om rond te kijken · klik een toestel voor inspectie':'Sleep om te draaien · scroll om te zoomen · klik op de woning om binnen te gaan');
    const status=root.querySelector('#m19WebglStatus');
    if(status){status.classList.remove('fallback','ready');status.classList.add(engine?'ready':'fallback');status.innerHTML=`<i></i>${engine?(activeView==='room'?'BINNEN · 3D':'BUITEN · 3D'):'2D-LEERWEERGAVE'}`;}
  }
  function setView(mode,focusId=null){
    if(!['outside','room'].includes(mode))return false;
    activeView=mode;
    if(engine)engine.setView(mode,focusId);
    if(activeRoot)updateViewUI(activeRoot);
    return true;
  }
  function selectDevice(id,viewHint=null,component=null){
    if(!DEVICES[id])return false;
    const preferred=viewHint||DEVICES[id].view||(ROOM_DEVICE_IDS.has(id)?'room':'outside');
    selectedDevice=id;selectedComponent=id==='board'&&BOARD_COMPONENTS[component]?component:null;activeStudy='3d';
    if(preferred!==activeView)setView(preferred,id);
    else if(engine)engine.focusDevice(id,true);
    if(activeRoot){updateDevicePanel(activeRoot);updateViewUI(activeRoot);}
    return true;
  }
  function setTheme(mode){
    if(!['day','night'].includes(mode))return false;
    isNight=mode==='night';if(engine)engine.setTheme(mode);if(activeRoot)updateViewUI(activeRoot);
    if(activeRoot)activeRoot.querySelectorAll('[data-home-theme]').forEach(button=>{
      const active=button.dataset.homeTheme===mode;button.setAttribute('aria-pressed',String(active));button.classList.toggle('selected',active);
    });
    return true;
  }
  function handleInput(event){
    const input=event.target&&event.target.closest('[data-home-input]');if(!input)return false;
    const key=input.dataset.homeInput;
    if(key==='stepMinutes')model.stepMinutes=[1,15,60].includes(Number(input.value))?Number(input.value):15;
    else if(RANGE_INPUTS[key])model[key]=clamp(finite(input.value,model[key]),RANGE_INPUTS[key].min,RANGE_INPUTS[key].max);
    else return false;
    saveModel();if(activeRoot)updateDashboard(activeRoot);return true;
  }
  function resetModel(){model={...BASE_MODEL};saveModel();if(activeRoot){updateDevicePanel(activeRoot);updateViewUI(activeRoot);}if(engine)engine.updateIndicators(calculate(),model);}
  function simulateStep(){
    const c=calculate();model.batterySocPct=clamp(c.nextSocPct,0,100);model.elapsedMinutes+=model.stepMinutes;saveModel();
    if(activeRoot)updateDashboard(activeRoot);return c;
  }
  function toggleModel(key){
    if(!(key in model)||typeof model[key]!=='boolean')return false;
    model[key]=!model[key];saveModel();if(activeRoot)updateDashboard(activeRoot);return true;
  }
  function handleClick(event){
    const t=event.target;
    const device=t.closest('[data-home-device]');if(device){selectDevice(device.dataset.homeDevice);return true;}
    const view=t.closest('[data-home-view]');if(view){setView(view.dataset.homeView,view.dataset.homeView==='room'&&ROOM_DEVICE_IDS.has(selectedDevice)?selectedDevice:null);return true;}
    const study=t.closest('[data-home-study]');if(study){activeStudy=study.dataset.homeStudy;updateStudyPanel(activeRoot);return true;}
    const theme=t.closest('[data-home-theme]');if(theme){setTheme(theme.dataset.homeTheme);return true;}
    if(t.closest('[data-home-enter]')){setView('room');return true;}
    if(t.closest('[data-home-exit]')){setView('outside');return true;}
    if(t.closest('[data-home-focus]')){if(engine)engine.focusDevice(selectedDevice,true);return true;}
    const toggle=t.closest('[data-home-toggle]');if(toggle){toggleModel(toggle.dataset.homeToggle);return true;}
    if(t.closest('[data-home-sim-step]')){simulateStep();return true;}
    if(t.closest('[data-home-reset]')){resetModel();return true;}
    const camera=t.closest('[data-home-camera]');if(camera){if(engine)engine.cameraAction(camera.dataset.homeCamera);return true;}
    return false;
  }

  function make3DScene(canvas,root,onViewChanged){
    if(!global.THREE)throw new Error('Three.js werd niet geladen.');
    const T=global.THREE;
    const scene=new T.Scene();
    const nightBg=new T.Color('#111b2a'),dayBg=new T.Color('#aac4d4');
    scene.background=nightBg.clone();
    const camera=new T.PerspectiveCamera(38,1,.1,120);
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(global.devicePixelRatio||1,1.75));
    renderer.setSize(Math.max(1,canvas.clientWidth||900),Math.max(1,canvas.clientHeight||570),false);
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;

    const mat=(color,roughness=.72,metalness=.02,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
    const M={
      platform:mat('#303d38',.92),grass:mat('#314739',.96),grassDay:mat('#73906b',.96),
      concrete:mat('#727a7d',.92),paving:mat('#9a9d99',.9),wall:mat('#deded7',.86),wallLight:mat('#ecebe3',.85),
      trim:mat('#f4f1e8',.75),roof:mat('#202a34',.48,.28),roofEdge:mat('#111a22',.38,.48),
      window:mat('#26303a',.24,.28,{emissive:'#d47d32',emissiveIntensity:1.2}),windowDay:mat('#274455',.23,.34,{emissive:'#191d20',emissiveIntensity:.08}),
      windowFrame:mat('#292c2b',.45,.26),wood:mat('#71513b',.78),door:mat('#554c3e',.72),
      pvFrame:mat('#121c25',.32,.62),pv:mat('#174b7d',.24,.48,{emissive:'#1a4264',emissiveIntensity:.11}),pvLine:mat('#80a8ca',.3,.42),
      metal:mat('#747c7e',.36,.78),metalLight:mat('#bbc0bb',.42,.58),dark:mat('#20262a',.54,.35),rubber:mat('#171b1d',.9),
      boardCase:mat('#e5e4dc',.58,.16),boardInner:mat('#c8cbc6',.52,.32),breaker:mat('#f1f0e9',.5,.1),breakerDark:mat('#343e43',.5,.26),
      breakerLever:mat('#d6ddd8',.44,.18),safetyYellow:mat('#d7b44f',.66,.2),screen:mat('#142321',.25,.18,{emissive:'#3e9f68',emissiveIntensity:.48}),
      screenBlue:mat('#163344',.26,.2,{emissive:'#3f9bbe',emissiveIntensity:.55}),ledGreen:mat('#41b765',.28,.1,{emissive:'#24af55',emissiveIntensity:1.1}),
      ledAmber:mat('#e1a93c',.28,.1,{emissive:'#d48925',emissiveIntensity:.75}),ledRed:mat('#c84c44',.3,.12,{emissive:'#bc322b',emissiveIntensity:.7}),
      cableBlue:mat('#304c75',.48,.2),cableGreen:mat('#397257',.48,.15),cableRed:mat('#ab4c3d',.48,.14),
      treeBark:mat('#44372c',.95),leaf:mat('#314c37',.95),leafLight:mat('#4b633d',.95),
      fence:mat('#e5e4da',.68),fencePost:mat('#f3f1e9',.62),carBody:mat('#cdd8dc',.3,.62),carTop:mat('#aebcc2',.25,.58),
      tire:mat('#15191b',.88),hub:mat('#aab3b5',.32,.72),charger:mat('#323c3e',.35,.38),warm:mat('#f0b45c',.36,.08,{emissive:'#f4a338',emissiveIntensity:.95}),
      roomFloor:mat('#777b77',.84),roomWall:mat('#d7d8d1',.88),roomWallAlt:mat('#c7ccc7',.9),cabinet:mat('#f2f1eb',.48,.18),
      label:mat('#f6f4e9',.68),copper:mat('#b8743d',.4,.5),
    };
    const windowMaterials=[];
    const indicatorMaterials={};
    const deviceGroups={};
    const outsideRoot=new T.Group();outsideRoot.name='opaque-modern-home-exterior';scene.add(outsideRoot);
    const roomRoot=new T.Group();roomRoot.name='opaque-technical-room-interior';roomRoot.visible=false;scene.add(roomRoot);
    const hemi=new T.HemisphereLight('#d5e3f0','#2a3028',.75);scene.add(hemi);
    const key=new T.DirectionalLight('#d4dded',1.38);key.position.set(-8,13,10);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.camera.left=-16;key.shadow.camera.right=16;key.shadow.camera.top=13;key.shadow.camera.bottom=-13;key.shadow.bias=-.00028;scene.add(key);
    const fill=new T.DirectionalLight('#8ba6c0',.62);fill.position.set(8,8,-7);scene.add(fill);
    const warmLights=[];
    const insideAmbient=new T.PointLight('#ffd7a1',2.1,11,2);insideAmbient.position.set(1.5,2.3,3.4);scene.add(insideAmbient);warmLights.push(insideAmbient);
    const roomLight=new T.PointLight('#fff0d9',2.2,12,2);roomLight.position.set(0,2.8,-.3);scene.add(roomLight);
    const nightColor=new T.Color('#111b2a');
    const dayColor=new T.Color('#b3ccda');
    const stars=new T.Group();stars.name='night-sky-points';scene.add(stars);
    const starMat=new T.MeshBasicMaterial({color:'#dfe9f4'});
    for(let i=0;i<34;i++){
      const x=-18+(i*37%360)/10,z=-16+(i*61%320)/10,y=9+(i*17%120)/20;
      const star=new T.Mesh(new T.SphereGeometry(.035+(i%3)*.014,6,5),starMat);star.position.set(x,y,z);stars.add(star);
    }
    const moon=new T.Mesh(new T.SphereGeometry(.52,20,16),new T.MeshBasicMaterial({color:'#d8decc'}));moon.position.set(-10,8,-8);scene.add(moon);

    function addBox(parent,size,pos,material,opts={}){
      const mesh=new T.Mesh(new T.BoxGeometry(size[0],size[1],size[2]),material);
      mesh.position.set(pos[0],pos[1],pos[2]);mesh.castShadow=opts.cast!==false;mesh.receiveShadow=opts.receive!==false;
      if(opts.name)mesh.name=opts.name;if(opts.userData)Object.assign(mesh.userData,opts.userData);
      parent.add(mesh);return mesh;
    }
    function addCylinder(parent,rt,rb,h,segments,pos,material,rotation=null){
      const mesh=new T.Mesh(new T.CylinderGeometry(rt,rb,h,segments),material);mesh.position.set(...pos);if(rotation)mesh.rotation.set(...rotation);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    }
    function addSphere(parent,r,pos,material,scale=[1,1,1],segments=16){
      const mesh=new T.Mesh(new T.SphereGeometry(r,segments,Math.max(8,segments>>1)),material);mesh.position.set(...pos);mesh.scale.set(...scale);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    }
    function addGroup(parent,id,view){
      const group=new T.Group();group.name=id;group.userData.deviceId=id;group.userData.view=view;parent.add(group);
      if(!deviceGroups[id])deviceGroups[id]=[];deviceGroups[id].push(group);return group;
    }
    function addTube(parent,points,radius,material,segments=26){
      const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
      const mesh=new T.Mesh(new T.TubeGeometry(curve,segments,radius,7,false),material);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    }
    function addWindow(parent,x,y,z,w,h,side='front'){
      const g=new T.Group();g.position.set(x,y,z);if(side==='left')g.rotation.y=-Math.PI/2;if(side==='right')g.rotation.y=Math.PI/2;parent.add(g);
      const paneMat=mat('#26303a',.24,.28,{emissive:'#d47d32',emissiveIntensity:1.2});windowMaterials.push(paneMat);
      addBox(g,[w,h,.07],[0,0,0],paneMat,{name:'opaque-window-panel'});
      const b=.075;
      addBox(g,[w+b*2,b,.12],[0,h/2+b/2,.015],M.windowFrame);addBox(g,[w+b*2,b,.12],[0,-h/2-b/2,.015],M.windowFrame);
      addBox(g,[b,h,.12],[-w/2-b/2,0,.015],M.windowFrame);addBox(g,[b,h,.12],[w/2+b/2,0,.015],M.windowFrame);
      addBox(g,[.045,h,.13],[0,0,.025],M.windowFrame);addBox(g,[w,.045,.13],[0,0,.025],M.windowFrame);
      return g;
    }
    function addPitchedRoof(parent,side){
      const a=Math.atan2(1.95,2.85),mesh=addBox(parent,[3.45,.2,6.55],[side==='left'?-1.42:1.42,3.78,0],M.roof);
      mesh.rotation.z=side==='left'?a:-a;
      const fascia=addBox(parent,[.16,.22,6.7],[side==='left'?-2.94:2.94,2.79,0],M.roofEdge);fascia.rotation.z=side==='left'?a:-a;
      return a;
    }
    function addSolarArray(parent,angle){
      const g=addGroup(parent,'pv','outside');g.position.set(1.48,3.78,-.14);g.rotation.z=-angle;
      for(let row=0;row<3;row++)for(let col=0;col<4;col++){
        const x=-.98+col*.65,z=-1.27+row*1.25;
        addBox(g,[.61,.055,1.16],[x,0,z],M.pvFrame,{name:'PV-module-frame'});
        addBox(g,[.555,.026,1.105],[x,.042,z],M.pv,{name:'opaque-PV-cell-surface'});
        for(let k=0;k<4;k++)addBox(g,[.012,.009,1.08],[x-.22+k*.147,.06,z],M.pvLine,{cast:false,receive:false});
        for(let k=0;k<5;k++)addBox(g,[.55,.009,.011],[x,.06,z-.43+k*.215],M.pvLine,{cast:false,receive:false});
      }
      return g;
    }
    function addTree(parent,x,z,scale=1,light=false){
      const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(scale);parent.add(g);
      addCylinder(g,.13,.2,1.35,9,[0,.68,0],M.treeBark);
      addSphere(g,.72,[0,1.55,0],light?M.leafLight:M.leaf,[1.0,1.18,.95],13);
      addSphere(g,.52,[-.34,2.05,.04],light?M.leaf:M.leafLight,[1,.98,1],12);
      addSphere(g,.5,[.35,2.08,-.02],light?M.leafLight:M.leaf,[1,.96,1],12);
    }
    function addFence(parent){
      const material=M.fence,post=M.fencePost;
      for(const z of [-6.3,6.3]){
        for(let x=-8.1;x<=8.1;x+=.72){
          if(z>0&&x>-2.9&&x<3.5)continue;
          addBox(parent,[.11,.7,.11],[x,.34,z],post);
          addBox(parent,[.63,.08,.08],[x+.35,.2,z],material,{cast:false});
          addBox(parent,[.63,.08,.08],[x+.35,.52,z],material,{cast:false});
        }
      }
      for(const x of [-8.1,8.1])for(let z=-6.0;z<=6.0;z+=.72){
        addBox(parent,[.11,.7,.11],[x,.34,z],post);
        addBox(parent,[.08,.08,.63],[x,.2,z+.35],material,{cast:false});
        addBox(parent,[.08,.08,.63],[x,.52,z+.35],material,{cast:false});
      }
    }
    function addCar(parent){
      const g=addGroup(parent,'ev','outside');g.position.set(-1.65,.05,4.95);g.rotation.y=-.05;
      addBox(g,[2.18,.58,3.65],[0,.52,0],M.carBody,{name:'EV-body'});
      addSphere(g,.93,[0,.91,-.12],M.carTop,[.87,.42,1.0],18);
      addBox(g,[1.42,.38,1.46],[0,.94,-.1],M.dark,{name:'opaque-dark-windscreen'});
      addBox(g,[1.86,.12,1.05],[0,1.31,.02],M.carTop);
      addBox(g,[2.08,.2,.24],[0,.75,1.72],M.carBody);
      addBox(g,[2.08,.17,.18],[0,.75,-1.75],M.carBody);
      for(const x of [-1.03,1.03])for(const z of [-1.16,1.16]){
        addCylinder(g,.38,.38,.22,20,[x,.43,z],M.tire,[0,0,Math.PI/2]);
        addCylinder(g,.23,.23,.235,16,[x*1.025,.43,z],M.hub,[0,0,Math.PI/2]);
        addCylinder(g,.06,.06,.245,12,[x*1.04,.43,z],M.metal,[0,0,Math.PI/2]);
      }
      for(const x of [-.72,.72]){
        addBox(g,[.42,.11,.06],[x,.7,1.86],M.warm,{cast:false});
        addBox(g,[.38,.08,.05],[x,.7,-1.86],M.ledRed,{cast:false});
      }
      const port=addSphere(g,.085,[1.1,.78,-.82],M.dark,[1,1,.35],12);port.name='charging-port';
      return g;
    }
    function addCharger(parent){
      const g=addGroup(parent,'charger','outside');g.position.set(.05,0,3.38);
      addBox(g,[.42,1.24,.33],[0,.68,0],M.charger,{name:'EVSE-casing'});
      addBox(g,[.23,.18,.045],[0,1.04,.19],M.screenBlue,{name:'EVSE-status-screen'});
      addBox(g,[.13,.045,.035],[0,.78,.19],M.ledGreen,{cast:false});
      addBox(g,[.5,.1,.4],[0,.08,0],M.metal);
      addTube(g,[[.2,.91,.17],[.55,.82,.22],[.58,.36,.22],[.42,.18,.2],[.28,.48,.18]],.035,M.rubber,28);
      addBox(g,[.12,.18,.07],[.28,.5,.2],M.metalLight);
      return g;
    }
    function addHeatPumpOutdoor(parent){
      const g=addGroup(parent,'heatpump','outside');g.position.set(-3.42,.05,-.45);
      addBox(g,[1.42,1.18,.72],[0,.66,0],M.metalLight,{name:'heat-pump-outdoor-unit'});
      addBox(g,[1.18,.92,.08],[0,.66,.4],M.metal);
      addCylinder(g,.38,.38,.09,32,[0,.66,.47],M.dark,[Math.PI/2,0,0]);
      addCylinder(g,.08,.08,.12,16,[0,.66,.54],M.metalLight,[Math.PI/2,0,0]);
      for(let i=0;i<8;i++){
        const slat=addBox(g,[1.08,.035,.035],[0,.27+i*.11,.47],M.metalLight,{cast:false});slat.name='outdoor-unit-grille';
      }
      addBox(g,[1.58,.08,.9],[0,.09,0],M.dark);
      for(const x of [-.48,.48])addCylinder(g,.08,.08,.1,10,[x,.04,0],M.metal,[0,0,0]);
      return g;
    }
    function addGridPole(parent){
      const g=addGroup(parent,'grid','outside');g.position.set(-8.05,0,-3.2);
      const height=6.45,levels=[.18,1.25,2.32,3.39,4.46,5.53,6.25];
      const half=y=>.62-.36*(y/height);
      const corners=[[-1,-1],[-1,1],[1,-1],[1,1]];
      for(const [sx,sz] of corners){
        addTube(g,[[sx*half(.18),.18,sz*half(.18)],[sx*half(height),height,sz*half(height)]],.045,M.dark,18);
      }
      for(let i=0;i<levels.length;i++){
        const y=levels[i],h=half(y);
        addTube(g,[[-h,y,-h],[h,y,-h],[h,y,h],[-h,y,h],[-h,y,-h]],.026,M.metal,20);
        if(i<levels.length-1){
          const y2=levels[i+1],h2=half(y2);
          for(const sz of [-1,1]){
            addTube(g,[[-h,y,sz*h],[h2,y2,sz*h2]],.022,M.metal,12);
            addTube(g,[[h,y,sz*h],[-h2,y2,sz*h2]],.022,M.metal,12);
          }
          for(const sx of [-1,1]){
            addTube(g,[[sx*h,y,-h],[sx*h2,y2,h2]],.022,M.metal,12);
            addTube(g,[[sx*h,y,h],[sx*h2,y2,-h2]],.022,M.metal,12);
          }
        }
      }
      for(const y of [4.35,5.2,6.02]){
        addBox(g,[1.62,.09,.12],[0,y,0],M.metal);
        for(const x of [-.69,.69]){
          addCylinder(g,.04,.04,.38,10,[x,y-.2,0],M.metalLight);
          addCylinder(g,.067,.067,.07,10,[x,y+.015,0],M.label);
        }
      }
      addTube(g,[[0,6.08,0],[0,6.78,0]],.028,M.dark,8);
      return g;
    }
    function makeGable(parent,z){
      const s=new T.Shape();s.moveTo(-2.8,2.83);s.lineTo(0,4.78);s.lineTo(2.8,2.83);s.closePath();
      const gableMaterial=mat('#ecebe3',.84,.02,{side:T.DoubleSide});
      const mesh=new T.Mesh(new T.ShapeGeometry(s),gableMaterial);mesh.position.z=z;mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);
    }
    function buildExterior(){
      const site=new T.Group();outsideRoot.add(site);
      const platform=addBox(site,[18,.42,14],[0,-.27,0],M.platform,{name:'landscape-plinth'});
      addBox(site,[17.75,.04,13.75],[0,-.04,0],M.grass,{name:'opaque-grass-ground',cast:false});
      addBox(site,[10,.035,6.8],[-1.05,.005,4.25],M.concrete,{name:'driveway',cast:false});
      addBox(site,[2.2,.045,3.1],[2.55,.025,4.5],M.paving,{name:'entry-walk',cast:false});
      for(let i=0;i<5;i++)addBox(site,[.36,.035,.74],[2.55,.06,3.25+i*.76],M.trim,{cast:false});
      const house=new T.Group();house.name='click-house-to-enter';house.userData.deviceId='entry';house.userData.view='outside';site.add(house);
      // Main opaque house shell and gables.
      addBox(house,[5.6,2.85,6.15],[0,1.425,0],M.wall,{name:'solid-main-house-shell'});
      makeGable(house,3.08);makeGable(house,-3.08);
      const slope=addPitchedRoof(house,'left');addPitchedRoof(house,'right');
      addBox(house,[.16,.2,6.7],[0,4.73,0],M.roofEdge);
      addBox(house,[.13,.14,6.75],[-2.95,2.76,0],M.roofEdge);addBox(house,[.13,.14,6.75],[2.95,2.76,0],M.roofEdge);
      // Attached garage wing, echoing the supplied night-house reference.
      addBox(house,[4.2,2.45,5.55],[-5.02,1.225,-.05],M.wallLight,{name:'solid-garage-shell'});
      addBox(house,[4.38,.18,5.72],[-5.02,2.48,-.05],M.roof,{name:'flat-garage-roof'});
      addBox(house,[3.05,2.02,.14],[-5.02,1.12,2.77],M.dark,{name:'opaque-garage-door'});
      for(let y=.25;y<2;y+=.26)addBox(house,[2.92,.035,.04],[-5.02,y,2.87],M.metal,{cast:false});
      for(const x of [-6.6,-3.44])addBox(house,[.12,2.2,.19],[x,1.12,2.83],M.trim);
      // Opaque glazing: dark surfaces glow at night; no see-through glass or walls.
      addWindow(house,-1.55,1.67,3.11,1.12,1.28);
      addWindow(house,.05,1.67,3.11,.92,1.28);
      addWindow(house,-1.02,3.55,3.11,.78,1.1);
      addWindow(house,.98,3.55,3.11,.78,1.1);
      addWindow(house,-2.84,1.72,-.35,.95,1.08,'left');
      // Front door with opaque leaf, handle and porch light.
      const door=addGroup(house,'entry','outside');door.position.set(2.03,0,3.14);
      addBox(door,[1.02,2.28,.16],[0,1.14,0],M.trim);
      addBox(door,[.84,2.08,.1],[0,1.12,.1],M.wood,{name:'opaque-front-door'});
      addBox(door,[.32,.7,.045],[0,1.63,.16],M.door);
      addCylinder(door,.045,.045,.06,10,[.32,1.04,.2],M.metalLight,[Math.PI/2,0,0]);
      addBox(door,[.4,.08,.13],[-.82,2.24,.05],M.dark);
      addBox(door,[.24,.09,.08],[-.82,2.12,.05],M.warm);
      const pv=addSolarArray(house,slope);
      // Roof edge, gutter and downpipe details.
      addCylinder(house,.055,.055,6.4,10,[-2.9,2.72,0],M.metal,[Math.PI/2,0,0]);
      addCylinder(house,.055,.055,6.4,10,[2.9,2.72,0],M.metal,[Math.PI/2,0,0]);
      addBox(house,[.07,2.58,.07],[-2.76,1.34,2.91],M.metal);
      // Outdoor equipment and a compact EV on the drive.
      addHeatPumpOutdoor(site);addCharger(site);addCar(site);
      addTube(site,[[.33,.48,3.56],[.3,.22,3.82],[.02,.13,4.02],[-.5,.82,4.18]],.035,M.rubber,34);
      addGridPole(site);
      for(const [x,z,s,l] of [[-7.1,-4.5,1.03,false],[7.1,-3.9,.88,true],[7.1,4.8,1.05,false],[-7.2,4.4,.86,true],[5.2,-5.2,.75,false]])addTree(site,x,z,s,l);
      addFence(site);
      // Discrete opaque path lights; their glow is from point lights, not transparent overlays.
      for(const [x,z] of [[3.7,3.6],[-3.4,3.7],[5.2,5.3]]){
        addBox(site,[.14,.42,.14],[x,.21,z],M.dark);const bulbMat=mat('#f0c46c',.35,.05,{emissive:'#f2b953',emissiveIntensity:1.3});addBox(site,[.1,.07,.1],[x,.43,z],bulbMat,{cast:false});
        const light=new T.PointLight('#ffcf82',.62,3,2);light.position.set(x,.65,z);scene.add(light);warmLights.push(light);
      }
      return {house,pv};
    }

    function makeBreakModule(parent,x,y,z,width,kind,index){
      const module=new T.Group();module.userData={deviceId:'board',view:'room',component:kind};module.name=`board-component-${kind}-${index}`;parent.add(module);
      const bodyMat=kind==='switch'?M.breakerDark:kind==='spd'?M.safetyYellow:kind==='rcd'?M.cabinet:M.breaker;
      addBox(module,[width,.43,.22],[x,y,z],bodyMat,{name:`generic-board-${kind}`});
      addBox(module,[width*.72,.07,.035],[x,y+.145,z+.13],kind==='spd'?M.safetyYellow:M.label,{cast:false});
      addBox(module,[width*.36,.13,.055],[x,y-.035,z+.145],kind==='switch'?M.safetyYellow:M.breakerLever,{cast:false});
      addBox(module,[width*.24,.036,.035],[x,y-.055,z+.18],M.dark,{cast:false});
      for(const sx of [-1,1])addCylinder(module,.018,.018,.035,8,[x+sx*(width*.36),y-.14,z+.14],M.metal,[Math.PI/2,0,0]);
      if(index%2===0)addBox(module,[width*.78,.025,.02],[x,y+.22,z+.13],M.metalLight,{cast:false});
      return module;
    }
    function makeDistributionBoard(parent){
      const g=addGroup(parent,'board','room');g.position.set(.05,.27,-3.48);
      // Deep cabinet body, back plate and rails.
      addBox(g,[2.02,2.36,.28],[0,1.23,0],M.boardCase,{name:'switchboard-cabinet'});
      addBox(g,[1.72,2.04,.055],[0,1.23,.18],M.boardInner,{name:'solid-inspection-backplate'});
      for(const y of [.57,1.17,1.77]){
        addBox(g,[1.55,.055,.075],[0,y,.25],M.metal,{name:'DIN-rail'});
        addBox(g,[1.62,.035,.045],[0,y-.12,.245],M.dark,{cast:false});
      }
      // Generic component rows: their visual category is shown, not a selected design.
      const row1=[['switch',.3],['rcd',.3],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19]];
      let x=-.72;for(let i=0;i<row1.length;i++){makeBreakModule(g,x+row1[i][1]/2,1.49,.35,row1[i][1],row1[i][0],i);x+=row1[i][1]+.045;}
      const row2=[['rcd',.3],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19]];
      x=-.72;for(let i=0;i<row2.length;i++){makeBreakModule(g,x+row2[i][1]/2,.89,.35,row2[i][1],row2[i][0],i);x+=row2[i][1]+.035;}
      const row3=[['spd',.27],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19],['breaker',.19]];
      x=-.72;for(let i=0;i<row3.length;i++){makeBreakModule(g,x+row3[i][1]/2,.29,.35,row3[i][1],row3[i][0],i);x+=row3[i][1]+.035;}
      // Neutral and protective-earth bars with clearly visible, generic screw heads.
      addBox(g,[1.4,.11,.13],[-.02,.05,.35],M.cableBlue);addBox(g,[1.4,.11,.13],[-.02,-.08,.35],M.cableGreen);
      for(let i=0;i<10;i++){
        const sx=-.63+i*.135;
        addCylinder(g,.026,.026,.05,8,[sx,.05,.43],M.metalLight,[Math.PI/2,0,0]);
        addCylinder(g,.026,.026,.05,8,[sx,-.08,.43],M.metalLight,[Math.PI/2,0,0]);
      }
      // Opaque hinged door is physically swung open to the side; no transparent cover.
      const hinge=new T.Group();hinge.position.set(-.94,1.23,.31);hinge.rotation.y=-1.18;g.add(hinge);
      addBox(hinge,[1.86,2.27,.11],[.91,0,0],M.cabinet,{name:'open-opaque-cabinet-door'});
      addBox(hinge,[1.62,2.02,.045],[.91,0,.078],M.boardInner,{cast:false});
      addBox(hinge,[.11,.42,.07],[1.61,0,.12],M.metalLight,{cast:false});
      for(const y of [-.84,-.55,-.26,0,.26,.55,.84])addBox(hinge,[.12,.035,.07],[.91,y,.12],M.trim,{cast:false});
      // Cable-management ducting and soft bends, illustrative only.
      addBox(g,[.18,.72,.17],[.77,1.15,.34],M.label);
      addBox(g,[1.48,.13,.15],[0,-.27,.35],M.label);
      addTube(g,[[-.67,.38,.41],[-.58,.15,.43],[-.55,-.2,.43]],.025,M.cableRed,18);
      addTube(g,[[-.46,.38,.41],[-.35,.12,.43],[-.34,-.2,.43]],.025,M.cableBlue,18);
      addTube(g,[[.38,.38,.41],[.44,.12,.43],[.45,-.2,.43]],.025,M.cableGreen,18);
      const statusMat=mat('#3ab16e',.28,.1,{emissive:'#2a9c54',emissiveIntensity:.75});indicatorMaterials.board=statusMat;
      addBox(g,[.08,.08,.035],[.81,2.1,.27],statusMat,{cast:false});
      return g;
    }
    function makeInverter(parent){
      const g=addGroup(parent,'inverter','room');g.position.set(-2.58,.42,-3.47);
      addBox(g,[1.18,1.55,.42],[0,.78,0],M.cabinet,{name:'closed-PV-inverter'});
      addBox(g,[1.02,1.32,.06],[0,.8,.245],M.label,{cast:false});
      const inverterScreen=mat('#142321',.25,.18,{emissive:'#3e9f68',emissiveIntensity:.48});
      addBox(g,[.48,.27,.045],[0,1.23,.29],inverterScreen,{name:'inverter-status-screen',cast:false});
      for(let i=0;i<7;i++)addBox(g,[.66,.025,.025],[0,.58+i*.07,.29],M.metal,{cast:false});
      addBox(g,[.16,.1,.035],[-.36,1.23,.29],M.ledGreen,{cast:false});
      addBox(g,[.08,.08,.04],[.35,1.23,.29],M.metalLight,{cast:false});
      addBox(g,[.26,.08,.035],[0,.34,.28],M.dark,{cast:false});
      addBox(g,[1.3,.09,.52],[0,.08,0],M.metal);
      indicatorMaterials.inverter=inverterScreen;
      return g;
    }
    function makeBattery(parent){
      const g=addGroup(parent,'battery','room');g.position.set(-3.12,.08,-1.32);
      addBox(g,[1.12,2.05,.82],[0,1.05,0],M.cabinet,{name:'home-battery-cabinet'});
      addBox(g,[.94,.06,.72],[0,.42,.04],M.boardInner);
      addBox(g,[.94,.06,.72],[0,.92,.04],M.boardInner);
      addBox(g,[.94,.06,.72],[0,1.42,.04],M.boardInner);
      addBox(g,[.58,.24,.045],[0,1.78,.43],M.screenBlue,{name:'battery-display',cast:false});
      const bar=addBox(g,[.63,.08,.045],[0,1.58,.43],M.ledGreen,{cast:false});indicatorMaterials.batteryBar=bar;
      for(const x of [-.39,.39])for(const y of [.35,.75,1.25,1.75])addBox(g,[.07,.07,.045],[x,y,.43],M.metalLight,{cast:false});
      for(let i=0;i<7;i++)addBox(g,[.04,.88,.045],[-.53+i*.175,.78,.42],M.dark,{cast:false});
      addBox(g,[1.22,.13,.9],[0,.09,0],M.dark);
      return g;
    }
    function makeSevenSeg(parent,x,y,z,scale=.06,digit='0'){
      const pattern={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgecd',7:'abc',8:'abcdefg',9:'abfgcd'}[String(digit)]||'abcdefg';
      const segments={
        a:[[0,scale*1.45,0],[scale*1.28,.012,.018]],
        g:[[0,0,0],[scale*1.28,.012,.018]],
        d:[[0,-scale*1.45,0],[scale*1.28,.012,.018]],
        f:[[-scale*.65,scale*.73,0],[.012,scale*1.25,.018]],
        b:[[scale*.65,scale*.73,0],[.012,scale*1.25,.018]],
        e:[[-scale*.65,-scale*.73,0],[.012,scale*1.25,.018]],
        c:[[scale*.65,-scale*.73,0],[.012,scale*1.25,.018]]
      };
      for(const [key,[p,size]] of Object.entries(segments))addBox(parent,size,[x+p[0],y+p[1],z],pattern.includes(key)?M.ledGreen:M.dark,{cast:false,receive:false});
    }
    function makeMeter(parent){
      const g=addGroup(parent,'meter','room');g.position.set(1.72,.5,-3.46);
      addBox(g,[.74,1.12,.32],[0,.55,0],M.cabinet,{name:'digital-meter-enclosure'});
      const meterScreen=mat('#142321',.25,.18,{emissive:'#3e9f68',emissiveIntensity:.48});
      addBox(g,[.54,.31,.055],[0,.82,.2],meterScreen,{name:'opaque-meter-display',cast:false});
      makeSevenSeg(g,-.17,.82,.24,.052,'0');makeSevenSeg(g,0,.82,.24,.052,'3');makeSevenSeg(g,.17,.82,.24,.052,'6');
      addBox(g,[.46,.09,.035],[0,.37,.21],M.label,{cast:false});
      addBox(g,[.16,.07,.03],[-.18,.16,.21],M.ledGreen,{cast:false});addBox(g,[.16,.07,.03],[.18,.16,.21],M.ledAmber,{cast:false});
      for(const x of [-.28,.28])addBox(g,[.055,.055,.045],[x,1.03,.2],M.metalLight,{cast:false});
      indicatorMaterials.meter=meterScreen;
      return g;
    }
    function makeEMS(parent){
      const g=addGroup(parent,'ems','room');g.position.set(2.82,.95,-3.45);
      addBox(g,[.86,.72,.22],[0,.42,0],M.cabinet,{name:'energy-management-unit'});
      addBox(g,[.59,.28,.045],[0,.49,.14],M.screenBlue,{name:'EMS-display',cast:false});
      addBox(g,[.15,.07,.035],[-.22,.16,.14],M.ledGreen,{cast:false});
      for(let i=0;i<3;i++)addBox(g,[.06,.06,.035],[.16+i*.12,.16,.14],M.metalLight,{cast:false});
      addBox(g,[.94,.07,.25],[0,.06,0],M.metal);
      indicatorMaterials.ems=M.screenBlue;
      return g;
    }
    function makeHeatPumpIndoor(parent){
      const g=addGroup(parent,'heatpump','room');g.position.set(-3.75,.7,-1.55);g.rotation.y=Math.PI/2;
      addBox(g,[1.05,1.34,.72],[0,.67,0],M.cabinet,{name:'indoor-heat-pump-module'});
      addBox(g,[.68,.3,.045],[0,1.13,.38],M.screenBlue,{cast:false});
      for(let i=0;i<5;i++)addBox(g,[.78,.035,.035],[0,.42+i*.11,.38],M.metal,{cast:false});
      addTube(g,[[-.26,.14,.2],[-.26,-.22,.2],[-.26,-.34,.55]],.045,M.copper,18);
      addTube(g,[[.25,.14,.2],[.25,-.22,.2],[.25,-.34,.55]],.04,M.cableBlue,18);
      return g;
    }
    function makeRoomLoads(parent){
      const g=addGroup(parent,'loads','room');g.position.set(3.48,.55,-3.45);
      addBox(g,[.66,.92,.24],[0,.46,0],M.cabinet,{name:'generic-load-panel'});
      addBox(g,[.46,.19,.045],[0,.59,.15],M.label,{cast:false});
      for(let i=0;i<3;i++){
        addBox(g,[.35,.12,.045],[0,.34-i*.19,.15],M.breaker,{cast:false});
        addBox(g,[.08,.055,.035],[.12,.34-i*.19,.18],i===0?M.ledGreen:M.metalLight,{cast:false});
      }
      return g;
    }
    function makeWorkshopBench(parent){
      const g=new T.Group();g.position.set(2.65,0,.2);parent.add(g);
      addBox(g,[2.45,.13,.86],[0,1.05,0],M.wood);
      for(const x of [-1.07,1.07])for(const z of [-.3,.3])addBox(g,[.09,1.0,.09],[x,.5,z],M.dark);
      addBox(g,[1.25,.12,.45],[0,.34,-.05],M.wood);
      // Neatly arranged, fully opaque inspection tools and cable samples.
      for(let i=0;i<4;i++){
        const tool=addBox(g,[.09,.42,.09],[-.72+i*.4,1.31,-.1],i%2?M.cableRed:M.cableBlue);tool.rotation.z=.22;
        addCylinder(g,.045,.045,.18,8,[-.72+i*.4,1.57,-.1],M.metalLight,[0,0,.22]);
      }
      return g;
    }
    function buildRoom(){
      const room=new T.Group();roomRoot.add(room);
      // Opaque, enclosed interior with a real front doorway; there are no x-ray walls.
      addBox(room,[8.45,.2,7.45],[0,-.12,0],M.roomFloor,{name:'technical-room-floor'});
      addBox(room,[8.45,3.35,.2],[0,1.58,-3.72],M.roomWall,{name:'solid-back-wall'});
      addBox(room,[.2,3.35,7.3],[-4.22,1.58,0],M.roomWallAlt,{name:'solid-left-wall'});
      addBox(room,[.2,3.35,7.3],[4.22,1.58,0],M.roomWall,{name:'solid-right-wall'});
      addBox(room,[8.45,.18,7.45],[0,3.28,0],M.roomWallAlt,{name:'solid-ceiling'});
      // Front wall portions leave a proper doorway opening, not a transparent cutaway.
      addBox(room,[5.9,3.35,.2],[-1.275,1.58,3.72],M.roomWallAlt);
      addBox(room,[1.0,3.35,.2],[3.72,1.58,3.72],M.roomWallAlt);
      addBox(room,[1.55,1.12,.2],[2.4,2.69,3.72],M.roomWallAlt);
      addBox(room,[.14,2.25,.22],[1.6,1.12,3.72],M.trim);addBox(room,[.14,2.25,.22],[3.2,1.12,3.72],M.trim);
      addBox(room,[1.66,.14,.24],[2.4,2.3,3.72],M.trim);
      // Door leaf rests open against the side; the pupil's camera moves through this opening.
      const openDoor=addGroup(room,'exit','room');openDoor.position.set(1.62,.08,3.55);openDoor.rotation.y=-1.16;
      addBox(openDoor,[1.48,2.17,.11],[.72,1.08,0],M.wood,{name:'opaque-open-interior-door'});
      addBox(openDoor,[.08,.16,.04],[1.25,1.08,.08],M.metalLight,{cast:false});
      // Surface-mounted trunking, fully opaque and clearly a generic teaching representation.
      addBox(room,[5.9,.12,.14],[0,2.83,-3.47],M.label);
      addBox(room,[.13,.12,4.9],[-3.85,2.83,-.3],M.label);
      addBox(room,[.13,.12,4.9],[3.85,2.83,-.3],M.label);
      // Tile joints are thin inlaid strips, not transparent overlays.
      for(let x=-3.8;x<=3.8;x+=.95)addBox(room,[.012,.008,7.1],[x,-.01,0],M.metal,{cast:false,receive:false});
      for(let z=-3.25;z<=3.25;z+=.95)addBox(room,[8.0,.008,.012],[0,-.01,z],M.metal,{cast:false,receive:false});
      makeInverter(room);makeDistributionBoard(room);makeBattery(room);makeMeter(room);makeEMS(room);makeHeatPumpIndoor(room);makeRoomLoads(room);makeWorkshopBench(room);
      // Ceiling fixtures are physical opaque luminaires with point-light illumination.
      for(const x of [-2.3,0,2.3]){
        addBox(room,[.8,.07,.24],[x,3.13,.15],M.label);
        const light=new T.PointLight('#fff2df',1.1,6,2);light.position.set(x,2.95,.15);scene.add(light);
      }
      // Small wall-mounted identification plaques; explanations are in the inspector.
      for(const [x,labelMat] of [[-2.55,M.ledGreen],[.05,M.ledAmber],[1.72,M.screenBlue],[2.82,M.screenBlue]])addBox(room,[.23,.09,.035],[x,2.12,-3.34],labelMat,{cast:false});
    }

    buildExterior();buildRoom();
    const nightMix={value:0,target:0};
    const state={theta:.62,phi:1.17,radius:16.2,target:new T.Vector3(0,1.25,0)};
    const OUTSIDE_POSE={theta:.62,phi:1.17,radius:16.2,target:new T.Vector3(0,1.25,0)};
    const OUTSIDE_DOOR_POSE={theta:0,phi:1.53,radius:4.1,target:new T.Vector3(2.03,1.45,3.12)};
    const ROOM_POSE={theta:.38,phi:1.52,radius:4.7,target:new T.Vector3(-.15,1.65,-2.15)};
    const ROOM_EXIT_POSE={theta:.23,phi:1.54,radius:10.2,target:new T.Vector3(0,1.55,-2.15)};
    let viewMode='outside',cameraTween=null,themeTween=null,raf=0,disposed=false,transitioning=false,transitionToken=0;
    let highlight=null;
    const raycaster=new T.Raycaster(),pointer=new T.Vector2();
    let pointerStart=null,dragging=false;

    function cameraPosition(rig){
      const sin=Math.sin(rig.phi);
      return rig.target.clone().add(new T.Vector3(rig.radius*sin*Math.sin(rig.theta),rig.radius*Math.cos(rig.phi),rig.radius*sin*Math.cos(rig.theta)));
    }
    function applyCamera(){camera.position.copy(cameraPosition(state));camera.lookAt(state.target);}
    function copyRig(r){return {theta:r.theta,phi:r.phi,radius:r.radius,target:r.target.clone()};}
    function rigFromPosition(position,target){
      const v=position.clone().sub(target),radius=Math.max(.01,v.length());
      return {theta:Math.atan2(v.x,v.z),phi:Math.acos(clamp(v.y/radius,-1,1)),radius,target:target.clone()};
    }
    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
    function tweenTo(destination,duration=850,done=null){
      const to=copyRig(destination),from=copyRig(state);let dTheta=to.theta-from.theta;
      while(dTheta>Math.PI)dTheta-=Math.PI*2;while(dTheta<-Math.PI)dTheta+=Math.PI*2;
      to.theta=from.theta+dTheta;
      if(global.matchMedia&&global.matchMedia('(prefers-reduced-motion: reduce)').matches){
        state.theta=to.theta;state.phi=to.phi;state.radius=to.radius;state.target.copy(to.target);cameraTween=null;applyCamera();if(done)done();return;
      }
      const now=global.performance&&global.performance.now?global.performance.now():Date.now();
      cameraTween={from,to,start:now,duration,done};
    }
    function updateCameraTween(now){
      if(!cameraTween)return;
      const t=clamp((now-cameraTween.start)/cameraTween.duration,0,1),e=ease(t),q=cameraTween;
      state.theta=q.from.theta+(q.to.theta-q.from.theta)*e;state.phi=q.from.phi+(q.to.phi-q.from.phi)*e;
      state.radius=q.from.radius+(q.to.radius-q.from.radius)*e;state.target.copy(q.from.target).lerp(q.to.target,e);
      applyCamera();
      if(t>=1){state.theta=q.to.theta;state.phi=q.to.phi;state.radius=q.to.radius;state.target.copy(q.to.target);cameraTween=null;applyCamera();if(q.done)q.done();}
    }
    function applyThemeMix(mix){
      scene.background.copy(nightColor).lerp(dayColor,mix);
      hemi.intensity=.72+mix*.7;key.intensity=1.35+mix*1.15;fill.intensity=.58+mix*.36;
      key.color.set(mix>.55?'#fff0d8':'#c7d6ec');fill.color.set(mix>.55?'#d6e1e7':'#7f9fc0');
      warmLights.forEach((light,i)=>{light.intensity=i<2?1.8-mix*1.45:.7-mix*.55;});
      windowMaterials.forEach(m=>{m.emissiveIntensity=1.15*(1-mix)+.06; m.color.set(mix>.55?'#294858':'#54402d');});
      stars.visible=mix<.48;moon.visible=mix<.5;
      M.grass.color.set(mix>.5?'#73906b':'#314739');
    }
    function setTheme(mode){
      const target=mode==='day'?1:0;nightMix.target=target;
      const start=global.performance&&global.performance.now?global.performance.now():Date.now();
      themeTween={from:nightMix.value,to:target,start,duration:900};
    }
    function updateThemeTween(now){if(!themeTween)return;const t=clamp((now-themeTween.start)/themeTween.duration,0,1),e=ease(t);nightMix.value=themeTween.from+(themeTween.to-themeTween.from)*e;applyThemeMix(nightMix.value);if(t>=1)themeTween=null;}
    function deviceObject(id){
      const list=deviceGroups[id]||[];
      return list.find(g=>g.visible&&g.userData.view===viewMode)||list.find(g=>g.userData.view===viewMode)||list[0]||null;
    }
    function focusDevice(id,animate=true){
      if(!id)return;
      const object=deviceObject(id);if(!object||object.userData.view!==viewMode)return;
      object.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(object);if(bounds.isEmpty())return;
      const center=bounds.getCenter(new T.Vector3());
      const focusRadius={board:3.65,battery:3.7,inverter:3.25,meter:2.8,ems:2.8,heatpump:3.7,pv:8.7,charger:4.3,ev:5.3,loads:3.1,grid:7.2}[id]||4.4;
      const dest={theta:viewMode==='room'?.12:.62,phi:viewMode==='room'?1.46:1.22,radius:focusRadius,target:center};
      if(animate)tweenTo(dest,780);else{Object.assign(state,{theta:dest.theta,phi:dest.phi,radius:dest.radius});state.target.copy(dest.target);applyCamera();}
      if(highlight){scene.remove(highlight);highlight.geometry.dispose();highlight.material.dispose();highlight=null;}
      highlight=new T.Box3Helper(bounds,0xffd16b);highlight.name='selected-device-highlight';scene.add(highlight);
    }
    function switchRoot(mode){
      viewMode=mode;outsideRoot.visible=mode==='outside';roomRoot.visible=mode==='room';
      if(highlight){scene.remove(highlight);highlight.geometry.dispose();highlight.material.dispose();highlight=null;}
      if(onViewChanged)onViewChanged(mode);
    }
    function enterRoom(focusId){
      if(viewMode==='room'){if(focusId)focusDevice(focusId,true);else tweenTo(ROOM_POSE,780);return;}
      if(transitioning)return;transitioning=true;const token=++transitionToken;
      // First approach the actual opaque front door, then move through the open doorway.
      tweenTo(OUTSIDE_DOOR_POSE,760,()=>{
        if(token!==transitionToken)return;
        const current=camera.position.clone();switchRoot('room');
        const roomStart=rigFromPosition(current,new T.Vector3(-.15,1.65,-2.15));Object.assign(state,roomStart);
        tweenTo(ROOM_POSE,880,()=>{transitioning=false;if(focusId)focusDevice(focusId,true);});
      });
    }
    function exitRoom(focusId){
      if(viewMode==='outside'){if(focusId)focusDevice(focusId,true);else tweenTo(OUTSIDE_POSE,780);return;}
      if(transitioning)return;transitioning=true;const token=++transitionToken;
      tweenTo(ROOM_EXIT_POSE,760,()=>{
        if(token!==transitionToken)return;
        const current=camera.position.clone();switchRoot('outside');
        const outsideStart=rigFromPosition(current,new T.Vector3(0,1.25,0));Object.assign(state,outsideStart);
        tweenTo(OUTSIDE_POSE,880,()=>{transitioning=false;if(focusId)focusDevice(focusId,true);});
      });
    }
    function setView(mode,focusId=null){
      if(mode==='room')enterRoom(focusId);else if(mode==='outside')exitRoom(focusId);
    }
    function cameraAction(action){
      if(transitioning)return;
      if(action==='reset')tweenTo(viewMode==='room'?ROOM_POSE:OUTSIDE_POSE,700);
      if(action==='zoom-in'){cameraTween=null;state.radius=clamp(state.radius-.9,viewMode==='room'?2.7:7.2,viewMode==='room'?10:27);applyCamera();}
      if(action==='zoom-out'){cameraTween=null;state.radius=clamp(state.radius+.9,viewMode==='room'?2.7:7.2,viewMode==='room'?10:27);applyCamera();}
    }
    function updateIndicators(calc,modelState){
      if(indicatorMaterials.inverter){indicatorMaterials.inverter.emissive.set(modelState.inverterOn?'#39a76a':'#8c3d36');indicatorMaterials.inverter.emissiveIntensity=modelState.inverterOn?.62:.2;}
      if(indicatorMaterials.board){indicatorMaterials.board.emissive.set(modelState.loadsEnabled?'#2ca461':'#9a443a');}
      if(indicatorMaterials.meter){indicatorMaterials.meter.emissive.set(calc.importKw>0?'#d29b40':calc.exportKw>0?'#439cae':'#48a36a');}
      if(indicatorMaterials.ems){indicatorMaterials.ems.emissive.set(modelState.autoMode?'#3f9bbe':'#706c45');}
      if(indicatorMaterials.batteryBar){indicatorMaterials.batteryBar.scale.x=Math.max(.06,modelState.batterySocPct/100);indicatorMaterials.batteryBar.material.color.set(modelState.batterySocPct>25?'#4aad72':'#d39a3e');}
    }
    function resize(){
      const rect=canvas.getBoundingClientRect();const w=Math.max(1,Math.floor(rect.width||canvas.clientWidth||900));const h=Math.max(1,Math.floor(rect.height||canvas.clientHeight||570));
      renderer.setPixelRatio(Math.min(global.devicePixelRatio||1,1.75));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
    }
    function findDevice(object){let o=object;while(o){if(o.userData&&o.userData.deviceId)return{id:o.userData.deviceId,component:o.userData.component||null};o=o.parent;}return null;}
    function onPointerDown(e){if(transitioning)return;pointerStart={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false};dragging=false;if(canvas.setPointerCapture)canvas.setPointerCapture(e.pointerId);}
    function onPointerMove(e){if(!pointerStart||pointerStart.id!==e.pointerId||transitioning)return;const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;if(Math.abs(dx)+Math.abs(dy)>4){dragging=true;pointerStart.moved=true;cameraTween=null;state.theta-=dx*.006;state.phi=clamp(state.phi+dy*.004,viewMode==='room'?.55:.52,viewMode==='room'?2.45:2.2);pointerStart.x=e.clientX;pointerStart.y=e.clientY;applyCamera();}}
    function onPointerUp(e){
      if(!pointerStart)return;const moved=pointerStart.moved;pointerStart=null;if(canvas.releasePointerCapture)try{canvas.releasePointerCapture(e.pointerId);}catch(_){}
      if(moved)return;
      const rect=canvas.getBoundingClientRect();pointer.set(((e.clientX-rect.left)/rect.width)*2-1,-((e.clientY-rect.top)/rect.height)*2+1);raycaster.setFromCamera(pointer,camera);
      const root=viewMode==='outside'?outsideRoot:roomRoot;const hits=raycaster.intersectObject(root,true);
      for(const hit of hits){const selected=findDevice(hit.object);if(!selected)continue;const id=selected.id;if(id==='entry'){enterRoom();return;}if(id==='exit'){exitRoom();return;}selectDevice(id,viewMode,selected.component);return;}
    }
    function onWheel(e){e.preventDefault();if(transitioning)return;cameraTween=null;state.radius=clamp(state.radius+Math.sign(e.deltaY)*.75,viewMode==='room'?2.7:7.2,viewMode==='room'?10:27);applyCamera();}
    canvas.addEventListener('pointerdown',onPointerDown);canvas.addEventListener('pointermove',onPointerMove);canvas.addEventListener('pointerup',onPointerUp);canvas.addEventListener('pointercancel',onPointerUp);canvas.addEventListener('wheel',onWheel,{passive:false});
    global.addEventListener('resize',resize);
    let observer=null;if(global.ResizeObserver){observer=new global.ResizeObserver(resize);observer.observe(canvas.parentElement||canvas);}
    resize();applyCamera();applyThemeMix(0);updateIndicators(calculate(),model);
    let lastFrame=0;
    function frame(now){if(disposed)return;raf=global.requestAnimationFrame(frame);const time=now||Date.now();updateCameraTween(time);updateThemeTween(time);renderer.render(scene,camera);lastFrame=time;}
    raf=global.requestAnimationFrame(frame);
    return {
      scene,camera,renderer,deviceGroups,
      setView,focusDevice,cameraAction,setTheme,updateIndicators,
      getView(){return viewMode;},
      dispose(){
        disposed=true;global.cancelAnimationFrame(raf);if(observer)observer.disconnect();global.removeEventListener('resize',resize);
        canvas.removeEventListener('pointerdown',onPointerDown);canvas.removeEventListener('pointermove',onPointerMove);canvas.removeEventListener('pointerup',onPointerUp);canvas.removeEventListener('pointercancel',onPointerUp);canvas.removeEventListener('wheel',onWheel);
        const geometries=new Set(),materials=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>materials.add(m));else materials.add(o.material);}});
        geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();
      }
    };
  }

  function mount(){
    destroy();activeRoot=document.getElementById('m19HomeEnvironment');if(!activeRoot)return;
    const canvas=activeRoot.querySelector('#m19HomeCanvas'),fallback=activeRoot.querySelector('#m19HomeFallback');
    try{
      engine=make3DScene(canvas,activeRoot,mode=>{activeView=mode;if(activeRoot)updateViewUI(activeRoot);});
      if(fallback)fallback.hidden=true;activeRoot.classList.add('has-webgl');
      engine.updateIndicators(calculate(),model);engine.setTheme(isNight?'night':'day');engine.setView(activeView);
    }catch(error){
      engine=null;activeRoot.classList.remove('has-webgl');activeRoot.classList.add('fallback-mode');
      if(canvas)canvas.hidden=true;if(fallback)fallback.hidden=false;
      const status=activeRoot.querySelector('#m19WebglStatus');if(status){status.innerHTML='<i></i>2D-LEERWEERGAVE';status.classList.add('fallback');}
      if(global.console)console.warn('Module 19: 3D-weergave niet beschikbaar; de inspectiepanelen blijven bruikbaar.',error);
    }
    updateDevicePanel(activeRoot);updateViewUI(activeRoot);setTheme(isNight?'night':'day');
  }
  function destroy(){if(engine){engine.dispose();engine=null;}activeRoot=null;}
  function getSnapshot(){return {...calculate(),modelParameters:{...model},selectedDevice,view:activeView,theme:isNight?'night':'day',elapsedMinutes:model.elapsedMinutes};}
  function getSceneStats(){
    if(!engine)return {available:false};let meshes=0,transparent=0;engine.scene.traverse(o=>{if(o.isMesh){meshes++;const mats=Array.isArray(o.material)?o.material:[o.material];if(mats.some(m=>m.transparent||m.opacity<1))transparent++;}});
    return {available:true,meshes,transparent,devices:Object.keys(engine.deviceGroups),view:engine.getView()};
  }
  global.TSMartHome={environmentId:ENVIRONMENT_ID,renderMarkup,mount,destroy,handleClick,handleInput,selectDevice,setView,setTheme,simulateStep,getSnapshot,getSceneStats};
})(window);
