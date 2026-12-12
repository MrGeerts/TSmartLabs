/* TSmartLabs · Ontdek-labs M22 + M23 — eerst proberen, dan de regel ontdekken */
(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
function shell(id,title,probeer,body,conclusion){
 return `<section class="lab-card" id="${id}"><div class="lab-head"><div class="lab-kicker">ONTDEK-LAB · EERST PROBEREN, DAN LEZEN</div><h4>${title}</h4><p>${probeer}</p></div><div class="lab-body">${body}<div class="lab-conclusion" data-conclusion>${conclusion}</div></div></section>`;
}
function inject(html){
 const panel=$('.panel'); if(!panel)return;
 const mid=html.match(/<section class="lab-card" id="([^"]+)"/); if(mid&&document.getElementById(mid[1]))return;
 const fin=panel.querySelector('.finish-box');
 const tmp=document.createElement('div'); tmp.innerHTML=html;
 const node=tmp.firstElementChild;
 if(fin&&fin.parentNode)fin.parentNode.insertBefore(node,fin); else panel.appendChild(node);
}
function feed(id,html,cls){const f=$('#'+id); if(!f)return; f.className='lab-feed '+(cls||''); f.innerHTML=html;}
function conclude(id){const c=$(`#${id} [data-conclusion]`); if(c)c.classList.add('show');}

/* ---------- generieke engines ---------- */
function orderLab(id,title,probeer,items,correct,conclusion){
 const shuffled=items.map((t,i)=>({t,i})).sort((a,b)=>((a.i*37+id.length*11)%7)-((b.i*37+id.length*11)%7));
 const body=`<div class="lab-order">${shuffled.map(o=>`<button type="button" class="lab-chip lab-order-item" data-order="${o.i}"><span class="rank">?</span><span>${o.t}</span></button>`).join('')}</div>
 <div class="lab-actions"><button class="lab-btn" data-check>Controleer mijn volgorde</button><button class="lab-btn ghost" data-reset>Opnieuw</button></div>
 <div class="lab-feed" id="${id}Feed" style="margin-top:10px">Klik de stappen aan in de volgorde die jij juist vindt. Er verschijnt telkens je rangnummer.</div>`;
 return {html:shell(id,title,probeer,body,conclusion),init(){
   let seq=[];
   const box=$('#'+id); if(!box)return;
   box.addEventListener('click',e=>{
     const item=e.target.closest('[data-order]');
     if(item){const v=+item.dataset.order; if(seq.includes(v)){seq=seq.filter(x=>x!==v)}else seq.push(v);
       $$('[data-order]',box).forEach(b=>{const idx=seq.indexOf(+b.dataset.order); b.classList.toggle('on',idx>-1); b.querySelector('.rank').textContent=idx>-1?idx+1:'?';});
       feed(id+'Feed',`Je hebt <b>${seq.length} / ${items.length}</b> stappen gerangschikt. Controleer pas als je volgorde volledig is.`,''); return;}
     if(e.target.closest('[data-reset]')){seq=[];$$('[data-order]',box).forEach(b=>{b.classList.remove('on','good','wrong');b.querySelector('.rank').textContent='?'});feed(id+'Feed','Opnieuw. Denk: wat moet éérst gebeuren om de volgende stap veilig te maken?','');return;}
     if(e.target.closest('[data-check]')){
       if(seq.length!==items.length){feed(id+'Feed','Rangschik eerst alle stappen.','warn');return;}
       const ok=seq.every((v,i)=>v===correct[i]);
       $$('[data-order]',box).forEach(b=>{const pos=seq.indexOf(+b.dataset.order); b.classList.add(pos>-1&&correct[pos]===+b.dataset.order?'good':'wrong')});
       if(ok){feed(id+'Feed','<b>Juist!</b> Je volgorde klopt. Lees nu hieronder wat je ontdekt hebt.','ok');conclude(id);}
       else feed(id+'Feed','Nog niet helemaal. De groene stappen staan al goed. Zet de rode opnieuw in de juiste volgorde en controleer weer.','warn');
     }
   });
 }};
}
function scenarioLab(id,title,probeer,scens,conclusion){
 const body=`<div class="lab-scen">${scens.map((s,i)=>`<div class="lab-scen-item"><b>Situatie ${i+1}.</b> <span>${s.q}</span><div class="lab-opts">${s.a.map((a,j)=>`<button type="button" class="lab-chip" data-scen="${i}" data-ans="${j}">${a}</button>`).join('')}</div><div class="lab-feed" id="${id}Fb${i}" style="margin-top:8px">Wat doe je?</div></div>`).join('')}</div>`;
 return {html:shell(id,title,probeer,body,conclusion),init(){
   const box=$('#'+id); if(!box)return; let done=0;
   box.addEventListener('click',e=>{const b=e.target.closest('[data-ans]'); if(!b)return; const i=+b.dataset.scen,j=+b.dataset.ans,s=scens[i];
     $$(`[data-scen="${i}"]`,box).forEach(x=>x.classList.remove('good','wrong'));
     if(j===s.ok){b.classList.add('good'); feed(`${id}Fb${i}`,'<b>Veilige keuze.</b> '+s.why,'ok'); const f=$('#'+id+'Fb'+i); if(f&&!f.dataset.done){f.dataset.done=1; done++; if(done===scens.length)conclude(id);} }
     else{b.classList.add('wrong'); feed(`${id}Fb${i}`,'Dat is riskant. '+s.why,'bad');}
   });
 }};
}

