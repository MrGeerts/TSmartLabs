/* Module 25 · TSmartLabs elektrotechnische tekensimulator.
   Own implementation of a Simurelay-inspired editor; no Simurelay code or artwork is used. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const STORAGE = 'tsm-m25-simulator-v1';
  const BOARD = { width: 1600, height: 1000, grid: 25 };
  const copy = (value) => JSON.parse(JSON.stringify(value));
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch]);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const categoryColors = {
    Sources:'#29a877', Others:'#e2a244', Coils:'#d5c441', Auxiliaries:'#36a7ef',
    Switches:'#9860d9', Loads:'#9a887a', Contactors:'#12b8b4', Protections:'#e65b50', Motors:'#0c9c7d'
  };
  const categories = ['All','Sources','Others','Coils','Auxiliaries','Switches','Loads','Contactors','Protections','Motors'];
  const definitions = Object.create(null);
  const catalog = [];
  function add(type, name, category, kind, options = {}) {
    const def = { type, name, category, kind, prefix:'X', description:`${name} voor klassieke elektrische stuurkringen.`, ...options };
    definitions[type] = def;
    catalog.push(def);
  }

  // Bronnen en hulpobjecten.
  add('sourceMinus','Power supply −','Sources','source',{prefix:'V',portLabel:'−',potential:'0',description:'0 V / retourreferentie.'});
  add('sourcePlus','Power supply +','Sources','source',{prefix:'V',portLabel:'+',potential:'24+',description:'Positieve 24 V DC-rail.'});
  add('neutral','Neutral N','Sources','source',{prefix:'N',portLabel:'N',potential:'N',description:'Nulgeleider als potentiaalreferentie.'});
  add('phaseL1','Power supply L1','Sources','source',{prefix:'L',portLabel:'L1',potential:'L1'});
  add('phaseL2','Power supply L2','Sources','source',{prefix:'L',portLabel:'L2',potential:'L2'});
  add('phaseL3','Power supply L3','Sources','source',{prefix:'L',portLabel:'L3',potential:'L3'});
  add('earthPE','Protective earth PE','Sources','source',{prefix:'PE',portLabel:'PE',potential:'PE',symbol:'earth'});
  add('supply24','24 V DC supply','Sources','sourcePair',{prefix:'G',ports:[['a','+24 V','24+'],['b','0 V','0']],description:'Tweepolige 24 V DC-voeding.'});
  add('source3p','Power supply L1/L2/L3','Sources','source3',{prefix:'G',neutral:false,description:'Driefasenbron met L1, L2 en L3.'});
  add('source3pn','Power supply L1/L2/L3/N','Sources','source3',{prefix:'G',neutral:true,description:'Driefasenbron met L1, L2, L3 en N.'});
  add('generator3','3-phase generator','Sources','source3',{prefix:'GS',neutral:true,generator:true,description:'Driefasengenerator met fase- en nuluitgang.'});
  add('phaseSequence','Phase sequence','Sources','source3',{prefix:'PS',neutral:false,indicator:true,description:'Indicatie-element voor de fasevolgorde.'});
  add('text','Text','Others','text',{prefix:'TXT',description:'Vrij tekstlabel op het schema.'});
  add('junction','Junction','Others','junction',{prefix:'J',description:'Verbindingspunt voor een draadvertakking.'});

  // Spoelen en timers.
  add('relayCoil','Coil relay','Coils','coil',{prefix:'K',groupKind:'relay',description:'Relaispoel. Hulpcontacten met dezelfde groep volgen de spoel.'});
  add('contactorCoil','Coil contactor','Coils','coil',{prefix:'KM',groupKind:'relay',description:'Contactorpoel voor hoofd- en hulpcontacten.'});
  add('impulseCoil','Impulse relay','Coils','timer',{prefix:'K',timerMode:'impulse',groupKind:'relay',description:'Impulsrelais dat bij elke nieuwe puls van toestand wisselt.'});
  add('onDelayCoil','On delay relay','Coils','timer',{prefix:'KT',timerMode:'onDelay',groupKind:'timer',defaultDelay:2,description:'Vertraagt het aantrekken van de bijbehorende contacten.'});
  add('offDelayCoil','Off delay relay','Coils','timer',{prefix:'KT',timerMode:'offDelay',groupKind:'timer',defaultDelay:2,description:'Houdt de uitgang actief nadat de spoel afvalt.'});
  add('onOffDelayCoil','On/Off delay relay','Coils','timer',{prefix:'KT',timerMode:'onOffDelay',groupKind:'timer',defaultDelay:2,description:'Vertraagt zowel het aantrekken als het afvallen.'});
  add('flasherCoil','Flasher relay','Coils','timer',{prefix:'KT',timerMode:'flasher',groupKind:'timer',defaultDelay:1,description:'Laat de uitgang periodiek schakelen.'});

  // Hulpcontacten.
  add('contactNO','Contact NO','Auxiliaries','contact',{prefix:'K',contactMode:'NO',contactRole:'auxNO',terminalLabels:['13','14'],relayGroup:'K1'});
  add('contactNC','Contact NC','Auxiliaries','contact',{prefix:'K',contactMode:'NC',contactRole:'auxNC',terminalLabels:['21','22'],relayGroup:'K1'});
  add('contactChangeover','Contact COM / NC / NO','Auxiliaries','contact',{prefix:'K',contactMode:'changeover',contactRole:'auxChangeover',terminalLabels:['11','12','14'],relayGroup:'K1'});
  add('contactNCNO','Contact NC / NO','Auxiliaries','contact',{prefix:'K',contactMode:'changeover',contactRole:'auxChangeover',terminalLabels:['11','12','14'],relayGroup:'K1'});
  add('timerContactNO','Timer contact NO','Auxiliaries','contact',{prefix:'KT',contactMode:'NO',contactRole:'timerNO',terminalLabels:['17','18'],relayGroup:'KT1'});
  add('timerContactNC','Timer contact NC','Auxiliaries','contact',{prefix:'KT',contactMode:'NC',contactRole:'timerNC',terminalLabels:['15','16'],relayGroup:'KT1'});

  // Bedieningsorganen en schakelaars.
  add('pushNO','Push button NO','Switches','contact',{prefix:'S',contactMode:'NO',contactRole:'pushNO',momentary:true,terminalLabels:['13','14']});
  add('pushNC','Push button NC','Switches','contact',{prefix:'S',contactMode:'NC',contactRole:'pushNC',momentary:true,terminalLabels:['11','12']});
  add('pushCOM','Push button COM / NC / NO','Switches','contact',{prefix:'S',contactMode:'changeover',contactRole:'pushChangeover',momentary:true,terminalLabels:['11','12','14']});
  add('pushNCNO','Push button NC / NO','Switches','contact',{prefix:'S',contactMode:'changeover',contactRole:'pushChangeover',momentary:true,terminalLabels:['11','12','14']});
  add('switchNO','Switch NO','Switches','contact',{prefix:'S',contactMode:'NO',contactRole:'switchNO',terminalLabels:['13','14']});
  add('switchNC','Switch NC','Switches','contact',{prefix:'S',contactMode:'NC',contactRole:'switchNC',terminalLabels:['11','12']});
  add('switchCOM','Switch COM / NC / NO','Switches','contact',{prefix:'S',contactMode:'changeover',contactRole:'switchChangeover',terminalLabels:['11','12','14']});
  add('switchNCNO','Switch NC / NO','Switches','contact',{prefix:'S',contactMode:'changeover',contactRole:'switchChangeover',terminalLabels:['11','12','14']});
  add('selectorI0II','Selector switch I / 0 / II','Switches','contact',{prefix:'S',contactMode:'selector3',contactRole:'selector',terminalLabels:['11','12','14']});
  add('selectorIII','Selector switch 0 / I / II','Switches','contact',{prefix:'S',contactMode:'selector3',contactRole:'selector',terminalLabels:['11','12','14']});
  add('emergencyNO','Emergency stop NO','Switches','contact',{prefix:'S',contactMode:'NO',contactRole:'pushNO',momentary:true,terminalLabels:['13','14']});
  add('emergencyNC','Emergency stop NC','Switches','contact',{prefix:'S',contactMode:'NC',contactRole:'pushNC',momentary:true,terminalLabels:['11','12']});
  add('emergencyCOM','Emergency stop COM / NC / NO','Switches','contact',{prefix:'S',contactMode:'changeover',contactRole:'pushChangeover',momentary:true,terminalLabels:['11','12','14']});
  add('emergencyNCNO','Emergency stop NC / NO','Switches','contact',{prefix:'S',contactMode:'changeover',contactRole:'pushChangeover',momentary:true,terminalLabels:['11','12','14']});
  add('limitNO','Limit switch NO','Switches','contact',{prefix:'SQ',contactMode:'NO',contactRole:'switchNO',terminalLabels:['13','14']});
  add('limitNC','Limit switch NC','Switches','contact',{prefix:'SQ',contactMode:'NC',contactRole:'switchNC',terminalLabels:['11','12']});
  add('limitCOM','Limit switch COM / NC / NO','Switches','contact',{prefix:'SQ',contactMode:'changeover',contactRole:'switchChangeover',terminalLabels:['11','12','14']});
  add('limitNCNO','Limit switch NC / NO','Switches','contact',{prefix:'SQ',contactMode:'changeover',contactRole:'switchChangeover',terminalLabels:['11','12','14']});

  // Signalisatie en belastingen.
  add('lamp','Lamp','Loads','load',{prefix:'H',loadKind:'lamp',description:'Signaallamp; licht op bij een gesloten, gevoede stroomkring.'});
  add('flashingLamp','Flashing lamp','Loads','load',{prefix:'H',loadKind:'flashingLamp',description:'Knipperlamp die bij simulatie periodiek oplicht.'});

  // Hoofdcontacten, scheiders en beveiligingen gedragen zich als schakelcontacten.
  for (const poles of [2,3,4]) add(`contactor${poles}p`, `Contactor ${poles} pole`, 'Contactors', 'multi', { prefix:'KM', poles, contactRole:'contactor', description:`${poles}-polige hoofdcontactor, gekoppeld aan de spoelgroep.` });
  for (const poles of [1,2,3,4]) add(`isolator${poles}p`, `Isolator ${poles} pole`, 'Protections', 'multi', { prefix:'Q', poles, contactRole:'manual', defaultOn:true, description:`${poles}-polige scheider; in dit onderwijsmodel een eenvoudig schakelcontact.` });
  for (const poles of [1,2,3,4]) add(`breaker${poles}p`, `Circuit breaker ${poles} pole`, 'Protections', 'multi', { prefix:'QF', poles, contactRole:'manual', defaultOn:true, description:`${poles}-polige automaat, gesimuleerd als handmatig contact.` });
  for (const poles of [1,2,3,4]) add(`switchFuse${poles}p`, `Switch fuse ${poles} pole`, 'Protections', 'multi', { prefix:'QS', poles, contactRole:'manual', defaultOn:true, description:`${poles}-polige lastscheider met smeltveiligheid, als eenvoudig contact.` });
  for (const poles of [2,3]) add(`magnetoBreaker${poles}p`, `Magneto circuit breaker ${poles} pole`, 'Protections', 'multi', { prefix:'QF', poles, contactRole:'manual', defaultOn:true, description:`${poles}-polige magnetische beveiliging, gesimuleerd als contact.` });
  for (const poles of [2,3]) add(`overload${poles}p`, `Thermal overload relay ${poles} pole`, 'Protections', 'multi', { prefix:'F', poles, contactRole:'overload', defaultOn:true, description:`${poles}-polig thermisch overbelastingsrelais met resetbare handstatus.` });

  // Motoren.
  add('motor3','Motor three phase','Motors','motor',{prefix:'M',motorKind:'three',description:'Driefasenmotor met U, V, W en PE.'});
  add('motor6','Motor three phase 6 pole','Motors','motor',{prefix:'M',motorKind:'six',description:'Zespensmotor met U1/V1/W1 en U2/V2/W2.'});
  add('motor1','Motor single phase','Motors','motor',{prefix:'M',motorKind:'single',description:'Eenfasemotor met L, N en PE.'});

  const contactTypes = new Set(catalog.filter((d) => d.kind === 'contact').map((d) => d.type));
  const categoryIds = categories.slice(1);
  const svg = $('#diagram'), wireLayer = $('#wireLayer'), componentLayer = $('#componentLayer'), previewLayer = $('#previewLayer');
  const libraryPanel = $('#libraryPanel'), workspace = $('.workspace'), inspectorPanel = $('#inspectorPanel');
  let screen = { x:0, y:0, w:BOARD.width, h:BOARD.height };
  const runtime = { relayStates:Object.create(null), timerOutputs:Object.create(null), timers:Object.create(null), pressed:Object.create(null), loadStates:Object.create(null), short:false };
  let project = loadProject();
  let selectedComponent = null, selectedWire = null, wireStart = null, placingType = null;
  let activeCategory = 'All', searchTerm = '', libraryOpen = true, menuOpen = false, moreOpen = false;
  let running = false, timerHandle = null, dragState = null, panState = null, pressComponentId = null;
  let undoStack = [], redoStack = [], dirty = false, toastTimer = null, lastPointerWorld = { x:800, y:500 };
  let gridVisible = true, snapToGrid = true;

  function emptyProject() {
    return { format:'tsmartlabs-m25-schematic', version:1, name:'Nieuw schema', components:[], wires:[], grid:true, snap:true, theme:'dark', updatedAt:new Date().toISOString() };
  }
  function normalizeRotation(value) { const n=Number(value);if(!Number.isFinite(n))return 0;return ((Math.round(n/90)*90)%360+360)%360; }
  function rotateLocal(x,y,angle) {
    if (angle===90) return {x:-y,y:x};
    if (angle===180) return {x:-x,y:-y};
    if (angle===270) return {x:y,y:-x};
    return {x,y};
  }
  function loadProject() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE) || 'null');
      if (raw && Array.isArray(raw.components) && Array.isArray(raw.wires)) return normalizeProject(raw);
    } catch (error) { /* start with an empty drawing */ }
    return emptyProject();
  }
  function normalizeProject(raw) {
    const valid = new Set(Object.keys(definitions)),seenIds=new Set();
    const components = raw.components.filter((c) => c && valid.has(c.type) && Number.isFinite(Number(c.x)) && Number.isFinite(Number(c.y))).slice(0,600).map((c,index) => {
      const def=definitions[c.type];let id=String(c.id || `C${index+1}`).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40)||`C${index+1}`;
      while(seenIds.has(id))id=`C${index+1}-${id}`.slice(0,40);seenIds.add(id);
      return {
        id, type:c.type,
        tag:String(c.tag || c.label || `${def.prefix}${index+1}`).slice(0,48),
        comment:String(c.comment || '').slice(0,160), x:clamp(Number(c.x),-3000,3000), y:clamp(Number(c.y),-3000,3000),
        rotation:normalizeRotation(c.rotation), relayGroup:String(c.relayGroup || '').slice(0,40),
        manualOn:c.manualOn === undefined ? !!def.defaultOn : !!c.manualOn,
        position:Number.isFinite(Number(c.position)) ? clamp(Number(c.position),0,2) : 0,
        delay:clamp(Number.isFinite(Number(c.delay))?Number(c.delay):(def.defaultDelay||2),0.2,120),
        color:/^#[0-9a-f]{6}$/i.test(c.color || '') ? c.color : '#f6d74b',
        text:String(c.text || '').slice(0,120)
      };
    });
    const ids=new Set(components.map((c)=>c.id));
    const terminals=new Map(components.map((c)=>[c.id,new Set(portLayout(c).map((p)=>p.id))]));
    const seenWireIds=new Set();
    const wires=(Array.isArray(raw.wires)?raw.wires:[]).filter((w)=>{
      if(!w||typeof w.from!=='string'||typeof w.to!=='string'||w.from===w.to)return false;
      const [a,ap]=w.from.split('.'),[b,bp]=w.to.split('.');
      return ids.has(a)&&ids.has(b)&&terminals.get(a)?.has(ap)&&terminals.get(b)?.has(bp);
    }).slice(0,1500).map((w,index)=>{let id=String(w.id||`W${index+1}`).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40)||`W${index+1}`;while(seenWireIds.has(id))id=`W${index+1}-${id}`.slice(0,40);seenWireIds.add(id);return{id,from:w.from,to:w.to};});
    return {...emptyProject(),...raw,name:String(raw.name||'Nieuw schema').slice(0,60),components,wires,grid:raw.grid!==false,snap:raw.snap!==false,theme:raw.theme==='light'?'light':'dark'};
  }
  function saveLocal() {
    try {
      project.updatedAt=new Date().toISOString();
      localStorage.setItem(STORAGE,JSON.stringify(project));
      dirty=false; $('#projectDirty').classList.remove('visible');
      return true;
    } catch (error) { notify('Automatisch bewaren is niet gelukt. Download een projectbestand.','warning'); return false; }
  }
  function markDirty() { dirty=true; $('#projectDirty').classList.add('visible'); }
  function checkpoint() {
    if(running)return;
    undoStack.push(JSON.stringify(project));
    if(undoStack.length>80)undoStack.shift();
    redoStack=[]; updateHistoryButtons();
  }
  function undo() {
    if(running||!undoStack.length)return;
    redoStack.push(JSON.stringify(project)); project=normalizeProject(JSON.parse(undoStack.pop()));
    selectedComponent=null;selectedWire=null;wireStart=null;renderAll();saveLocal();updateHistoryButtons();notify('Wijziging ongedaan gemaakt.');
  }
  function redo() {
    if(running||!redoStack.length)return;
    undoStack.push(JSON.stringify(project)); project=normalizeProject(JSON.parse(redoStack.pop()));
    selectedComponent=null;selectedWire=null;wireStart=null;renderAll();saveLocal();updateHistoryButtons();notify('Wijziging opnieuw toegepast.');
  }
  function updateHistoryButtons() { $('#undoButton').disabled=running||!undoStack.length;$('#redoButton').disabled=running||!redoStack.length; }
  function notify(message,kind='info') {
    const el=$('#toast');el.textContent=message;el.className=`toast show ${kind}`;
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400);
    $('#statusText').textContent=message;
    $('#statusLed').className=`status-led ${kind==='warning'?'warning':'success'}`;
  }
  function setStatus(message,kind='info') {
    $('#statusText').textContent=message;$('#statusLed').className=`status-led ${kind==='warning'?'warning':kind==='success'?'success':''}`;
  }
  function snap(value) { return snapToGrid ? Math.round(value/BOARD.grid)*BOARD.grid : Math.round(value); }
  function nextTag(prefix) {
    const used=new Set(project.components.map((c)=>c.tag));let n=1;
    while(used.has(`${prefix}${n}`))n++;
    return `${prefix}${n}`;
  }
  function linkedRelayGroup(type) {
    const def=definitions[type];
    if(def.groupKind==='relay'||def.groupKind==='timer')return null;
    if(def.contactRole==='timerNO'||def.contactRole==='timerNC') {
      const coil=project.components.find((c)=>['impulseCoil','onDelayCoil','offDelayCoil','onOffDelayCoil','flasherCoil'].includes(c.type));
      return coil?.relayGroup || 'KT1';
    }
    if(def.contactRole==='auxNO'||def.contactRole==='auxNC'||def.contactRole==='auxChangeover') {
      const coil=project.components.find((c)=>['relayCoil','contactorCoil'].includes(c.type));
      return coil?.relayGroup || 'K1';
    }
    if(def.contactRole==='contactor') {
      const coil=project.components.find((c)=>c.type==='contactorCoil');
      return coil?.relayGroup || nextTag('KM');
    }
    return '';
  }
  function freshComponent(type,x,y) {
    const def=definitions[type];if(!def)return null;
    const id=`C${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`;
    const component={id,type,tag:nextTag(def.prefix),comment:'',x:snap(x),y:snap(y),rotation:contactTypes.has(type)?270:0,relayGroup:'',manualOn:!!def.defaultOn,position:0,delay:def.defaultDelay||2,color:'#f6d74b',text:def.kind==='text'?'Notitie':''};
    const coilTypes=['contactorCoil','relayCoil','impulseCoil','onDelayCoil','offDelayCoil','onOffDelayCoil','flasherCoil'];
    if(type==='relayCoil') {
      const candidate=project.components.find((c)=>['auxNO','auxNC','auxChangeover'].includes(defOf(c)?.contactRole)&&c.relayGroup&&!project.components.some((other)=>['relayCoil','contactorCoil'].includes(other.type)&&other.relayGroup===c.relayGroup));
      component.relayGroup=candidate?.relayGroup||component.tag;
    } else if(type==='contactorCoil') {
      const candidate=project.components.find((c)=>defOf(c)?.contactRole==='contactor'&&c.relayGroup&&!project.components.some((other)=>other.type==='contactorCoil'&&other.relayGroup===c.relayGroup));
      component.relayGroup=candidate?.relayGroup||component.tag;
    } else if(['impulseCoil','onDelayCoil','offDelayCoil','onOffDelayCoil','flasherCoil'].includes(type)) {
      const candidate=project.components.find((c)=>['timerNO','timerNC'].includes(defOf(c)?.contactRole)&&c.relayGroup&&!project.components.some((other)=>['impulseCoil','onDelayCoil','offDelayCoil','onOffDelayCoil','flasherCoil'].includes(other.type)&&other.relayGroup===c.relayGroup));
      component.relayGroup=candidate?.relayGroup||component.tag;
    } else component.relayGroup=linkedRelayGroup(type)||'';
    if(!component.relayGroup&&coilTypes.includes(type))component.relayGroup=component.tag;
    return component;
  }
  function getComponent(id) { return project.components.find((c)=>c.id===id); }
  function defOf(component) { return definitions[component?.type] || null; }
  function portLayout(component) {
    const def=defOf(component);if(!def)return[];
    if(def.kind==='text')return[];
    if(def.kind==='junction')return[{id:'p',label:'J',x:0,y:0,dx:1,dy:0}];
    if(def.kind==='source')return[{id:'p',label:def.portLabel||'L1',x:0,y:-42,dx:0,dy:-1,potential:def.potential}];
    if(def.kind==='sourcePair')return[
      {id:'a',label:def.ports?.[0]?.[1]||'+',x:0,y:-48,dx:0,dy:-1,potential:def.ports?.[0]?.[2]||'24+'},
      {id:'b',label:def.ports?.[1]?.[1]||'0',x:0,y:48,dx:0,dy:1,potential:def.ports?.[1]?.[2]||'0'}
    ];
    if(def.kind==='source3') {
      const ports=[{id:'a',label:'L1',x:-28,y:-52,dx:0,dy:-1,potential:'L1'},{id:'b',label:'L2',x:0,y:-52,dx:0,dy:-1,potential:'L2'},{id:'c',label:'L3',x:28,y:-52,dx:0,dy:-1,potential:'L3'}];
      if(def.neutral)ports.push({id:'n',label:'N',x:0,y:52,dx:0,dy:1,potential:'N'});
      else ports.push({id:'pe',label:'PE',x:0,y:52,dx:0,dy:1,potential:'PE'});
      return ports;
    }
    if(def.kind==='contact') {
      const angle=normalizeRotation(component.rotation);
      if(def.contactMode==='changeover'||def.contactMode==='selector3')return[
        {id:'a',label:def.terminalLabels?.[0]||'11',x:-62,y:2,dx:-1,dy:0},
        {id:'b',label:def.terminalLabels?.[1]||'12',x:62,y:-12,dx:1,dy:0},
        {id:'c',label:def.terminalLabels?.[2]||'14',x:62,y:12,dx:1,dy:0}
      ];
      const labels=def.terminalLabels||['13','14'];
      if(angle===270)return[
        {id:'a',label:labels[0],x:62,y:2,dx:1,dy:0},
        {id:'b',label:labels[1],x:-62,y:2,dx:-1,dy:0}
      ];
      return[{id:'a',label:labels[0],x:-62,y:2,dx:-1,dy:0},{id:'b',label:labels[1],x:62,y:2,dx:1,dy:0}];
    }
    if(def.kind==='coil'||def.kind==='timer')return[{id:'a',label:'A1',x:0,y:-52,dx:0,dy:-1},{id:'b',label:'A2',x:0,y:52,dx:0,dy:1}];
    if(def.kind==='multi') {
      const positions=[];const count=def.poles||2;
      for(let i=0;i<count;i++){
        const y=(i-(count-1)/2)*23;const phase=i+1;
        const labels=def.contactRole==='contactor'?[[`${phase*2-1}L${phase}`,`${phase*2}T${phase}`]]:[[`${phase}`,`${phase+count}`]];
        positions.push({id:`in${phase}`,label:labels[0][0],x:-62,y,dx:-1,dy:0});
        positions.push({id:`out${phase}`,label:labels[0][1],x:62,y,dx:1,dy:0});
      }
      return positions;
    }
    if(def.kind==='load')return[{id:'a',label:'x1',x:-48,y:0,dx:-1,dy:0},{id:'b',label:'x2',x:48,y:0,dx:1,dy:0}];
    if(def.kind==='motor') {
      if(def.motorKind==='six')return[
        {id:'u1',label:'U1',x:-45,y:-25,dx:-1,dy:0},{id:'v1',label:'V1',x:-45,y:0,dx:-1,dy:0},{id:'w1',label:'W1',x:-45,y:25,dx:-1,dy:0},
        {id:'u2',label:'U2',x:45,y:-25,dx:1,dy:0},{id:'v2',label:'V2',x:45,y:0,dx:1,dy:0},{id:'w2',label:'W2',x:45,y:25,dx:1,dy:0}
      ];
      if(def.motorKind==='single')return[{id:'l',label:'L',x:-45,y:-15,dx:-1,dy:0},{id:'n',label:'N',x:-45,y:15,dx:-1,dy:0},{id:'pe',label:'PE',x:0,y:48,dx:0,dy:1}];
      return[{id:'u',label:'U',x:-48,y:-22,dx:-1,dy:0},{id:'v',label:'V',x:-48,y:0,dx:-1,dy:0},{id:'w',label:'W',x:-48,y:22,dx:-1,dy:0},{id:'pe',label:'PE',x:0,y:50,dx:0,dy:1}];
    }
    return[];
  }
  function terminalRef(componentId,portId) { return `${componentId}.${portId}`; }
  function terminalPoint(ref) {
    const [id,portId]=String(ref).split('.');const component=getComponent(id);if(!component)return null;
    const port=portLayout(component).find((p)=>p.id===portId);if(!port)return null;
    const angle=normalizeRotation(component.rotation);const point=rotateLocal(port.x,port.y,angle);const direction=rotateLocal(port.dx,port.dy,angle);
    return{x:component.x+point.x,y:component.y+point.y,dx:direction.x,dy:direction.y,label:port.label,potential:port.potential};
  }
  function svgPoint(clientX,clientY) {
    const rect=svg.getBoundingClientRect();
    return{x:screen.x+(clientX-rect.left)*screen.w/rect.width,y:screen.y+(clientY-rect.top)*screen.h/rect.height};
  }
  function setViewBox() { svg.setAttribute('viewBox',`${screen.x} ${screen.y} ${screen.w} ${screen.h}`);$('#zoomLabel').textContent=`${Math.round(BOARD.width/screen.w*100)}%`; }
  function addComponent(type,point=lastPointerWorld) {
    if(running||!definitions[type])return;
    checkpoint();const p=point||{x:screen.x+screen.w/2,y:screen.y+screen.h/2};const component=freshComponent(type,p.x,p.y);if(!component)return;
    project.components.push(component);selectedComponent=component.id;selectedWire=null;placingType=null;wireStart=null;
    markDirty();$('#simApp').classList.remove('placing');renderAll();saveLocal();setStatus(`${component.tag} toegevoegd. Verbind de aansluitpunten of pas Values aan.`);
  }
  function deleteComponent(id) {
    if(running||!id)return;const item=getComponent(id);if(!item)return;
    checkpoint();project.components=project.components.filter((c)=>c.id!==id);project.wires=project.wires.filter((w)=>!w.from.startsWith(`${id}.`)&&!w.to.startsWith(`${id}.`));
    selectedComponent=null;selectedWire=null;markDirty();renderAll();saveLocal();notify(`${item.tag} verwijderd.`);
  }
  function duplicateComponent(id) {
    if(running||!id)return;const item=getComponent(id);if(!item)return;
    checkpoint();const duplicated=copy(item);duplicated.id=`C${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}`;duplicated.tag=nextTag(definitions[item.type].prefix);duplicated.x=snap(item.x+75);duplicated.y=snap(item.y+50);duplicated.comment=item.comment?`${item.comment} · kopie`:'';
    project.components.push(duplicated);selectedComponent=duplicated.id;selectedWire=null;markDirty();renderAll();saveLocal();notify(`${duplicated.tag} gedupliceerd.`);
  }
  function addWire(from,to) {
    if(running||!from||!to||from===to)return;
    if(project.wires.some((w)=>(w.from===from&&w.to===to)||(w.from===to&&w.to===from))){wireStart=null;renderAll();notify('Deze verbinding bestaat al.');return;}
    checkpoint();project.wires.push({id:`W${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}`,from,to});wireStart=null;selectedWire=null;markDirty();renderAll();saveLocal();setStatus('Verbinding toegevoegd.');
  }
  function removeSelectedWire() {
    if(running||!selectedWire)return;checkpoint();project.wires=project.wires.filter((w)=>w.id!==selectedWire);selectedWire=null;markDirty();renderAll();saveLocal();
  }
  function pathForWire(wire) {
    const a=terminalPoint(wire.from),b=terminalPoint(wire.to);if(!a||!b)return'';
    const start={x:a.x,y:a.y},end={x:b.x,y:b.y};
    const sa={x:a.x+(a.dx||0)*18,y:a.y+(a.dy||0)*18},sb={x:b.x+(b.dx||0)*18,y:b.y+(b.dy||0)*18};
    let points;
    if(Math.abs(sa.x-sb.x)<1)points=[start,sa,sb,end];
    else if(Math.abs(sa.y-sb.y)<1)points=[start,sa,sb,end];
    else {
      const midX=(sa.x+sb.x)/2;
      points=[start,sa,{x:midX,y:sa.y},{x:midX,y:sb.y},sb,end];
    }
    const clean=points.filter((p,i,arr)=>!i||Math.abs(p.x-arr[i-1].x)>.1||Math.abs(p.y-arr[i-1].y)>.1);
    return clean.map((p,i)=>`${i?'L':'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  }
  function componentBox(component) {
    const def=defOf(component);
    if(def?.kind==='motor')return{left:component.x-65,right:component.x+65,top:component.y-62,bottom:component.y+62};
    if(def?.kind==='multi')return{left:component.x-75,right:component.x+75,top:component.y-55,bottom:component.y+55};
    if(def?.kind==='source3')return{left:component.x-65,right:component.x+65,top:component.y-62,bottom:component.y+62};
    if(def?.kind==='contact'&&normalizeRotation(component.rotation)%180===90)return{left:component.x-105,right:component.x+55,top:component.y-78,bottom:component.y+78};
    if(def?.kind==='contact')return{left:component.x-78,right:component.x+78,top:component.y-43,bottom:component.y+43};
    return{left:component.x-58,right:component.x+58,top:component.y-54,bottom:component.y+54};
  }

  // Circuit model: wires and closed contacts form nets; sources carry symbolic potentials.
  class UnionFind {
    constructor(){this.parent=new Map();this.rank=new Map();}
    add(x){if(!this.parent.has(x)){this.parent.set(x,x);this.rank.set(x,0);}}
    find(x){this.add(x);const p=this.parent.get(x);if(p!==x)this.parent.set(x,this.find(p));return this.parent.get(x);}
    union(a,b){let ra=this.find(a),rb=this.find(b);if(ra===rb)return;if(this.rank.get(ra)<this.rank.get(rb))[ra,rb]=[rb,ra];this.parent.set(rb,ra);if(this.rank.get(ra)===this.rank.get(rb))this.rank.set(ra,this.rank.get(ra)+1);}
  }
  function isInputRole(role) { return ['pushNO','pushNC','pushChangeover','switchNO','switchNC','switchChangeover','selector'].includes(role); }
  function contactClosed(component,relayStates=runtime.relayStates,timerOutputs=runtime.timerOutputs) {
    const def=defOf(component);if(!def)return false;
    const role=def.contactRole,group=component.relayGroup||component.tag;
    if(role==='auxNO')return !!relayStates[group];
    if(role==='auxNC')return !relayStates[group];
    if(role==='timerNO')return !!timerOutputs[group];
    if(role==='timerNC')return !timerOutputs[group];
    if(role==='contactor')return !!relayStates[group];
    if(role==='manual')return !!component.manualOn;
    if(role==='overload')return component.manualOn!==false;
    if(role==='pushNO')return !!runtime.pressed[component.id];
    if(role==='pushNC')return !runtime.pressed[component.id];
    if(role==='pushChangeover')return !!runtime.pressed[component.id];
    if(role==='switchNO')return !!component.manualOn;
    if(role==='switchNC')return !component.manualOn;
    if(role==='switchChangeover')return !!component.manualOn;
    if(role==='selector')return Number(component.position||0)!==0;
    if(def.contactMode==='NC')return !runtime.pressed[component.id];
    return !!component.manualOn;
  }
  function contactConnections(component,relayStates,timerOutputs) {
    const def=defOf(component);if(!def)return[];const role=def.contactRole;
    if(def.kind==='contact') {
      if(def.contactMode==='changeover'||def.contactMode==='selector3') {
        const position=Number(component.position||0);
        if(role==='auxChangeover')return relayStates[component.relayGroup||component.tag]?[['a','c']]:[['a','b']];
        if(role==='pushChangeover')return runtime.pressed[component.id]?[['a','c']]:[['a','b']];
        if(role==='switchChangeover')return component.manualOn?[['a','c']]:[['a','b']];
        if(role==='selector')return position===1?[['a','b']]:position===2?[['a','c']]:[];
        return[['a',position===1?'b':'c']];
      }
      const closed=contactClosed(component,relayStates,timerOutputs);
      return closed?[['a','b']]:[];
    }
    if(def.kind==='multi') {
      let closed=false;
      if(role==='contactor')closed=!!relayStates[component.relayGroup||component.tag];
      else if(role==='overload')closed=component.manualOn!==false;
      else closed=!!component.manualOn;
      if(!closed)return[];
      return Array.from({length:def.poles||1},(_,i)=>[`in${i+1}`,`out${i+1}`]);
    }
    return[];
  }
  function buildNetwork(relayStates,timerOutputs) {
    const uf=new UnionFind();
    for(const component of project.components)for(const port of portLayout(component))uf.add(terminalRef(component.id,port.id));
    for(const wire of project.wires)uf.union(wire.from,wire.to);
    for(const component of project.components)for(const [a,b] of contactConnections(component,relayStates,timerOutputs))uf.union(terminalRef(component.id,a),terminalRef(component.id,b));
    const potentials=new Map();
    const put=(ref,value)=>{if(!value)return;const root=uf.find(ref);if(!potentials.has(root))potentials.set(root,new Set());potentials.get(root).add(value);};
    for(const component of project.components) {
      const def=defOf(component);
      if(def?.kind==='source')put(terminalRef(component.id,'p'),def.potential);
      if(def?.kind==='sourcePair')for(const port of portLayout(component))put(terminalRef(component.id,port.id),port.potential);
      if(def?.kind==='source3'&&!def.indicator)for(const port of portLayout(component))put(terminalRef(component.id,port.id),port.potential);
    }
    const getPotential=(ref)=>potentials.get(uf.find(ref))||new Set();
    const across=(refA,refB)=>{
      const a=getPotential(refA),b=getPotential(refB);
      for(const x of a)for(const y of b)if(x!==y&&x!=='PE'&&y!=='PE')return true;
      return false;
    };
    let short=false;
    for(const values of potentials.values())if(values.size>1)short=true;
    return{uf,potentials,getPotential,across,short};
  }
  function isCoil(type) { return ['relayCoil','contactorCoil','impulseCoil','onDelayCoil','offDelayCoil','onOffDelayCoil','flasherCoil'].includes(type); }
  function coilPower(component,network) { return network.across(terminalRef(component.id,'a'),terminalRef(component.id,'b')); }
  function updateTimer(component,powered,now) {
    const group=component.relayGroup||component.tag;const mode=definitions[component.type].timerMode;let state=runtime.timers[group];
    if(!state)state=runtime.timers[group]={powered:false,startedAt:0,offUntil:0,output:false,prev:false};
    const delay=(Number(component.delay)||2)*1000;
    if(mode==='impulse') {
      if(powered&&!state.prev)state.output=!state.output;
      state.prev=powered;
    } else if(mode==='onDelay') {
      if(powered){if(!state.powered)state.startedAt=now;state.output=now-state.startedAt>=delay;}
      else{state.output=false;state.startedAt=0;}
      state.powered=powered;
    } else if(mode==='offDelay') {
      if(powered){state.output=true;state.offUntil=now+delay;}
      else if(state.powered){state.offUntil=now+delay;state.output=true;}
      else state.output=now<state.offUntil;
      state.powered=powered;
    } else if(mode==='onOffDelay') {
      if(powered){if(!state.powered)state.startedAt=now;state.output=now-state.startedAt>=delay;state.offUntil=0;}
      else if(state.powered){state.offUntil=now+delay;}
      else state.output=now<state.offUntil;
      state.powered=powered;
    } else if(mode==='flasher') {
      if(powered){if(!state.powered)state.startedAt=now;state.output=Math.floor((now-state.startedAt)/Math.max(200,delay))%2===0;}
      else{state.startedAt=0;state.output=false;}
      state.powered=powered;
    }
    return !!state.output;
  }
  function motorPowered(component,network) {
    const def=defOf(component);
    if(def.motorKind==='three') {
      const required=['u','v','w'].map((id)=>network.getPotential(terminalRef(component.id,id)));
      const distinct=(a,b)=>Array.from(a).some((p)=>Array.from(b).some((q)=>p!==q));
      return required.every((set)=>set.size>0)&&distinct(required[0],required[1])&&distinct(required[1],required[2])&&distinct(required[0],required[2]);
    }
    if(def.motorKind==='single')return network.across(terminalRef(component.id,'l'),terminalRef(component.id,'n'));
    const first=network.getPotential(terminalRef(component.id,'u1')),second=network.getPotential(terminalRef(component.id,'u2'));
    return first.size>0&&second.size>0&&Array.from(first).some((p)=>Array.from(second).some((q)=>p!==q));
  }
  function simulateTick() {
    if(!running)return;
    let relays={...runtime.relayStates};let timers={...runtime.timerOutputs};let coilPowers=new Map();
    for(let iteration=0;iteration<10;iteration++) {
      const network=buildNetwork(relays,timers);const next={...relays};coilPowers=new Map();
      for(const component of project.components.filter((c)=>isCoil(c.type))) {
        const def=defOf(component),group=component.relayGroup||component.tag,powered=coilPower(component,network);coilPowers.set(component.id,powered);
        if(def.kind==='timer')next[group]=updateTimer(component,powered,performance.now());
        else next[group]=powered;
      }
      let changed=false;
      for(const [key,value] of Object.entries(next))if(!!relays[key]!==!!value)changed=true;
      relays=next;timers={...runtime.timerOutputs};
      for(const component of project.components.filter((c)=>isCoil(c.type)&&defOf(c).kind==='timer'))timers[component.relayGroup||component.tag]=!!relays[component.relayGroup||component.tag];
      if(!changed)break;
    }
    runtime.relayStates=relays;runtime.timerOutputs=timers;
    const network=buildNetwork(relays,timers);runtime.short=network.short;
    runtime.loadStates=Object.create(null);
    for(const component of project.components) {
      const def=defOf(component);
      if(def.kind==='load')runtime.loadStates[component.id]=network.across(terminalRef(component.id,'a'),terminalRef(component.id,'b'));
      else if(def.kind==='motor')runtime.loadStates[component.id]=motorPowered(component,network);
      else if(def.kind==='source3'&&def.indicator)runtime.loadStates[component.id]=Array.from(network.getPotential(terminalRef(component.id,'a'))).length>0;
    }
    if(runtime.short){setStatus('Mogelijke kortsluiting: meerdere bronpotentialen liggen op hetzelfde net. Controleer de bedrading.','warning');}
    renderWires();renderComponents();updateCounts();
  }
  function startSimulation() {
    if(running)return;running=true;runtime.relayStates=Object.create(null);runtime.timerOutputs=Object.create(null);runtime.timers=Object.create(null);runtime.pressed=Object.create(null);runtime.loadStates=Object.create(null);runtime.short=false;
    selectedComponent=null;selectedWire=null;wireStart=null;placingType=null;$('#simApp').classList.remove('placing');
    $('#simApp').classList.add('simulation-mode');$('#playButton').classList.add('running');$('#playButton').innerHTML='<span class="tool-icon">■</span><span class="tool-text">STOP</span>';
    $('#playButton').title='Stop simulatie';$('#simulationStatus').textContent='SIMULATIE ACTIEF';$('#simulationStatus').classList.add('running');
    renderAll();simulateTick();timerHandle=setInterval(simulateTick,120);updateHistoryButtons();setStatus('Simulatie gestart. Bedien schakelaars of drukknoppen op het schema.','success');
  }
  function stopSimulation() {
    if(!running)return;running=false;clearInterval(timerHandle);runtime.pressed=Object.create(null);runtime.relayStates=Object.create(null);runtime.timerOutputs=Object.create(null);runtime.timers=Object.create(null);runtime.loadStates=Object.create(null);runtime.short=false;
    $('#simApp').classList.remove('simulation-mode');$('#playButton').classList.remove('running');$('#playButton').innerHTML='<span class="tool-icon">▶</span><span class="tool-text">START</span>';
    $('#playButton').title='Start simulatie';$('#simulationStatus').textContent='TEKENMODUS';$('#simulationStatus').classList.remove('running');
    renderAll();updateHistoryButtons();setStatus('Simulatie gestopt.');
  }
  function renderTextUpright(markup,angle) {
    if(!angle)return markup;
    return markup.replace(/<text\b([^>]*)>/g,(tag,attrs)=>{
      if(/\btransform=/.test(attrs))return tag;const x=attrs.match(/\bx="([^"]+)"/),y=attrs.match(/\by="([^"]+)"/);if(!x||!y)return tag;
      return `<text${attrs} transform="rotate(${-angle} ${x[1]} ${y[1]})">`;
    });
  }
  function contactLabel(component,rotation,label) {
    if(rotation===270)return`<text class="component-tag component-label-side" x="0" y="-34">${label}</text>`;
    return`<text class="component-tag" x="0" y="-50">${label}</text>`;
  }
  function drawContactBody(component,def,layout) {
    const closed=contactClosed(component);const mode=def.contactMode;
    if(mode==='changeover'||mode==='selector3') {
      let position=Number(component.position||0);
      if(def.contactRole==='auxChangeover')position=runtime.relayStates[component.relayGroup||component.tag]?2:1;
      else if(def.contactRole==='pushChangeover')position=runtime.pressed[component.id]?2:1;
      else if(def.contactRole==='switchChangeover')position=component.manualOn?2:1;
      const blade=position===0?'':position===2?'M-15 2L12 12':'M-15 2L12 -12';
      return`<path class="symbol-stroke" d="M-50 2H-15M12 -12H50M12 12H50"/><circle class="symbol-dot" cx="-15" cy="2" r="3"/><circle class="symbol-dot" cx="12" cy="-12" r="3"/><circle class="symbol-dot" cx="12" cy="12" r="3"/>${blade?`<path class="symbol-stroke contact-blade" d="${blade}"/>`:''}`;
    }
    const open=mode==='NC'?!closed:!closed;
    return`<path class="symbol-stroke" d="M-50 2H-14M14 2H50"/><circle class="symbol-dot" cx="-14" cy="2" r="3"/><circle class="symbol-dot" cx="14" cy="2" r="3"/><path class="symbol-stroke contact-open" d="M-14 2L12 -12" style="display:${open?'block':'none'}"/><path class="symbol-stroke contact-closed" d="M-14 2H14" style="display:${closed?'block':'none'}"/>`;
  }
  function renderComponent(component) {
    const def=defOf(component),layout=portLayout(component);
    const tag=escapeHTML(component.tag);let body='';
    if(def.kind==='source') {
      if(def.symbol==='earth')body=`<path class="symbol-stroke" d="M0 -42V-16M-18 -16H18M-12 -10H12M-6 -4H6"/><text class="symbol-text" x="0" y="-26">PE</text>`;
      else body=`<path class="symbol-stroke" d="M0 -42V-18"/><circle class="symbol-fill-stroke" cx="0" cy="0" r="18"/><text class="symbol-text" x="0" y="1">${escapeHTML(def.portLabel||'L1')}</text><path class="symbol-thin" d="M-13 23H13"/>`;
    } else if(def.kind==='sourcePair') {
      body=`<rect class="symbol-fill-stroke" x="-36" y="-30" width="72" height="60" rx="2"/><text class="symbol-text" x="0" y="-8">24 V</text><text class="symbol-text small" x="0" y="10">DC</text><path class="symbol-stroke" d="M0 -48V-30M0 30V48"/>`;
    } else if(def.kind==='source3') {
      body=`<rect class="symbol-fill-stroke" x="-40" y="-28" width="80" height="56"/><path class="symbol-stroke" d="M-28 -52V-28M0 -52V-28M28 -52V-28M0 28V52"/><text class="symbol-text" x="0" y="-8">${def.generator?'G 3~':'3~'}</text><text class="symbol-text small" x="0" y="10">400 V</text>`;
    } else if(def.kind==='coil'||def.kind==='timer') {
      const timer=def.kind==='timer';body=`<path class="symbol-stroke" d="M0 -52V-34M0 34V52"/><rect class="symbol-fill-stroke coil-symbol" x="-34" y="-34" width="68" height="68"/><text class="symbol-text" x="0" y="-11">${timer?'KT':'K'}</text>${timer?`<circle class="symbol-thin" cx="0" cy="11" r="11"/><path class="symbol-stroke" d="M0 11V4M0 11L6 14"/><text class="symbol-text small" x="0" y="25">${Number(component.delay)||2}s</text>`:'<path class="symbol-stroke" d="M-19 15q5-13 10 0t10 0t10 0"/>'}`;
    } else if(def.kind==='contact') {
      body=drawContactBody(component,def,layout);
    } else if(def.kind==='multi') {
      const count=def.poles||1;const ys=Array.from({length:count},(_,i)=>(i-(count-1)/2)*23);
      const contacts=ys.map((y,i)=>{
        const closed=contactClosed(component);const dy=y-2;
        const left=`M-50 ${y}H-14`,right=`M14 ${y}H50`;
        return`<path class="symbol-stroke" d="${left}${right}"/><circle class="symbol-dot" cx="-14" cy="${y}" r="2.8"/><circle class="symbol-dot" cx="14" cy="${y}" r="2.8"/><path class="symbol-stroke" d="${closed?`M-14 ${y}H14`:`M-14 ${y}L12 ${y-14}`}"/>`;
      }).join('');
      const leads=ys.map((y)=>`M-62 ${y}H-50M50 ${y}H62`).join('');
      body=`<path class="symbol-stroke" d="${leads}"/>${contacts}`;
    } else if(def.kind==='load'&&def.loadKind==='lamp') {
      body=`<path class="symbol-stroke" d="M-48 0H-22M22 0H48"/><circle class="symbol-fill-stroke lamp-glass" cx="0" cy="0" r="22"/><path class="symbol-stroke" d="M-14 -14L14 14M14 -14L-14 14"/>`;
      if(def.type==='flashingLamp')body+=`<path class="symbol-stroke" d="M-22 -30L-30 -39M0 -32V-44M22 -30L30 -39"/>`;
    } else if(def.kind==='motor') {
      if(def.motorKind==='six')body=`<path class="symbol-stroke" d="M-45 -25H-31M-45 0H-31M-45 25H-31M31 -25H45M31 0H45M31 25H45"/><circle class="symbol-fill-stroke motor-symbol" cx="0" cy="0" r="31"/><text class="symbol-text motor-label" x="0" y="0">M</text><path class="symbol-stroke motor-rotor" d="M-16 -18A24 24 0 0 1 18 -18"/>`;
      else body=`<path class="symbol-stroke" d="M-48 -22H-31M-48 0H-31M-48 22H-31M0 31V50"/><circle class="symbol-fill-stroke motor-symbol" cx="0" cy="0" r="31"/><text class="symbol-text motor-label" x="0" y="0">${def.motorKind==='single'?'M 1~':'M 3~'}</text><path class="symbol-stroke motor-rotor" d="M-18 -18A25 25 0 0 1 18 -18"/>`;
    } else if(def.kind==='text') {
      body=`<text class="free-text-label" x="0" y="0">${escapeHTML(component.text||component.comment||'Tekst')}</text>`;
    } else if(def.kind==='junction') {
      body=`<circle class="symbol-fill-stroke" cx="0" cy="0" r="7"/><path class="symbol-stroke" d="M0 -28V-7M7 0H28M0 7V28M-28 0H-7"/>`;
    }
    const label=contactLabel(component,normalizeRotation(component.rotation),tag);
    const angle=normalizeRotation(component.rotation);
    const bodyMarkup=renderTextUpright(`${label}${body}`,angle);
    const portMarkup=layout.map((port)=>{
      const isActive=wireStart===terminalRef(component.id,port.id);
      let tx=port.x+(port.x<0?-10:10),ty=port.y+4,labelClass=port.x<0?'terminal-label left':'';
      if(contactTypes.has(component.type)&&angle===270&&def.contactMode!=='changeover'&&def.contactMode!=='selector3'){tx=port.x;ty=port.y+14;labelClass='terminal-label';}
      if((def.kind==='contact')&&(def.contactMode==='changeover'||def.contactMode==='selector3')&&angle===270){
        if(port.id==='a'){tx=port.x;ty=port.y+14;labelClass='terminal-label';}
        else if(port.id==='b'){tx=port.x;ty=port.y-10;labelClass='terminal-label left';}
        else{tx=port.x;ty=port.y+10;labelClass='terminal-label';}
      }
      const label=port.label?`<text class="${labelClass}" x="${tx}" y="${ty}">${escapeHTML(port.label)}</text>`:'';
      return`<rect class="symbol-terminal ${isActive?'wire-active':''}" data-terminal="${component.id}.${port.id}" x="${port.x-5}" y="${port.y-5}" width="10" height="10" tabindex="0" role="button" aria-label="Aansluitpunt ${escapeHTML(port.label)} van ${tag}"/>${label}`;
    }).join('');
    const outerTransform=`translate(${component.x} ${component.y}) rotate(${angle})`;
    const hitSize=def.kind==='motor'||def.kind==='source3'?140:def.kind==='multi'?140:def.kind==='text'?190:def.kind==='junction'?70:def.kind==='contact'&&!['changeover','selector3'].includes(def.contactMode)?130:125;
    const hitHeight=def.kind==='motor'||def.kind==='source3'?140:def.kind==='multi'?120:def.kind==='text'?70:def.kind==='junction'?70:def.kind==='contact'?110:120;
    const hitbox=`<rect class="component-hitbox" x="${-hitSize/2}" y="${-hitHeight/2}" width="${hitSize}" height="${hitHeight}" rx="4"/>`;
    const classes=['component',def.kind==='motor'?'motor':'',selectedComponent===component.id?'selected':'',running&&runtime.loadStates[component.id]?'sim-energized':'',running&&runtime.relayStates[component.relayGroup||component.tag]?'sim-energized':''].filter(Boolean).join(' ');
    return`<g class="${classes}" data-component-id="${escapeHTML(component.id)}" data-type="${escapeHTML(component.type)}" style="--lamp-color:${component.color||'#f6d74b'}" transform="${outerTransform}" tabindex="0" aria-label="${escapeHTML(tag)} · ${escapeHTML(def.name)}">${hitbox}${bodyMarkup}${renderTextUpright(portMarkup,angle)}</g>`;
  }
  function renderComponents() { componentLayer.innerHTML=project.components.map((c)=>renderComponent(c)).join(''); }
  function renderWires() {
    const visible=project.wires.map((wire)=>{
      const path=pathForWire(wire);const selected=selectedWire===wire.id;
      const powered=running&&wireIsPowered(wire);
      return`<g class="wire-group ${selected?'selected':''} ${powered?'sim-powered':''}" data-wire-id="${escapeHTML(wire.id)}"><path class="wire-hit" d="${path}"/><path class="wire-path" d="${path}"/></g>`;
    }).join('');
    wireLayer.innerHTML=visible;
    if(wireStart){const point=terminalPoint(wireStart);if(point)previewLayer.innerHTML=`<path class="wire-start-preview" d="M${point.x} ${point.y}L${lastPointerWorld.x} ${lastPointerWorld.y}"/>`;else previewLayer.innerHTML='';}
    else previewLayer.innerHTML='';
  }
  function wireIsPowered(wire) {
    const net=buildNetwork(runtime.relayStates,runtime.timerOutputs);
    const a=net.getPotential(wire.from),b=net.getPotential(wire.to);
    return a.size>0&&b.size>0;
  }
  function renderAll() {
    $('#projectName').value=project.name;
    $('#simApp').classList.toggle('theme-light',project.theme==='light');
    $('#diagram').classList.toggle('grid-hidden',!project.grid);
    renderLibrary();renderWires();renderComponents();renderInspector();updateCounts();updateHistoryButtons();syncPanelState();
  }
  function renderLibrary() {
    const categoryWrap=$('#categoryList');
    categoryWrap.innerHTML=categories.map((name)=>{
      const count=name==='All'?catalog.length:catalog.filter((d)=>d.category===name).length;
      return`<button class="category-button ${activeCategory===name?'active':''}" type="button" data-category="${name}" role="option" aria-selected="${activeCategory===name}" style="--category-color:${categoryColors[name]||'#aab4ad'}"><span class="category-swatch"></span><span>${name==='All'?'All':name}</span><span class="category-count">${count}</span></button>`;
    }).join('');
    const filtered=catalog.filter((d)=>(activeCategory==='All'||d.category===activeCategory)&&`${d.name} ${d.description}`.toLocaleLowerCase('nl').includes(searchTerm));
    $('#categoryTitle').textContent=activeCategory==='All'?'Alle componenten':activeCategory;
    $('#libraryCount').textContent=filtered.length;
    $('#symbolGrid').innerHTML=filtered.map((d)=>`<button class="symbol-card" type="button" data-add-type="${d.type}" title="${escapeHTML(d.name)} · ${escapeHTML(d.description)}" style="--category-color:${categoryColors[d.category]}"><span class="symbol-icon">${paletteIcon(d)}</span><span>${escapeHTML(d.name)}</span>${d.timerMode&&d.timerMode!=='impulse'?'<i class="premium-mark" title="Timercomponent">⏱</i>':''}</button>`).join('');
  }
  function paletteIcon(def) {
    if(def.kind==='source'||def.kind==='sourcePair'||def.kind==='source3')return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2V13"/><circle cx="24" cy="24" r="11"/><path d="M17 24h14M24 17v14"/><path d="M24 35v8"/></svg>`;
    if(def.kind==='contact')return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M2 26h13m18 0h13"/><circle cx="15" cy="26" r="2"/><circle cx="33" cy="26" r="2"/><path d="M15 26l14-11"/></svg>`;
    if(def.kind==='coil'||def.kind==='timer')return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2v8m0 28v8"/><rect x="10" y="10" width="28" height="28"/><path d="M16 25q3-9 6 0t6 0t6 0"/></svg>`;
    if(def.kind==='multi')return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 5v10m16-10v10m16-10v10M8 33v10m16-10v10m16-10v10M8 15l4 2m12-2 4 2m12-2 4 2M8 33l4-2m12 2 4-2m12 2 4-2"/><path d="M8 15v18m16-18v18m16-18v18"/></svg>`;
    if(def.kind==='load')return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M0 24h8m32 0h8"/><circle cx="24" cy="24" r="15"/><path d="M15 15l18 18M33 15L15 33"/></svg>`;
    if(def.kind==='motor')return`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><text x="24" y="29" text-anchor="middle" font-size="14" fill="currentColor">M</text><path d="M24 1v6m0 34v6"/></svg>`;
    if(def.kind==='text')return'<b class="palette-text-icon">Text</b>';
    return`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3v42M3 24h42"/><circle cx="24" cy="24" r="4"/></svg>`;
  }
  function renderInspector() {
    const panel=inspectorPanel,content=$('#inspectorContent');
    if(!selectedComponent||!getComponent(selectedComponent)) { panel.hidden=true;panel.classList.remove('mobile-open');workspace.classList.remove('has-inspector');return; }
    const comp=getComponent(selectedComponent),def=defOf(comp);panel.hidden=false;panel.classList.toggle('mobile-open',innerWidth<=760);workspace.classList.add('has-inspector');
    const isCoil=isCoilType(comp.type),isTimer=def.kind==='timer',hasRelay=!!def.contactRole&&['auxNO','auxNC','auxChangeover','timerNO','timerNC','contactor'].includes(def.contactRole);
    const groupField=hasRelay||isCoil?`<div class="field-group"><label for="relayGroup">Relais / groep</label><input id="relayGroup" data-field="relayGroup" value="${escapeHTML(comp.relayGroup||comp.tag)}" maxlength="40"><div class="relay-note">Contacten met dezelfde groepsnaam volgen de toestand van de spoel.</div></div>`:'';
    const timerField=isTimer?`<div class="field-row"><div class="field-group"><label for="timerDelay">Tijdvertraging (s)</label><input id="timerDelay" data-field="delay" type="number" min="0.2" max="120" step="0.2" value="${Number(comp.delay)||2}"></div><div class="field-group"><label>Functie</label><input value="${escapeHTML(def.timerMode)}" disabled></div></div>`:'';
    const switchField=['manual','overload','switchNO','switchNC','switchChangeover','selector'].includes(def.contactRole)?`<div class="field-group"><label for="manualState">Rust-/schakelstand</label><select id="manualState" data-field="manualOn"><option value="false" ${!comp.manualOn?'selected':''}>Uit / open</option><option value="true" ${comp.manualOn?'selected':''}>Aan / gesloten</option></select></div>`:'';
    const textField=def.kind==='text'?`<div class="field-group"><label for="textValue">Tekst op het schema</label><textarea id="textValue" data-field="text" maxlength="120">${escapeHTML(comp.text||'')}</textarea></div>`:'';
    const colorField=def.kind==='load'?`<div class="field-group"><label for="lampColor">Lampkleur</label><input id="lampColor" data-field="color" type="color" value="${comp.color||'#f6d74b'}"></div>`:'';
    const positionField=(def.contactRole==='selector')?`<div class="field-group"><label for="selectorPosition">Schakelstand</label><select id="selectorPosition" data-field="position"><option value="0" ${Number(comp.position)===0?'selected':''}>0 / open</option><option value="1" ${Number(comp.position)===1?'selected':''}>I / NC</option><option value="2" ${Number(comp.position)===2?'selected':''}>II / NO</option></select></div>`:'';
    const terminals=portLayout(comp).map((p)=>`<span class="terminal-chip"><i></i>${escapeHTML(p.label||p.id)}</span>`).join('');
    content.innerHTML=`<div class="inspector-summary"><span class="inspector-symbol">${escapeHTML(def.prefix.slice(0,2))}</span><div><b>${escapeHTML(def.name)}</b><small>${escapeHTML(def.category)} · ${escapeHTML(comp.tag)}</small></div></div>
      <div class="field-group"><label for="componentTag">Tag / nummer</label><input id="componentTag" data-field="tag" value="${escapeHTML(comp.tag)}" maxlength="48"></div>
      <div class="field-group"><label for="componentComment">Commentaar</label><textarea id="componentComment" data-field="comment" placeholder="Bijvoorbeeld: noodstop aan deur 1" maxlength="160">${escapeHTML(comp.comment||'')}</textarea></div>
      ${groupField}${timerField}${switchField}${positionField}${colorField}${textField}
      <div class="inspector-section-title">AANSLUITPUNTEN</div><div class="terminal-chip-list">${terminals||'<span class="empty-terminals">Geen aansluitpunten</span>'}</div>
      <div class="inspector-actions"><button type="button" data-inspector-action="rotate">↻ Draai</button><button type="button" data-inspector-action="duplicate">▣ Kopieer</button><button type="button" class="danger" data-inspector-action="delete">⌫ Verwijder</button></div>`;
    syncPanelState();
  }
  function isCoilType(type) { return ['relayCoil','contactorCoil','impulseCoil','onDelayCoil','offDelayCoil','onOffDelayCoil','flasherCoil'].includes(type); }
  function syncPanelState() {
    workspace.classList.toggle('library-closed',!libraryOpen);
    $('#libraryButton').classList.toggle('active',libraryOpen);
    $('#libraryButton').setAttribute('aria-expanded',String(libraryOpen));
    $('#mobileLibraryButton').setAttribute('aria-expanded',String(libraryOpen));
    $('#projectMenu').hidden=!menuOpen;$('#menuButton').setAttribute('aria-expanded',String(menuOpen));
    $('#moreMenu').hidden=!moreOpen;$('#moreButton').setAttribute('aria-expanded',String(moreOpen));
    $('#mobileInspectorBackdrop').hidden=!(inspectorPanel.classList.contains('mobile-open'));
    $('#diagram').setAttribute('aria-label',`${project.name}. ${running?'Simulatie actief.':'Tekenwerkblad.'}`);
  }
  function openLibrary(open) { libraryOpen=!!open;if(libraryOpen&&placingType){placingType=null;$('#simApp').classList.remove('placing');}syncPanelState(); }
  function setSelection(componentId=null,wireId=null) {
    selectedComponent=componentId;selectedWire=wireId;renderComponents();renderWires();renderInspector();syncPanelState();
  }
  function updateCounts() { const n=project.components.length,w=project.wires.length;$('#elementCount').textContent=`${n} ${n===1?'element':'elementen'}`;$('#wireCount').textContent=`${w} ${w===1?'verbinding':'verbindingen'}`;$('#menuElementCount').textContent=String(n);$('#menuProjectName').textContent=project.name;$('#emptyHint').hidden=n>0||running; }
  function fitToContent() {
    if(!project.components.length){screen.x=0;screen.y=0;screen.w=BOARD.width;screen.h=BOARD.height;setViewBox();return;}
    const boxes=project.components.map(componentBox);let left=Math.min(...boxes.map((b)=>b.left)),right=Math.max(...boxes.map((b)=>b.right)),top=Math.min(...boxes.map((b)=>b.top)),bottom=Math.max(...boxes.map((b)=>b.bottom));
    for(const wire of project.wires){const a=terminalPoint(wire.from),b=terminalPoint(wire.to);if(a&&b){left=Math.min(left,a.x,b.x);right=Math.max(right,a.x,b.x);top=Math.min(top,a.y,b.y);bottom=Math.max(bottom,a.y,b.y);}}
    const pad=100;left-=pad;right+=pad;top-=pad;bottom+=pad;let w=Math.max(350,right-left),h=Math.max(250,bottom-top);const ratio=BOARD.width/BOARD.height;if(w/h>ratio)h=w/ratio;else w=h*ratio;
    screen={x:(left+right)/2-w/2,y:(top+bottom)/2-h/2,w,h};setViewBox();
  }
  function zoom(factor,anchor=null) {
    const old={...screen};const p=anchor||{x:old.x+old.w/2,y:old.y+old.h/2};const w=clamp(old.w*factor,250,5000),h=clamp(old.h*factor,156,3125);const rx=(p.x-old.x)/old.w,ry=(p.y-old.y)/old.h;
    screen={x:p.x-rx*w,y:p.y-ry*h,w,h};setViewBox();
  }
  function deleteSelection() {
    if(selectedComponent)deleteComponent(selectedComponent);else if(selectedWire)removeSelectedWire();
  }
  function openProjectMenu(open) { menuOpen=!!open;moreOpen=false;syncPanelState(); }
  function markSaved() { markDirty();saveLocal(); }
  function downloadBlob(blob,name) { const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000); }
  function safeFilename(name) { return String(name||'schema').trim().replace(/[^a-z0-9-_]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,56)||'schema'; }
  function saveAsFile() { const blob=new Blob([JSON.stringify(project,null,2)],{type:'application/json'});downloadBlob(blob,`${safeFilename(project.name)}.sim.json`);saveLocal();notify('Projectbestand gedownload.'); }
  function exportSvg() {
    const clone=svg.cloneNode(true);clone.setAttribute('xmlns','http://www.w3.org/2000/svg');clone.setAttribute('width','1600');clone.setAttribute('height','1000');
    clone.querySelectorAll('.wire-hit,.selected-wire-handle,.wire-start-preview,.component-hitbox,.symbol-terminal').forEach((node)=>node.remove());
    clone.querySelectorAll('.component').forEach((node)=>node.classList.remove('selected','sim-energized'));
    clone.querySelectorAll('.wire-group').forEach((node)=>node.classList.remove('selected','sim-powered'));
    const style=document.createElementNS('http://www.w3.org/2000/svg','style');
    style.textContent=`.grid-background{fill:${project.grid?'url(#majorGrid)':'#101311'}}.grid-line{stroke:#242a26;stroke-width:1}.major-grid-line{stroke:#343b36;stroke-width:1.2}.wire-path{fill:none;stroke:#aab4ac;stroke-width:2.2;stroke-linecap:square;stroke-linejoin:round}.symbol-stroke{fill:none;stroke:#c6d0c8;stroke-width:2.2;stroke-linecap:square;stroke-linejoin:miter}.symbol-thin{fill:none;stroke:#9eaaa0;stroke-width:1.5}.symbol-dot{fill:#c6d0c8}.symbol-fill-stroke{fill:#121714;stroke:#c6d0c8;stroke-width:2}.symbol-text{fill:#c7d1c9;font:700 11px sans-serif;text-anchor:middle;dominant-baseline:middle}.component-tag{fill:#4bd6a4;font:800 11px sans-serif;text-anchor:middle;dominant-baseline:middle}.terminal-label{fill:#26d1a1;font:800 9px sans-serif;text-anchor:middle;dominant-baseline:middle}.component-comment{fill:#d0a954;font:600 9px sans-serif;text-anchor:middle}.free-text-label{fill:#f2d16b;font:700 19px sans-serif;text-anchor:middle;dominant-baseline:middle}.component-hitbox{display:none}`;
    clone.insertBefore(style,clone.firstChild);
    const title=document.createElementNS('http://www.w3.org/2000/svg','title');title.textContent=project.name;clone.insertBefore(title,style);
    const xml='<?xml version="1.0" encoding="UTF-8"?>\n'+new XMLSerializer().serializeToString(clone);
    downloadBlob(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}),`${safeFilename(project.name)}.svg`);notify('SVG-schema geëxporteerd.');
  }
  function createNewProject() {
    if(running)stopSimulation();
    if(project.components.length||project.wires.length){if(!confirm('Een nieuw project starten? Download je schema eerst als je het wilt bewaren.'))return;}
    checkpoint();project=emptyProject();selectedComponent=null;selectedWire=null;wireStart=null;placingType=null;$('#simApp').classList.remove('placing');screen={x:0,y:0,w:BOARD.width,h:BOARD.height};setViewBox();renderAll();saveLocal();notify('Nieuw project aangemaakt.');
  }
  function openProjectData(raw) {
    try {
      if(!raw||raw.format!=='tsmartlabs-m25-schematic'||!Array.isArray(raw.components)||!Array.isArray(raw.wires))throw new Error('Dit is geen geldig M25-projectbestand.');
      if(running)stopSimulation();
      checkpoint();project=normalizeProject(raw);selectedComponent=null;selectedWire=null;wireStart=null;placingType=null;$('#simApp').classList.remove('placing');fitToContent();renderAll();saveLocal();notify(`Project geladen: ${project.name}`);
    } catch(error) { notify(error.message||'Projectbestand kon niet worden geopend.','warning'); }
  }

  function renderAllAfterMutation() { renderWires();renderComponents();renderInspector();updateCounts();updateHistoryButtons(); }

  // Library interactions.
  $('#categoryList').addEventListener('click',(event)=>{
    const button=event.target.closest('[data-category]');if(!button)return;activeCategory=button.dataset.category;renderLibrary();
  });
  $('#symbolGrid').addEventListener('click',(event)=>{
    const button=event.target.closest('[data-add-type]');if(!button||running)return;const type=button.dataset.addType;selectedComponent=null;selectedWire=null;wireStart=null;
    if(innerWidth<=760){libraryOpen=false;placingType=type;$('#simApp').classList.add('placing');syncPanelState();}
    else{libraryOpen=true;placingType=type;$('#simApp').classList.remove('placing');syncPanelState();}
    renderComponents();renderInspector();setStatus(`Klik op het raster om ${definitions[placingType].name} te plaatsen.`);
  });
  $('#librarySearch').addEventListener('input',(event)=>{searchTerm=event.target.value.trim().toLocaleLowerCase('nl');renderLibrary();});
  $('#libraryButton').addEventListener('click',()=>openLibrary(!libraryOpen));$('#mobileLibraryButton').addEventListener('click',()=>openLibrary(!libraryOpen));$('#closeLibrary').addEventListener('click',()=>openLibrary(false));$('#emptyLibraryButton').addEventListener('click',()=>openLibrary(true));

  // Canvas and pointer-based editing.
  svg.addEventListener('pointerdown',(event)=>{
    lastPointerWorld=svgPoint(event.clientX,event.clientY);
    const terminal=event.target.closest('.symbol-terminal');
    const componentEl=event.target.closest('[data-component-id]');
    const wireEl=event.target.closest('[data-wire-id]');
    if(running) {
      if(!componentEl)return;
      const component=getComponent(componentEl.dataset.componentId);if(!component)return;
      const def=defOf(component);const role=def.contactRole;
      if(def.momentary||role==='pushNO'||role==='pushNC'||role==='pushChangeover'||role==='pushChangeover') {
        pressComponentId=component.id;runtime.pressed[component.id]=true;try{svg.setPointerCapture(event.pointerId);}catch(e){}simulateTick();
      } else if(['switchNO','switchNC','switchChangeover','selector','manual','overload'].includes(role)) {
        if(role==='selector')component.position=(Number(component.position||0)+1)%3;
        else component.manualOn=!component.manualOn;
        simulateTick();renderComponents();
      }
      event.preventDefault();return;
    }
    if(terminal||wireEl)return;
    if(componentEl) {
      const id=componentEl.dataset.componentId;setSelection(id,null);
      const comp=getComponent(id);if(!comp)return;
      if(event.button===2){event.preventDefault();return;}
      dragState={id,pointerId:event.pointerId,start:svgPoint(event.clientX,event.clientY),x:comp.x,y:comp.y,moved:false,before:JSON.stringify(project)};
      try{svg.setPointerCapture(event.pointerId);}catch(e){}
      event.preventDefault();return;
    }
    if(placingType)return;
    if(wireStart){wireStart=null;renderWires();setStatus('Draadtekenen geannuleerd.');return;}
    panState={pointerId:event.pointerId,x:event.clientX,y:event.clientY,screenX:screen.x,screenY:screen.y,moved:false};
    try{svg.setPointerCapture(event.pointerId);}catch(e){}
  });
  svg.addEventListener('pointermove',(event)=>{
    const world=svgPoint(event.clientX,event.clientY);lastPointerWorld=world;$('#cursorPosition').textContent=`x: ${Math.round(world.x)} · y: ${Math.round(world.y)}`;
    if(wireStart&&!running)renderWires();
    if(dragState&&dragState.pointerId===event.pointerId) {
      const comp=getComponent(dragState.id);if(!comp)return;const current=svgPoint(event.clientX,event.clientY);const x=snap(dragState.x+current.x-dragState.start.x),y=snap(dragState.y+current.y-dragState.start.y);
      if(x!==comp.x||y!==comp.y){if(!dragState.moved){undoStack.push(dragState.before);if(undoStack.length>80)undoStack.shift();redoStack=[];updateHistoryButtons();}comp.x=x;comp.y=y;dragState.moved=true;const g=componentLayer.querySelector(`[data-component-id="${CSS.escape(comp.id)}"]`);if(g)g.setAttribute('transform',`translate(${x} ${y}) rotate(${normalizeRotation(comp.rotation)})`);renderWires();}
      event.preventDefault();return;
    }
    if(panState&&panState.pointerId===event.pointerId) {
      const rect=svg.getBoundingClientRect();const dx=(event.clientX-panState.x)*screen.w/rect.width,dy=(event.clientY-panState.y)*screen.h/rect.height;
      if(Math.abs(dx)+Math.abs(dy)>2)panState.moved=true;screen.x=panState.screenX-dx;screen.y=panState.screenY-dy;setViewBox();event.preventDefault();
    }
  });
  function finishPointer(event) {
    if(dragState&&dragState.pointerId===event.pointerId){const comp=getComponent(dragState.id);if(dragState.moved&&comp){markDirty();saveLocal();setStatus(`${comp.tag} verplaatst.`);}dragState=null;}
    if(panState&&panState.pointerId===event.pointerId)panState=null;
    if(pressComponentId){delete runtime.pressed[pressComponentId];pressComponentId=null;if(running)simulateTick();}
  }
  svg.addEventListener('pointerup',finishPointer);svg.addEventListener('pointercancel',finishPointer);window.addEventListener('pointerup',(event)=>{if(pressComponentId){delete runtime.pressed[pressComponentId];pressComponentId=null;if(running)simulateTick();}});
  svg.addEventListener('click',(event)=>{
    if(running)return;
    const terminal=event.target.closest('.symbol-terminal');
    if(terminal) {
      const ref=terminal.dataset.terminal;
      if(!wireStart){wireStart=ref;selectedComponent=terminal.closest('[data-component-id]')?.dataset.componentId||null;selectedWire=null;renderComponents();renderWires();renderInspector();$('#wireHint').hidden=false;setStatus(`Startpunt ${portLayout(getComponent(selectedComponent)).find((p)=>terminalRef(selectedComponent,p.id)===ref)?.label||''} gekozen. Kies de tweede aansluiting.`);}
      else if(wireStart===ref){wireStart=null;renderWires();$('#wireHint').hidden=true;setStatus('Startpunt geannuleerd.');}
      else{addWire(wireStart,ref);$('#wireHint').hidden=true;}
      return;
    }
    const wire=event.target.closest('[data-wire-id]');
    if(wire){selectedWire=wire.dataset.wireId;selectedComponent=null;wireStart=null;renderWires();renderInspector();return;}
    const component=event.target.closest('[data-component-id]');
    if(component){selectedComponent=component.dataset.componentId;selectedWire=null;renderComponents();renderInspector();return;}
    if(placingType){addComponent(placingType,svgPoint(event.clientX,event.clientY));return;}
    if(wireStart){wireStart=null;renderWires();$('#wireHint').hidden=true;setStatus('Draadtekenen geannuleerd.');}
    else{selectedComponent=null;selectedWire=null;renderComponents();renderInspector();}
  });
  svg.addEventListener('dblclick',(event)=>{if(running)return;const comp=event.target.closest('[data-component-id]');if(comp){selectedComponent=comp.dataset.componentId;selectedWire=null;renderInspector();syncPanelState();}});
  svg.addEventListener('contextmenu',(event)=>{const comp=event.target.closest('[data-component-id]');if(comp&&!running){event.preventDefault();selectedComponent=comp.dataset.componentId;selectedWire=null;renderInspector();syncPanelState();}});
  svg.addEventListener('wheel',(event)=>{event.preventDefault();const anchor=svgPoint(event.clientX,event.clientY);zoom(event.deltaY<0?.9:1.1,anchor);},{passive:false});
  svg.addEventListener('dragover',(event)=>event.preventDefault());
  svg.addEventListener('drop',(event)=>{event.preventDefault();const type=event.dataTransfer?.getData('text/m25-type');if(type&&definitions[type])addComponent(type,svgPoint(event.clientX,event.clientY));});

  // Values panel changes.
  inspectorPanel.addEventListener('change',(event)=>{
    const field=event.target.dataset.field;if(!field||!selectedComponent||running)return;const component=getComponent(selectedComponent);if(!component)return;
    checkpoint();let value=event.target.value;
    if(field==='manualOn')value=value==='true';else if(field==='delay')value=clamp(Number(value)||2,.2,120);else if(field==='position')value=Number(value)||0;else if(field==='tag')value=String(value).trim().slice(0,48)||component.tag;else if(field==='comment'||field==='text')value=String(value).slice(0,160);
    component[field]=value;if(field==='tag'&&isCoilType(component.type))component.relayGroup=value;
    if(field==='tag'&&!component.relayGroup&&definitions[component.type].contactRole)component.relayGroup=value;
    markDirty();renderAllAfterMutation();saveLocal();setStatus(`${component.tag} bijgewerkt.`);
  });
  inspectorPanel.addEventListener('click',(event)=>{
    const button=event.target.closest('[data-inspector-action]');if(!button||!selectedComponent)return;const id=selectedComponent;
    if(button.dataset.inspectorAction==='rotate'){checkpoint();const component=getComponent(id);component.rotation=normalizeRotation(component.rotation+90);markDirty();renderAllAfterMutation();saveLocal();}
    else if(button.dataset.inspectorAction==='duplicate')duplicateComponent(id);
    else if(button.dataset.inspectorAction==='delete')deleteComponent(id);
  });
  $('#closeInspector').addEventListener('click',()=>{selectedComponent=null;selectedWire=null;renderInspector();renderComponents();});
  $('#mobileInspectorBackdrop').addEventListener('click',()=>{inspectorPanel.classList.remove('mobile-open');syncPanelState();});

  // Project actions and menus.
  $('#menuButton').addEventListener('click',()=>openProjectMenu(!menuOpen));
  $('#moreButton').addEventListener('click',()=>{moreOpen=!moreOpen;menuOpen=false;syncPanelState();});
  document.addEventListener('click',(event)=>{
    if(menuOpen&&!event.target.closest('#projectMenu')&&!event.target.closest('#menuButton')){menuOpen=false;syncPanelState();}
    if(moreOpen&&!event.target.closest('#moreMenu')&&!event.target.closest('#moreButton')){moreOpen=false;syncPanelState();}
  });
  $('#projectMenu').addEventListener('click',(event)=>{
    const button=event.target.closest('[data-menu-action]');if(!button)return;const action=button.dataset.menuAction;menuOpen=false;syncPanelState();
    if(action==='new')createNewProject();
    else if(action==='open')$('#openFileInput').click();
    else if(action==='save'){saveLocal();notify('Project lokaal opgeslagen.');}
    else if(action==='saveAs')saveAsFile();
    else if(action==='settings')$('#settingsDialog').showModal();
    else if(action==='help')$('#helpDialog').showModal();
    else if(action==='workspace'){openLibrary(innerWidth>760);selectedComponent=null;renderInspector();}
  });
  $('#moreMenu').addEventListener('click',(event)=>{
    const button=event.target.closest('[data-more-action]');if(!button)return;const action=button.dataset.moreAction;moreOpen=false;syncPanelState();
    if(action==='duplicate')duplicateComponent(selectedComponent);
    else if(action==='delete')deleteSelection();
    else if(action==='rotate'&&selectedComponent){checkpoint();const c=getComponent(selectedComponent);c.rotation=normalizeRotation(c.rotation+90);markDirty();renderAllAfterMutation();saveLocal();}
    else if(action==='exportSvg')exportSvg();
    else if(action==='print')window.print();
    else if(action==='clear')createNewProject();
  });
  $('#playButton').addEventListener('click',()=>running?stopSimulation():startSimulation());
  $('#undoButton').addEventListener('click',undo);$('#redoButton').addEventListener('click',redo);
  $('#fitButton').addEventListener('click',fitToContent);$('#zoomIn').addEventListener('click',()=>zoom(.82));$('#zoomOut').addEventListener('click',()=>zoom(1.22));
  $('#projectName').addEventListener('change',(event)=>{const value=event.target.value.trim().slice(0,60)||'Nieuw schema';if(value!==project.name){checkpoint();project.name=value;markDirty();updateCounts();saveLocal();}});
  $('#openFileInput').addEventListener('change',(event)=>{const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{openProjectData(JSON.parse(String(reader.result)));}catch(error){notify('Projectbestand kon niet worden gelezen.','warning');}};reader.readAsText(file);event.target.value='';});
  $('#gridToggle').addEventListener('change',(event)=>{checkpoint();project.grid=event.target.checked;markDirty();renderAll();saveLocal();});
  $('#snapToggle').addEventListener('change',(event)=>{checkpoint();project.snap=event.target.checked;snapToGrid=project.snap;markDirty();saveLocal();});
  $('#darkToggle').addEventListener('change',(event)=>{project.theme=event.target.checked?'dark':'light';$('#simApp').classList.toggle('theme-light',project.theme==='light');saveLocal();});
  $('#cancelWire').addEventListener('click',()=>{wireStart=null;$('#wireHint').hidden=true;renderWires();setStatus('Draadtekenen geannuleerd.');});
  document.addEventListener('keydown',(event)=>{
    if(event.key==='Escape'){if(wireStart){wireStart=null;$('#wireHint').hidden=true;renderWires();}placingType=null;$('#simApp').classList.remove('placing');menuOpen=false;moreOpen=false;syncPanelState();return;}
    if(event.target.matches('input,textarea,select,[contenteditable="true"]'))return;
    const meta=event.ctrlKey||event.metaKey;
    if(meta&&event.key.toLowerCase()==='z'){event.preventDefault();event.shiftKey?redo():undo();return;}
    if(meta&&event.key.toLowerCase()==='y'){event.preventDefault();redo();return;}
    if(meta&&event.key.toLowerCase()==='s'){event.preventDefault();running?null:(event.shiftKey?saveAsFile():(saveLocal(),notify('Project lokaal opgeslagen.')));return;}
    if(meta&&event.key.toLowerCase()==='o'){event.preventDefault();$('#openFileInput').click();return;}
    if(meta&&event.key.toLowerCase()==='d'){event.preventDefault();duplicateComponent(selectedComponent);return;}
    if(event.key==='Delete'||event.key==='Backspace'){deleteSelection();return;}
    if(event.key.toLowerCase()==='r'&&selectedComponent&&!running){checkpoint();const c=getComponent(selectedComponent);c.rotation=normalizeRotation(c.rotation+90);markDirty();renderAllAfterMutation();saveLocal();}
  });

  // Keep the current project available locally while the user leaves or reloads the simulator.
  window.addEventListener('beforeunload',()=>{if(dirty)saveLocal();});
  window.addEventListener('resize',()=>{inspectorPanel.classList.toggle('mobile-open',!!selectedComponent&&innerWidth<=760);syncPanelState();});

  // Add a small native drag affordance; the canvas click flow also works on touchscreens.
  $('#symbolGrid').addEventListener('dragstart',(event)=>{const button=event.target.closest('[data-add-type]');if(!button)return;event.dataTransfer.setData('text/m25-type',button.dataset.addType);event.dataTransfer.effectAllowed='copy';});
  $$('#symbolGrid .symbol-card').forEach((button)=>button.setAttribute('draggable','true'));
  new MutationObserver(()=>$$('#symbolGrid .symbol-card').forEach((button)=>button.setAttribute('draggable','true'))).observe($('#symbolGrid'),{childList:true});

  // The simulator uses its own original UI, while following the familiar library → grid → play workflow.
  snapToGrid=project.snap!==false;
  gridVisible=project.grid!==false;
  $('#gridToggle').checked=gridVisible;$('#snapToggle').checked=snapToGrid;$('#darkToggle').checked=project.theme!=='light';
  $('#simulationStatus').textContent='TEKENMODUS';
  renderAll();setViewBox();saveLocal();
})();
