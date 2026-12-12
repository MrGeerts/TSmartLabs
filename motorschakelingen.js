/* TSmartLabs M16 — Motorschakelingen · schone zelf-getekende SVG-simulatie (Module 5-patroon) met puls + reset */
'use strict';
(()=>{
const titles=[
 'Componenten herkennen',
 'Elektrische schema’s begrijpen',
 'Motorschakelingen analyseren',
 'Motorschakelingen opbouwen',
 'Elektromotoren aansluiten',
 'Motoren beveiligen',
 'Schakelingen controleren en testen',
 'Storingen opsporen en oplossen'
];
const N=titles.length,$=s=>document.querySelector(s);
const KEY='tsm-motorschakelingen-progress-v3',MAIN='tsm-voltlab-v2-modules';
let done={};try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))done=saved}catch(e){}
let page=0;
const panel=s=>`<section class="panel">${s}</section>`;
const intro=(h,p,label)=>panel(`<div class="chapter-line"><span>LEERDOEL ${String(page+1).padStart(2,'0')} / ${N}</span><span class="label">${label||'MOTORSCHAKELINGEN'}</span></div><h2>${h}</h2><p class="lead">${p}</p>`);
const finish=()=>`<label class="finish"><input type="checkbox" id="finishChapter" ${done[page]?'checked':''}> <span>Ik heb dit onderdeel doorgenomen</span></label>`;
const note=(h,s)=>`<div class="notice"><strong>${h}</strong>${s}</div>`;
const warn=(h,s)=>`<div class="warning"><strong>${h}</strong>${s}</div>`;
const steps=a=>`<div class="steps-source">${a.map((s,i)=>`<div><b>${String(i+1).padStart(2,'0')} / ${s[0]}</b><p>${s[1]}</p></div>`).join('')}</div>`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ===================== EPLAN-SCHEMAS (nieuwe PDF's, origineel JPEG) ===================== */
const SCHEMAS=[
 { n:1, title:'Schema 1 · Motor in STER',
   img:'assets/eplan-new/s1.jpg', w:2105, h:1489,
   blurb:'Start-stop met zelfhouding en een motor die in ster is aangesloten. Volg in het plan de stuurkring van S0/S1/S2 naar de spoel K1; K1 schakelt vervolgens de drie fasen naar M1. In ster zijn W2, U2 en V2 samengebracht. De motorspanning per wikkeling hangt af van het typeplaatje en de netspanning.',
   power:['L1 · L2 · L3 → Q1 → drie hoofdcontacten K1','M1: U1 · V1 · W1; sterpunt W2 · U2 · V2','PE is verbonden met de motorbehuizing'],
   ctrl:['F1 beveiliging van de stuurkring','S0 noodstop · S1 stop (NC in rust)','S2 start (NO in rust)','K1-spoel A1–A2 en hulpcontact voor zelfhouding'] },
 { n:2, title:'Schema 2 · Motor in DRIEHOEK',
   img:'assets/eplan-new/s2.jpg', w:2105, h:1489,
   blurb:'Start-stop met zelfhouding en een motor die in driehoek is aangesloten. De stuurkring werkt volgens hetzelfde principe als schema 1; de verbindingen in de vermogenskring zijn anders. Of driehoek bij het net past, bepaal je aan de hand van het motorplaatje.',
   power:['L1 · L2 · L3 → Q1 → drie hoofdcontacten K1','M1: zes wikkelingseinden en de getekende Δ-verbinding','PE is verbonden met de motorbehuizing'],
   ctrl:['F1 beveiliging van de stuurkring','S0 noodstop · S1 stop (NC in rust)','S2 start (NO in rust)','K1-spoel A1–A2 en hulpcontact voor zelfhouding'] },
 { n:3, title:'Schema 3 · Lampen in STER-DRIEHOEK',
   img:'assets/eplan-new/s3.jpg', w:2105, h:1489,
   blurb:'Een ster-driehoeksturing met lampen als zichtbare demonstratielast. K1 schakelt de lijn; K2 verzorgt de tijdsturing; K3 en K4 schakelen de ster- en driehoekverbinding. De lampopstelling maakt de overgang zichtbaar, maar vervangt geen motorproef of motortypeplaatje.',
   power:['Q1 en K1 in de voedingsweg','K3 vormt de sterverbinding; K4 vormt de Δ-verbinding','E1 · E2 · E3 zijn de demonstratielast'],
   ctrl:['S0 noodstop · S1 stop · S2 start','K1 houdt de start over met een hulpcontact','K2-timercontacten: volg de nummers in dit EPLAN-blad','K3 en K4 zijn onderling vergrendeld'] },
 { n:4, title:'Schema 4 · Motor in STER-DRIEHOEK',
   img:'assets/eplan-new/s4.jpg', w:2105, h:1489,
   blurb:'Automatische ster-driehoeksturing voor een driefasige motor. K1 is de lijncontactor, K2 de tijdsturing, K3 schakelt ster en K4 driehoek. Bij een geschikte motor/netcombinatie start de motor in ster en gaat hij na de ingestelde overgang naar driehoek. Controleer altijd de typeplaat en de volledige schakeling.',
   power:['L1 · L2 · L3 → Q1 → K1 en de ster-/Δ-contactoren','M1 heeft zes bereikbare wikkelingseinden nodig voor ster-driehoek','PE is verbonden met de motorbehuizing'],
   ctrl:['S0 noodstop · S1 stop · S2 start','K1-hulpcontact zorgt voor zelfhouding','K2-timercontacten: de klemnummers staan in het plan','K3 en K4 zijn onderling vergrendeld'] },
 { n:5, title:'Schema 5 · STER-DRIEHOEK LINKS-RECHTS',
   img:'assets/eplan-new/s5.jpg', w:2105, h:1489,
   blurb:'Een ster-driehoeksturing met twee draairichtingen. K1 en K5 kiezen de fasevolgorde; twee fasen worden omgewisseld om de draairichting te veranderen. K3/K4 verzorgen de ster-/driehoekverbinding. De elektrische vergrendeling voorkomt dat tegengestelde contactoren tegelijk aantrekken.',
   power:['Q1 en de contactoren K1 (richting) en K5 (omgekeerde richting)','K3 = ster; K4 = driehoek; M1 = motor','PE blijft rechtstreeks met de motorbehuizing verbonden'],
   ctrl:['S0 noodstop · S1 stop · S2 rechts · S3 links','K1- en K5-hulpcontacten vormen de zelfhouding','NC-hulpcontacten van K1/K5 vormen de richtingsvergrendeling','K2-timercontacten: volg de nummers in dit EPLAN-blad'] }
];

/* ===================== SCHONE ZELF-GETEKENDE SVG (exacte vormgeving van het aangeleverde Module 5-plan) ===================== */
const VB='0 0 780 580';
const P=true; /* voeding altijd aan */
/* Kleuren — exact zoals start-stop.js: flow=stroom vloeit (geanimeerd), live=spanning, ret/rflow=terugstroom, dead=geen spanning */
const cls=(live,flow)=>!P?'dead':flow?'flow':live?'live':'dead';
const rc=flow=>!P?'dead':flow?'rflow':'ret';
/* Stroomweg met geanimeerde golvende spark (zelfde als het aangeleverde plan) */
const seg=(d,c)=>`<path class="pw ${c}" d="${d}"/>${c==='flow'||c==='rflow'?`<path class="spark" d="${d}"/>`:''}`;
const dot=(x,y,c)=>`<circle class="pdot ${c}" cx="${x}" cy="${y}" r="5"/>`;
const num=(x,y,t)=>`<text class="pnum" x="${x}" y="${y}">${t}</text>`;
const lab=(x,y,t)=>`<text class="plab" x="${x}" y="${y}">${t}</text>`;
/* NO-contact (maakcontact) — schuin blad, nummers t1 (boven) / t2 (onder), label links */
function no(x,cy,closed,live,flow,t1,t2,name){
  const c=cls(live,flow),bc=closed?c:(!P?'dead':live?'live':'dead');
  return `<g class="pcontact"><path class="pw ${bc} blade" d="${closed?`M${x} ${cy+15}L${x-2} ${cy-16}`:`M${x} ${cy+15}L${x-15} ${cy-13}`}"/>${num(x+6,cy-20,t1)}${num(x+6,cy+30,t2)}${lab(x-44,cy+9,name)}</g>`;
}
/* NC-contact (verbreekcontact) — schuin blad, nummers 11 (boven) / 12 (onder), label links */
function nc(x,cy,closed,live,flow,name,t1='11',t2='12'){
  const c=cls(live,flow),bc=closed?c:(!P?'dead':live?'live':'dead');
  return `<g class="pcontact"><path class="pw ${!P?'dead':live?(flow?'flow':'live'):'dead'}" d="M${x} ${cy-15}V${cy-10}H${x+9}"/><path class="pw ${bc} blade" d="${closed?`M${x} ${cy+15}L${x+10} ${cy-14}`:`M${x} ${cy+15}L${x-13} ${cy-13}`}"/>${t1?num(x+8,cy-20,t1):''}${t2?num(x+8,cy+30,t2):''}${lab(x-44,cy+9,name)}</g>`;
}
/* Spoel — horizontale box, A1 boven / A2 onder, label links, "aangetrokken" rechts bij bekrachtiging */
function coil(x,cy,on,label){
  return `<g class="pcoil${on?' on':''}"><rect x="${x-22}" y="${cy-11}" width="44" height="22" rx="2"/>${num(x+30,cy-10,'A1')}${num(x+30,cy+34,'A2')}${lab(x-34,cy+5,label)}${on?`<text class="ptag" x="${x+48}" y="${cy+5}">aangetrokken</text>`:''}</g>`;
}
/* Lamp — cirkel met kruisdraad, halo bij branden, x1/x2 nummers, label links */
function lamp(cx,cy,on,label,t1,t2){
  return `<g class="plamp${on?' on':''}">${on?'<circle class="halo" cx="${cx}" cy="${cy}" r="20"/>':''}<circle cx="${cx}" cy="${cy}" r="11"/><path class="sym" d="M${cx-8} ${cy-8}l16 16M${cx+8} ${cy-8}l-16 16"/>${num(cx+5,cy-18,t1||'x1')}${num(cx+5,cy+30,t2||'x2')}${lab(cx-42,cy+5,label)}</g>`;
}
/* Motor — cirkel met M, label onder */
function motor(cx,cy,on,label){
  return `<g class="pmotor${on?' on':''}"><circle class="pmotor-c" cx="${cx}" cy="${cy}" r="22"/><text class="plab" x="${cx}" y="${cy+6}" text-anchor="middle">M</text>${label?`<text class="pnum" x="${cx}" y="${cy+40}" text-anchor="middle">${label}</text>`:''}</g>`;
}
/* Motorbeveiliging Q1 — box met terminalnummers */
function q1(x,yt,yb,label){
  return `<g class="pmcb"><rect x="${x-12}" y="${yt}" width="24" height="${yb-yt}" rx="2" fill="#fff" stroke="#1f3fe0" stroke-width="2.2"/>${num(x+15,yt+13,'1')}${num(x+15,yb-3,'2')}${lab(x-42,(yt+yb)/2+4,label)}</g>`;
}
/* Automaat F1 — box met terminalnummers */
function f1(x,yt,yb,label){
  return `<g class="pmcb"><rect x="${x-10}" y="${yt}" width="20" height="${yb-yt}" rx="2" fill="#fff" stroke="#1f3fe0" stroke-width="2.2"/>${num(x+13,yt+12,'1')}${num(x+13,yb-3,'2')}${lab(x-38,(yt+yb)/2+4,label)}</g>`;
}
/* Tijdrelais K2 — box met timerweergave */
function timer(cx,cy,txt){
  return `<g class="pmcb"><rect x="${cx-26}" y="${cy-14}" width="52" height="28" rx="3" fill="#fff" stroke="#1f3fe0" stroke-width="2.2"/>${lab(cx,cy-3,'K2')}${num(cx,cy+11,txt)}</g>`;
}
/* L1/L2/L3-bus met arrows — dezelfde vormgeving als het aangeleverde plan */
function bus(x1,x2,y,c1,c2,c3){
  return `<g class="bus">${seg(`M${x1} ${y}H${x2}`,c1)}${seg(`M${x1} ${y+48}H${x2}`,c2)}${seg(`M${x1} ${y+96}H${x2}`,c3)}${['L1','L2','L3'].map((t,i)=>`<path class="busarrow ${[c1,c2,c3][i]}" d="M${x1-2} ${y+i*48}l14 6l-14 6z"/>${lab(x1+18,y+i*48+6,t)}`).join('')}</g>`;
}

/* ---- Sturingskring start-stop met zelfhouding (s1/s2/s3/s4) — Module 5-lay-out ---- */
function ctrlStartStop(st, feedX, feedY){
  const vA=P&&!st.nood&&!st.s1;
  const s2c=st.s2||st.k1;
  const vB=vA&&s2c;
  const iCoil=vB;
  const iS2=vA&&st.s2;
  const iHold=vA&&st.k1;
  let s='';
  /* invoerrail +U */
  s+=seg(`M${feedX-50} ${feedY}H${feedX+180}`,'live');
  s+=lab(feedX-56,feedY+5,'+U');
  /* F1 automaat */
  const fy1=feedY+24;
  s+=seg(`M${feedX} ${feedY}V${fy1}`,cls(P,iCoil));
  s+=f1(feedX,fy1,fy1+24,'F1');
  /* S0 NC (noodstop) */
  const cy0=fy1+60;
  s+=seg(`M${feedX} ${fy1+24}V${cy0-15}`,cls(P&&!st.nood,iCoil));
  s+=nc(feedX,cy0,!st.nood,P&&!st.nood,iCoil,'S0');
  /* S1 NC (stop) */
  const cy1=cy0+50;
  s+=seg(`M${feedX} ${cy0+15}V${cy1-15}`,cls(P&&!st.nood&&!st.s1,iCoil));
  s+=nc(feedX,cy1,!st.s1,P&&!st.nood&&!st.s1,iCoil,'S1');
  /* node A */
  const yA=cy1+35;
  s+=seg(`M${feedX} ${cy1+15}V${yA}`,cls(vA,iCoil));
  s+=dot(feedX,yA,cls(vA,iCoil));
  /* S2 NO (links) + K1-zelfhouding NO (rechts) parallel */
  const x2=feedX, xh=feedX+70;
  const cyp=yA+40;
  s+=seg(`M${feedX} ${yA}V${cyp-16}`,cls(vA,iS2||iHold));
  s+=no(x2,cyp,st.s2,vA,iS2,'13','14','S2');
  s+=seg(`M${feedX} ${yA}H${xh}`,cls(vA,iS2||iHold));
  s+=seg(`M${xh} ${yA}V${cyp-16}`,cls(vA,iHold));
  s+=no(xh,cyp,st.k1,vA,iHold,'13','14','K1');
  /* node B brug */
  const yB=cyp+30;
  s+=seg(`M${x2} ${cyp+15}V${yB}`,cls(vB,iCoil));
  s+=seg(`M${xh} ${cyp+15}V${yB}`,cls(vB,iHold));
  s+=seg(`M${x2} ${yB}H${xh}`,cls(vB,iCoil));
  s+=dot(x2,yB,cls(vB,iCoil));s+=dot(xh,yB,cls(vB,iCoil));
  /* spoel K1 (horizontale box, Module 5-stijl) */
  const scx=(x2+xh)/2, scy=yB+35;
  s+=seg(`M${scx} ${yB}V${scy-11}`,cls(vB,iCoil));
  s+=coil(scx,scy,st.k1,'K1');
  /* terugstroom naar N */
  const yN=scy+30;
  s+=seg(`M${scx} ${scy+11}V${yN}`,rc(iCoil));
  s+=seg(`M${scx-60} ${yN}H${scx+60}`,rc(iCoil));
  s+=lab(scx-66,yN+5,'N');
  return {s, coilBottom:scy+11, coilX:scx, nodeA:yA, coilCY:scy};
}

/* ---- Vermogenskring start-stop (s1 ster / s2 driehoek) ---- */
function powerStartStop(st, modus){
  const run=st.k1;
  let s='';
  const xs=[430,500,570];
  /* bus L1/L2/L3 */
  s+=bus(380,720,30, cls(P,run), cls(P,run), cls(P,run));
  xs.forEach((x,i)=>{
    s+=seg(`M${x} 78V100`,cls(P,run));
    s+=q1(x,100,124,'Q1');
    s+=seg(`M${x} 124V148`,cls(P,run));
    s+=no(x,170,run,P,run,'1','2','K1');
    s+=seg(`M${x} 185V330`,cls(P,run));
  });
  /* motor */
  const mcx=500,mcy=365, by=400;
  xs.forEach((x)=>{ s+=seg(`M${x} 330V${mcy-22}`,cls(P,run)); });
  s+=motor(mcx,mcy,run,'M1');
  s+=num(430,mcy-30,'U1');s+=num(500,mcy-30,'V1');s+=num(570,mcy-30,'W1');
  if(modus==='ster'){
    const cx=500,cy=445;
    s+=seg(`M430 ${by}V${cy}`,cls(P,run));
    s+=seg(`M500 ${by}V${cy}`,cls(P,run));
    s+=seg(`M570 ${by}V${cy}`,cls(P,run));
    s+=seg(`M430 ${cy}H570`,cls(P,run));
    s+=dot(cx,cy,cls(P,run));
    s+=num(430,by+16,'W2');s+=num(500,by+16,'U2');s+=num(570,by+16,'V2');
    s+=lab(500,472,'STER · klemverbinding');
  }else{
    s+=seg(`M430 ${by}H570`,cls(P,run));
    s+=seg(`M430 ${mcy-22}L570 ${by}`,cls(P,run));
    s+=seg(`M500 ${mcy-22}L430 ${by}`,cls(P,run));
    s+=seg(`M570 ${mcy-22}L500 ${by}`,cls(P,run));
    s+=num(430,by+16,'W2');s+=num(500,by+16,'U2');s+=num(570,by+16,'V2');
    s+=lab(500,472,'DRIEHOEK · klemverbinding');
  }
  return s;
}

/* ---- Vermogenskring ster-driehoek (s3 lampen / s4 motor) ---- */
function powerYD(st, isLamp){
  const run=st.k1;
  let s='';
  const xs=[430,500,570];
  s+=bus(380,720,30, cls(P,run), cls(P,run), cls(P,run));
  xs.forEach((x)=>{
    s+=seg(`M${x} 78V100`,cls(P,run));
    s+=q1(x,100,124,'Q1');
    s+=seg(`M${x} 124V148`,cls(P,run));
    s+=no(x,170,run,P,run,'1','2','K1');
    s+=seg(`M${x} 185V310`,cls(P,run));
  });
  const mcx=500,mcy=350, by=385;
  xs.forEach((x)=>{ s+=seg(`M${x} 310V${mcy-22}`,cls(P,run)); });
  if(isLamp){
    [430,500,570].forEach((x,i)=>{ s+=lamp(x,mcy,run&&(st.k3||st.k4),['E1','E2','E3'][i],'U','V'); });
  }else{
    s+=motor(mcx,mcy,run&&(st.k3||st.k4),'M1');
  }
  s+=num(430,mcy-30,'U1');s+=num(500,mcy-30,'V1');s+=num(570,mcy-30,'W1');
  if(st.k3){
    const cx=500,cy=430;
    s+=seg(`M430 ${by}V${cy}`,cls(P,run));
    s+=seg(`M500 ${by}V${cy}`,cls(P,run));
    s+=seg(`M570 ${by}V${cy}`,cls(P,run));
    s+=seg(`M430 ${cy}H570`,cls(P,run));
    s+=dot(cx,cy,cls(P,run));
    s+=num(430,by+16,'W2');s+=num(500,by+16,'U2');s+=num(570,by+16,'V2');
    s+=lab(500,457,'STER · startstand');
  }else if(st.k4){
    s+=seg(`M430 ${by}H570`,cls(P,run));
    s+=seg(`M430 ${mcy-22}L570 ${by}`,cls(P,run));
    s+=seg(`M500 ${mcy-22}L430 ${by}`,cls(P,run));
    s+=seg(`M570 ${mcy-22}L500 ${by}`,cls(P,run));
    s+=num(430,by+16,'W2');s+=num(500,by+16,'U2');s+=num(570,by+16,'V2');
    s+=lab(500,457,'DRIEHOEK · bedrijfsstand');
  }else{
    s+=num(430,by+16,'W2');s+=num(500,by+16,'U2');s+=num(570,by+16,'V2');
  }
  return s;
}

/* ---- Vermogenskring links/rechts (s5) ---- */
function powerLinksRechts(st){
  const run=st.k1||st.k5;
  let s='';
  const xs=[430,500,570];
  s+=bus(380,720,30, cls(P,run), cls(P,run), cls(P,run));
  xs.forEach((x)=>{
    s+=seg(`M${x} 78V100`,cls(P,run));
    s+=q1(x,100,124,'Q1');
    /* K1 rechts */
    s+=seg(`M${x} 124V148`,cls(P,st.k1));
    s+=no(x,170,st.k1,P,st.k1,'1','2','K1');
    /* K5 links */
    s+=seg(`M${x} 124V238`,cls(P,st.k5));
    s+=no(x,260,st.k5,P,st.k5,'1','2','K5');
  });
  const mcx=500,mcy=385, by=420;
  /* K1 rechts → motor U1/V1/W1 (L1-L2-L3) */
  xs.forEach((x)=>{ s+=seg(`M${x} 185V${mcy-22}`,cls(P,st.k1)); });
  /* K5 links → motor (twee fasen gewisseld: L1→W1, L2→V1, L3→U1) */
  s+=seg(`M430 275V310`,cls(P,st.k5));
  s+=seg(`M500 275V310`,cls(P,st.k5));
  s+=seg(`M570 275V310`,cls(P,st.k5));
  s+=seg(`M430 310H570`,cls(P,st.k5));
  s+=dot(500,310,cls(P,st.k5));
  s+=seg(`M570 310V${mcy-22}`,cls(P,st.k5));
  s+=seg(`M500 310V${mcy-22}`,cls(P,st.k5));
  s+=seg(`M430 310V${mcy-22}`,cls(P,st.k5));
  s+=motor(mcx,mcy,run&&(st.k3||st.k4),'M1');
  s+=num(430,mcy-30,'U1');s+=num(500,mcy-30,'V1');s+=num(570,mcy-30,'W1');
  if(st.k3){
    const cx=500,cy=460;
    s+=seg(`M430 ${by}V${cy}`,cls(P,run));
    s+=seg(`M500 ${by}V${cy}`,cls(P,run));
    s+=seg(`M570 ${by}V${cy}`,cls(P,run));
    s+=seg(`M430 ${cy}H570`,cls(P,run));
    s+=dot(cx,cy,cls(P,run));
    s+=lab(500,487,'STER · startstand');
  }else if(st.k4){
    s+=seg(`M430 ${by}H570`,cls(P,run));
    s+=seg(`M430 ${mcy-22}L570 ${by}`,cls(P,run));
    s+=seg(`M500 ${mcy-22}L430 ${by}`,cls(P,run));
    s+=seg(`M570 ${mcy-22}L500 ${by}`,cls(P,run));
    s+=lab(500,487,'DRIEHOEK · bedrijfsstand');
  }
  s+=lab(500,335, st.k1?'→ RECHTS (L1-L2-L3)':st.k5?'→ LINKS (L3-L2-L1)':'');
  return s;
}

/* ===================== STAAT-MACHINES & SPECS PER SCHEMA ===================== */
function specStartStop(cfg){
  function fresh(){return {nood:false,s1:false,s2:false,k1:false}}
  function step(st){
    const on=!st.nood&&!st.s1;
    st.k1=on&&(st.s2||st.k1);
  }
  function cmd(st,k){if(k==='reset'){st.nood=false;st.s1=false;st.s2=false;st.k1=false}}
  function draw(st){
    const c=ctrlStartStop(st,130,46);
    return c.s+powerStartStop(st,cfg.modus);
  }
  function status(st){
    step(st);
    const run=st.k1;
    return [[st.nood?'warn':'','S0: '+(st.nood?'ingedrukt':'vrij')],
      [st.s1?'warn':'','S1: '+(st.s1?'ingedrukt':'vrij')],
      [st.s2?'on':'','S2: '+(st.s2?'ingedrukt':'vrij')],
      [run?'on':'','K1: '+(run?'bekracht':'af')],
      [run?'clock':'','Motor: '+(run?(cfg.modus==='ster'?'draait in STER':'draait in DRIEHOEK'):'gestopt')]];
  }
  function pathText(st){
    step(st);
    if(st.nood)return 'Noodstop S0 ingedrukt — S0 11-12 (NC) opent, stuurkring uit, K1 valt af, motor gestopt.';
    if(st.s1)return 'Stop S1 ingedrukt — S1 11-12 (NC) opent de stuurkring, K1 valt af, motor gestopt.';
    if(st.k1)return cfg.modus==='ster'
      ? 'K1 blijft via de zelfhouding bekrachtigd; de drie hoofdcontacten sluiten. M1 draait met de getekende sterverbinding. De toelaatbare netspanning lees je van het typeplaatje.'
      : 'K1 blijft via de zelfhouding bekrachtigd; de drie hoofdcontacten sluiten. M1 draait met de getekende driehoekverbinding. De toelaatbare netspanning lees je van het typeplaatje.';
    if(st.s2)return 'Start S2 ingedrukt — S2 13-14 (NO) sluit, stroom loopt door spoel K1 A1-A2, K1 begint te trekken.';
    return 'Ruststand — alle contacten open, K1 af, motor gestopt. Druk op Start S2 om te starten.';
  }
  const actions=[
    {id:'start',label:'Start S2',cls:'st-start'},
    {id:'stop',label:'Stop S1',cls:'st-stop'},
    {id:'noodstop',label:'Noodstop S0',cls:'st-stop'},
    {id:'reset',label:'Alles uit',cls:'ms-ghost'}
  ];
  const map={start:'s2',stop:'s1',noodstop:'nood',reset:'reset'};
  return {fresh,step,cmd,draw,status,pathText,actions,map,
    title:cfg.title,kicker:cfg.kicker,
    end:'Je hebt het start-stopschema doorlopen. De contacten S0, S1, S2 en K1 sluiten en openen precies zoals in het EPLAN-schema, met zelfhouding via K1 13-14.'};
}

function specYD(cfg){
  function fresh(){return {nood:false,s1:false,s2:false,k1:false,k3:false,k4:false,t:0,delay:cfg.delay||4}}
  function step(st){
    const on=!st.nood&&!st.s1;
    st.k1=on&&(st.s2||st.k1);
    const run=st.k1;
    if(!run){st.k3=false;st.k4=false;st.t=0;return}
    if(st.s2)st.t=0;
    if(st.t>=st.delay){st.k3=false;st.k4=true}
    else{st.k3=true;st.k4=false}
  }
  function tick(st,dt){
    if(st.k1&&st.k3&&!st.nood&&!st.s1){st.t=Math.min(st.t+dt,st.delay);return true}
    return false;
  }
  function cmd(st,k){
    if(k==='reset'){st.nood=false;st.s1=false;st.s2=false;st.k1=false;st.k3=false;st.k4=false;st.t=0}
    if(k==='fast')st.delay=1;
    if(k==='slow')st.delay=4;
  }
  function draw(st){
    const c=ctrlStartStop(st,130,46);
    let s=c.s;
    /* K1 aux → K2 timer → K3/K4 */
    const k1on=st.k1;
    const vA=!st.nood&&!st.s1;
    const tx=300;
    /* voeding naar K2-timertak van node A */
    s+=seg(`M${c.coilX} ${c.nodeA}H${tx}`,cls(vA&&k1on,k1on));
    s+=dot(tx,c.nodeA,cls(vA&&k1on,k1on));
    /* K2 timer coil (horizontale box) */
    const tk=c.nodeA+30;
    s+=seg(`M${tx} ${c.nodeA}V${tk-11}`,cls(k1on,k1on));
    s+=coil(tx,tk,k1on,'K2');
    s+=timer(tx,tk+40, st.k3?('t = '+st.t.toFixed(1).replace('.',',')+' / '+st.delay+' s'):'Δt = '+st.delay+' s');
    /* K2 tijdcontact voor de sterfase: klemnummers verschillen per relais en schema. */
    const k3c=!st.k4;
    const cy3=tk+80;
    s+=seg(`M${tx} ${tk+11}V${cy3-15}`,cls(k1on,k1on&&k3c));
    s+=nc(tx,cy3,k3c,k1on,k1on&&k3c,'K2 · NC','','');
    const ck3=cy3+45;
    s+=seg(`M${tx} ${cy3+15}V${ck3-11}`,cls(k1on&&k3c,k1on&&k3c));
    s+=coil(tx,ck3,st.k3,'K3');
    /* K2 tijdcontact voor de driehoekfase; klemnummers verschillen per relais. */
    const k4c=st.k4;
    const tx2=tx+95;
    s+=seg(`M${tx} ${tk+11}H${tx2}`,cls(k1on,k1on&&k4c));
    s+=seg(`M${tx2} ${tk+11}V${cy3-15}`,cls(k1on,k1on&&k4c));
    s+=no(tx2,cy3,k4c,k1on,k1on&&k4c,'','','K2 · NO');
    const ck4=cy3+45;
    s+=seg(`M${tx2} ${cy3+15}V${ck4-11}`,cls(k1on&&k4c,k1on&&k4c));
    s+=coil(tx2,ck4,st.k4,'K4');
    /* terugstroom naar N */
    const yN=ck4+30;
    s+=seg(`M${tx} ${ck3+11}V${yN}`,rc(st.k3));
    s+=seg(`M${tx2} ${ck4+11}V${yN}`,rc(st.k4));
    s+=seg(`M${tx-40} ${yN}H${tx2+40}`,rc(st.k3||st.k4));
    s+=lab(tx-46,yN+5,'N');
    s+=powerYD(st,cfg.isLamp);
    return s;
  }
  function status(st){
    step(st);
    const waar=st.k4?'DRIEHOEK':st.k3?'STER':'uit';
    return [[st.nood?'warn':'','S0: '+(st.nood?'ingedrukt':'vrij')],
      [st.k1?'on':'','K1 lijn: '+(st.k1?'gesloten':'open')],
      [st.k3?'on':'','K3 ster: '+(st.k3?'gesloten':'open')],
      [st.k4?'on':'','K4 driehoek: '+(st.k4?'gesloten':'open')],
      [st.k1&&st.k3?'clock':(st.k1?'on':''),'Schakeling: '+waar],
      [st.k3?'clock':'','Timer: '+(st.k3?('overgang na '+(st.delay-st.t).toFixed(1).replace('.',',')+' s'):'—')]];
  }
  function pathText(st){
    step(st);
    if(st.nood)return 'Noodstop S0 ingedrukt — stuurkring uit, K1, K2, K3, K4 vallen af, alles stopt.';
    if(st.s1)return 'Stop S1 ingedrukt — stuurkring geopend, K1 valt af, K3/K4 vallen af, alles stopt.';
    if(st.k4)return 'De ingestelde tijd is verstreken: K2 opent het sterstuurcontact en schakelt het driehoekstuurcontact. K3 valt af voordat K4 aantrekt; de vergrendeling voorkomt gelijktijdig inschakelen. Controleer in het echte schema de contactnummers en motorplaat.';
    if(st.k3)return 'STER-startfase — K1 en K3 zijn aangetrokken. De timer loopt; sterstart verlaagt bij een geschikte motor de lijnstroom én het aanloopkoppel ten opzichte van direct starten in driehoek.';
    if(st.k1)return 'K1 lijn trekt aan via zelfhouding, K2 tijdrelais bekrachtigt. STER-fase volgt.';
    if(st.s2)return 'Start S2 ingedrukt — S2 13-14 sluit, K1 lijn trekt aan, K2 timer start.';
    return 'Ruststand — alle contacten open. Druk op Start S2 om de ster-driehoek te starten.';
  }
  const actions=[
    {id:'start',label:'Start S2',cls:'st-start'},
    {id:'stop',label:'Stop S1',cls:'st-stop'},
    {id:'fast',label:'Timer 1 s',cls:'ms-ghost'},
    {id:'slow',label:'Timer 4 s',cls:'ms-ghost'},
    {id:'reset',label:'Alles uit',cls:'ms-ghost'}
  ];
  const map={start:'s2',stop:'s1',fast:'__set',slow:'__set',reset:'reset'};
  return {fresh,step,tick,cmd,draw,status,pathText,actions,map,
    title:cfg.title,kicker:cfg.kicker,
    end:'Je hebt de ster-driehoekschakeling doorlopen: start in STER, daarna schakelt de tijdsturing naar DRIEHOEK. De juiste netspanning en verbinding bepaal je altijd met het motorplaatje en het EPLAN-schema.'};
}

function specLinksRechts(){
  function fresh(){return {nood:false,s1:false,s2:false,s3:false,k1:false,k5:false,k3:false,k4:false,t:0,delay:4}}
  function step(st){
    const on=!st.nood&&!st.s1;
    /* Prioriteit: een start in de andere richting neemt het over (vergrendeling zorgt dat niet beide tegelijk krachtig zijn) */
    if(st.s3){ st.k5=on; st.k1=false; }
    else if(st.s2){ st.k1=on; st.k5=false; }
    else { st.k1=on&&st.k1; st.k5=on&&st.k5; }
    const run=st.k1||st.k5;
    if(!run){st.k3=false;st.k4=false;st.t=0;return}
    if(st.s2||st.s3)st.t=0;
    if(st.k4){st.k3=false;return}
    if(st.t>=st.delay){st.k3=false;st.k4=true;st.t=st.delay}
    else st.k3=true;
  }
  function tick(st,dt){
    if((st.k1||st.k5)&&st.k3&&!st.nood&&!st.s1){st.t=Math.min(st.t+dt,st.delay);return true}
    return false;
  }
  function cmd(st,k){if(k==='reset'){st.nood=false;st.s1=false;st.s2=false;st.s3=false;st.k1=false;st.k5=false;st.k3=false;st.k4=false;st.t=0}}
  function draw(st){
    const vA=!st.nood&&!st.s1;
    let s='';
    /* invoerrail +U */
    s+=seg('M50 46H340','live');
    s+=lab(44,51,'+U');
    /* F1 automaat */
    const fy1=70;
    s+=seg(`M130 46V${fy1}`,cls(true,(st.k1||st.k5)));
    s+=f1(130,fy1,fy1+24,'F1');
    /* S0 NC */
    const cy0=fy1+60;
    s+=seg(`M130 ${fy1+24}V${cy0-15}`,cls(!st.nood,(st.k1||st.k5)));
    s+=nc(130,cy0,!st.nood,!st.nood,(st.k1||st.k5),'S0');
    /* S1 NC */
    const cy1=cy0+50;
    s+=seg(`M130 ${cy0+15}V${cy1-15}`,cls(!st.nood&&!st.s1,(st.k1||st.k5)));
    s+=nc(130,cy1,!st.s1,!st.nood&&!st.s1,(st.k1||st.k5),'S1');
    /* node A */
    const yA=cy1+35;
    s+=seg(`M130 ${cy1+15}V${yA}`,cls(vA,(st.k1||st.k5)));
    s+=dot(130,yA,cls(vA,(st.k1||st.k5)));
    /* twee parallelle takken: rechts (K5-blok + S2 → K1) en links (K1-blok + S3 → K5) */
    const xr=140, xl=250;
    /* rechts tak */
    const cyr=yA+40;
    s+=seg(`M130 ${yA}H${xr}`,cls(vA,st.k1));
    s+=seg(`M${xr} ${yA}V${cyr-15}`,cls(vA,st.k1));
    s+=nc(xr,cyr,!st.k5,vA,st.k1,'K5'); /* K5-blok: gesloten als K5 niet krachtig */
    const cyr2=cyr+50;
    s+=seg(`M${xr} ${cyr+15}V${cyr2-16}`,cls(vA&&!st.k5,st.k1));
    s+=no(xr,cyr2,st.s2,vA&&!st.k5,st.s2,'13','14','S2');
    const ck1=cyr2+45;
    s+=seg(`M${xr} ${cyr2+15}V${ck1-11}`,cls(vA&&!st.k5&&(st.s2||st.k1),st.k1));
    s+=coil(xr,ck1,st.k1,'K1');
    /* links tak */
    const cyL=yA+40;
    s+=seg(`M130 ${yA}H${xl}`,cls(vA,st.k5));
    s+=seg(`M${xl} ${yA}V${cyL-15}`,cls(vA,st.k5));
    s+=nc(xl,cyL,!st.k1,vA,st.k5,'K1'); /* K1-blok: gesloten als K1 niet krachtig */
    const cyL2=cyL+50;
    s+=seg(`M${xl} ${cyL+15}V${cyL2-16}`,cls(vA&&!st.k1,st.k5));
    s+=no(xl,cyL2,st.s3,vA&&!st.k1,st.s3,'13','14','S3');
    const ck5=cyL2+45;
    s+=seg(`M${xl} ${cyL2+15}V${ck5-11}`,cls(vA&&!st.k1&&(st.s3||st.k5),st.k5));
    s+=coil(xl,ck5,st.k5,'K5');
    /* terugstroom naar N */
    const yN=Math.max(ck1,ck5)+30;
    s+=seg(`M${xr} ${ck1+11}V${yN}`,rc(st.k1));
    s+=seg(`M${xl} ${ck5+11}V${yN}`,rc(st.k5));
    s+=seg(`M${xr-40} ${yN}H${xl+40}`,rc(st.k1||st.k5));
    s+=lab(xr-46,yN+5,'N');
    s+=powerLinksRechts(st);
    return s;
  }
  function status(st){
    step(st);
    const dir=st.k1?'RECHTS':st.k5?'LINKS':'—';
    const fase=st.k4?'DRIEHOEK':st.k3?'STER':'uit';
    return [[st.nood?'warn':'','S0: '+(st.nood?'ingedrukt':'vrij')],
      [st.k1?'on':'','K1 rechts: '+(st.k1?'gesloten':'open')],
      [st.k5?'on':'','K5 links: '+(st.k5?'gesloten':'open')],
      [st.k3?'on':'','K3 ster: '+(st.k3?'gesloten':'open')],
      [st.k4?'on':'','K4 driehoek: '+(st.k4?'gesloten':'open')],
      [(st.k1||st.k5)?'on':'','Richting: '+dir+' · '+fase]];
  }
  function pathText(st){
    step(st);
    if(st.nood)return 'Noodstop S0 ingedrukt — stuurkring uit, K1 en K5 vallen af, motor stopt onmiddellijk.';
    if(st.s1)return 'Stop S1 ingedrukt — stuurkring geopend, K1 en K5 vallen af, motor stopt.';
    if(st.k5)return 'K5 (links) krachtig via S3 13-14 zelfhouding · sluit L3-L2-L1 (twee fasen gewisseld) · motor draait links in '+(st.k4?'DRIEHOEK':'STER')+'.';
    if(st.k1)return 'K1 (rechts) krachtig via S2 13-14 zelfhouding · sluit L1-L2-L3 · motor draait rechts in '+(st.k4?'DRIEHOEK':'STER')+'.';
    if(st.s2)return 'Start rechts S2 ingedrukt — S2 13-14 sluit, K1 (rechts) trekt aan.';
    if(st.s3)return 'Start links S3 ingedrukt — S3 13-14 sluit, K5 (links) trekt aan.';
    return 'Ruststand — alle contacten open. Druk op Start rechts S2 of Start links S3.';
  }
  const actions=[
    {id:'startR',label:'Start rechts S2',cls:'st-start'},
    {id:'startL',label:'Start links S3',cls:'st-start'},
    {id:'stop',label:'Stop S1',cls:'st-stop'},
    {id:'noodstop',label:'Noodstop S0',cls:'st-stop'},
    {id:'reset',label:'Alles uit',cls:'ms-ghost'}
  ];
  const map={startR:'s2',startL:'s3',stop:'s1',noodstop:'nood',reset:'reset'};
  return {fresh,step,tick,cmd,draw,status,pathText,actions,map,
    title:'Schema 5 · STER-DRIEHOEK LINKS-RECHTS',kicker:'K1 rechts · K5 links · K3 ster · K4 driehoek · K2 tijdrelais',
    end:'Je hebt de ster-driehoek links/rechts-schakeling doorlopen: start rechts via K1, start links via K5 met onderlinge vergrendeling, stop en noodstop.'};
}

const SPECS={
  s1:Object.assign(specStartStop({title:'Schema 1 · Motor in STER',kicker:'START-STOP MET ZELFHOUDING · MOTOR IN STER',modus:'ster'}),{img:'assets/eplan-new/s1.jpg'}),
  s2:Object.assign(specStartStop({title:'Schema 2 · Motor in DRIEHOEK',kicker:'START-STOP MET ZELFHOUDING · MOTOR IN DRIEHOEK',modus:'driehoek'}),{img:'assets/eplan-new/s2.jpg'}),
  s3:Object.assign(specYD({title:'Schema 3 · Lampen in STER-DRIEHOEK',kicker:'AUTOMATISCHE STER-DRIEHOEK · LAMPEN',delay:4,isLamp:true}),{img:'assets/eplan-new/s3.jpg'}),
  s4:Object.assign(specYD({title:'Schema 4 · Motor in STER-DRIEHOEK',kicker:'AUTOMATISCHE STER-DRIEHOEK · MOTOR',delay:4,isLamp:false}),{img:'assets/eplan-new/s4.jpg'}),
  s5:Object.assign(specLinksRechts(),{img:'assets/eplan-new/s5.jpg'})
};
const TRAINER_KEYS=['s1','s2','s3','s4','s5'];

/* ===================== TRAINER (puls + reset, Module 5-patroon) ===================== */
let activeTrainer=null;
function mountTrainer(root,spec){
  root.innerHTML=`<div class="ms-sim">
    <div class="sim-top"><span>SIMULATIE · ZELF-GETEKEND SCHEMA</span><h3>${esc(spec.title)}</h3><b id="msPower">rust</b></div>
    <p class="ms-sim-p">Dit is een schone, zelf-getekende SVG van de schakeling. Druk op een knop (puls) en bekijk hoe de contacten sluiten en openen, de spoelen bekrachtigen en de stroomweg van kleur verandert. Er is geen ingedrukt-houden nodig — de zelfhouding neemt over.</p>
    <div class="st-controls" id="msCtrl"></div>
    <div class="ms-outputs" id="msOut"></div>
    <div class="ms-plan-box"><svg class="plan-svg" id="msSvg" viewBox="${VB}" role="img" aria-label="Simulatie van het schakelschema"></svg></div>
    <div class="ms-path" id="msPath" aria-live="polite"></div>
    <div class="ms-legend">
      <span><i style="background:#e0261b"></i>Spanning aanwezig</span>
      <span><i style="background:#ff3b1f"></i>Stroom vloeit</span>
      <span><i style="background:#2f6fd6"></i>Terugstroom</span>
      <span><i style="background:#c3cbc4"></i>Geen spanning</span>
    </div>
    <div class="st-feedback" id="msHint"></div>
  </div>`;
  const svg=root.querySelector('#msSvg'),ctrl=root.querySelector('#msCtrl'),out=root.querySelector('#msOut'),pathEl=root.querySelector('#msPath'),hintEl=root.querySelector('#msHint'),powerEl=root.querySelector('#msPower');
  const st=spec.fresh();
  const pulseTimers={};
  function render(){
    svg.innerHTML=spec.draw(st);
    out.innerHTML=spec.status(st).map(b=>`<div class="ms-out ${b[0]||''}"><span>${b[1].split(':')[0]}</span><strong>${b[1].split(':').slice(1).join(':').trim()}</strong></div>`).join('');
    pathEl.textContent=spec.pathText(st);
    ctrl.innerHTML=spec.actions.map(a=>{
      const pressed=!!st[spec.map[a.id]];
      return `<button type="button" class="${a.cls||''}" data-act="${a.id}" aria-pressed="${pressed}">${a.label}</button>`;
    }).join('');
    const run=spec.status(st).some(b=>b[0]==='on'||b[0]==='clock'||b[0]==='warn');
    powerEl.textContent=st.nood?'NOODSTOP':(run?'LAANT / KUSSING':'rust');
    powerEl.className=st.nood?'':(run?'on':'');
  }
  function pulse(id){
    if(id==='reset'){
      Object.assign(st,spec.fresh());
      if(spec.cmd)spec.cmd(st,'reset');
      Object.keys(pulseTimers).forEach(k=>clearTimeout(pulseTimers[k]));
      hintEl.textContent='Alles teruggezet naar de ruststand. Alle contacten open, spoelen af.';
      render();return;
    }
    if(id==='fast'||id==='slow'){
      if(spec.cmd)spec.cmd(st,id);
      hintEl.textContent=id==='fast'?'Timer ingesteld op 1 seconde. Druk op Start S2 en wacht tot de timer afloopt.':'Timer ingesteld op 4 seconden. Druk op Start S2 en wacht tot de timer afloopt.';
      render();return;
    }
    const key=spec.map[id];if(!key||key==='__set')return;
    clearTimeout(pulseTimers[key]);
    st[key]=true;
    if(spec.step)spec.step(st);
    hintEl.textContent='De knop is ingedrukt. Bekijk welke contacten sluiten en welke stroomwegen licht krijgen.';
    render();
    pulseTimers[key]=setTimeout(()=>{
      st[key]=false;
      if(spec.step)spec.step(st);
      hintEl.textContent='De knop is losgelaten. Bekijk welke contacten gesloten blijven (zelfhouding) en welke opnieuw openen.';
      render();
    },1100);
  }
  root.onclick=e=>{
    const a=e.target.closest('[data-act]');if(a&&root.contains(a)){pulse(a.dataset.act);return}
  };
  let iv=null;
  if(spec.tick)iv=setInterval(()=>{ if(!root.isConnected){clearInterval(iv);iv=null;return} if(spec.tick(st,0.1))render(); },100);
  render();
  return {st,refresh:render,destroy:()=>{if(iv)clearInterval(iv);Object.keys(pulseTimers).forEach(k=>clearTimeout(pulseTimers[k]));root.onclick=null}};
}

/* ===================== LEERPAD: 8 LEERDOELEN ===================== */
const MOTOR_CASES=[
  {
    id:'plate-230-400',label:'400 V-net · typeplaatje 230/400 V Δ/Y',
    net:'3~ 400 V lijnspanning',plate:'230/400 V Δ/Y',mode:'star',
    explanation:'Bij 400 V tussen de fasen past de Y-aansluiting bij dit typeplaatje: elke wikkeling krijgt ongeveer 400/√3 = 231 V. Een Δ-aansluiting op dit net zou de 230 V-wikkelingen te hoog belasten.'
  },
  {
    id:'plate-400-690',label:'400 V-net · typeplaatje 400/690 V Δ/Y',
    net:'3~ 400 V lijnspanning',plate:'400/690 V Δ/Y',mode:'star-delta',
    explanation:'Op een 400 V-net is Δ de nominale bedrijfsverbinding voor dit voorbeeld. Een ster-driehoekstarter kan eerst in Y starten en daarna naar Δ schakelen, als de motor zes bereikbare wikkelingseinden heeft en de volledige schakeling daarvoor ontworpen is.'
  },
  {
    id:'plate-230-net',label:'230 V-net · typeplaatje 230/400 V Δ/Y',
    net:'3~ 230 V lijnspanning',plate:'230/400 V Δ/Y',mode:'delta',
    explanation:'Bij 230 V tussen de fasen past Δ bij de 230 V-wikkelingsspanning van dit voorbeeld. Controleer altijd het echte typeplaatje, de beschikbare netspanning en het aansluitschema van de fabrikant.'
  }
];
const FAULT_CASES=[
  {
    title:'K1 trekt niet aan',symptom:'Je drukt op START, maar de contactor K1 trekt niet aan.',correct:'control',
    feedback:'Volg eerst veilig de stuurkring: voeding en stuurkringbeveiliging, noodstop en stop in rust, startcontact, bedrading en spoel A1–A2. Voer metingen aan een ingeschakelde kring alleen uit volgens de procedure en onder bevoegd toezicht.',
    options:[
      ['bridge','Overbrug S0 en S1 zodat de spoel toch spanning krijgt.'],
      ['control','Controleer de stuurkring stap voor stap en schakel veilig uit voor inspectie.'],
      ['replace','Vervang meteen de motor; de contactor kan niet de oorzaak zijn.']
    ]
  },
  {
    title:'K1 trekt aan, M1 draait niet',symptom:'K1 klikt hoorbaar aan, maar de motor komt niet op gang.',correct:'power',
    feedback:'De stuurkring werkt minstens gedeeltelijk; onderzoek nu de vermogenskring. Schakel veilig uit en controleer Q1, de hoofdcontacten, de faseverbindingen en de motoraansluiting volgens het plan. Eventuele live metingen horen bij een bevoegde, afgeschermde testprocedure.',
    options:[
      ['control','Blijf alleen de START-knop vervangen; de vermogenskring hoeft niet bekeken.'],
      ['power','Schakel veilig uit en volg de drie fasen vanaf Q1 via K1 tot aan M1.'],
      ['bridge','Zet K1 mechanisch vast zodat de motor alsnog draait.']
    ]
  },
  {
    title:'Q1 schakelt na korte tijd uit',symptom:'De motor start, maar de motorbeveiliging schakelt kort daarna af.',correct:'overload',
    feedback:'Noteer de motorgegevens en de instelling van Q1; controleer volgens de veilige werkmethode ook belasting, mechanische blokkering, fasevoeding, aansluiting en startduur. Stel de beveiliging niet zomaar hoger in en herstart niet herhaaldelijk zonder de oorzaak te vinden.',
    options:[
      ['overload','Controleer typeplaat, beveiligingsinstelling, belasting en voeding; zoek de oorzaak vóór reset.'],
      ['bypass','Verhoog Q1 tot hij niet meer uitschakelt.'],
      ['timer','Verander alleen de ster-driehoektijd, ongeacht de motorgegevens.']
    ]
  },
  {
    title:'Geen overgang van ster naar driehoek',symptom:'De motor blijft in de sterfase of de driehoekcontactor trekt niet aan.',correct:'timer',
    feedback:'Controleer de tijdinstelling, het gebruikte K2-contact en de stuurbedrading aan de hand van dit specifieke EPLAN-blad. Controleer ook de vergrendeling en de K4-spoel. Overbrug de vergrendeling nooit; K3 en K4 mogen niet tegelijk aantrekken.',
    options:[
      ['timer','Volg K2-timercontacten en de K3/K4-vergrendeling volgens het schema.'],
      ['bypass','Verbind K3 en K4 samen zodat de motor zeker spanning krijgt.'],
      ['motor','Wissel willekeurig twee motorfasen; dat herstelt de timer.']
    ]
  },
  {
    title:'Slechts één draairichting werkt',symptom:'Rechtsom starten lukt, maar linksom starten lukt niet (of omgekeerd).',correct:'reverse',
    feedback:'Vergelijk de twee stuurvertakkingen. Inspecteer na veilig uitschakelen de startknop van de ontbrekende richting, de bijbehorende contactorspoel en het NC-hulpcontact van de tegenovergestelde contactor. Laat de elektrische en mechanische vergrendeling intact.',
    options:[
      ['reverse','Vergelijk beide stuurkringen en controleer de juiste NC-vergrendeling zonder ze te omzeilen.'],
      ['bypass','Verwijder de vergrendeling tussen K1 en K5.'],
      ['power','Verwissel de PE-geleider met een fase om de richting te veranderen.']
    ]
  }
];

function componentCard(code,title,terminals,text,image='',alt=''){
  return `<article class="ms-component-card">
    <div class="ms-component-top"><span class="ms-code">${code}</span><div><h3>${title}</h3><small>${terminals}</small></div></div>
    ${image?`<figure class="ms-component-photo"><img loading="lazy" src="${image}" alt="${alt}"></figure>`:''}
    <p>${text}</p>
  </article>`;
}
function quickCheck(question,correct,explanation,options){
  return `<div class="ms-quick-check" data-quick-check data-correct="${correct}" data-explanation="${explanation}">
    <div class="mini">KORTE ZELFCHECK</div><h3>${question}</h3>
    <div class="ms-qbtns">${options.map(o=>`<button type="button" data-answer="${o[0]}" aria-pressed="false">${o[1]}</button>`).join('')}</div>
    <p class="ms-result" data-feedback aria-live="polite"></p>
  </div>`;
}
function schemaCard(S){
  return `<details class="ms-schema-card" ${S.n===1?'open':''}>
    <summary><span class="ms-schema-index">${String(S.n).padStart(2,'0')}</span><span class="ms-schema-title">${S.title}</span><span class="ms-schema-open">Schema bekijken <b>＋</b></span></summary>
    <div class="ms-schema-body"><p>${S.blurb}</p>
      <figure class="ms-eplan-frame"><span class="eplan-tag">EPLAN · SCHEMA ${S.n}</span><a href="${S.img}" target="_blank" rel="noopener"><img loading="lazy" src="${S.img}" alt="Origineel EPLAN-schema ${S.n}: ${S.title}"></a><figcaption>Open de afbeelding op ware grootte om details en kruisverwijzingen te bekijken.</figcaption></figure>
      <div class="ms-schema-parts"><div><h4>Vermogenskring</h4><ul>${S.power.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>Stuurkring</h4><ul>${S.ctrl.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
    </div>
  </details>`;
}
function terminalBoardSvg(mode,title){
  const xs=[125,280,435],top=['U1','V1','W1'],bottom=['W2','U2','V2'];
  let s=`<svg class="ms-terminal-svg" viewBox="0 0 560 290" role="img" aria-label="Klemmenbord, ${title}"><rect x="18" y="24" width="524" height="238" rx="12" fill="#fff" stroke="#dfe8dc"/>`;
  s+=`<text x="280" y="51" text-anchor="middle" class="tb-heading">M1 · KLEMMENBORD — ${title}</text>`;
  xs.forEach((x,i)=>{s+=`<text x="${x}" y="82" text-anchor="middle" class="tb-phase">L${i+1}</text><line x1="${x}" y1="88" x2="${x}" y2="108" class="tb-phase-line"/>`;});
  if(mode==='star'){
    xs.forEach(x=>{s+=`<line x1="${x}" y1="197" x2="${x}" y2="220" class="tb-bridge"/>`;});
    s+=`<line x1="${xs[0]}" y1="220" x2="${xs[2]}" y2="220" class="tb-bridge"/><text x="280" y="244" text-anchor="middle" class="tb-note">Sterpunt: W2 · U2 · V2 samengebracht</text>`;
  }else{
    xs.forEach(x=>{s+=`<line x1="${x}" y1="122" x2="${x}" y2="183" class="tb-bridge"/>`;});
    s+=`<text x="280" y="222" text-anchor="middle" class="tb-note">Bruggen per kolom: U1–W2 · V1–U2 · W1–V2</text>`;
  }
  xs.forEach((x,i)=>{s+=`<circle cx="${x}" cy="115" r="7" class="tb-terminal"/><circle cx="${x}" cy="190" r="7" class="tb-terminal"/><text x="${x+14}" y="120" class="tb-label">${top[i]}</text><text x="${x+14}" y="195" class="tb-label">${bottom[i]}</text>`;});
  s+=`<text x="280" y="277" text-anchor="middle" class="tb-footer">Wikkelingen: U1–U2 · V1–V2 · W1–W2 · PE naar motorbehuizing</text></svg>`;
  return s;
}

function pComponents(){
  return intro('Componenten herkennen','Benoem de hoofdonderdelen van de motorschakeling en leg uit wat elk onderdeel doet. Let op de code in het EPLAN-blad, de functie én de aansluitklemmen.','LPD 29')+
  `<section class="panel"><div class="content-title"><div><div class="mini">BEDIENING & SCHAKELEN</div><h3>Van drukknop tot contactor</h3></div><span>S · K</span></div><div class="ms-component-grid">
    ${componentCard('S0 / S1','Noodstop en stop','Voorbeeld: 11–12 · NC','Een verbreekcontact is in rust gesloten en opent bij bediening. S0 is de noodstop; S1 is de gewone stop. Controleer de functie en het contactnummer op het concrete schema.')}
    ${componentCard('S2 / S3','Startknoppen','Voorbeeld: 13–14 · NO','Een maakcontact is in rust open en sluit bij bediening. S2 kan START vooruit/rechts zijn; S3 kan de tweede richting kiezen. De precieze benaming volgt het EPLAN-blad.')}
    ${componentCard('K1 / K5','Contactoren','Spoel A1–A2 · hoofd- en hulpcontacten','De spoel trekt het beweegbare deel aan. Hoofdcontacten schakelen het motorvermogen; een NO-hulpcontact kan de start overnemen. In een omkeerschakeling schakelen twee contactoren verschillende fasevolgordes.', 'assets/tijdrelais/lc1d12-contactor.png','Contactor met zichtbare aansluitingen en hulpcontacten')}
  </div></section>
  <section class="panel"><div class="content-title"><div><div class="mini">BEVEILIGING, TIJD & LAST</div><h3>Herken de rest van de kring</h3></div><span>Q · F · K · M</span></div><div class="ms-component-grid">
    ${componentCard('Q1','Motorbeveiliging','Hoofdkring · instelwaarde volgens toepassing','Beschermt de motor tegen bepaalde overstroom- en foutcondities. De uitvoering bepaalt welke beveiligingsfuncties ingebouwd zijn; controleer ook de vereiste kortsluitbeveiliging en het schema.','assets/motorbeveiliging/motorbeveiliger-1.png','Thermisch overbelastingsrelais op een contactor')}
    ${componentCard('F1','Beveiliging stuurkring','Plaats en waarde volgens schema','Beveiligt de stuurkring tegen overstroom. F1 is niet automatisch de motorbeveiliging: lees de componentaanduidingen en volg de getekende voedingsweg.')}
    ${componentCard('K2','Tijdrelais','Tijdcontacten · klemnummers per toestel','Bepaalt wanneer de schakeling van ster naar driehoek overgaat. Tijdcontactnummers verschillen per toestel en schema; neem ze over uit het EPLAN-blad en de documentatie van het relais.')}
    ${componentCard('K3 / K4','Ster- en driehoekcontactor','Schakelen de motorwikkelingen om','K3 maakt de sterverbinding; K4 maakt de driehoekverbinding. Elektrische en vaak ook mechanische vergrendeling voorkomen dat beide tegelijk inschakelen.')}
    ${componentCard('M1 / PE','Driefasige motor','U1 · V1 · W1 / U2 · V2 · W2','De drie statorwikkelingen vormen samen het draaiveld. PE verbindt de geleidende motorbehuizing met de beschermingsleiding; PE wordt nooit geschakeld als fase.','assets/elektrodynamische-krachten/motor-opbouw.png','Opbouw van een driefasige motor')}
  </div>${note('Codes lees je uit het plan','S, K, Q, F en M zijn herkenningsletters in deze les. Een ontwerp kan andere aanduidingen of extra componenten gebruiken. Vertrouw daarom niet alleen op de letter: controleer symbool, functie, klemnummer en kruisverwijzing.')}</section>
  <section class="panel">${quickCheck('Een NC-stopcontact 11–12 staat in rust…','closed','Juist: NC betekent normaal gesloten; bij bedienen opent het contact.',[['open','open'],['closed','gesloten']])}</section>${finish()}`;
}

function pSchemas(){
  return intro('Elektrische schema’s begrijpen','Lees de tekening als twee samenwerkende kringen: de vermogenskring levert energie aan de motor; de stuurkring bepaalt wanneer contactoren aantrekken.','LPD 10')+
  `<section class="panel"><div class="content-title"><div><div class="mini">LEESRICHTING</div><h3>Volg eerst de functie, dan de draad</h3></div><span>EPLAN</span></div><div class="ms-read-grid">
    <article><span class="ms-read-number">01</span><h3>Vermogenskring</h3><p>Zoek L1, L2 en L3, volg ze via de beveiliging en de hoofdcontacten naar de motorklemmen. Zoek ook de PE-aansluiting naar de motorbehuizing.</p><small>Vraag: waar loopt het motorvermogen?</small></article>
    <article><span class="ms-read-number">02</span><h3>Stuurkring</h3><p>Zoek de stuurvoeding, beveiliging, stop-/noodstopcontacten, startcontact, spoel A1–A2 en eventuele hulp- of tijdcontacten.</p><small>Vraag: wat moet gebeuren voordat K1 aantrekt?</small></article>
    <article><span class="ms-read-number">03</span><h3>Contactnummers</h3><p>13–14 is in deze voorbeelden een NO-hulpcontact; 11–12 een NC-contact. De aanduiding op het toestel en de tekening blijft doorslaggevend.</p><small>Rusttoestand: knop los, spoel niet bekrachtigd.</small></article>
    <article><span class="ms-read-number">04</span><h3>Kruisverwijzingen</h3><p>Een verwijzing zoals /1.2 koppelt onderdelen die op verschillende plaatsen of bladen staan. Volg de referentie vóór je concludeert dat een verbinding ontbreekt.</p><small>Vergelijk componentcode én blad-/rasterverwijzing.</small></article>
  </div>${warn('Niet elk tijdrelais gebruikt dezelfde klemnummers','In de aangeleverde EPLAN-bladen staan de timercontacten op hun eigen wijze genummerd. Gebruik niet automatisch een standaardnummering uit een ander schema.')}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">DE VIJF ORIGINELE BLADEN</div><h3>Open het schema dat je wilt lezen</h3></div><span>01–05</span></div><p class="text">De schema’s hieronder zijn bronmateriaal. Open een blad, volg de vermogenskring en stuurkring en vergelijk je interpretatie met de componentlijst. Klik op een afbeelding om ze op ware grootte te openen.</p><div class="ms-schema-list">${SCHEMAS.map(schemaCard).join('')}</div></section>
  <section class="panel">${quickCheck('Waar zoek je de spoel K1 en de start-/stoplogica?','control','Juist: de stuurkring bekrachtigt de spoel; K1-hoofdcontacten zitten in de vermogenskring.',[['power','In de vermogenskring'],['control','In de stuurkring']])}</section>${finish()}`;
}

function pAnalyze(){
  return intro('Motorschakelingen analyseren','Voorspel wat er gebeurt wanneer je START, STOP of een richtingsknop bedient. Volg telkens de oorzaak in de stuurkring en het gevolg in de vermogenskring.','LPD 10 · 29')+
  `<section class="panel"><div class="content-title"><div><div class="mini">REDENEER IN VOLGORDE</div><h3>De start-stoplogica</h3></div><span>OORZAAK → GEVOLG</span></div>${steps([
    ['Rust','S0 en S1 staan in hun normale toestand; S2 is open. K1 is afgevallen en de motor staat stil.'],
    ['START bedienen','S2 (NO) sluit tijdelijk. Als de volledige stuurweg gesloten is, wordt de spoel van K1 bekrachtigd.'],
    ['Zelfhouding neemt over','K1 trekt aan: de hoofdcontacten sluiten en het NO-hulpcontact van K1 overbrugt START. Na loslaten blijft K1 bekrachtigd zolang de stuurweg gesloten blijft.'],
    ['STOP of noodstop','Een stopcontact in serie opent. De spoel valt af, K1-hoofdcontacten openen en de motor wordt van de voeding gescheiden. Volg voor noodstop en stop altijd het concrete schema.']
  ])}${note('Analyseer de toestand, niet alleen het symbool','Noteer per stap: welke spoel is bekrachtigd, welke contacten veranderen, welke kring is gesloten en wat doet de motor? Bij ster-driehoek voeg je K2, K3, K4 en hun vergrendelingen toe.')}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">INTERACTIEVE SCHAKELINGEN</div><h3>Bedien en verklaar</h3></div><span>SIMULATIE</span></div><label class="ms-select-label" for="trainerSelect">Kies een van de schema’s<select id="trainerSelect">${TRAINER_KEYS.map(key=>`<option value="${key}" ${key==='s4'?'selected':''}>${SPECS[key].title}</option>`).join('')}</select></label>
    <div class="ms-trainer-reference"><figure class="ms-eplan-frame"><span class="eplan-tag" id="trainerRefTag">EPLAN</span><img id="trainerRefImage" src="assets/eplan-new/s4.jpg" alt="EPLAN-referentie voor de geselecteerde motorschakeling"></figure><p id="trainerRefSummary" class="ms-ref-summary"></p></div>
    <div id="msTrainerHost"></div>
  </section>${warn('Oefensimulatie','Dit is een vereenvoudigd onderwijsmodel, geen meetinstrument en geen aansluitschema. De getoonde contactvolgorde helpt de logica te begrijpen; controleer spanning, motorplaat, beveiligingen en klemnummers in de echte installatie altijd afzonderlijk.')}${finish()}`;
}

function pBuild(){
  return intro('Motorschakelingen opbouwen','Bouw de schakeling spanningsloos en systematisch op volgens het juiste plan. Een nette, controleerbare bedrading maakt fouten zichtbaar en veilig herstel mogelijk.','LPD 26 · 27')+
  `<section class="panel"><div class="content-title"><div><div class="mini">WERKVOLGORDE</div><h3>Van schema naar schakelkast</h3></div><span>5 STAPPEN</span></div>${steps([
    ['Voorbereiden','Kies het juiste EPLAN-blad, controleer de stuklijst, motorplaat en toestelnummers. Markeer stuur- en vermogenskring.'],
    ['Veiligstellen','Werk uitsluitend spanningsloos: scheid de voeding, beveilig tegen wederinschakelen en controleer spanningsloosheid volgens de aangeleerde procedure en met een geschikt meettoestel.'],
    ['Monteren en markeren','Plaats beveiligingen, contactoren en relais volgens de lay-out. Label toestellen, klemmen en aders volgens de opdracht.'],
    ['Bedraden','Volg het schema verbinding per verbinding. Bouw de stuurkring en vermogenskring overzichtelijk op; gebruik de voorgeschreven geleiders, klemmen, adereindhulzen en aanhaalmomenten.'],
    ['Controleren vóór inschakelen','Vergelijk de volledige bedrading met het schema. Controleer onder meer klemnummers, PE, vergrendelingen, motorverbinding en losse aders. Laat de leerkracht de vrijgave doen.']
  ])}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">VOLG DE TEKENING</div><h3>Voorbeeld: start-stop met K1</h3></div><span>SCHEMA 1</span></div><div class="ms-build-grid">
    <article class="ms-build-card"><div class="ms-build-head"><span>STUURKRING</span><b>BEDIENING</b></div><p>Volg de getekende stuurvoeding via F1 en de stop-/noodstopcontacten naar de starttak en de spoel K1 (A1–A2). Het NO-hulpcontact van K1 staat parallel met S2 voor zelfhouding. Voeg alleen contacten toe die op jouw blad zijn getekend.</p><div class="ms-flow-line">F1 → S0/S1 → (S2 ∥ K1-hulpcontact) → K1 A1–A2</div></article>
    <article class="ms-build-card power"><div class="ms-build-head"><span>VERMOGENSKRING</span><b>MOTOR</b></div><p>Volg L1, L2 en L3 via de voorgeschreven motorbeveiliging en K1-hoofdcontacten naar de motor. De motorverbinding volgt typeplaat en schema. PE loopt naar de motorbehuizing en wordt niet door de contactor geschakeld.</p><div class="ms-flow-line">L1/L2/L3 → Q1 → K1-hoofdcontacten → M1</div></article>
  </div><div class="ms-build-variants"><h3>Wat verandert bij de andere schakelingen?</h3><div class="ms-tablewrap"><table class="ms-table"><thead><tr><th>Schakeling</th><th>Extra aandacht bij opbouw</th></tr></thead><tbody><tr><td><b>Vaste ster of driehoek</b></td><td>Controleer netspanning en typeplaat; maak de brug-/contactorverbinding exact zoals het schema voorschrijft.</td></tr><tr><td><b>Ster-driehoek · schema 4</b></td><td>De motor heeft zes bereikbare uiteinden. Bouw lijn-, ster- en driehoekcontactor plus tijdsturing op; vergrendel K3/K4 en gebruik de timercontactnummers van het blad.</td></tr><tr><td><b>Links/rechts · schema 5</b></td><td>K1/K5 wisselen twee fasen om. Bouw beide stuurvertakkingen en de elektrische/mechanische vergrendeling op; overbrug die nooit.</td></tr></tbody></table></div></div>${warn('Praktijkopdracht: niet zelfstandig onder spanning werken','De simulatie of deze checklist geeft geen toestemming om een echte schakelkast in te schakelen. Bedraden, meten en testen gebeuren volgens de veiligheidsprocedure en onder de afgesproken begeleiding.')}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">CONTROLEER JE WERKWIJZE</div><h3>Zelfcheck op de werkbank</h3></div><span>LEERPAD</span></div><div class="ms-checklist" id="buildSelfCheck" data-checklist><label><input type="checkbox"><span>Ik kan het juiste schema en de componenten vóór montage identificeren.</span></label><label><input type="checkbox"><span>Ik kan uitleggen hoe de stuurkring en vermogenskring verschillen.</span></label><label><input type="checkbox"><span>Ik werk spanningsloos en controleer elke verbinding aan de tekening.</span></label><label><input type="checkbox"><span>Ik laat de bedrading en vrijgave controleren vóór een test.</span></label></div><p class="ms-checklist-status" data-checklist-status="buildSelfCheck" aria-live="polite"></p></section>${finish()}`;
}

function pMotor(){
  return intro('Elektromotoren aansluiten','Koppel de netspanning aan de gegevens op het motorplaatje. Kies pas daarna ster, driehoek en draairichting; kopieer nooit een brugconfiguratie van een andere motor.','LPD 30')+
  `<section class="panel"><div class="content-title"><div><div class="mini">TYPEPLAATJE → AANSLUITING</div><h3>De schuine streep toont twee spanningen</h3></div><span>Δ / Y</span></div><p class="text">Bij gebruikelijke driefasenmotoren hoort het eerste getal bij <b>driehoek (Δ)</b> en het tweede bij <b>ster (Y)</b>. Vergelijk de lijnspanning tussen de fasen met het plaatje. In ster staat over elke wikkeling de lijnspanning gedeeld door √3; in driehoek staat over elke wikkeling de lijnspanning. Controleer altijd het echte plaatje en het aansluitdiagram van de fabrikant.</p>
  <div class="ms-motor-demo"><label class="ms-select-label" for="motorScenario">Kies een voorbeeldsituatie<select id="motorScenario">${MOTOR_CASES.map(c=>`<option value="${c.id}" ${c.id==='plate-400-690'?'selected':''}>${c.label}</option>`).join('')}</select></label>
    <div class="ms-motor-readout"><div><small>NETSPANNING</small><b id="motorNetValue"></b></div><div><small>TYPEPLAATJE</small><b id="motorPlateValue"></b></div></div>
    <p class="ms-motor-explanation" id="motorExplanation" aria-live="polite"></p><div id="terminalPanels" class="ms-terminal-panels"></div>
  </div>${note('Voorbeeld, geen universele regel','Een motor 230/400 V Δ/Y is op een 400 V-net doorgaans in Y aangesloten. Een 400/690 V Δ/Y-motor kan op 400 V in Δ werken en is een gebruikelijk uitgangspunt voor een ster-driehoekstart, mits ook de motor, zes klemmen en schakeling geschikt zijn.')}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">DRAAIRICHTING & BESCHERMING</div><h3>Fasevolgorde, PE en klemmen</h3></div><span>M1</span></div><div class="ms-motor-rules"><article><b>Fasevolgorde</b><p>L1–L2–L3 op de motorklemmen bepaalt de draairichting. Draait de motor verkeerd, dan kan een bevoegde persoon na veilig uitschakelen twee fasen onderling verwisselen. Verander nooit PE.</p></article><article><b>Wikkelingen</b><p>U1–U2, V1–V2 en W1–W2 zijn de drie wikkelingen. Voor ster-driehoek moeten de zes uiteinden bereikbaar zijn en correct naar de contactoren zijn bedraad.</p></article><article><b>PE en mechaniek</b><p>Verbind PE met de motorbehuizing. Controleer ook koppeling, ventilatie en machinebeveiliging voordat de motor gecontroleerd wordt getest.</p></article></div>
  ${quickCheck('Een motorplaatje vermeldt 230/400 V Δ/Y. Op een 400 V-net is de passende bedrijfsverbinding in dit voorbeeld…','star','Juist: 400 V hoort bij Y op dit typeplaatje. Controleer altijd de daadwerkelijke motor en fabrikantgegevens.',[['delta','driehoek'],['star','ster']])}
  </section>${finish()}`;
}

function pProtection(){
  return intro('Motoren beveiligen','Leg uit waarom motoren beveiliging nodig hebben, onderscheid overbelasting van kortsluiting en kies de instelling aan de hand van typeplaat en toestelgegevens.','LPD 34 · 35')+
  `<section class="panel"><div class="content-title"><div><div class="mini">TWEE VERSCHILLENDE FOUTSOORTEN</div><h3>Waarom een motorbeveiliging nodig is</h3></div><span>Q1</span></div><div class="ms-protection-grid">
    <article class="ms-protection-card overload"><span class="ms-protection-icon">I↑</span><div><h3>Overbelasting</h3><p>De motor trekt langere tijd meer stroom dan voor de bedrijfsomstandigheden bedoeld is, bijvoorbeeld door te zware belasting of een mechanisch probleem. Een thermische beveiliging reageert op die aanhoudende overstroom.</p></div></article>
    <article class="ms-protection-card short"><span class="ms-protection-icon">⚡</span><div><h3>Kortsluiting</h3><p>Een fout veroorzaakt een zeer hoge stroom. Daarvoor is een passende kortsluitbeveiliging nodig, zoals een magnetische uitschakeling, zekering of automaat die correct met het geheel is afgestemd.</p></div></article>
  </div>${warn('Een overbelastingsrelais is niet automatisch kortsluitbeveiliging','Bij een losse thermische overbelastingsrelais is ook de voorgeschreven kortsluitbeveiliging nodig. Een motorbeveiligingsschakelaar kan functies combineren, maar moet passend gekozen en aangesloten zijn.')}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">LEES HET TOESTEL EN HET SCHEMA</div><h3>Instellen en terugkoppelen</h3></div><span>95–96</span></div><div class="ms-protection-media"><figure><img loading="lazy" src="assets/motorbeveiliging/motorbeveiliger-1.png" alt="Thermisch motoroverbelastingsrelais met instelschaal en resetknoppen"><figcaption>Voorbeeld van een thermisch relais op een contactor.</figcaption></figure><figure><img loading="lazy" src="assets/motorbeveiliging/motorbeveiliging-symbool.png" alt="Voorbeeldschema met motorbeveiliging en de aangegeven motorstroom"><figcaption>Voorbeeldblad: Q1 en de opgegeven stroom horen bij dat specifieke schema.</figcaption></figure></div>
  <div class="ms-protection-facts"><article><b>Instelwaarde</b><p>Gebruik de motorstroom van het typeplaatje en volg de voorschriften van relais, motor en schakeling. De positie van het relais in een ster-driehoekkring kan de instelregel beïnvloeden.</p></article><article><b>Hulpcontact</b><p>Een NC-hulpcontact zoals 95–96 opent bij uitschakeling en kan de stuurkring onderbreken. Een NO-contact zoals 97–98 kan een signaal geven, als die contacten aanwezig zijn.</p></article><article><b>Herstart</b><p>Zoek de uitschakeloorzaak vóór reset. Een beveiliging hoger instellen of herhaald resetten kan motor, bedrading en omgeving extra belasten.</p></article></div>
  ${quickCheck('Een motor is mechanisch overbelast en de stroom blijft te hoog. Welke functie is daarvoor bedoeld?','thermal','Juist: de thermische overbelastingsbeveiliging reageert op aanhoudende overstroom. Controleer daarnaast de oorzaak en de kortsluitbeveiliging.',[['magnetic','Alleen de magnetische kortsluituitschakeling'],['thermal','Thermische overbelastingsbeveiliging']])}
  </section>${finish()}`;
}

function pTest(){
  return intro('Schakelingen controleren en testen','Werk veilig van een spanningsloze controle naar een gecontroleerde functionele test. Noteer meet- en testresultaten en schakel pas in volgens de afgesproken procedure.','LPD 2 · 15 · 37')+
  `<section class="panel"><div class="content-title"><div><div class="mini">EERST CONTROLEREN, DAN TESTEN</div><h3>Een veilige testvolgorde</h3></div><span>CHECK</span></div>${steps([
    ['Voorbereiden','Vergelijk de schakeling met het juiste EPLAN-blad, motorplaat en opdracht. Spreek af wie de test uitvoert en wie de omgeving bewaakt.'],
    ['Spanningsloos controleren','Scheid en beveilig de voeding tegen wederinschakelen. Controleer spanningsloosheid volgens de aangeleerde procedure. Inspecteer bedrading, klemmen, PE, toestelinstellingen en mechanische beveiligingen.'],
    ['Metingen kiezen','Voer alleen de voorgeschreven continuïteits-, beschermings- en isolatiecontroles uit met geschikt meetmateriaal en volgens de procedure. Bescherm gevoelige toestellen waar nodig.'],
    ['Gecontroleerd inschakelen','Zet de omgeving veilig, laat de leerkracht/vrijgever de voorwaarden bevestigen en schakel volgens het testplan in. Voer geen ongecontroleerde live handelingen uit.'],
    ['Functie beproeven','Test stop en noodstop, zelfhouding, interlocks, ster-driehoekovergang en draairichting op een beheerste manier. Controleer bedrijfsstroom met de voorgeschreven meetmethode.'],
    ['Registreren en vrijgeven','Vergelijk resultaten met de opdracht en motorplaat. Noteer afwijkingen; herstel of stel buiten gebruik bij onveilige uitkomst. Laat de installatie pas vrijgeven na de afgesproken controle.']
  ])}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">KAN IK DE TEST UITLEGGEN?</div><h3>Zelfcheck vóór een functionele proef</h3></div><span>LEERDOEL</span></div><div class="ms-checklist" id="testSelfCheck" data-checklist><label><input type="checkbox"><span>De schakeling is volgens de aangeleerde procedure veiliggesteld en spanningsloos gecontroleerd.</span></label><label><input type="checkbox"><span>Ik kan uitleggen hoe STOP en noodstop de contactorspoel uitschakelen.</span></label><label><input type="checkbox"><span>De vergrendeling tussen tegengestelde contactoren is gecontroleerd en niet overbrugd.</span></label><label><input type="checkbox"><span>Ik weet welke resultaten ik noteer en aan wie ik een afwijking meld.</span></label></div><p class="ms-checklist-status" data-checklist-status="testSelfCheck" aria-live="polite"></p>
  ${quickCheck('Wat doe je vóór je de eerste functionele inschakeltest uitvoert?','isolate','Juist: eerst veiligstellen, spanningsloos controleren en de voorgeschreven inspecties laten uitvoeren; inschakelen gebeurt pas volgens het testplan.',[['start','Meteen START indrukken om te kijken of de motor draait.'],['isolate','Spanningsloos controleren en de vrijgave-/testprocedure volgen.']])}
  </section>${warn('Testen is geen live-werkopdracht','Gebruik deze les niet om zelfstandig met een ingeschakelde schakelkast te meten. Praktijktesten gebeuren uitsluitend met geschikte meetmiddelen, volgens de geldende schoolprocedure en onder toezicht.')}${finish()}`;
}

function faultCaseHtml(i){
  const c=FAULT_CASES[i];
  return `<div class="ms-fault-case" data-fault-case data-case="${i}"><span class="ms-fault-kicker">STORING ${String(i+1).padStart(2,'0')}</span><h3>${c.title}</h3><p>${c.symptom}</p><div class="ms-qbtns">${c.options.map(o=>`<button type="button" data-fault-option="${o[0]}" aria-pressed="false">${o[1]}</button>`).join('')}</div><p class="ms-result" data-fault-feedback aria-live="polite"></p></div>`;
}
function pFault(){
  return intro('Storingen opsporen en oplossen','Zoek een fout systematisch: beschrijf het verschijnsel, volg het schema, maak veilig spanningsloos waar nodig en herstel pas nadat de oorzaak is gevonden.','LPD 54 · 55')+
  `<section class="panel"><div class="content-title"><div><div class="mini">EEN VASTE DENKROUTE</div><h3>Van symptoom naar oorzaak</h3></div><span>STORINGEN</span></div>${steps([
    ['Beschrijf','Wat doet de schakeling wel en niet? Wanneer treedt de fout op? Verander eerst niets; noteer de beginsituatie.'],
    ['Veiligstellen','Bepaal de risico’s en volg de isolatie- en vergrendelprocedure vóór inspectie of herstel.'],
    ['Kies de juiste kring','Werkt K1 niet, onderzoek de stuurkring. Trekt K1 wel aan maar draait M1 niet, volg daarna de vermogenskring.'],
    ['Volg de tekening','Traceer vanaf de voeding naar de componenten. Controleer verbindingen, contactstanden, instellingen en referenties systematisch.'],
    ['Herstel en hertest','Herstel de gevonden oorzaak, controleer de bedrading opnieuw en doorloop daarna de volledige testprocedure. Meld en registreer afwijkingen.']
  ])}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">INTERACTIEVE FOUTZOEKER</div><h3>Kies een praktijksymptoom</h3></div><span>REDENEER</span></div><label class="ms-select-label" for="faultSelect">Welke storing onderzoek je?<select id="faultSelect">${FAULT_CASES.map((c,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} · ${c.title}</option>`).join('')}</select></label><div id="faultCaseHost">${faultCaseHtml(0)}</div>
  ${warn('Nooit beveiligingen overbruggen','Overbrug geen stop, noodstop, thermisch contact of contactorvergrendeling om een storing te verbergen. Stop bij twijfel, stel veilig en vraag de leerkracht/bevoegde persoon om hulp.')}</section>
  <section class="panel"><div class="content-title"><div><div class="mini">GOEDE DIAGNOSE</div><h3>Leg uit waarom je die stap kiest</h3></div><span>REFLECTIE</span></div><p class="text">Koppel elke controle aan een stukje van het schema. Een foutmelding is geen bewijs dat één bepaald onderdeel defect is: bevestig de oorzaak met de veilige controle die bij de situatie past. Na herstel doorloop je opnieuw de volledige controle- en testvolgorde.</p></section>${finish()}`;
}

const pages=[pComponents,pSchemas,pAnalyze,pBuild,pMotor,pProtection,pTest,pFault];
function renderPage(){
  document.title=`${titles[page]} · Motorschakelingen | TSmartLabs`;
  $('#lessonContent').innerHTML=pages[page]();
  bindPage();
}
function bindPage(){
  const finishBox=$('#finishChapter');
  if(finishBox)finishBox.onchange=e=>{
    const previous=!!done[page];done[page]=e.target.checked;
    if(!save()){done[page]=previous;e.target.checked=previous;return}
    renderNav();
  };
  const content=$('#lessonContent');
  content.onclick=e=>{
    const quick=e.target.closest('[data-answer]');
    if(quick){const group=quick.closest('[data-quick-check]');if(group){handleQuickCheck(quick,group);return}}
    const fault=e.target.closest('[data-fault-option]');
    if(fault){handleFaultAnswer(fault);return}
  };
  if(page===2)setupTrainerLab();
  if(page===4)setupMotorDemo();
  if(page===3||page===6)setupChecklists();
  if(page===7)setupFaultLab();
}
function handleQuickCheck(button,group){
  const correct=button.dataset.answer===group.dataset.correct;
  group.querySelectorAll('[data-answer]').forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('wrong','correct')});
  button.setAttribute('aria-pressed','true');button.classList.add(correct?'correct':'wrong');
  const feedback=group.querySelector('[data-feedback]');
  if(feedback){feedback.textContent=correct?group.dataset.explanation:'Niet helemaal. Denk aan de functie of de normale contactstand en probeer opnieuw.';feedback.className='ms-result'+(correct?' good':' bad')}
}
function handleFaultAnswer(button){
  const panel=button.closest('[data-fault-case]');if(!panel)return;
  const c=FAULT_CASES[Number(panel.dataset.case)];if(!c)return;
  const correct=button.dataset.faultOption===c.correct;
  panel.querySelectorAll('[data-fault-option]').forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('wrong','correct')});
  button.setAttribute('aria-pressed','true');button.classList.add(correct?'correct':'wrong');
  const feedback=panel.querySelector('[data-fault-feedback]');
  if(feedback){feedback.textContent=correct?c.feedback:'Denk eerst aan de veilige werkmethode en bepaal of het verschijnsel uit de stuurkring of vermogenskring komt. Probeer opnieuw.';feedback.className='ms-result'+(correct?' good':' bad')}
}
function setupTrainerLab(){
  const select=$('#trainerSelect'),host=$('#msTrainerHost');if(!select||!host)return;
  const update=()=>{
    const key=TRAINER_KEYS.includes(select.value)?select.value:'s4';
    const spec=SPECS[key],schema=SCHEMAS.find(S=>S.n===Number(key.slice(1)));
    if(activeTrainer){activeTrainer.destroy();activeTrainer=null}
    const img=$('#trainerRefImage'),tag=$('#trainerRefTag'),summary=$('#trainerRefSummary');
    if(img&&spec){img.src=spec.img;img.alt=`Origineel EPLAN-schema ${schema.n}: ${schema.title}`}
    if(tag&&schema)tag.textContent=`EPLAN · SCHEMA ${schema.n}`;
    if(summary&&schema)summary.textContent=schema.blurb;
    if(spec)activeTrainer=mountTrainer(host,spec);
  };
  select.onchange=update;update();
}
function setupMotorDemo(){
  const select=$('#motorScenario'),host=$('#terminalPanels');if(!select||!host)return;
  const update=()=>{
    const c=MOTOR_CASES.find(x=>x.id===select.value)||MOTOR_CASES[1];
    $('#motorNetValue').textContent=c.net;$('#motorPlateValue').textContent=c.plate;$('#motorExplanation').textContent=c.explanation;
    const modes=c.mode==='star-delta'?[['star','STER · AANLOOP'],['delta','DRIEHOEK · BEDRIJF']]:[[c.mode,c.mode==='star'?'STER · BEDRIJF':'DRIEHOEK · BEDRIJF']];
    host.innerHTML=modes.map(([mode,label])=>`<figure class="ms-terminal-figure">${terminalBoardSvg(mode,label)}<figcaption>${label}</figcaption></figure>`).join('');
  };
  select.onchange=update;update();
}
function setupChecklists(){
  document.querySelectorAll('[data-checklist]').forEach(group=>{
    const status=document.querySelector(`[data-checklist-status="${group.id}"]`),boxes=[...group.querySelectorAll('input[type="checkbox"]')];
    const update=()=>{const doneCount=boxes.filter(b=>b.checked).length;if(status)status.textContent=`${doneCount} van ${boxes.length} leerpunten aangeduid.`};
    boxes.forEach(b=>b.onchange=update);update();
  });
}
function setupFaultLab(){
  const select=$('#faultSelect'),host=$('#faultCaseHost');if(!select||!host)return;
  select.onchange=()=>{const i=Math.max(0,Math.min(FAULT_CASES.length-1,Number(select.value)||0));host.innerHTML=faultCaseHtml(i)};
}
function renderNav(){
  const nav=$('#lessonNav');if(!nav)return;
  nav.innerHTML=titles.map((t,i)=>`<button type="button" class="${i===page?'active':''}" data-i="${i}" ${i===page?'aria-current="step"':''}><span class="number">${String(i+1).padStart(2,'0')}</span><span>${t}</span><span class="navcheck">${done[i]?'✓':''}</span></button>`).join('');
  nav.querySelectorAll('button').forEach(b=>{b.onclick=()=>go(Number(b.dataset.i))});
  const count=titles.filter((_,i)=>done[i]===true).length,pct=Math.round(count/N*100);
  $('#sideCount').textContent=`${count} / ${N}`;$('#sideBar').style.width=pct+'%';
  $('#rightCount').textContent=pct+'%';$('#rightBar').style.width=pct+'%';
}
function save(){
  try{
    const clean=Object.fromEntries(titles.map((_,i)=>[i,done[i]===true]));
    localStorage.setItem(KEY,JSON.stringify(clean));
    const main=JSON.parse(localStorage.getItem(MAIN)||'{}')||{};main.done=main.done||{};
    main.done.M16=titles.every((_,i)=>clean[i]===true);localStorage.setItem(MAIN,JSON.stringify(main));
    return true;
  }catch(e){alert('Voortgang bewaren is niet gelukt. Controleer of browseropslag is toegestaan.');return false}
}
function go(i){
  if(activeTrainer){activeTrainer.destroy();activeTrainer=null}
  page=Math.max(0,Math.min(N-1,i));render();window.scrollTo({top:0,behavior:'smooth'});$('#sidebar').classList.remove('open');
}
function render(){
  renderPage();renderNav();
  const prev=$('#prev'),next=$('#next');prev.disabled=page===0;
  next.innerHTML=page===N-1?'Terug naar dashboard <svg><use href="#arrow"/></svg>':'Volgend leerdoel <svg><use href="#arrow"/></svg>';
  prev.onclick=()=>go(page-1);
  next.onclick=()=>{if(page===N-1)location.href=document.querySelector('.back').getAttribute('href');else go(page+1)};
}
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
document.addEventListener('click',e=>{if(innerWidth<=800&&!e.target.closest('#sidebar')&&!e.target.closest('#menuBtn'))$('#sidebar').classList.remove('open')});
render();
})();