/* ---------- VCA widgets ---------- */
function vcaHazard(){
 const spots=[
  [92,78,'Steiger zonder leuning','Boven aan de steiger ontbreekt de leuning. Vallen van hoogte voorkom je eerst met collectieve bescherming: leuning, tussenregel en plint.'],
  [150,196,'Ladder in een foute hoek','De ladder staat te steil en steekt niet 1 m boven het vlak uit. Juiste hoek: 65° tot 75°, bovenaan vastzetten bij meer dan 25 sporten.'],
  [252,236,'Werken zonder helm','Op een werf is hoofdbescherming nodig waar vallende voorwerpen mogelijk zijn. Ontdek het gevaar vóór het voorwerp valt.'],
  [382,258,'Kabel over het looppad','Een kabel over een looppad is struikelgevaar én kan beschadigd raken. Hang kabels op (bv. S-haken) of leid ze langs de rand.'],
  [520,222,'Open vloeropening','Een opening zonder afdekking of leuning is een valgevaar. Dek stevig af of plaats hekwerk — markeren alleen is de laatste optie.'],
  [646,108,'Gasfles los in de zon','Gasflessen zet je vast, bescherm je tegen warmte en bewaar je gescheiden (zuurstof apart van brandbare gassen). Nooit als “batterij” op de werkplek.'],
  [612,292,'Vluchtweg geblokkeerd','Materiaal voor de nooduitgang blokkeert de vluchtroute. Vluchtwegen blijven altijd vrij — in een noodsituatie telt elke seconde.'],
  [190,64,'Gereedschap op de rand','Gereedschap op een rand kan vallen. Leg niets los op hoogte en houd de zone eronder vrij.']];
 const body=`<div class="lab-grid"><div class="lab-svg-wrap"><svg class="lab-svg" viewBox="0 0 760 340" role="img" aria-label="Werf met acht verborgen gevaren">
  <rect width="760" height="340" fill="#eef4e8"/><rect y="282" width="760" height="58" fill="#d9dfc9"/>
  <rect x="40" y="52" width="170" height="230" fill="#f4ead6" stroke="#c9b99e" stroke-width="2"/><path d="M40 110H210M40 168H210M40 226H210M82 52V282M125 52V282M168 52V282" stroke="#c9b99e" stroke-width="2"/>
  <rect x="560" y="176" width="150" height="34" fill="#8a4a32"/><rect x="500" y="210" width="120" height="26" fill="#5a5448"/>
  <rect x="586" y="238" width="96" height="52" fill="#7c8a99"/><text x="634" y="270" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">NOODUITGANG</text>
  <path d="M230 282 L286 282 L268 176 L246 176Z" fill="#d9c48f" stroke="#a88d4c" stroke-width="2"/>
  <circle cx="252" cy="228" r="17" fill="#f2c94c"/><rect x="238" y="244" width="28" height="38" rx="7" fill="#547ac9"/>
  <path d="M300 282 Q390 246 470 282" stroke="#333" stroke-width="5" fill="none"/>
  <ellipse cx="520" cy="222" rx="42" ry="12" fill="#2e2a24"/><rect x="642" y="72" width="24" height="58" rx="9" fill="#cb4b48"/><circle cx="700" cy="58" r="20" fill="#f2c94c" opacity=".65"/>
  ${spots.map((s,i)=>`<g class="lab-hot" data-spot="${i}" transform="translate(${s[0]} ${s[1]})"><circle class="core" r="15"/><text y="5" text-anchor="middle" font-size="13">?</text></g>`).join('')}
 </svg></div><div class="lab-side"><div class="lab-count" id="vcaHazardCount">0 / ${spots.length} gevaren gevonden</div>
 <div class="lab-panel"><h5>Je ontdekking</h5><p id="vcaHazardText">Klik op een <b>?</b> in de werf. Ontdek eerst alle gevaren — de uitleg verschijnt pas nadat je geklikt hebt.</p></div>
 <div class="lab-actions"><button class="lab-btn ghost" id="vcaHazardReset">Opnieuw zoeken</button></div></div></div>`;
 return {html:shell('vcaHazard','Gevarenjacht op de werf','<b>Probeer eerst:</b> er zitten <b>8 gevaren</b> verstopt in deze werf. Vind ze allemaal voordat je verder leest.',body,'<b>Wat je ontdekt hebt:</b> gevaren herken je door systematisch te kijken: hoogte, looppaden, vluchtwegen, opslag en gedrag. Dat is precies wat een risico-inventarisatie en een LMRA doen — eerst zien, dan pas werken.'),
 init(){let found=new Set(); const box=$('#vcaHazard'); if(!box)return;
  box.addEventListener('click',e=>{const h=e.target.closest('[data-spot]');
   if(h){const i=+h.dataset.spot; h.classList.add('found'); h.querySelector('text').textContent='✓'; found.add(i); $('#vcaHazardText').innerHTML='<b>'+spots[i][2]+'</b><br>'+spots[i][3]; $('#vcaHazardCount').textContent=`${found.size} / ${spots.length} gevaren gevonden`; if(found.size===spots.length){$('#vcaHazardText').innerHTML='<b>Alle gevaren gevonden!</b> Lees hieronder wat je ontdekt hebt.'; conclude('vcaHazard');} return;}
   if(e.target.closest('#vcaHazardReset')){found.clear();$$('[data-spot]',box).forEach(g=>{g.classList.remove('found');g.querySelector('text').textContent='?'});$('#vcaHazardCount').textContent=`0 / ${spots.length} gevaren gevonden`;$('#vcaHazardText').textContent='Opnieuw: kijk systematisch — hoogte, looppaden, vluchtwegen, opslag en gedrag.';}
  });}};
}
function vcaNoise(){
 const body=`<div class="lab-grid"><div class="lab-panel"><div style="display:flex;justify-content:space-between;align-items:end"><div><div class="lab-big"><span id="vcaDb">68</span> <small style="font-size:13px">dB(A)</small></div><p class="lab-note">Sleep en hoor — figuurlijk — hoe snel het te luid wordt.</p></div><b id="vcaNoiseZone" style="color:#2f7d32">Veilige zone</b></div>
 <div class="lab-meter"><span class="lab-needle" id="vcaNeedle" style="left:30%"></span></div><div class="lab-scale"><span>50</span><span>80 · beschikbaar</span><span>85 · dragen</span><span>110</span></div>
 <input class="lab-range" id="vcaNoiseRange" type="range" min="50" max="110" value="68" step="1" aria-label="Geluidsniveau in decibel">
 <div class="lab-chips" style="margin-top:8px">${[['Gesprek',60],['Boormachine',85],['Haakse slijper',98],['Kettingzaag',108]].map(p=>`<button class="lab-chip" data-db="${p[1]}">${p[0]} · ${p[1]} dB</button>`).join('')}</div></div>
 <div class="lab-panel"><h5>Wat moet je doen?</h5><p id="vcaNoiseText">Onder 80 dB(A): geen gehoorbescherming nodig. Blijf wel alert: langdurig geluid stapelt op.</p></div></div>`;
 return {html:shell('vcaNoise','Hoe luid is te luid?','<b>Probeer eerst:</b> sleep naar verschillende toestellen. Wanneer verandert “mag” in “moet”?',body,'<b>Wat je ontdekt hebt:</b> vanaf <b>80 dB(A)</b> moet gehoorbescherming beschikbaar zijn, boven <b>85 dB(A)</b> moet je ze dragen. De grens voel je niet aankomen — daarom meet en beslis je vóór het werk.'),
 init(){const r=$('#vcaNoiseRange'); if(!r)return; const upd=()=>{const v=+r.value;$('#vcaDb').textContent=v;$('#vcaNeedle').style.left=((v-50)/60*100)+'%';
   let z,t,c; if(v<80){z='Veilige zone';c='#2f7d32';t='Onder 80 dB(A): geen gehoorbescherming nodig. Blijf wel alert: langdurig geluid stapelt op.'}else if(v<=85){z='Beschikbaar stellen';c='#a67c00';t='80–85 dB(A): de werkgever stelt gehoorbescherming beschikbaar. Dragen is sterk aangeraden.'}else{z='Verplicht dragen';c='#c0392b';t='Boven 85 dB(A): gehoorbescherming <b>verplicht dragen</b>. Zonder bescherming riskeer je blijvende gehoorschade.'}
   const zn=$('#vcaNoiseZone'); zn.textContent=z; zn.style.color=c; $('#vcaNoiseText').innerHTML=t; if(v>85)conclude('vcaNoise');};
  r.addEventListener('input',upd); $('#vcaNoise').addEventListener('click',e=>{const b=e.target.closest('[data-db]'); if(b){r.value=b.dataset.db; upd();}}); upd(); }};
}
function vcaPbm(){
 const items=['Helm','Veiligheidsbril','Gehoorbescherming','Stofmasker','Handschoenen','Veiligheidsschoenen','Valharnas','Fluohesje'];
 const scens={'Slijpen op de werf':['Helm','Veiligheidsbril','Gehoorbescherming','Stofmasker','Handschoenen','Veiligheidsschoenen'],'Werken op hoogte':['Helm','Veiligheidsschoenen','Valharnas','Fluohesje'],'Rustige montageklus':['Veiligheidsschoenen','Handschoenen']};
 const body=`<div class="lab-chips" id="vcaPbmScen">${Object.keys(scens).map((s,i)=>`<button class="lab-chip ${i===0?'on':''}" data-scen="${s}">${s}</button>`).join('')}</div>
 <div class="lab-grid" style="margin-top:12px"><div class="lab-svg-wrap"><svg class="lab-svg" viewBox="0 0 300 300" role="img" aria-label="Charel die je aankleedt met PBM"><circle cx="150" cy="62" r="28" fill="#f2d5b8" stroke="#a67c52" stroke-width="2"/><path d="M122 54a28 22 0 0 1 56 0l6 8H116z" fill="#e9c46a" stroke="#a88d4c" stroke-width="2"/><rect x="122" y="96" width="56" height="92" rx="14" fill="#e76f51"/><path d="M122 120h56M122 150h56" stroke="#ffd166" stroke-width="7"/><rect x="126" y="188" width="20" height="62" fill="#355070"/><rect x="154" y="188" width="20" height="62" fill="#355070"/><rect x="112" y="248" width="34" height="12" rx="5" fill="#333"/><rect x="154" y="248" width="34" height="12" rx="5" fill="#333"/><text x="150" y="286" text-anchor="middle" font-size="11" font-weight="800" fill="#2f5139">CHAREL</text></svg><div class="lab-result-tags" id="vcaWorn"><span class="lab-tag">Nog niets aangetrokken</span></div></div>
 <div class="lab-side"><div class="lab-panel"><h5>Kleed Charel aan</h5><p>Klik PBM aan of uit. Kies daarna “Controleer”.</p><div class="lab-chips" style="margin-top:8px">${items.map(i=>`<button class="lab-chip" data-pbm="${i}">${i}</button>`).join('')}</div></div>
 <div class="lab-feed" id="vcaPbmFeed">Scenario: <b>Slijpen op de werf</b>. Wat heeft Charel nodig?</div><div class="lab-actions"><button class="lab-btn" id="vcaPbmCheck">Controleer Charel</button><button class="lab-btn ghost" id="vcaPbmReset">Reset</button></div></div></div>`;
 return {html:shell('vcaPbm','Kleed Charel correct aan','<b>Probeer eerst:</b> kies een scenario en trek alleen de PBM aan die daar echt nodig zijn. Te weinig is gevaarlijk — maar “alles” is ook geen nadenken.',body,'<b>Wat je ontdekt hebt:</b> PBM kies je op basis van de risico’s van de taak, niet op gevoel. En onthoud: PBM is de <b>laatste</b> maatregel in de hiërarchie — eerst het gevaar zelf aanpakken.'),
 init(){let scen='Slijpen op de werf',worn=new Set(); const box=$('#vcaPbm'); if(!box)return; const paint=()=>{$('#vcaWorn').innerHTML=worn.size?[...worn].map(i=>`<span class="lab-tag on">${i}</span>`).join(''):'<span class="lab-tag">Nog niets aangetrokken</span>';};
  box.addEventListener('click',e=>{const s=e.target.closest('[data-scen]'); if(s){scen=s.dataset.scen;$$('[data-scen]',box).forEach(x=>x.classList.toggle('on',x===s));feed('vcaPbmFeed',`Scenario: <b>${scen}</b>. Pas Charel aan en controleer.`,'');return;}
   const p=e.target.closest('[data-pbm]'); if(p){const v=p.dataset.pbm; worn.has(v)?worn.delete(v):worn.add(v); p.classList.toggle('on'); paint(); return;}
   if(e.target.closest('#vcaPbmReset')){worn.clear();$$('[data-pbm]',box).forEach(x=>x.classList.remove('on','good','wrong'));paint();feed('vcaPbmFeed','Opnieuw. Denk per risico: ogen, gehoor, longen, handen, voeten, vallen.','');return;}
   if(e.target.closest('#vcaPbmCheck')){const req=scens[scen],missing=req.filter(x=>!worn.has(x)),extra=[...worn].filter(x=>!req.includes(x));
     if(!missing.length&&!extra.length){feed('vcaPbmFeed','<b>Perfect aangekleed!</b> Charel kan veilig starten.','ok');conclude('vcaPbm');}
     else feed('vcaPbmFeed',`${missing.length?'<b>Ontbreekt:</b> '+missing.join(', ')+'. ':''}${extra.length?'<b>Niet nodig hier:</b> '+extra.join(', ')+'.':''}`,'warn');}
  }); paint(); }};
}
function vcaFire(){
 const body=`<div class="lab-grid"><div class="lab-svg-wrap"><svg class="lab-svg" viewBox="0 0 360 260" role="img" aria-label="Branddriehoek"><polygon points="180,28 316,224 44,224" fill="#fff4e0" stroke="#e9c46a" stroke-width="3"/><g class="lab-flame" id="vcaFlame" style="opacity:.12"><path d="M180 92 C202 126 214 142 214 168 a34 34 0 1 1 -68 0 C146 140 160 124 180 92Z" fill="#e76f51"/><path d="M180 130 C192 148 196 156 196 170 a16 16 0 1 1 -32 0 C164 154 170 146 180 130Z" fill="#f4a261"/></g><text x="180" y="246" text-anchor="middle" font-size="11" font-weight="900" fill="#7c4a12">BRAND?</text></svg></div>
 <div class="lab-side"><div class="lab-panel"><h5>Zet de drie zijden aan of uit</h5><div class="lab-result-tags"><button class="lab-chip" data-fire="Brandstof">Brandstof</button><button class="lab-chip" data-fire="Zuurstof">Zuurstof</button><button class="lab-chip" data-fire="Ontsteking">Ontsteking / warmte</button></div></div>
 <div class="lab-feed" id="vcaFireFeed">Er brandt niets. Wat ontbreekt er nog?</div></div></div>`;
 return {html:shell('vcaFire','Laat het vuur ontstaan — en doof het weer','<b>Probeer eerst:</b> welke combinatie doet de vlam echt branden? En welke ene zijde weghalen dooft ze het snelst?',body,'<b>Wat je ontdekt hebt:</b> brand heeft <b>brandstof + zuurstof + ontsteking</b> tegelijk nodig. Eén zijde wegnemen dooft of voorkomt brand. Daarom kies je het blusmiddel op basis van de brandklasse — en blus je een elektrische brand nooit met water.'),
 init(){const on=new Set(); const box=$('#vcaFire'); if(!box)return; box.addEventListener('click',e=>{const b=e.target.closest('[data-fire]'); if(!b)return; const v=b.dataset.fire; on.has(v)?on.delete(v):on.add(v); b.classList.toggle('on');
   const all=on.size===3; $('#vcaFlame').style.opacity=all?1:.12; $('#vcaFlame').style.transform=all?'scale(1.12)':'scale(.85)';
   feed('vcaFireFeed',all?'<b>Brand!</b> Alle drie de zijden zijn aanwezig. Haal er één weg om te doven.':'Nog geen brand: '+(['Brandstof','Zuurstof','Ontsteking'].filter(x=>!on.has(x)).join(' + '))+' ontbreekt.',all?'bad':'warn'); if(all)conclude('vcaFire');}); }};
}
function vcaPicto(){
 const left=[['Ontvlambaar','M'],['Giftig','☠'],['Bijtend','B'],['Schadelijk / irriterend','!'],['Gas onder druk','G'],['Gevaarlijk voor milieu','~']];
 const right=['Doodt bij inslikken of inademen','Veroorzaakt brandwonden aan huid en ogen','Kan gemakkelijk vuur vatten','Irriterende dampen of huidreactie','Cilinder kan ontploffen bij warmte','Giftig voor waterorganismen'];
 const correct=[2,0,1,3,4,5];
 const body=`<div class="lab-match"><div class="lab-match-col">${left.map((p,i)=>`<button class="lab-chip lab-picto" data-pic="${i}"><span class="lab-diamond"><span>${p[1]}</span></span><span>${p[0]}</span></button>`).join('')}</div><div class="lab-match-col">${right.map((r,i)=>`<button class="lab-chip" data-mean="${i}">${r}</button>`).join('')}</div></div><div class="lab-feed" id="vcaPictoFeed" style="margin-top:10px">Klik eerst een pictogram, dan de betekenis die erbij hoort.</div>`;
 return {html:shell('vcaPicto','Match de gevarenpictogrammen','<b>Probeer eerst:</b> verbind elk rood pictogram met de juiste betekenis. Zonder te spieken in de tekst hierboven.',body,'<b>Wat je ontdekt hebt:</b> pictogrammen waarschuwen vóór je een verpakking opent. Herken je ze, dan weet je meteen welke bescherming en opslag nodig is — en dat je vloeistoffen nooit in neutrale flessen bewaart.'),
 init(){let sel=null,matched=0; const box=$('#vcaPicto'); if(!box)return; box.addEventListener('click',e=>{const p=e.target.closest('[data-pic]'),m=e.target.closest('[data-mean]');
   if(p){sel=+p.dataset.pic;$$('[data-pic]',box).forEach(x=>x.classList.toggle('on',x===p));feed('vcaPictoFeed','Pictogram gekozen. Klik nu de betekenis.','');return;}
   if(m&&sel!==null){const mi=+m.dataset.mean; if(correct[sel]===mi){$(`[data-pic="${sel}"]`,box).classList.add('good');m.classList.add('good');m.disabled=true;matched++;sel=null;feed('vcaPictoFeed',matched===left.length?'<b>Alle pictogrammen juist!</b>':'Juist! Nog '+(left.length-matched)+' te gaan.','ok');if(matched===left.length)conclude('vcaPicto');}else{m.classList.add('wrong');setTimeout(()=>m.classList.remove('wrong'),900);feed('vcaPictoFeed','Dat pictogram betekent iets anders. Kijk naar de vorm en het symbool.','bad');}}
  }); }};
}
function vcaSliderLab(){
 const body=`<div class="lab-grid"><div class="lab-panel"><div class="lab-big"><span id="vcaAngle">72</span>°</div><p class="lab-note">Hoek van de ladder tegen de muur</p><input class="lab-range" id="vcaAngleRange" type="range" min="40" max="88" value="72"><div class="lab-meter"><span class="lab-needle" id="vcaAngleNeedle" style="left:66%"></span></div><div class="lab-scale"><span>40° vlak</span><span>65–75° veilig</span><span>88° steil</span></div></div><div class="lab-panel"><h5>Staat deze ladder veilig?</h5><p id="vcaAngleText"></p></div></div>`;
 return {html:shell('vcaLadder','Zet de ladder in de veilige hoek','<b>Probeer eerst:</b> sleep van te vlak naar te steil. In welke zone voelt de ladder “stabiel” aan?',body,'<b>Wat je ontdekt hebt:</b> een ladder plaats je onder <b>65° tot 75°</b>, op een stevige vlakke ondergrond, 1 m boven het vlak uitstekend, met 3 contactpunten bij het klimmen.'),
 init(){const r=$('#vcaAngleRange'); if(!r)return; const upd=()=>{const v=+r.value;$('#vcaAngle').textContent=v;$('#vcaAngleNeedle').style.left=((v-40)/48*100)+'%';$('#vcaAngleText').innerHTML=v<65?'<b>Te vlak.</b> De voet kan wegglijden. Zet de ladder steiler.':v>75?'<b>Te steil.</b> De ladder kan achterover kantelen. Zet ze vlakker.':'<b>Veilige zone!</b> 65–75°: stabiel klimmen, met je gezicht naar de ladder en 3 contactpunten.'; if(v>=65&&v<=75)conclude('vcaLadder');}; r.addEventListener('input',upd); upd(); }};
}
function vcaElectric(){
 const body=`<div class="lab-side"><label class="lab-switch"><span>Fout: isolatie van het toestel is defect</span><button class="lab-chip" data-el="fault" type="button">Uit</button></label><label class="lab-switch"><span>Aarding aangesloten</span><button class="lab-chip on" data-el="earth" type="button">Aan</button></label><label class="lab-switch"><span>Differentieel 30 mA aanwezig</span><button class="lab-chip on" data-el="diff" type="button">Aan</button></label></div><div class="lab-feed" id="vcaElFeed" style="margin-top:10px">Zet de fout aan en ontdek welke bescherming je redt.</div>`;
 return {html:shell('vcaElectric','Wat redt je bij een isolatiefout?','<b>Probeer eerst:</b> maak een isolatiefout en schakel daarna aarding of differentieel uit. Wanneer wordt het echt gevaarlijk?',body,'<b>Wat je ontdekt hebt:</b> isolatie voorkomt contact, aarding leidt foutstroom weg en de differentieel schakelt razendsnel uit. Bescherming werkt in lagen — één laag uitschakelen verhoogt het risico meteen.'),
 init(){const st={fault:false,earth:true,diff:true}; const box=$('#vcaElectric'); if(!box)return; const upd=()=>{let h,c; if(!st.fault){h='Geen fout: het toestel werkt normaal. Zet de isolatiefout aan om te testen.';c='';}else if(st.diff){h='<b>Differentieel slaat uit!</b> De fout wordt in milliseconden afgeschakeld. Controleer het toestel vóór je opnieuw inschakelt.';c='ok';conclude('vcaElectric');}else if(st.earth){h='<b>De aarding leidt de foutstroom weg</b> en de automaat kan uitschakelen — maar zonder differentieel blijft er risico. Laat het toestel nakijken.';c='warn';}else{h='<b>GEVAAR: elektrocutie!</b> Defecte isolatie zonder aarding en zonder differentieel: de behuizing staat onder spanning.';c='bad';conclude('vcaElectric');} feed('vcaElFeed',h,c);};
  box.addEventListener('click',e=>{const b=e.target.closest('[data-el]'); if(!b)return; const k=b.dataset.el; st[k]=!st[k]; b.classList.toggle('on',st[k]); b.textContent=st[k]?'Aan':'Uit'; upd();}); upd(); }};
}

/* ---------- Kappen & slijpen widgets ---------- */
function ksExplorer(){
 const parts=[['Slijpschijf','Snijdt en slijpt het materiaal. Controleer vóór gebruik op scheuren en kies de juiste schijf voor materiaal en taak. Nooit een beschadigde schijf gebruiken.'],['Beschermkap','Vangt vonken en stukjes op en schermt de schijf af. Altijd gemonteerd, correct gericht en nooit verwijderen om “beter te zien”.'],['Motorhuis','Motor + tandwielkast drijven de as aan. Houd ventilatieopeningen vrij en laat het toestel nooit oververhit verder draaien.'],['Schakelaar & snoer','Controleer snoer en schakelaar vóór elke start. Een defect snoer of een schakelaar die blijft hangen = niet gebruiken en melden.'],['Zijhandgreep','Geeft de tweede hand houvast en controle. Altijd monteren: twee handen aan het toestel voorkomt wegdraaien bij vastlopen.'],['As / spindel','Brengt de draaibeweging over op de schijf. Schijf alleen wisselen met uitgeschakelde, uitgetrokken slijper en de juiste sleutels.']];
 const body=`<div class="lab-grid"><div class="lab-svg-wrap"><svg class="lab-svg" viewBox="0 0 760 330" role="img" aria-label="Interactieve haakse slijper"><circle cx="170" cy="130" r="92" fill="#f6efe2" stroke="#cb4b48" stroke-width="7"/><g><animateTransform attributeName="transform" type="rotate" from="0 170 130" to="360 170 130" dur="2.4s" repeatCount="indefinite"/><path d="M170 52V208M92 130H248M115 75L225 185M225 75L115 185" stroke="#8a7a5c" stroke-width="3" opacity=".55"/></g><circle cx="170" cy="130" r="20" fill="#5a5448"/><path d="M92 78a92 92 0 0 1 156 0" fill="#7a7466" opacity=".5"/><rect x="242" y="98" width="172" height="66" rx="15" fill="#547ac9" stroke="#3d5a82" stroke-width="2.5"/><rect x="330" y="164" width="22" height="78" rx="5" fill="#3d5a82"/><rect x="414" y="116" width="42" height="24" rx="6" fill="#8a5a12"/><path d="M456 126 C540 110 590 150 680 132" stroke="#333" stroke-width="5" fill="none"/>
 ${[[118,92],[170,48],[330,130],[435,128],[341,228],[170,130]].map((p,i)=>`<g class="lab-hot" data-part="${i}" transform="translate(${p[0]} ${p[1]})"><circle class="core" r="15"/><text y="5" text-anchor="middle" font-size="12">${i+1}</text></g>`).join('')}</svg></div>
 <div class="lab-side"><div class="lab-count" id="ksPartCount">0 / ${parts.length} onderdelen ontdekt</div><div class="lab-panel"><h5 id="ksPartName">Klik een nummer op de slijper</h5><p id="ksPartText">Ontdek elk onderdeel: wat het doet en wat je eraan controleert vóór je start.</p></div></div></div>`;
 return {html:shell('ksExplorer','Verken de haakse slijper van dichtbij','<b>Probeer eerst:</b> klik alle genummerde onderdelen aan. Kun je bij elk deel zeggen wat je eraan controleert?',body,'<b>Wat je ontdekt hebt:</b> een veilige start begint met een controle-rondje: schijf, kap, snoer, schakelaar en handgrepen. Dat rondje is letterlijk de eerste regels van de veiligheidsfiche in onderdeel 03.'),
 init(){let found=new Set(); const box=$('#ksExplorer'); if(!box)return; box.addEventListener('click',e=>{const h=e.target.closest('[data-part]'); if(!h)return; const i=+h.dataset.part; h.classList.add('found'); found.add(i); $('#ksPartName').textContent=(i+1)+' · '+parts[i][0]; $('#ksPartText').textContent=parts[i][1]; $('#ksPartCount').textContent=`${found.size} / ${parts.length} onderdelen ontdekt`; if(found.size===parts.length)conclude('ksExplorer');}); }};
}
function ksDisc(){
 const discs=['Diamantschijf (segment)','Doorslijpschijf metaal 1 mm','Dikke slijpschijf (afbramen)','Lamellenschijf'];
 const body=`<div class="lab-panel"><h5>1 · Kies je opdracht</h5><div class="lab-chips"><button class="lab-chip on" data-mat="Beton snijden">Beton snijden</button><button class="lab-chip" data-mat="Metaal snijden">Metaal snijden</button><button class="lab-chip" data-mat="Metaal afbramen">Metaal afbramen / slijpen</button><button class="lab-chip" data-mat="Tegels snijden">Tegels snijden</button></div>
 <h5 style="margin-top:12px">2 · Welke schijf monteer je?</h5><div class="lab-chips">${discs.map(d=>`<button class="lab-chip" data-disc="${d}">${d}</button>`).join('')}</div></div>
 <div class="lab-feed" id="ksDiscFeed" style="margin-top:10px">Opdracht: <b>Beton snijden</b>. Kies een schijf.</div><div class="lab-actions"><button class="lab-btn" id="ksDiscCheck">Controleer schijf</button></div>`;
 return {html:shell('ksDisc','Kies de juiste schijf voor de klus','<b>Probeer eerst:</b> verander de opdracht en voorspel telkens welke schijf past. Controleer pas daarna.',body,'<b>Wat je ontdekt hebt:</b> de schijf hoort bij materiaal én taak: diamant voor steen/beton/tegels, dunne doorslijpschijf voor metaal snijden, dikke slijp- of lamellenschijf om af te bramen. Een verkeerde schijf kan breken of terugslaan.'),
 init(){let mat='Beton snijden',disc=null; const need={'Beton snijden':'Diamantschijf (segment)','Tegels snijden':'Diamantschijf (segment)','Metaal snijden':'Doorslijpschijf metaal 1 mm','Metaal afbramen':'Dikke slijpschijf (afbramen)'}; const box=$('#ksDisc'); if(!box)return;
  box.addEventListener('click',e=>{const m=e.target.closest('[data-mat]'); if(m){mat=m.dataset.mat;$$('[data-mat]',box).forEach(x=>x.classList.toggle('on',x===m));feed('ksDiscFeed',`Opdracht: <b>${mat}</b>. Kies een schijf.`,'');return;}
   const d=e.target.closest('[data-disc]'); if(d){disc=d.dataset.disc;$$('[data-disc]',box).forEach(x=>x.classList.toggle('on',x===d));return;}
   if(e.target.closest('#ksDiscCheck')){ if(!disc){feed('ksDiscFeed','Kies eerst een schijf.','warn');return;} if(disc===need[mat]||(mat==='Metaal afbramen'&&disc==='Lamellenschijf')){feed('ksDiscFeed',`<b>Juiste schijf voor “${mat}”!</b> Controleer ze nog op schade en maximum toerental.`,'ok');conclude('ksDisc');} else feed('ksDiscFeed',`<b>Niet veilig voor “${mat}”.</b> Een ${disc.toLowerCase()} past niet bij dit materiaal/deze taak en kan breken, vastlopen of terugslaan.`,'bad'); }
  }); }};
}
function ksGroove(){
 const body=`<div class="lab-grid"><div class="lab-svg-wrap"><svg class="lab-svg" viewBox="0 0 360 300" role="img" aria-label="Doorsnede van muur met sleuf en buis"><rect x="52" y="28" width="256" height="236" fill="#ece7dc" stroke="#b8b1a2" stroke-width="2"/><rect id="ksGrooveRect" x="130" y="28" width="100" height="90" fill="#cb4b48" opacity=".88"/><circle id="ksPipe" cx="180" cy="80" r="26" fill="#547ac9" stroke="#2f4a73" stroke-width="4"/><circle cx="180" cy="80" r="9" fill="#dbeafe"/><text x="180" y="284" text-anchor="middle" font-size="11" font-weight="800" fill="#6b6455">doorsnede: muur · sleuf (rood) · buis (blauw)</text></svg>
 <div class="lab-scale"><span>Sleuf moet de buis + speling + dekking kunnen bevatten</span></div></div>
 <div class="lab-side"><div class="lab-panel"><h5>Buisdiameter</h5><div class="lab-chips">${[16,20,25,32].map((d,i)=>`<button class="lab-chip ${i===1?'on':''}" data-pipe="${d}">${d} mm</button>`).join('')}</div>
 <h5 style="margin-top:10px">Sleufbreedte: <span id="ksWVal">56</span> mm</h5><input class="lab-range" id="ksW" type="range" min="24" max="90" value="56">
 <h5>Sleufdiepte: <span id="ksDVal">38</span> mm</h5><input class="lab-range" id="ksD" type="range" min="14" max="70" value="38">
 <h5>Richting</h5><div class="lab-chips"><button class="lab-chip on" data-dir="Verticaal">Verticaal</button><button class="lab-chip" data-dir="Horizontaal">Horizontaal</button></div></div>
 <div class="lab-feed" id="ksGrooveFeed"></div></div></div>`;
 return {html:shell('ksGroove','Ontwerp je sleuf: breed, diep, sterk','<b>Probeer eerst:</b> maak de sleuf eens veel te smal, dan veel te diep en dan horizontaal. Wat zegt de controle telkens?',body,'<b>Wat je ontdekt hebt:</b> een goede sleuf is <b>buis + speling</b> breed en diep genoeg voor dekking, maar nooit zo diep dat de muur verzwakt. En: sleuven lopen <b>verticaal</b> — horizontale sleuven snijden de dragende muur door.'),
 init(){let pipe=20,dir='Verticaal'; const box=$('#ksGroove'); if(!box)return; const upd=()=>{const w=+$('#ksW').value,d=+$('#ksD').value; $('#ksWVal').textContent=w; $('#ksDVal').textContent=d;
   const gr=$('#ksGrooveRect'),pc=$('#ksPipe'); const gw=Math.max(28,w*1.55),gd=Math.max(24,d*2.15); gr.setAttribute('x',180-gw/2); gr.setAttribute('width',gw); gr.setAttribute('height',gd); pc.setAttribute('r',pipe*.82); pc.setAttribute('cy',28+Math.min(gd-14,pipe*.82+10));
   const needW=pipe+18,needD=pipe+12; let msgs=[],cls='ok';
   if(w<needW){msgs.push(`Te smal: je hebt minstens ±${needW} mm nodig (buis ${pipe} mm + speling).`);cls='bad';}
   if(d<needD){msgs.push(`Te ondiep: minstens ±${needD} mm voor buis + dekking.`);cls=cls==='bad'?'bad':'warn';}
   if(d>48){msgs.push('Te diep: je verzwakt de muur. Minder diep, of overleg over de opbouw.');cls='bad';}
   if(dir==='Horizontaal'){msgs.push('Horizontaal is nefast voor de stevigheid: kies een verticaal traject.');cls='bad';}
   if(!msgs.length){msgs.push(`<b>Goede sleuf!</b> ${w} × ${d} mm voor een buis van ${pipe} mm, verticaal: de buis past met speling en de muur blijft sterk.`);conclude('ksGroove');}
   feed('ksGrooveFeed',msgs.join('<br>'),cls);};
  box.addEventListener('input',upd); box.addEventListener('click',e=>{const p=e.target.closest('[data-pipe]'); if(p){pipe=+p.dataset.pipe;$$('[data-pipe]',box).forEach(x=>x.classList.toggle('on',x===p));upd();} const d=e.target.closest('[data-dir]'); if(d){dir=d.dataset.dir;$$('[data-dir]',box).forEach(x=>x.classList.toggle('on',x===d));upd();}}); upd(); }};
}
function ksScanner(){
 const pipes=[[25,'Elektriciteitsleiding','#e9c46a'],[55,'Waterleiding','#4ea8de'],[79,'Gasleiding','#e76f51']];
 const body=`<div class="lab-svg-wrap"><svg class="lab-svg" viewBox="0 0 760 280" role="img" aria-label="Muur waarin verborgen leidingen zitten"><rect x="36" y="30" width="688" height="205" fill="#ece7dc" stroke="#b8b1a2" stroke-width="2"/>
 ${pipes.map((p,i)=>`<g id="ksPipe${i}" opacity=".12"><rect x="${36+688*p[0]/100-13}" y="42" width="26" height="180" fill="${p[2]}"/><text x="${36+688*p[0]/100}" y="252" text-anchor="middle" font-size="10.5" font-weight="900" fill="#5b5344">${p[1]}</text></g>`).join('')}
 <g id="ksDetector"><rect x="-34" y="96" width="68" height="58" rx="10" fill="#2f5139"/><circle cx="0" cy="118" r="11" fill="#ffd166"/><text y="146" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">SCAN</text></g>
 <text x="380" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#6b6455">Sleep de leidingzoeker traag over de muur</text></svg></div>
 <input class="lab-range" id="ksScan" type="range" min="0" max="100" value="4"><div class="lab-feed" id="ksScanFeed">Nog niets gevonden. Sleep traag: een zoeker “ziet” alleen vlak onder zich.</div>
 <div class="lab-panel" style="margin-top:10px"><h5>Waar slijp je de sleuf?</h5><div class="lab-chips"><button class="lab-chip" data-zone="links">Links (vrije zone)</button><button class="lab-chip" data-zone="midden">Midden van de muur</button><button class="lab-chip" data-zone="rechts">Rechts, vlak naast de deur</button></div></div>`;
 return {html:shell('ksScanner','Scan de muur vóór je slijpt','<b>Probeer eerst:</b> sleep de leidingzoeker over de hele muur. Vind alle verborgen leidingen en kies pas daarna waar je sleuf komt.',body,'<b>Wat je ontdekt hebt:</b> in renovatie controleer je altijd eerst met een leidingzoeker. Een water-, gas- of elektriciteitsleiding doorslijpen is gevaarlijk en duur — de veilige sleuf kies je op een <b>vrije, gescande</b> plaats.'),
 init(){let found=new Set(); const box=$('#ksScanner'); if(!box)return; const upd=()=>{const v=+$('#ksScan').value; const det=$('#ksDetector'); det.setAttribute('transform',`translate(${36+688*v/100} 0)`);
   pipes.forEach((p,i)=>{if(Math.abs(v-p[0])<8){found.add(i);$('#ksPipe'+i).setAttribute('opacity',1);}});
   feed('ksScanFeed',found.size?`<b>${found.size} / ${pipes.length} leidingen gevonden:</b> ${[...found].map(i=>pipes[i][1]).join(', ')}. ${found.size===3?'Kies nu een vrije plaats voor je sleuf.':'Scan verder tot je alles gevonden hebt.'}`:'Nog niets gevonden. Sleep traag: een zoeker “ziet” alleen vlak onder zich.',found.size===3?'ok':'');};
  $('#ksScan').addEventListener('input',upd); box.addEventListener('click',e=>{const z=e.target.closest('[data-zone]'); if(!z)return; if(found.size<3){feed('ksScanFeed','Scan eerst de volledige muur. Zonder scan is elke keuze gokken.','warn');return;}
   if(z.dataset.zone==='links'){feed('ksScanFeed','<b>Veilige keuze!</b> Links is gescand en vrij van leidingen. Teken daar je verticale sleuf af.','ok');conclude('ksScanner');}else feed('ksScanFeed','<b>Daar loopt een leiding!</b> Bekijk de scan opnieuw en kies een vrije zone.','bad');}); upd(); }};
}
function ksPressure(){
 const body=`<div class="lab-grid"><div class="lab-panel"><h5>Druk op de schijf: <span id="ksPVal">4</span> / 10</h5><input class="lab-range" id="ksP" type="range" min="0" max="10" value="4"><h5>Hoek van de schijf: <span id="ksAVal">22</span>°</h5><input class="lab-range" id="ksA" type="range" min="0" max="60" value="22"><div class="lab-meter"><span class="lab-needle" id="ksRiskNeedle" style="left:28%"></span></div><div class="lab-scale"><span>Rustig</span><span>Werkt goed</span><span>Overbelasting / terugslag</span></div></div>
 <div class="lab-panel"><h5>Wat doet de slijper?</h5><p id="ksPText"></p></div></div>`;
 return {html:shell('ksPressure','Voel de juiste druk en hoek','<b>Probeer eerst:</b> duw de druk naar 10 en zet de hoek op 0°. Wat voorspelt de meter — en waarom is dat gevaarlijk?',body,'<b>Wat je ontdekt hebt:</b> slijpen is <b>langslopen met lichte druk</b> onder een kleine hoek. Hard drukken maakt de schijf heet, ongelijk en grijpt plots — dat is het begin van terugslag (kickback).'),
 init(){const upd=()=>{const p=+$('#ksP').value,a=+$('#ksA').value;$('#ksPVal').textContent=p;$('#ksAVal').textContent=a; let risk=p*8.5+(a<8?22:a>38?20:0); risk=Math.min(100,risk);$('#ksRiskNeedle').style.left=risk+'%';
   $('#ksPText').innerHTML=risk>72?'<b>Overbelasting!</b> De schijf wordt heet, slijt scheef en kan vastgrijpen: terugslag. Druk minder en laat de schijf het werk doen.':risk<22?'<b>Te voorzichtig.</b> De schijf neemt nauwelijks materiaal weg. Iets meer geleide druk mag.':'<b>Goed aan het slijpen.</b> Lichte, geleide druk en een kleine hoek: gelijkmatige afname zonder de schijf te forceren.'; if(risk>=22&&risk<=72)conclude('ksPressure');};
  $('#ksPressure').addEventListener('input',upd); upd(); }};
}

/* ---------- injectie per onderdeel ---------- */
window.initVcaDiscover=function(page){
 try{
  if(page===0)inject(vcaHazard().html),initLast('vcaHazard');
  else if(page===1){const w=orderLab('vcaPermit','Doorloop een werkvergunning in de juiste volgorde','<b>Probeer eerst:</b> zet de vijf stappen van een werkvergunning in de volgorde waarin ze echt gebeuren.',['Vergunning op de werkplek houden tijdens het werk','Werk en gevaren bespreken','Na het werk afsluiten en controleren','Maatregelen afspreken en schriftelijk vastleggen','Ondertekenen door aannemer en uitvoerders'],[1,3,4,0,2],'<b>Wat je ontdekt hebt:</b> een werkvergunning is geen papier achteraf: bespreken → afspreken en vastleggen → ondertekenen → op de werkplek houden → afsluiten. Ze is doorgaans 1 dag geldig.'); inject(w.html); w.init();}
  else if(page===2){const w=scenarioLab('vcaGedrag','Zie je het gebeuren? Grijp in.','<b>Probeer eerst:</b> kies wat jij doet. Veilig gedrag betekent ook: elkaar aanspreken.',[{q:'Een collega slijpt zonder veiligheidsbril “want het is maar even”.',a:['Niets zeggen, het is zijn keuze','Hem vriendelijk stoppen en een bril laten halen','Zelf ook je bril afzetten'],ok:1,why:'Waarschuw en grijp in bij gevaarlijke handelingen. “Maar even” is precies hoe ongevallen gebeuren.'},{q:'Je vindt de werkplek vol kabels en restanten na de vorige ploeg.',a:['Er gewoon doorheen werken','Eerst orde scheppen en melden wat niet klopt','Alles op een hoop duwen in de vluchtweg'],ok:1,why:'Orde en netheid voorkomen struikelen en incidenten — en vluchtwegen blijven altijd vrij.'}],'<b>Wat je ontdekt hebt:</b> veiligheidsgedrag is melden, waarschuwen en orde houden. Niet wegkijken, wél aanspreken.'); inject(w.html); w.init();}
  else if(page===3){const w=orderLab('vcaHierarchy','Bouw de maatregelenhiërarchie','<b>Probeer eerst:</b> rangschik van sterkste naar zwakste maatregel. Wat werkt ook als iemand even niet oplet?',["PBM dragen","Gevaar wegnemen (eliminatie)","Gevaar vervangen door veiliger alternatief (substitutie)","Afschermen, ventileren, beveiligen (technisch)","Werk organiseren, plannen en instrueren","Veilig gedrag afspreken"],[1,2,3,4,5,0],'<b>Wat je ontdekt hebt:</b> hoe hoger in de hiërarchie, hoe betrouwbaarder: het gevaar zelf wegnemen werkt altijd. PBM en gedrag komen laatst, omdat ze afhangen van mensen.'); inject(w.html); w.init();}
  else if(page===4){inject(vcaNoise().html); initNoise();}
  else if(page===5){inject(vcaPbm().html); initPbm();}
  else if(page===6){const w=scenarioLab('vcaMachine','Start je deze machine?','<b>Probeer eerst:</b> beslis bij elke machine: starten of niet?',[{q:'De beschermkap van een slijpmachine is gebarsten, maar de schijf draait nog.',a:['Starten, voorzichtig werken','Niet starten: melden en buiten gebruik stellen'],ok:1,why:'Veiligheidsvoorzieningen mag je nooit omzeilen of zelf wijzigen. Defect = melden.'},{q:'Een machine heeft een gekeurd label en een werkende noodstop.',a:['Starten na je normale controle','Niet starten, keuringen zijn onbetrouwbaar'],ok:0,why:'Keuring, onderhoud en noodstop in orde? Dan start je na je eigen controle volgens instructie.'}],'<b>Wat je ontdekt hebt:</b> arbeidsmiddelen gebruik je alleen gekeurd, compleet en met werkende beveiligingen. Een defect beveiligingsmiddel = stop.'); inject(w.html); w.init();}
  else if(page===7){inject(vcaSliderLab().html); initLadder();}
  else if(page===8){inject(vcaPicto().html); initPicto();}
  else if(page===9){inject(vcaElectric().html); initElectric();}
  else if(page===10){inject(vcaFire().html); initFire();}
  else if(page===11){const w=scenarioLab('vcaOngeval','Bijna-ongeval of ongeval: wat nu?','<b>Probeer eerst:</b> een near miss is gratis lesmateriaal — als je ze gebruikt.',[{q:'Een plank valt naast je naar beneden. Niemand is geraakt.',a:['Opgelucht verder werken','Melden als near miss en de zone beveiligen'],ok:1,why:'Een near miss had onder andere omstandigheden schade veroorzaakt. Melden voorkomt herhaling mét letsel.'},{q:'Een collega snijdt zich licht aan een scherpe rand.',a:['Pleister erop en niets noteren','Verzorgen, melden en de scherpe rand wegnemen'],ok:1,why:'Elk ongeval meld en registreer je — en je neemt de oorzaak weg, niet alleen het gevolg.'}],'<b>Wat je ontdekt hebt:</b> melden is geen klikken, maar voorkomen dat de volgende wél geraakt wordt.'); inject(w.html); w.init();}
  else if(page===12){const w=orderLab('vcaEvac','Evacueer in de juiste volgorde','<b>Probeer eerst:</b> het alarm klinkt. Wat doe je eerst — en wat doe je pas helemaal op het einde?',["Je aanwezigheid melden op de verzamelplaats","Werktuigen uitzetten en je werk veilig stoppen","Rustig naar de verzamelplaats gaan (geen lift)","Alarm geven volgens de afgesproken procedure","Pas terugkeren nadat daar toestemming voor is gegeven"],[1,3,2,0,4],'<b>Wat je ontdekt hebt:</b> stop veilig, alarmeer, evacueer zonder lift, meld je op de verzamelplaats en keer pas terug na toestemming. Persoonlijke spullen ophalen hoort nooit in deze volgorde thuis.'); inject(w.html); w.init();}
 }catch(e){console.warn('Ontdek-lab VCA:',e)}
 function initLast(){}
 function initNoise(){const w=vcaNoise(); /* html al geinjecteerd, alleen init opnieuw binden */ bindNoise();}
 function bindNoise(){const r=$('#vcaNoiseRange'); if(!r||r.dataset.bound)return; r.dataset.bound=1; const upd=()=>{const v=+r.value;$('#vcaDb').textContent=v;$('#vcaNeedle').style.left=((v-50)/60*100)+'%';let z,t,c; if(v<80){z='Veilige zone';c='#2f7d32';t='Onder 80 dB(A): geen gehoorbescherming nodig. Blijf wel alert: langdurig geluid stapelt op.'}else if(v<=85){z='Beschikbaar stellen';c='#a67c00';t='80–85 dB(A): de werkgever stelt gehoorbescherming beschikbaar. Dragen is sterk aangeraden.'}else{z='Verplicht dragen';c='#c0392b';t='Boven 85 dB(A): gehoorbescherming <b>verplicht dragen</b>. Zonder bescherming riskeer je blijvende gehoorschade.'} const zn=$('#vcaNoiseZone'); if(zn){zn.textContent=z;zn.style.color=c} $('#vcaNoiseText').innerHTML=t; if(v>85)conclude('vcaNoise');}; r.addEventListener('input',upd); $('#vcaNoise').addEventListener('click',e=>{const b=e.target.closest('[data-db]'); if(b){r.value=b.dataset.db;upd();}}); upd();}
 function initPbm(){vcaPbm().init();}
 function initLadder(){vcaSliderLab().init();}
 function initPicto(){vcaPicto().init();}
 function initElectric(){vcaElectric().init();}
 function initFire(){vcaFire().init();}
 // hazard init apart (page 0)
 if(page===0){const w=vcaHazard(); w.init();}
};

window.initKsDiscover=function(page){
 try{
  if(page===0){const w=ksScanner(); inject(w.html); w.init();}
  else if(page===1){const w=ksGroove(); inject(w.html); w.init();}
  else if(page===2){const w=ksExplorer(); inject(w.html); w.init();}
  else if(page===3){const w=ksDisc(); inject(w.html); w.init();}
  else if(page===4){const w=orderLab('ksOrder','Zet de werkwijze in de juiste volgorde','<b>Probeer eerst:</b> van aftekenen tot afwerken — wat moet eerst en waarom?',["Sleuf uittekenen en leidingen zoeken","Randen en bodem glad slijpen en controleren","Met de haakse slijper de sleuflijnen snijden","Tussenstuk uitbreken en de sleuf schoonmaken","Leiding plaatsen en sleuf afwerken"],[0,2,3,1,4],'<b>Wat je ontdekt hebt:</b> uitzetten en scannen vóór je snijdt, schoonmaken vóór je plaatst, en pas slijpen als de vorm er is. Volgorde is veiligheid én kwaliteit.'); inject(w.html); w.init(); const g=ksGroove(); inject(g.html); g.init();}
  else if(page===5){const w=ksPressure(); inject(w.html); w.init();}
  else if(page===6){const w=scenarioLab('ksStop','Stop of doorwerken?','<b>Probeer eerst:</b> bij slijpen beslis je in seconden. Wanneer stop je onmiddellijk?',[{q:'De beschermkap zit los en rammelt tijdens het slijpen.',a:['Doorwerken, hij zit er nog op','Onmiddellijk stoppen, slijper uit en pas verder na herstel'],ok:1,why:'Een losse kap beschermt niet. Stop, laat de schijf stilstaan en herstel of meld.'},{q:'De schijf loopt vast en de slijper trekt plots opzij.',a:['Harder drukken om los te komen','Steving vasthouden, loslaten, schijf laten uitdraaien en oorzaak zoeken'],ok:1,why:'Dat is terugslag. Forceren maakt het erger: controle houden, stoppen en de oorzaak wegnemen.'}],'<b>Wat je ontdekt hebt:</b> stopcriteria ken je vóór je start: kap defect, schijf beschadigd, werkstuk los of een onveilig gevoel = stoppen en melden.'); inject(w.html); w.init();}
  else if(page===7){const w=ksDisc(); inject(w.html); w.init();}
 }catch(e){console.warn('Ontdek-lab KS:',e)}
};
})();
