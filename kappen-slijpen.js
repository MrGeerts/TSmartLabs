/* TSmartLabs M23 · Kappen & slijpen · volledige herbouw op basis van Dobbit TV “Elektriciteit zelf plaatsen 1/2 en 2/2” */
const chapters=[
  'Welkom & veiligheid',
  'Uitzetten op de muur',
  'De haakse slijper',
  'Slijpen: sleuven maken',
  'Kappen: openingen maken',
  'Inbouwbakjes met gips',
  'Materiaal: buizen & kabeldikten',
  'Schakelingen voor verlichting',
  'Leidingen trekken & afwerken',
  'Veiligheid in de praktijk',
  'Oefenen & kennistest'
];
const stateKey='tsm-kappen-slijpen-progress-v2';
const moduleKey='tsm-voltlab-v2-modules';
let progress={};
try{progress=JSON.parse(localStorage.getItem(stateKey)||'{}')||{}}catch(e){progress={}}
let selected=(location.pathname==='/'||(location.pathname.endsWith('/index.html')&&!location.pathname.includes('/voltlab/')))?1:0;
const dashboard=document.body.dataset.dashboard||'index.html';
document.querySelectorAll('a[href="index.html"]').forEach(a=>a.href=dashboard);

const panel=(c)=>`<section class="panel">${c}</section>`;
const chapterLine=(n,label='THEORIE')=>`<div class="chapter-line"><span>ONDERDEEL ${String(n+1).padStart(2,'0')} / ${chapters.length}</span><span>${label}</span></div>`;
const banner=(t,c,cls,ico)=>`<div class="ks-banner ${cls||''}"><div class="ico">${ico||'⚠'}</div><p><b>${t}</b> ${c}</p></div>`;
const info=(t,c)=>`<div class="ks-info"><div class="ico">●</div><p><b>${t}</b> ${c}</p></div>`;
const finish=()=>`<div class="finish-box"><p><strong>Klaar met dit onderdeel?</strong><br>Markeer het als doorgenomen. Je kunt dit later altijd aanpassen.</p><button class="complete-button ${progress[selected]?'done':''}" id="completeChapter" type="button">${progress[selected]?'✓ Onderdeel afgerond':'Onderdeel afronden'}</button></div>`;

/* =====================================================================
   HOOGKWARTE SVG-VISUALISATIES
   ===================================================================== */
function heroSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 330" role="img" aria-label="Haakse slijper die een verticale sleuf in een muur kapt, met leiding in de sleuf en een inbouwbak">
  <defs>
   <pattern id="ksHeroBricks" width="62" height="36" patternUnits="userSpaceOnUse">
    <rect width="62" height="36" fill="#e9e4da"/>
    <path d="M0 0H62M0 18H62M0 36H62M31 0V18M0 18H31M31 18V36M62 18V36" stroke="#cfc8ba" stroke-width="1"/>
   </pattern>
   <marker id="ksHeroArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#75982f"/></marker>
  </defs>
  <!-- muur -->
  <rect x="60" y="30" width="640" height="270" rx="6" fill="url(#ksHeroBricks)" stroke="#bdb5a6" stroke-width="2"/>
  <text x="380" y="316" text-anchor="middle" font-size="11" fill="#8a8578" font-weight="800">muur met verticale sleuf</text>
  <!-- verticale sleuf -->
  <rect x="368" y="48" width="44" height="232" fill="#cb4b48" opacity=".9"/>
  <rect x="368" y="48" width="44" height="12" fill="#a15331"/>
  <text x="412" y="296" text-anchor="middle" font-size="10.5" fill="#a15331" font-weight="800">sleuf</text>
  <!-- leiding in sleuf -->
  <line x1="380" y1="96" x2="444" y2="96" stroke="#547ac9" stroke-width="8" stroke-linecap="round"/>
  <line x1="380" y1="96" x2="444" y2="96" stroke="#dbeafe" stroke-width="3" stroke-linecap="round"/>
  <text x="412" y="112" text-anchor="middle" font-size="9" fill="#2f4a73" font-weight="800">voorbedrade buis</text>
  <!-- inbouwbak links in muur -->
  <rect x="150" y="150" width="80" height="90" rx="4" fill="#fbfdf9" stroke="#5a5448" stroke-width="3"/>
  <circle cx="190" cy="175" r="9" fill="none" stroke="#5a5448" stroke-width="2.4"/>
  <circle cx="190" cy="205" r="9" fill="none" stroke="#5a5448" stroke-width="2.4"/>
  <text x="190" y="258" text-anchor="middle" font-size="10" fill="#5a5448" font-weight="800">inbouwbak</text>
  <!-- haakse slijper (links schuin op sleuf) -->
  <g transform="rotate(-14 300 120)">
   <rect x="236" y="86" width="128" height="56" rx="12" fill="#547ac9" stroke="#3d5a82" stroke-width="2.5"/>
   <rect x="232" y="76" width="26" height="34" rx="7" fill="#3d5a82"/>
   <path d="M258 142 L352 142 L340 158 L270 158 Z" fill="#8a5a12" stroke="#5e3f0c" stroke-width="1.8"/>
   <circle cx="352" cy="142" r="26" fill="none" stroke="#cb4b48" stroke-width="6"/>
   <circle cx="352" cy="142" r="8" fill="#5a5448"/>
   <g><animateTransform attributeName="transform" type="rotate" from="0 352 142" to="360 352 142" dur="0.6s" repeatCount="indefinite"/>
    <path d="M332 142 L345 132 M372 142 L359 152 M352 120 L352 142 M352 142 L352 164" stroke="#5a5448" stroke-width="2" opacity=".7"/></g>
   <rect x="248" y="76" width="20" height="38" rx="8" fill="#3d5a82"/>
  </g>
  <!-- spalkend stof -->
  <g><path d="M352 150 l-14 -12 M358 152 l-18 -6 M364 150 l-20 -10 M348 146 l-10 -16" stroke="#e6a27e" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>
  <!-- werklijn -->
  <line x1="380" y1="48" x2="380" y2="280" stroke="#a15331" stroke-width="1.4" stroke-dasharray="5 4" opacity=".6"/>
  <line x1="444" y1="48" x2="444" y2="280" stroke="#a15331" stroke-width="1.4" stroke-dasharray="5 4" opacity=".6"/>
  <text x="466" y="70" font-size="9.5" fill="#a15331" font-weight="800">slijplijnen</text>
  <line x1="452" y1="64" x2="452" y2="68" stroke="#a15331" stroke-width="2"/>
 </svg>`;
}
function flowSvg(){
 const steps=[
  ['01','Uitzetten','Muur optekenen: waterpas, plooimeter, krijt; symbolen en krijtlijnen zetten.'],
  ['02','Scannen','Met de leidingzoeker controleren of er achter de wand water-, gas- of elektriciteitsleidingen lopen.'],
  ['03','Slijpen','Met de haakse slijper en diamantblad de verticale sleuven uitslijpen, met bescherming.'],
  ['04','Kappen','Het tussenstuk uit de muur halen met hamer en beitel, of sneller met boorhamer en breekhamer.'],
  ['05','Bakjes','Inbouwbakjes met gipspleister vastmaken — met speling, snelgips en waterpas.'],
  ['06','Leidingen','Kabels in de voorbedrade buis trekken, markeren, en de sleuven dichtmaken met mortel.']
 ];
 return `<svg class="ks-svg" viewBox="0 0 760 250" role="img" aria-label="De volledige werklijn van het maken van een sleuf voor elektriciteit">
  <defs><marker id="ksFlowArrow" markerWidth="11" markerHeight="11" refX="9" refY="5.5" orient="auto"><path d="M0 0L11 5.5L0 11z" fill="#75982f"/></marker></defs>
  ${steps.map((s,i)=>{
   const x=24+i*121;
   return `<g><rect x="${x}" y="34" width="106" height="168" rx="10" fill="#fbfdf9" stroke="#dbe7d6" stroke-width="2"/>
   <circle cx="${x+53}" cy="64" r="20" fill="#75982f"/>
   <text x="${x+53}" y="70" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${s[0]}</text>
   <text x="${x+12}" y="112" font-size="12" font-weight="800" fill="#2f5139">${s[1]}</text>
   <text x="${x+12}" y="128" font-size="9" fill="#7d8e77" font-weight="800">STAP</text>
   <text x="${x+12}" y="146" font-size="9.5" fill="#536b58">${s[2]}</text>
   ${i<5?`<path d="M${x+106} 118 L${x+121} 118" stroke="#75982f" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#ksFlowArrow)"/>`:''}</g>`;
  }).join('')}
 </svg>
 <p class="ks-svg-cap">De volledige werklijn: van het plan op de muur tot de gesloten sleuf. Elke stap wordt in een aparte onderdeel uitgelegd, met interactieve oefeningen.</p>`;
}
function markSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 300" role="img" aria-label="Muur waarop leidingen, symbolen en sleufdelen uitgetekend zijn met waterpas, plooimeter en krijt">
  <defs>
   <pattern id="ksMarkBricks" width="58" height="34" patternUnits="userSpaceOnUse">
    <rect width="58" height="34" fill="#ece8de"/>
    <path d="M0 0H58M0 17H58M0 34H58M29 0V17M0 17H29M29 17V34M58 17V34" stroke="#c9c2b3" stroke-width="1"/>
   </pattern>
   <marker id="ksMarkArrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#a15331"/></marker>
  </defs>
  <rect x="50" y="28" width="660" height="250" rx="6" fill="url(#ksMarkBricks)" stroke="#b9b1a1" stroke-width="2"/>
  <!-- verticale krijtlijnen (geen horizontale leiding!) -->
  <line x1="240" y1="40" x2="240" y2="260" stroke="#cb4b48" stroke-width="3" opacity=".85"/>
  <line x1="320" y1="40" x2="320" y2="260" stroke="#cb4b48" stroke-width="3" opacity=".85"/>
  <line x1="420" y1="40" x2="420" y2="260" stroke="#cb4b48" stroke-width="3" opacity=".85"/>
  <text x="240" y="32" text-anchor="middle" font-size="9" fill="#a15331" font-weight="800">sleuf ≥ 3,5 cm</text>
  <!-- horizontale leiding doorkruist -->
  <line x1="120" y1="150" x2="640" y2="150" stroke="#cb4b48" stroke-width="3" stroke-dasharray="2 6" opacity=".7"/>
  <line x1="120" y1="150" x2="640" y2="150" stroke="#a15331" stroke-width="2.5" stroke-dasharray="7 5"/>
  <g transform="translate(640 150)"><line x1="-26" y1="0" x2="26" y2="0" stroke="#a15331" stroke-width="3.5"/><line x1="0" y1="-26" x2="0" y2="26" stroke="#a15331" stroke-width="3.5"/></g>
  <text x="380" y="140" text-anchor="middle" font-size="9.5" fill="#a15331" font-weight="800">geen horizontale leiding — verticale sleuven alleen</text>
  <!-- symbolen: stopcontact -->
  <rect x="150" y="180" width="64" height="70" rx="6" fill="#fbfdf9" stroke="#5a5448" stroke-width="3"/>
  <circle cx="182" cy="202" r="8" fill="none" stroke="#5a5448" stroke-width="2.2"/>
  <circle cx="182" cy="224" r="8" fill="none" stroke="#5a5448" stroke-width="2.2"/>
  <text x="182" y="272" text-anchor="middle" font-size="9" fill="#5a5448" font-weight="800">stopcontact</text>
  <!-- symbolen: schakelaar (1-polig) -->
  <rect x="280" y="180" width="60" height="70" rx="6" fill="#fbfdf9" stroke="#5a5448" stroke-width="3"/>
  <line x1="310" y1="198" x2="310" y2="226" stroke="#5a5448" stroke-width="2.4"/>
  <line x1="300" y1="198" x2="318" y2="224" stroke="#5a5448" stroke-width="2.4"/>
  <text x="310" y="272" text-anchor="middle" font-size="9" fill="#5a5448" font-weight="800">schakelaar</text>
  <!-- symbolen: wisselschakelaar -->
  <rect x="430" y="180" width="76" height="70" rx="6" fill="#fbfdf9" stroke="#5a5448" stroke-width="3"/>
  <line x1="468" y1="196" x2="468" y2="226" stroke="#5a5448" stroke-width="2.2"/>
  <line x1="446" y1="196" x2="490" y2="196" stroke="#5a5448" stroke-width="2.2"/>
  <line x1="446" y1="226" x2="490" y2="226" stroke="#5a5448" stroke-width="2.2"/>
  <text x="468" y="272" text-anchor="middle" font-size="8.5" fill="#5a5448" font-weight="800">wisselschakelaar</text>
  <!-- waterpas -->
  <g transform="translate(540 70)">
   <rect x="-70" y="-9" width="140" height="18" rx="9" fill="#3d5a82" opacity=".9"/>
   <rect x="-66" y="-5" width="132" height="6" fill="#dbeafe"/>
   <circle cx="-46" cy="0" r="4" fill="#fff"/><circle cx="46" cy="0" r="4" fill="#fff"/>
   <text x="0" y="-16" text-anchor="middle" font-size="9" fill="#2f4a73" font-weight="800">waterpas</text>
  </g>
  <!-- plooimeter -->
  <g transform="translate(610 130)">
   <rect x="-46" y="-8" width="92" height="16" rx="8" fill="#8a5a12" opacity=".9"/>
   <line x1="-30" y1="0" x2="30" y2="0" stroke="#fff" stroke-width="2"/>
   <circle cx="0" cy="0" r="3" fill="#fff"/>
   <text x="0" y="-14" text-anchor="middle" font-size="9" fill="#5e3f0c" font-weight="800">plooimeter</text>
  </g>
  <!-- krijtje -->
  <g transform="translate(120 90)">
   <rect x="-24" y="-6" width="48" height="12" rx="3" fill="#cb4b48"/>
   <path d="M24 -6 L34 0 L24 6 Z" fill="#a15331"/>
   <text x="0" y="-14" text-anchor="middle" font-size="9" fill="#a15331" font-weight="800">krijtje</text>
  </g>
 </svg>
 <p class="ks-svg-cap">De muur wordt uitgetekend met een waterpas, plooimeter en krijtje: leidingen verticaal, symbolen van wat in de bakjes komt, en de sleuf in de juiste breedte.</p>`;
}
function slijperSvg(){
 const parts=[
  ['1','Slijpschijf','De draaiende diamantschijf die de sleuf snijdt. Controleer ze op scheuren en wissel ze met de slijper uit.','#cb4b48'],
  ['2','Beschermkap','Vangt spakken en slijpstof en schermt de draaiende schijf af. Altijd gemonteerd, nooit verwijderen.','#547ac9'],
  ['3','Motorhuis','De motor met versnellingsbak die de as en schijf ronddraaien. Ventilatie vrij houden.','#678b2b'],
  ['4','Aansluiting &amp; schakelaar','Snoer en schakelaar om de slijper veilig te bedienen. Controleer op schade vóór elke start.','#8a5a12'],
  ['5','Zijhandgreep','De tweede greep voor houvast en controle. Altijd monteren: twee handen aan het toestel.','#3d5a44'],
  ['6','As / spindel','Brengt de draaibeweging over op de schijf. Schijf alleen wisselen met uitgeschakelde slijper.','#5a5448']
 ];
 return `<svg class="ks-svg" viewBox="0 0 760 380" role="img" aria-label="Anatomie van een haakse slijper, met de delen uitgelicht">
  <defs><marker id="ksPartArrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#75982f"/></marker></defs>
  <circle cx="170" cy="130" r="95" fill="#f3eee2" stroke="#cb4b48" stroke-width="7"/>
  <circle cx="170" cy="130" r="22" fill="#5a5448"/>
  <circle cx="170" cy="130" r="8" fill="#cb4b48"/>
  <path d="M88 96 a95 95 0 0 1 164 0" fill="#7a7466" opacity=".45"/>
  <rect x="232" y="92" width="168" height="70" rx="15" fill="#547ac9" stroke="#3d5a82" stroke-width="2.5"/>
  <rect x="312" y="162" width="24" height="84" rx="5" fill="#3d5a82"/>
  <rect x="264" y="238" width="132" height="28" rx="11" fill="#3d5a82"/>
  <rect x="384" y="124" width="34" height="22" rx="6" fill="#8a5a12"/>
  <path d="M170 130 L170 318" stroke="#5a5448" stroke-width="4" stroke-dasharray="6 5"/>
  ${parts.map(p=>{
   const pos={1:[170,130],2:[170,55],3:[316,127],4:[401,135],5:[330,252],6:[170,130]}[p[0]];
   const ex={1:[272,42],2:[330,30],3:[496,66],4:[560,150],5:[496,262],6:[78,200]}[p[0]];
   return `<line x1="${pos[0]}" y1="${pos[1]}" x2="${ex[0]}" y2="${ex[1]}" stroke="#75982f" stroke-width="1.4"/>
    <circle cx="${ex[0]}" cy="${ex[1]}" r="10" fill="#75982f"/><text x="${ex[0]+16}" y="${ex[1]+5}" font-size="14" font-weight="900" fill="#2f5139">${p[0]}</text>`;
  }).join('')}
 </svg>
 <div class="ks-parts">${parts.map(p=>`<div class="ks-part"><b>${p[0]} · ${p[1]}</b><p>${p[2]}</p></div>`).join('')}</div>`;
}
function slijpAnimSvg(){
 const cx=380, top=52, maxH=150, dur=4.4;
 const sparks=[];
 for(let i=0;i<16;i++){
   const sd=i%2===0?-1:1;
   const dy=(i%5)*6-12;
   const dx=sd*(16+(i%4)*11);
   const d=1.2+(i%4)*0.35;
   const begin=(i*0.16).toFixed(2);
   sparks.push(`<line x1="0" y1="${dy}" x2="0" y2="${dy}" stroke="#e6a27e" stroke-width="2.2" stroke-linecap="round">
     <animate attributeName="x2" values="0;${dx};${dx}" dur="${d}s" begin="${begin}s" repeatCount="indefinite"/>
     <animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="${begin}s" repeatCount="indefinite"/></line>`);
 }
 return `<svg class="ks-svg ks-workflow" viewBox="0 0 760 320" role="img" aria-label="Animatie: een haakse slijper kapt een verticale sleuf in een muur, met stof en vonken">
  <defs>
   <linearGradient id="ksAnimWall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ece8de"/><stop offset="1" stop-color="#ded8ca"/>
   </linearGradient>
   <pattern id="ksAnimBricks" width="58" height="34" patternUnits="userSpaceOnUse">
    <rect width="58" height="34" fill="url(#ksAnimWall)"/>
    <path d="M0 0H58M0 17H58M0 34H58M29 0V17M0 17H29M29 17V34M58 17V34" stroke="#c8c1b2" stroke-width="1"/>
   </pattern>
   <marker id="ksAnimArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#75982f"/></marker>
  </defs>
  <rect x="40" y="40" width="680" height="220" rx="6" fill="url(#ksAnimBricks)" stroke="#b8b1a2" stroke-width="2"/>
  <text x="72" y="258" font-size="11" fill="#8a8578" font-weight="800">muur</text>
  <line x1="${cx}" y1="52" x2="${cx}" y2="222" stroke="#a15331" stroke-width="1.4" stroke-dasharray="5 4" opacity=".55"/>
  <text x="${cx+10}" y="48" font-size="9.5" fill="#a15331" font-weight="800">uitzetlijn</text>
  <rect x="${cx-16}" y="52" width="32" height="0" fill="#cb4b48" opacity=".9">
   <animate attributeName="height" values="0;${maxH}" dur="${dur}s" repeatCount="indefinite"/>
  </rect>
  <rect x="${cx-16}" y="52" width="32" height="0" fill="#a15331">
   <animate attributeName="height" values="0;${maxH}" dur="${dur}s" repeatCount="indefinite"/>
  </rect>
  <text x="${cx}" y="236" text-anchor="middle" font-size="10" fill="#a15331" font-weight="800">sleuf</text>
  <g>
   <animateTransform attributeName="transform" type="translate" values="0 0; 0 ${maxH}" dur="${dur}s" repeatCount="indefinite"/>
   <rect x="${cx-36}" y="16" width="72" height="38" rx="9" fill="#547ac9" stroke="#3d5a82" stroke-width="2"/>
   <path d="M${cx-32} 54 L${cx+32} 54 L${cx+20} 68 L${cx-20} 68 Z" fill="#8a5a12" stroke="#5e3f0c" stroke-width="1.6"/>
   <circle cx="${cx}" cy="54" r="21" fill="none" stroke="#cb4b48" stroke-width="5"/>
   <circle cx="${cx}" cy="54" r="6" fill="#5a5448"/>
   <g><animateTransform attributeName="transform" type="rotate" from="0 ${cx} 54" to="360 ${cx} 54" dur="0.5s" repeatCount="indefinite"/>
    <path d="M${cx-19} 54 L${cx-4} 46 M${cx+19} 54 L${cx+4} 62 M${cx} 36 L${cx} 54 M${cx} 54 L${cx} 72" stroke="#5a5448" stroke-width="2" opacity=".6"/></g>
   <rect x="${cx-46}" y="18" width="15" height="28" rx="7" fill="#3d5a82"/>
   <g transform="translate(${cx} 56)">${sparks.join('')}</g>
  </g>
  <g>
   <line x1="${cx+36}" y1="52" x2="${cx+36}" y2="222" stroke="#75982f" stroke-width="1.4" marker-end="url(#ksAnimArrow)"/>
   <text x="${cx+42}" y="150" font-size="9.5" fill="#75982f" font-weight="800">diepte</text>
  </g>
  <text x="380" y="300" text-anchor="middle" font-size="11" fill="#2f5139" font-weight="700">De slijper daalt langs de uitzetlijn — de sleuf vormt zich van boven naar onderen</text>
 </svg>
 <p class="ks-svg-cap">Beweging: de slijper daalt langs de uitzetlijn met lichte, geleide druk. Zo blijft de sleuf recht, wordt de muur niet verzwakt, en blijft het stof beheersbaar.</p>`;
}
function kappenSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 300" role="img" aria-label="Kappen van een sleuf: het tussenstuk tussen de slijplijnen wordt met hamer en beitel uit de muur gehaald">
  <defs>
   <pattern id="ksKapBricks" width="58" height="34" patternUnits="userSpaceOnUse">
    <rect width="58" height="34" fill="#ece8de"/>
    <path d="M0 0H58M0 17H58M0 34H58M29 0V17M0 17H29M29 17V34M58 17V34" stroke="#c9c2b3" stroke-width="1"/>
   </pattern>
   <marker id="ksKapArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a15331"/></marker>
  </defs>
  <rect x="40" y="30" width="680" height="230" rx="6" fill="url(#ksKapBricks)" stroke="#b8b1a2" stroke-width="2"/>
  <text x="380" y="278" text-anchor="middle" font-size="11" fill="#8a8578" font-weight="800">muur met sleuf: het tussenstuk wordt uitgekapt</text>
  <!-- sleuf: twee slijplijnen + weg te kappen tussenstuk -->
  <rect x="260" y="48" width="24" height="200" fill="#cb4b48" opacity=".85"/>
  <rect x="476" y="48" width="24" height="200" fill="#cb4b48" opacity=".85"/>
  <rect x="284" y="48" width="192" height="200" fill="#dcd6c9" stroke="#b8b1a2" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="380" y="70" text-anchor="middle" font-size="10" fill="#a15331" font-weight="800">tussenstuk</text>
  <text x="380" y="82" text-anchor="middle" font-size="9" fill="#a15331" font-weight="800">te kappen</text>
  <!-- hamer + beitel (links, op het tussenstuk) -->
  <g transform="translate(300 130)">
   <g id="ksBeitelSlagen">
    <g><animateTransform attributeName="transform" type="translate" values="0 0; 0 6; 0 0" dur="0.9s" repeatCount="indefinite"/>
     <rect x="-30" y="-6" width="60" height="12" rx="3" fill="#5a5448"/>
     <path d="M30 -6 L44 0 L30 6 Z" fill="#8a7a5c"/>
     <line x1="-34" y1="-6" x2="-48" y2="-22" stroke="#8a5a12" stroke-width="7" stroke-linecap="round"/>
    </g>
   </g>
   <g transform="translate(-6 -30)">
    <rect x="-14" y="-26" width="28" height="44" rx="5" fill="#8a5a12" stroke="#5e3f0c" stroke-width="1.5"/>
    <rect x="-18" y="-34" width="36" height="10" rx="3" fill="#5e3f0c"/>
   </g>
  </g>
  <!-- spalkend materiaal -->
  <g><path d="M318 128 l-16 -10 M326 132 l-20 -6 M312 124 l-10 -16 M334 130 l-18 -12" stroke="#a15331" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>
  <!-- breekhamer (rechts, alternatief) -->
  <g transform="translate(540 120) rotate(18)">
   <rect x="-12" y="-26" width="24" height="52" rx="5" fill="#5a5448"/>
   <path d="M-16 -26 L16 -26 L20 -38 L-20 -38 Z" fill="#8a7a5c" stroke="#5a5448" stroke-width="1.5"/>
   <text x="0" y="48" text-anchor="middle" font-size="9" fill="#5a5448" font-weight="800">boorhamer + breekhamer</text>
  </g>
  <!-- water + borstel (schoonmaken) -->
  <g transform="translate(180 200)">
   <rect x="-34" y="-14" width="68" height="28" rx="5" fill="#547ac9" stroke="#3d5a82" stroke-width="2"/>
   <text x="0" y="6" text-anchor="middle" font-size="9" fill="#fff" font-weight="800">water + borstel</text>
   <text x="0" y="34" text-anchor="middle" font-size="8.5" fill="#2f4a73" font-weight="800">sleuf proper maken</text>
  </g>
 </svg>
 <p class="ks-svg-cap">Na het slijpen wordt het materiaal tussen de twee slijplijnen met hamer en beitel uitgekapt. Een boorhamer met breekhamer werkt sneller, maar is een pak zwaarder.</p>`;
}
function bakjesSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 320" role="img" aria-label="Doorsnede van een muur met een inbouwbak vastgeplakt met gips, met voldoende speling en een vrije opengang naar de sleuf">
  <defs>
   <pattern id="ksBakBricks" width="58" height="34" patternUnits="userSpaceOnUse">
    <rect width="58" height="34" fill="#ece8de"/>
    <path d="M0 0H58M0 17H58M0 34H58M29 0V17M0 17H29M29 17V34M58 17V34" stroke="#c9c2b3" stroke-width="1"/>
   </pattern>
  </defs>
  <rect x="40" y="30" width="680" height="250" rx="6" fill="url(#ksBakBricks)" stroke="#b8b1a2" stroke-width="2"/>
  <text x="380" y="292" text-anchor="middle" font-size="11" fill="#8a8578" font-weight="800">muur — doorsnede met opening voor inbouwbak</text>
  <!-- opening met speling -->
  <rect x="250" y="70" width="260" height="180" fill="#cb4b48" opacity=".28"/>
  <rect x="250" y="70" width="260" height="180" fill="none" stroke="#a15331" stroke-width="2.4" stroke-dasharray="7 5"/>
  <!-- gipspleister in de opening -->
  <rect x="282" y="96" width="196" height="128" fill="#f3ede0" stroke="#d9d0bf" stroke-width="2"/>
  <text x="380" y="120" text-anchor="middle" font-size="10" fill="#8a8578" font-weight="800">gipspleister (kleefgips + snelgips)</text>
  <text x="380" y="134" text-anchor="middle" font-size="9" fill="#a0967f" font-weight="700">2/3 gewone gips · 1/3 snelgips</text>
  <!-- inbouwbak in het gips, waterpas -->
  <rect x="312" y="150" width="136" height="70" rx="6" fill="#fbfdf9" stroke="#5a5448" stroke-width="3.4"/>
  <circle cx="350" cy="178" r="9" fill="none" stroke="#5a5448" stroke-width="2.4"/>
  <circle cx="390" cy="196" r="9" fill="none" stroke="#5a5448" stroke-width="2.4"/>
  <text x="380" y="248" text-anchor="middle" font-size="10" fill="#5a5448" font-weight="800">inbouwbak · waterpas hangn</text>
  <!-- speling indicatoren -->
  <line x1="268" y1="96" x2="268" y2="224" stroke="#75982f" stroke-width="2" marker-end="url(#ksBakSp)"/>
  <line x1="492" y1="96" x2="492" y2="224" stroke="#75982f" stroke-width="2" marker-end="url(#ksBakSp)"/>
  <line x1="312" y1="72" x2="312" y2="94" stroke="#75982f" stroke-width="2" marker-end="url(#ksBakSp)"/>
  <line x1="312" y1="226" x2="312" y2="248" stroke="#75982f" stroke-width="2" marker-end="url(#ksBakSp)"/>
  <text x="272" y="100" font-size="9.5" fill="#2f5139" font-weight="800">speling</text>
  <text x="272" y="112" font-size="8.5" fill="#2f5139" font-weight="700">≥ 2 cm</text>
  <defs><marker id="ksBakSp" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#75982f"/></marker></defs>
  <!-- opengang naar sleuf -->
  <rect x="380" y="220" width="40" height="26" fill="#547ac9" opacity=".85"/>
  <line x1="380" y1="220" x2="420" y2="220" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3"/>
  <line x1="380" y1="246" x2="420" y2="246" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3"/>
  <text x="436" y="238" font-size="9.5" fill="#2f4a73" font-weight="800">opengang naar sleuf blijft vrij</text>
 </svg>
 <p class="ks-svg-cap">De bakjes worden met kleefgips vastgeplakt: genoeg speling rondom (minste 2 cm), de openingen naar de sleuven blijven vrij, en de bakjes worden waterpas gehangen.</p>`;
}
function voorbedradeSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 280" role="img" aria-label="Voorbedrade flexibele buis met twee kabels, gemarkeerd met tape">
  <defs>
   <linearGradient id="ksBuis" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#dbeafe"/><stop offset=".5" stop-color="#93b4e8"/><stop offset="1" stop-color="#dbeafe"/>
   </linearGradient>
  </defs>
  <rect x="80" y="40" width="600" height="200" rx="100" fill="url(#ksBuis)" stroke="#3d5a82" stroke-width="3.4"/>
  <text x="380" y="30" text-anchor="middle" font-size="11" fill="#2f4a73" font-weight="800">voorbedrade flexibele buis</text>
  <text x="380" y="262" text-anchor="middle" font-size="10.5" fill="#8a8578" font-weight="800">de buis loopt door de muur — kabels worden er later doorheen getrokken</text>
  <!-- kabel 2,5 mm² (bruin, fase) -->
  <line x1="120" y1="110" x2="640" y2="110" stroke="#8f4a2b" stroke-width="12" stroke-linecap="round"/>
  <line x1="120" y1="110" x2="640" y2="110" stroke="#c98a62" stroke-width="4" stroke-linecap="round"/>
  <text x="140" y="100" font-size="10.5" fill="#8f4a2b" font-weight="800">2,5 mm² · stopcontact</text>
  <!-- kabel 1,5 mm² (wit, verlichting) -->
  <line x1="120" y1="170" x2="640" y2="170" stroke="#e8e8e8" stroke-width="9" stroke-linecap="round"/>
  <line x1="120" y1="170" x2="640" y2="170" stroke="#a8a8a8" stroke-width="3" stroke-linecap="round"/>
  <text x="140" y="160" font-size="10.5" fill="#5a5448" font-weight="800">1,5 mm² · verlichting</text>
  <!-- tape-markering -->
  <rect x="330" y="88" width="14" height="104" fill="#ef9c3f" opacity=".95"/>
  <text x="350" y="106" font-size="9.5" fill="#a15331" font-weight="800">markeren met tape</text>
  <text x="350" y="118" font-size="8.5" fill="#a15331" font-weight="700">circuit noteren</text>
 </svg>
 <p class="ks-svg-cap">Kabels worden getrokken in een voorbedrade buis. Voor stopcontacten gaat het om 2,5 mm², voor verlichting om 1,5 mm². Elke kabel wordt met tape gemarkeerd om het overzicht te houden.</p>`;
}
/* Interactieve schakel-SVG: drie bedieningsmogelijkheden (eenvoud, wissel, kruis) */
function schakelSvg(){
 return `<div class="ks-switch-grid" id="ksSwitchGrid">
  <div class="ks-switch-card" data-mode="eenvoud">
   <h5>1 · Gewone schakelaar</h5>
   <div class="ks-switch-svg-wrap">
    <svg class="ks-svg" viewBox="0 0 600 240" role="img" aria-label="Gewone schakelaar voor een lamp">
     <line x1="60" y1="40" x2="540" y2="40" class="ks-wire-neutral ks-wl1"/>
     <line x1="60" y1="200" x2="540" y2="200" class="ks-wire-neutral ks-wl2"/>
     <text x="60" y="30" font-size="9.5" fill="#2f4a73" font-weight="800">fasedraad (bruin)</text>
     <text x="60" y="224" font-size="9.5" fill="#2f4a73" font-weight="800">nulgeleider (blauw)</text>
     <line x1="60" y1="40" x2="260" y2="40" class="ks-wire-phase ks-w1"/>
     <line x1="300" y1="40" x2="430" y2="40" class="ks-wire-phase ks-w2"/>
     <line x1="430" y1="40" x2="430" y2="120" class="ks-wire-phase ks-w3"/>
     <line x1="430" y1="120" x2="540" y2="200" class="ks-wire-neutral ks-w4"/>
     <line x1="260" y1="40" x2="300" y2="40" class="ks-wire-phase ks-sw1" id="ksSwArm1" style="stroke-width:4"/>
     <g class="ks-switch-body" id="ksSwBox1">
      <rect x="248" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="270" cy="40" r="5" fill="#344a3b"/>
      <circle cx="290" cy="40" r="5" fill="#344a3b"/>
     </g>
     <circle cx="430" cy="120" r="26" class="ks-lamp" id="ksLamp1" fill="#f7f8f4" stroke="#344a3b" stroke-width="3"/>
     <path d="M422 112 L430 120 L438 112 M422 128 L430 120 L438 128" stroke="#344a3b" stroke-width="2.4" fill="none"/>
    </svg>
   </div>
   <div class="ks-switch-controls">
    <button type="button" class="ks-switch-btn" data-mode="eenvoud" data-i="0">Schakelaar 1 om</button>
   </div>
  </div>
  <div class="ks-switch-card" data-mode="wissel">
   <h5>2 · Wisselschakelaar (twee schakelaars)</h5>
   <div class="ks-switch-svg-wrap">
    <svg class="ks-svg" viewBox="0 0 600 240" role="img" aria-label="Twee wisselschakelaars voor een lamp">
     <line x1="60" y1="40" x2="540" y2="40" class="ks-wire-neutral"/>
     <line x1="60" y1="200" x2="540" y2="200" class="ks-wire-neutral"/>
     <text x="60" y="30" font-size="9.5" fill="#2f4a73" font-weight="800">fasedraad (bruin)</text>
     <text x="60" y="224" font-size="9.5" fill="#2f4a73" font-weight="800">nulgeleider (blauw)</text>
     <line x1="60" y1="40" x2="180" y2="40" class="ks-wire-phase ks-w1"/>
     <line x1="230" y1="40" x2="250" y2="40" class="ks-wire-phase ks-w2"/>
     <line x1="380" y1="40" x2="430" y2="40" class="ks-wire-phase ks-w3"/>
     <line x1="430" y1="40" x2="430" y2="120" class="ks-wire-phase ks-w4"/>
     <line x1="430" y1="120" x2="540" y2="200" class="ks-wire-neutral ks-w5"/>
     <line x1="180" y1="40" x2="230" y2="40" class="ks-wire-phase ks-sw1" id="ksSwArm2a"/>
     <line x1="250" y1="40" x2="380" y2="40" class="ks-wire-phase ks-w6"/>
     <line x1="250" y1="40" x2="250" y2="100" class="ks-wire-neutral ks-w7"/>
     <line x1="250" y1="100" x2="380" y2="40" class="ks-wire-neutral ks-w8"/>
     <line x1="300" y1="56" x2="300" y2="160" class="ks-wire-neutral ks-w9"/>
     <g class="ks-switch-body">
      <rect x="168" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="190" cy="40" r="5" fill="#344a3b"/>
      <circle cx="210" cy="40" r="5" fill="#344a3b"/>
     </g>
     <g class="ks-switch-body">
      <rect x="238" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="260" cy="40" r="5" fill="#344a3b"/>
      <circle cx="280" cy="40" r="5" fill="#344a3b"/>
     </g>
     <circle cx="430" cy="120" r="26" class="ks-lamp" id="ksLamp2" fill="#f7f8f4" stroke="#344a3b" stroke-width="3"/>
     <path d="M422 112 L430 120 L438 112 M422 128 L430 120 L438 128" stroke="#344a3b" stroke-width="2.4" fill="none"/>
    </svg>
   </div>
   <div class="ks-switch-controls">
    <button type="button" class="ks-switch-btn" data-mode="wissel" data-i="0">Schakelaar 1 om</button>
    <button type="button" class="ks-switch-btn" data-mode="wissel" data-i="1">Schakelaar 2 om</button>
   </div>
  </div>
  <div class="ks-switch-card" data-mode="kruis">
   <h5>3 · Kruisschakelaar (drie schakelaars)</h5>
   <div class="ks-switch-svg-wrap">
    <svg class="ks-svg" viewBox="0 0 600 240" role="img" aria-label="Twee wisselschakelaars met een kruisschakelaar voor een lamp">
     <line x1="60" y1="40" x2="540" y2="40" class="ks-wire-neutral"/>
     <line x1="60" y1="200" x2="540" y2="200" class="ks-wire-neutral"/>
     <text x="60" y="30" font-size="9.5" fill="#2f4a73" font-weight="800">fasedraad (bruin)</text>
     <text x="60" y="224" font-size="9.5" fill="#2f4a73" font-weight="800">nulgeleider (blauw)</text>
     <line x1="60" y1="40" x2="130" y2="40" class="ks-wire-phase ks-w1"/>
     <line x1="180" y1="40" x2="200" y2="40" class="ks-wire-phase ks-w2"/>
     <line x1="300" y1="40" x2="310" y2="40" class="ks-wire-phase ks-w3"/>
     <line x1="370" y1="40" x2="400" y2="40" class="ks-wire-phase ks-w4"/>
     <line x1="430" y1="40" x2="430" y2="120" class="ks-wire-phase ks-w5"/>
     <line x1="430" y1="120" x2="540" y2="200" class="ks-wire-neutral ks-w6"/>
     <line x1="130" y1="40" x2="180" y2="40" class="ks-wire-phase ks-sw1" id="ksSwArm3a"/>
     <line x1="200" y1="40" x2="300" y2="40" class="ks-wire-phase ks-w7"/>
     <line x1="200" y1="40" x2="200" y2="110" class="ks-wire-neutral ks-w8"/>
     <line x1="200" y1="110" x2="300" y2="40" class="ks-wire-neutral ks-w9"/>
     <line x1="250" y1="40" x2="250" y2="120" class="ks-wire-neutral ks-w10"/>
     <line x1="310" y1="40" x2="370" y2="40" class="ks-wire-phase ks-w11"/>
     <line x1="310" y1="40" x2="310" y2="105" class="ks-wire-neutral ks-w12"/>
     <line x1="310" y1="105" x2="370" y2="40" class="ks-wire-neutral ks-w13"/>
     <line x1="340" y1="40" x2="340" y2="160" class="ks-wire-neutral ks-w14"/>
     <g class="ks-switch-body">
      <rect x="118" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="140" cy="40" r="5" fill="#344a3b"/>
      <circle cx="160" cy="40" r="5" fill="#344a3b"/>
     </g>
     <g class="ks-switch-body">
      <rect x="188" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="210" cy="40" r="5" fill="#344a3b"/>
      <circle cx="230" cy="40" r="5" fill="#344a3b"/>
     </g>
     <g class="ks-switch-body">
      <rect x="298" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="320" cy="40" r="5" fill="#344a3b"/>
      <circle cx="340" cy="40" r="5" fill="#344a3b"/>
     </g>
     <g class="ks-switch-body">
      <rect x="358" y="24" width="44" height="32" rx="7" fill="#fff" stroke="#344a3b" stroke-width="3"/>
      <circle cx="380" cy="40" r="5" fill="#344a3b"/>
      <circle cx="400" cy="40" r="5" fill="#344a3b"/>
     </g>
     <circle cx="430" cy="120" r="26" class="ks-lamp" id="ksLamp3" fill="#f7f8f4" stroke="#344a3b" stroke-width="3"/>
     <path d="M422 112 L430 120 L438 112 M422 128 L430 120 L438 128" stroke="#344a3b" stroke-width="2.4" fill="none"/>
    </svg>
   </div>
   <div class="ks-switch-controls">
    <button type="button" class="ks-switch-btn" data-mode="kruis" data-i="0">Wissel 1 om</button>
    <button type="button" class="ks-switch-btn" data-mode="kruis" data-i="1">Kruisschakelaar om</button>
    <button type="button" class="ks-switch-btn" data-mode="kruis" data-i="2">Wissel 2 om</button>
   </div>
  </div>
 </div>
 <p class="ks-svg-cap" id="ksSwitchFeed">Kies een schakelaar om en druk op de knoppen. De lamp brandt of gaat uit — precies zoals in de praktijk.</p>`;
}
function dichtSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 280" role="img" aria-label="Sleuf die dichtgemaakt wordt met mortel, met kabels die in de inbouwbak geplooid zijn">
  <defs>
   <pattern id="ksDichtBricks" width="58" height="34" patternUnits="userSpaceOnUse">
    <rect width="58" height="34" fill="#ece8de"/>
    <path d="M0 0H58M0 17H58M0 34H58M29 0V17M0 17H29M29 17V34M58 17V34" stroke="#c9c2b3" stroke-width="1"/>
   </pattern>
  </defs>
  <rect x="40" y="30" width="680" height="210" rx="6" fill="url(#ksDichtBricks)" stroke="#b8b1a2" stroke-width="2"/>
  <text x="380" y="262" text-anchor="middle" font-size="11" fill="#8a8578" font-weight="800">sleuf dichtmaken met mortel — kabels liggen vast in de inbouwbak</text>
  <!-- sleuf met kabels -->
  <rect x="330" y="50" width="100" height="170" fill="#cb4b48" opacity=".3"/>
  <line x1="350" y1="90" x2="420" y2="90" stroke="#8f4a2b" stroke-width="9" stroke-linecap="round"/>
  <line x1="350" y1="120" x2="420" y2="120" stroke="#e8e8e8" stroke-width="6" stroke-linecap="round"/>
  <text x="380" y="140" text-anchor="middle" font-size="9" fill="#5a5448" font-weight="800">kabels in inbouwbak geplooid</text>
  <!-- mortel aangebracht -->
  <rect x="330" y="150" width="100" height="62" fill="#e9ddc6" stroke="#cbb896" stroke-width="2"/>
  <text x="380" y="180" text-anchor="middle" font-size="10" fill="#8a6f4a" font-weight="800">mortel</text>
  <text x="380" y="192" text-anchor="middle" font-size="8.5" fill="#a08c6f" font-weight="700">geen water opzuigen</text>
  <!-- troffel -->
  <g transform="translate(540 120) rotate(-20)">
   <rect x="-14" y="-34" width="28" height="68" rx="6" fill="#8a5a12" stroke="#5e3f0c" stroke-width="1.5"/>
   <rect x="-30" y="34" width="60" height="14" rx="4" fill="#b8b1a2" stroke="#8a8578" stroke-width="1.5"/>
   <text x="0" y="62" text-anchor="middle" font-size="9" fill="#5e3f0c" font-weight="800">metseltruweel</text>
  </g>
  <!-- waterkerende laag -->
  <rect x="60" y="196" width="640" height="14" rx="3" fill="#547ac9" opacity=".85"/>
  <text x="380" y="236" text-anchor="middle" font-size="9.5" fill="#2f4a73" font-weight="800">waterkerende voorziening (dpc) — hier met mortel werken</text>
 </svg>
 <p class="ks-svg-cap">Voor je de sleuven dichtmaakt, plooio je de kabels in de inbouwbakjes — zo komen ze niet vast te zitten in de mortel. De mortel wordt met water in de kuip gemengd en netjes aangesmeerd.</p>`;
}
function pbmSvg(){
 return `<svg class="ks-svg" viewBox="0 0 760 220" role="img" aria-label="Persoonlijke beschermingsmiddelen bij kappen en slijpen">
  ${[
   ['Veiligheidsbril','#547ac9'],
   ['Geluidsbescherming','#678b2b'],
   ['Geluidsdoppen','#678b2b'],
   ['Veiligheidsschoenen','#8a5a12'],
   ['Handschoenen','#cb4b48'],
   ['Masker/longfilter','#547ac9']
  ].map((p,i)=>{
   const x=30+i*122;
   return `<g><rect x="${x}" y="30" width="110" height="150" rx="10" fill="#fbfdf9" stroke="#dbe7d6" stroke-width="2"/>
   <circle cx="${x+55}" cy="78" r="26" fill="${p[1]}" opacity=".18"/>
   <circle cx="${x+55}" cy="78" r="26" fill="none" stroke="${p[1]}" stroke-width="2.4"/>
   <text x="${x+55}" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#2f5139">${p[0]}</text></g>`;
  }).join('')}
 </svg>`;
}

/* =====================================================================
   ONDERDELEN
   ===================================================================== */
function welcome(){
 return panel(chapterLine(0,'START')+`<div class="ks-hero">
  <div class="ks-hero-art">${heroSvg()}</div>
  <div><h3>Kappen en slijpen: sleuven voor elektriciteit, zelf in beeld.</h3>
  <p class="lead">In deze module leer je het hele proces om sleuven voor elektrische installaties te maken — van het uittekenen op de muur tot het dichtmaken van de sleuven. Het is werk met echte risico's, dus we gaan stap voor stap, met visualisatie en veiligheid first.</p>
  <button class="start-button" id="startLesson" type="button">START DE MODULE →</button></div></div>
 <div class="ks-svg-wrap">${flowSvg()}</div>
 <div class="ks-goals">
  <article class="ks-goal"><b>01 · BEGRIJP</b><p>Wat kappen en slijpen is, en waarom sleuven nodig zijn voor elektrische installaties.</p></article>
  <article class="ks-goal"><b>02 · UITLEG</b><p>Het proces uittekenen, slijpen, kappen, bakjes bevestigen en leidingen trekken.</p></article>
  <article class="ks-goal"><b>03 · APPARATUUR</b><p>De haakse slijper, de diamantschijf, de bescherming en de veiligheidsfiche.</p></article>
  <article class="ks-goal"><b>04 · PRAKTIJK</b><p>De sleuven maken en afwerken, veilig en met de juiste materialen.</p></article>
 </div>
 ${banner('Veiligheid eerst','Kappen en slijpen met een haakse slijper brengt echte gevaren met zich mee: draaiende schijf, spallen, slijpstof en lawaai. Werk in de praktijk altijd met bescherming, volgens de veiligheidsfiche, en onder begeleiding van je leerkracht. Dit leerpad vervangt geen praktijktraining.','','⚠')}
 ${finish()}`);
}
function uitzetten(){
 return panel(chapterLine(1,'WERKWIJZE · UITLEG')+`<h3>Uitzetten op de muur</h3>
 <p class="lead">Alles begint op de muur: je elektriciteitsplan legt uit waar de schakelaars, stopcontacten en leidingen komen. Met een waterpas, plooimeter en krijtje teken je alles af — zo weet je precies waar je moet slijpen.</p>
 <div class="ks-svg-wrap">${markSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Waterpas, plooimeter en krijtje</b><p>Teken de leidingen en symbolen op de muur met een lange waterpas, plooimeter en krijtje. De waterpas zorgt dat de uitzetlijnen recht en horizontaal-vlak uitkomt; de plooimeter geeft de verticale lijn.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>Geen horizontale leiding</b><p>Leidingen en sleuven teken je <b>verticaal</b>. Een horizontale sleuf snijdt de dragende muur door en verzwakt de muur — dat is nefast voor de stevigheid.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>Symbolen zetten</b><p>Teken op elke plek waar een bakje komt het symbool van wat erin komt: een stopcontact, een 1-polige schakelaar, een 2-polige schakelaar, een wisselschakelaar of een kruisschakelaar. Zo behoud je het overzicht.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Sleuf breedte en bakjes</b><p>De sleuf moet <b>minimaal 3,5 cm</b> breed zijn. Een inbouwbak naast een deuropening plaats je op <b>10 tot 15 cm</b> van de deur. Bij twee schakelaars komt een dubbel bakje: meet de afmeting op, of maak een mal van karton.</p></div></div>
 ${info('Waarom de symbolen op de muur?','De symbolen op de muur geven je een overzicht van welke bakjes je al geplaatst hebt en wat er nog komt. Het helpt je om niet twee keer op dezelfde plek te werken, en om later het overzicht te houden.')}
 ${banner('Controleer leidingen in de muur','In een renovatiesituatie kunnen achter de wand water-, gas- of elektriciteitsleidingen lopen. Controleer met een <b>leidingzoeker</b> of er leidingen in de muur zitten <b>voor</b> je gaat uittekenen en uitslijpen. Anders kap je een leiding kapot — dat is een dure en gevaarlijke fout.','','⚠')}
 ${finish()}`);
}
function slijper(){
 return panel(chapterLine(2,'APPARATUUR')+`<h3>De haakse slijper: gereedschap en veiligheid</h3>
 <p class="lead">De haakse slijper is het gereedschap dat de sleuven uitslijpt. Een draaiende diamantschijf staat loodrecht op de as, beschermd door een kap, en wordt door een motor met hoge snelheid rondgedraaid. Voordat je begint, leer je het apparaat en de veiligheid.</p>
 <div class="ks-svg-wrap">${slijperSvg()}</div>
 ${info('Werking','De motor draait met hoge snelheid. Via een versnellingsbak brengt de as de schijf in beweging. De schijf draait rond en snijdt of slijpt het materiaal waar je hem tegen drukt — langs de uitzetlijnen, met lichte druk.')}
 <div class="ks-hazard">
  <article><b>Spalken en scherpe randen</b><p>Stukjes materiaal vliegen met grote snelheid weg. Bescherm je ogen en gezicht met een bril en houd anderen op afstand.</p></article>
  <article><b>Slijpstof</b><p>Fijn stof en slijpdeeltjes zijn schadelijk voor de longen. Gebruik stofafzuiging en longbescherming, en veeg het werk schoon.</p></article>
  <article><b>Terugslag (kickback)</b><p>Als de schijf vastloopt, kan de slijper onverwacht terugslaan. Houd hem stevig, laat de schijf het materiaal langslopen en druk niet te hard.</p></article>
  <article><b>Lawaai &amp; trillingen</b><p>Laag werkvolume en trillingen kunnen vermoeidheid en gehoorbeschadiging veroorzaken. Draag geluidsbescherming.</p></article>
 </div>
 ${banner('Draaiende schijf','De schijf draait met enorme snelheid en snijdt hard. Houd altijd de beschermkap voor de slijper en het werkstuk, en houd je handen en lichaam buiten het werkgebied van de draaiende schijf.','','⚠')}
 ${finish()}`);
}
function slijpen(){
 return panel(chapterLine(3,'WERKWIJZE · SLIJPEN')+`<h3>Slijpen: de sleuven maken</h3>
 <p class="lead">Met de haakse slijper en een diamantblad snijd je de verticale sleuven uit. De sleuf moet <b>minimaal 35 mm diep</b> en <b>minimaal 35 mm breed</b> zijn — reken op ongeveer <b>16 mm per leiding</b>, zodat alles met speling past.</p>
 <div class="ks-svg-wrap">${slijpAnimSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Diamantschijf monteren</b><p>Gebruik een <b>diamantschijf</b> voor beton, steen en gips. Ze snijdt hard en zeker. Kies de schijf die bij het materiaal en de taak past, en controleer ze op scheuren vóór gebruik.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>Kleine of grote diameter</b><p>De slijper kan een klein blad of een groot blad hebben. Het voordeel van een grotere schijf is dat je diep genoeg kan slijpen — je snijdt gemakkelijker een diepe sleuf in één beweging.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>Verticaal slijpen, met bescherming</b><p>Slijp langs de uitzetlijnen, geleid van boven naar onderen, met <b>lichte druk</b>. De sleuf loopt <b>verticaal</b> — een horizontale sleuf verzwakt de muur. Bescherm longen, ogen en oren.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Muurfrees als alternatief</b><p>In sommige gevallen werk je met een muurfrees of sleuvenfrees: die freest twee sleuven in één beweging, soms met een ronde achterkant zodat een buis makkelijk in past.</p></div></div>
 ${info('Diepte en breedte controleren','De sleuf moet de leiding of buis met speling en dekking kunnen bevatten. Te smal of te ondiep betekent dat de buis niet past; te diep verzwakt de muur. Vul de afmetingen altijd in op het werkplan.')}
 ${banner('Slijpstof niet inademen','Slijpen produceert fijn stof. Gebruik stofafzuiging en longbescherming, werk in een opgeruimde omgeving en veeg het stof regelmatig op — dat beschermt je longen.','','⚠')}
 ${finish()}`);
}
function kappen(){
 return panel(chapterLine(4,'WERKWIJZE · KAPPEN')+`<h3>Kappen: de openingen maken</h3>
 <p class="lead">Na het slijpen gaat het materiaal tussen de twee slijplijnen weg: dat heet kappen. Je haalt het tussenstuk uit de muur, zodat de opening groot genoeg is voor de inbouwbakjes.</p>
 <div class="ks-svg-wrap">${kappenSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Hamer en beitel</b><p>Werk het materiaal tussen de gleuven weg met een <b>hamer en een steenbeitel</b>. Zo werkt het nauwkeurig en beheersbaar, zonder te veel muur te beschadigen.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>Boorhamer en breekhamer</b><p>Voor grotere werken gebruik je een <b>boorhamer</b> met een <b>breekhamer</b>. Dat werkt sneller, maar is een pak zwaarder in het gebruik — kies wat bij het werk past.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>Opening controleren</b><p>Zorg dat de openingen voor de inbouwdozen <b>ruim genoeg</b> zijn om de doosjes met gipspleister te bevestigen. Ruime openingen geven je ruimte voor speling en een waterpas gehangen bak.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Sleuf proper maken</b><p>Maak de sleuf en openingen <b>proper</b> met <b>water en een harde borstel</b>. Zo blijft er geen stof achter, en zal de muur het water niet meteen uit het gips trekken.</p></div></div>
 ${info('Waar komt het materiaal terecht?','Het uitgekapte materiaal en het slijpstof verwijder je van het werk. Een schone sleuf voorkomt beschadigingen van de leiding en maakt het overzichtelijk — schoonmaken gebeurt onmiddellijk na het kappen.')}
 ${finish()}`);
}
function bakjes(){
 return panel(chapterLine(5,'WERKWIJZE · BAKJES')+`<h3>Inbouwbakjes met gips</h3>
 <p class="lead">In alle openingen waar schakelaars en stopcontacten komen, worden inbouwbakjes vastgemaakt met gips. Met de juiste speling, een mengsel van gewone gips en snelgips, en een waterpas gehangen bak, zitten ze stevig vast.</p>
 <div class="ks-svg-wrap">${bakjesSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Speling controleren</b><p>Controleer alle openingen zodat er zeker <b>voldoende speling</b> is: <b>minimaal 2 cm</b> rondom het bakje. Een bakje met speling kun je met gips stevig vastzetten in de opening.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>Sleuf proper maken</b><p>Maak de sleuven <b>proper</b met water en een harde borstel. Zo blijft er geen stof achter, en zal de muur het water niet meteen uit het gips trekken — de kleefkracht van het gips blijft behouden.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>Gips mengen met snelgips</b><p>Meng de gips met een truweel of een mengstaaf op je boormachine. Doe een klein beetje <b>snelgips</b> bij het pleister — maar houd er rekening mee dat het dan sneller uithardt. De verhouding: <b>2/3 gewone gips + 1/3 snelgips</b>, zodat je later nog leidingen kunt trekken.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Bakjes waterpas hangn</b><p>Breng het gips aan in de openingen, duw de bakjes op hun plaats, en laat de openingen naar de sleuven <b>vrij</b>. Hang de bakjes <b>waterpas</b>, zodat ze vlak met de muur uitkomen. Bij meerdere bakjes kun je ze <b>aan klikken</b> — naast elkaar of onder elkaar, zonder scheiding.</p></div></div>
 ${info('Waarom een natte muur?','Het gips hecht beter op een iets natte muur. Maar de sleuven zelf maak je proper met water en een harde borstel, zodat het water niet het gips uit de muur trekt.')}
 ${finish()}`);
}
function materiaal(){
 return panel(chapterLine(6,'MATERIAAL')+`<h3>Materiaal: voorbedrade buizen &amp; kabeldikten</h3>
 <p class="lead">De kabels worden getrokken in <b>voorbedrade buizen</b> — flexibele buizen die al door de muur lopen. Voor stopcontacten gaat het om <b>2,5 mm²</b>, voor verlichting om <b>1,5 mm²</b>.</p>
 <div class="ks-svg-wrap">${voorbedradeSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Voorbedrade buizen</b><p>De voorbedrade buizen liggen al klaar in de muur. De kabels worden er later doorheen getrokken — zo blijft de muur schoon en geordend, en kun je de kabels op een rustig moment leggen.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>2,5 mm² voor stopcontacten</b><p>Voor alle leidingen naar stopcontacten gebruik je een kabeldikte van <b>2,5 mm²</b>. Dat is de dikte die het stopcontact belastbaar en veilig maakt.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>1,5 mm² voor verlichting</b><p>Voor verlichtingskabels gaat het om <b>1,5 mm²</b>. Die is lichter belastbaar — genoeg voor lampen, maar niet voor stopcontacten.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Overzicht houden</b><p>Plaats alle stopcontacten <b>eerst</b> (dikte 2,5 mm²), en pas daarna de verlichtingskabels (1,5 mm²). Bij een kring met beide soorten gebruik je de <b>dikte 2,5 mm²</b>. Markeer elke kabel met tape en noter welk circuit het is.</p></div></div>
 ${info('Kabels vastzetten','Je zet de leidingen gemakkelijk vast met wat resten van de voorbedrade buis: snij de resten op maat, en daarmee klem je de buis vast. Zo liggen de kabels netjes en vast in de sleuf.')}
 ${finish()}`);
}
function schakelingen(){
 return panel(chapterLine(7,'SCHAKELINGEN')+`<h3>Schakelingen voor verlichting</h3>
 <p class="lead">Voor verlichting zijn er verschillende schakelingen. Een gewone schakelaar bedient één lamp; met twee wisselschakelaars bedien je één lamp van twee plaatsen; en met een kruisschakelaar zelfs van drie plaatsen. De schakelaar wisselt tussen de fasedraad en de geleiders.</p>
 <div class="ks-svg-wrap">${schakelSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Gewone schakelaar</b><p>De gewone schakelaar bedient <b>één lamp</b> van één bedieningspaneel. Hij onderbreekt of sluit de fasedraad — stroom loopt door of niet.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>Wisselschakelaar</b><p>Met twee schakelaars bedien je één lamp van <b>twee plaatsen</b>. Tussen de twee schakelaars loopt een kabel met <b>minimaal vier geleiders</b> — die koop je voorgeïsoleerd in een voorbedrade buis. De geelgroene aarde en de blauwe nulgeleider lopen gewoon door; de twee stroomdraden (grijs en zwart) wisselen.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>Kruisschakelaar</b><p>Wil je een lamp bedienen van <b>drie punten</b>? Plaats tussen de twee wisselschakelaars nog een <b>kruisschakelaar</b>. Deze schakelaar heeft maar twee stroomdraden nodig: hij wisselt of kruist de geleiders — zwart naar zwart en grijs naar grijs, of zwart naar grijs en grijs naar zwart.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Meerdere lampen</b><p>Je kunt meerdere lampen op een kring aansluiten. Denk eraan om iedere kabel die je plaatst telkens te markeren, zodat je altijd het overzicht houdt — met een stuk tape, en een notitie van welk circuit het is.</p></div></div>
 ${info('De schakeling in beeld','Kies hierboven een schakelaar om en druk op de knoppen. De lamp brandt of gaat uit — precies zoals in de praktijk. De twee wisselschakelaars werken samen: de lamp brandt als precies één schakelaar “om” is.')}
 ${finish()}`);
}
function leidingen(){
 return panel(chapterLine(8,'WERKWIJZE · AFFLEERING')+`<h3>Leidingen trekken &amp; sleuven afwerken</h3>
 <p class="lead">Als de bakjes stevig vastzitten, begin je met de kabels zelf te leggen — in de voorbedrade buis. Wanneer alle leidingen geplaatst zijn, maak je de sleuven dicht met pleister of mortel.</p>
 <div class="ks-svg-wrap">${dichtSvg()}</div>
 <div class="ks-step"><span class="n">1</span><div><b>Kabels in de buis trekken</b><p>Trek de kabels door de voorbedrade flexbuis. Voor stopcontacten: <b>2,5 mm²</b>. Voor verlichting: <b>1,5 mm²</b>. Eerst alle stopcontacten, daarna de verlichting.</p></div></div>
 <div class="ks-step"><span class="n">2</span><div><b>Kabels in de bak plooio</b><p>Voor je begint met dichtmaken, plooio je <b>even alle kabels in de inbouwbak</b>. Zo komen ze zeker niet in de mortel vast te zitten — later zijn ze makkelijker te begeleiden.</p></div></div>
 <div class="ks-step"><span class="n">3</span><div><b>Sleuven dichtmaken</b><p>Maak de sleuven dicht met <b>pleister</b> of met <b>mortel</b>. Bij de waterkerende voorziening (dpc) werkt mortel het beste, want die <b>zuigt geen water op</b>. Smeer met een metseltruweel de sleuf volledig dicht en werk mooi gelijk af met de muur.</p></div></div>
 <div class="ks-step"><span class="n">4</span><div><b>Afwerking controleren</b><p>Controleer na het dichtmaken of de muur gelijk is afgewerkt, en of de kabels in de bakjes bereikbaar zijn. Een nette afwerking maakt dat de installatie veilig en overzichtelijk blijft.</p></div></div>
 ${info('Mortel of pleister?','Pleister is voldoende voor een gipsmuur. Bij een waterkerende voorziening onder de sleuf werken we met mortel, omdat die geen water opzuigt — dat voorkomt vochtproblemen in de muur.')}
 ${finish()}`);
}
const safetyCheck=[
 ['Schijf correct &amp; goed bevestigd','Controleer de slijpschijf op schade en zet hem stevig op de as.'],
 ['Beschermkap aanwezig','Zit de beschermkap stevig vast en dek de schijf?'],
 ['Werkstuk stevig vast','Is de muur of het werkstuk stevig vastgezet en niet losses?'],
 ['PBM dragen','Dragen jullie bril, geluidsbescherming, handschoenen en schoenen?'],
 ['Omgeving opgeruimd','Is de werkplek opgeruimd en zijn anderen op veilige afstand?'],
 ['Stofafzuiging / longbescherming','Is stofafzuiging beschikbaar of is longbescherming nodig?'],
 ['Snoer &amp; schakelaar OK','Is het snoer niet beschadigd en werkt de schakelaar correct?'],
 ['Leidingen gecontroleerd','Is de muur met de leidingzoeker gescand op verborgen leidingen?']
];
function practice(){
 return panel(chapterLine(9,'PRAKTIJK / CHECKLIST')+`<h3>Veiligheid in de praktijk: voor, tijdens en na het werk</h3>
 <p class="lead">Kappen en slijpen is veilig alleen als je de voorbereiding, de bescherming en het beheer in de hand houdt. Tik de punten van de veiligheidschecklist af — een volledige checklist betekent dat je veilig kunt beginnen.</p>
 <div class="ks-svg-wrap">${pbmSvg()}</div>
 <p class="ks-svg-cap">De persoonlijke beschermingsmiddelen (PBM) die je draagt bij kappen en slijpen.</p>
 <div class="ks-check-head"><b>VEILIGHEIDSCHECKLIST · KAPPEN & SLIJPEN</b><span class="ks-check-count" id="ksCheckCount">0 / ${safetyCheck.length} afvinken</span></div>
 <div class="ks-check" id="ksChecklist">${safetyCheck.map((c,i)=>`<button type="button" class="ks-check item" data-chk="${i}" aria-pressed="false"><span class="box" aria-hidden="true">✓</span><p>${c[0]}<br><small style="color:#819082">${c[1]}</small></p></button>`).join('')}</div>
 ${banner('Onmiddellijk stoppen','Als de beschermkap beschadigd is, de schijf versleten is, het werkstuk losses raakt of je onveilig voelt: stop onmiddellijk. Zet de slijper uit, laat de schijf helemaal stilstaan, en meld de situatie.','','⚠')}
 <h4 style="font-size:14px;color:#2f5139;margin:18px 0 6px">Dit heb je nodig — gereedschap</h4>
 <div class="ks-svg-wrap"><div class="ks-parts" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">
 <div class="ks-part"><b>Waterpas &amp; plooimeter</b><p>Teken de leiding en symbolen op de muur, recht en vlak.</p></div>
 <div class="ks-part"><b>Krijtje</b><p>Leg de uitzetlijnen en symbolen af op de muur.</p></div>
 <div class="ks-part"><b>Leidingzoeker</b><p>Controleer of er in de muur leidingen lopen, vóór het slijpen.</p></div>
 <div class="ks-part"><b>Haakse slijper + diamantblad</b><p>Maak de verticale sleuven uit (of een muurfrees / sleuvenfrees).</p></div>
 <div class="ks-part"><b>Steenbeitel &amp; hamer</b><p>Werk het tussenstuk tussen de gleuven uit de muur.</p></div>
 <div class="ks-part"><b>Boorhamer &amp; breekhamer</b><p>Voor grotere slijp- en breekwerken, sneller maar zwaarder.</p></div>
 <div class="ks-part"><b>Harde borstel &amp; water</b><p>Maak de sleuven en openingen proper na het kappen.</p></div>
 <div class="ks-part"><b>Gipspleister &amp; snelgips + truweel</b><p>Bevestig de inbouwbakjes, met speling en waterpas.</p></div>
 <div class="ks-part"><b>Voorbedrade buizen</b><p>De kabels (2,5 / 1,5 mm²) worden doorheen getrokken.</p></div>
 <div class="ks-part"><b>Mortel / pleister &amp; metseltruweel</b><p>Maak de sleuven dicht na het leggen van de leidingen.</p></div>
 <div class="ks-part"><b>PBM: bril, geluidsbescherming, masker, handschoenen, schoenen</b><p>Bescherming voor spallen, stof, lawaai en trillingen.</p></div>
 </div></div>
 ${finish()}`);
}
const risks=[
 {q:'Je gaat een sleuf in een muur kappen. Wat is de eerste veiligheidsmaatregel die je neemt voordat je de slijper inschakelt?',
  a:['Direct beginnen om tijd te besparen','De slijpschijf controleren en de beschermkap controleren, en PBM dragen','De slijper op de muur zetten en aanspannen','Het werk zo hard mogelijk drukken'],
  ok:1,why:'Vooraf controleren van de schijf, kap en PBM is essentieel. Starten zonder deze checks is onveilig en kan leiden tot terugslag of beschadigingen.'},
 {q:'Tijdens het slijpen komt er veel fijn stof vrij. Wat is de juiste handeling?',
  a:['Het stof met de hand wegvegen','Stofafzuiging gebruiken en longbescherming dragen, en het stof opruimen','Het stof inademen, het is niet erg','De slijper uitzetten en het stof laten liggen'],
  ok:1,why:'Slijpstof is schadelijk voor de longen. Stofafzuiging, longbescherming en opruimen beschermen je gezondheid.'},
 {q:'De slijpschijf raakt vast in het materiaal en de slijper trekt terug. Wat doe je?',
  a:['De slijper stevig vasthouden en de schijf laten uitdraaien, zonder te forceren','Het werk harder drukken om los te komen','De slijper draaien om de andere kant','De slijper snel uit- en weer inschakelen'],
  ok:0,why:'Terugslag (kickback) ontstaat als de schijf vastloopt. Houd de slijper stevig, laat de schijf uitdraaien en forceer niet — dat verlaagt het risico op een ongeluk.'},
 {q:'Je gaat in een renovatie een sleuf in een muur kappen. Wat controleer je voor je begint?',
  a:['Niks, de muur ziet er veilig uit','Met een leidingzoeker of er achter de wand water-, gas- of elektriciteitsleidingen lopen','Of de muur kleurig is','Of de slijper voldoende leeg is'],
  ok:1,why:'In een renovatiesituatie kunnen achter de wand water-, gas- of elektriciteitsleidingen lopen. Met een leidingzoeker controleer je dat voor je uitslijpt — zo kap je geen leiding kapot.'}
];
const quiz=[
 {q:'Waarvoor gebruik je een sleuf in een muur voor een elektrische installatie?',a:['Om de muur esthetisch mooier te maken','Om leidingen, buizen of kabelkanalen weg te halen met ruimte rondom','Om het gewicht van de muur te verminderen','Om ramen in de muur te maken'],ok:1},
 {q:'Welke drie hulpmiddelen teken je mee uit op de muur?',a:['Waterpas, plooimeter en krijtje','Hamer, beitel en breekmes','Slijper, troffel en borstel','Snoer, schakelaar en leidingzoeker'],ok:0},
 {q:'Waarom teken je leidingen en sleuven verticaal, en niet horizontal?',a:['Omdat horizontale sleuven de stevigheid van de muur verzwakken','Omdat verticale sleuven mooier oogt','Omdat horizontale sleuven sneller gemaakt zijn','Omdat verticale sleuven geen stof maken'],ok:0},
 {q:'Hoe breed moet een sleuf voor elektriciteit minstens zijn?',a:['1 cm','2 cm','3,5 cm','5 cm'],ok:2},
 {q:'Met welke schijf slijp je beton en steen?',a:['Een lamellenschijf','Een diamantschijf','Een doorslijpschijf voor metaal','Een houten slijpschijf'],ok:1},
 {q:'Waarvoor gebruik je een boorhamer met een breekhamer?',a:['Om de slijplijnen uit te snijden','Om het materiaal tussen de gleuven sneller uit de muur te halen','Om de slijpstof op te vegen','Om de bakjes waterpas te hangn'],ok:1},
 {q:'Hoeveel speling nodig is rondom een inbouwbak?',a:['Geen speling','1 cm','Minstens 2 cm','5 cm'],ok:2},
 {q:'Wat doe je met een klein beetje snelgips in het gipspleister?',a:['Het maakt de gips waterdicht','Het laat het gips sneller uitharden, maar houd er rekening mee','Het verhoogt de kleefkracht enorm','Het wordt aan de sleuf gesmeerd'],ok:1},
 {q:'Welke kabeldikte gebruikt je voor stopcontacten?',a:['1,5 mm²','2,5 mm²','4 mm²','6 mm²'],ok:1},
 {q:'Waarvoor plooio je de kabels in de inbouwbak voordat je de sleuf dichtmaakt?',a:['Om de kabels hoger te leggen','Om te voorkomen dat ze in de mortel vastkomen','Om meer kabel te kunnen trekken','Om de bakjes waterpas te krijgen'],ok:1}
];
function test(){
 return panel(chapterLine(10,'OEFENING & KENNISTEST')+`<h3>Oefenen & kennistest</h3>
 <p class="lead">Kies in elke situatie het veilige handelen. Een juist antwoord kleurt groen; bij een fout krijg je een tip. Daarna test je je kennis van het hele proces.</p>
 <h4 style="font-size:14px;color:#2f5139;margin:16px 0 4px">Risico-scenario's</h4>
 <div class="ks-risk">${risks.map((r,i)=>`<div class="ks-risk-item" id="ksRisk${i}"><b>Scenario ${i+1}</b><p class="ks-risk-q">${r.q}</p><div class="ks-risk-ans" data-risk="${i}">${r.a.map((o,j)=>`<button type="button" data-ans="${j}">${o}</button>`).join('')}</div><div class="ks-risk-fb" id="ksRiskFb${i}"></div></div>`).join('')}</div>
 <h4 style="font-size:14px;color:#2f5139;margin:16px 0 4px">Kennistest</h4>
 <div class="ks-quiz" id="ksQuiz">${quiz.map((q,i)=>`<div class="question"><div class="question-head"><span>V${i+1}</span><p>${q.q}</p></div><div class="answers" data-q="${i}">${q.a.map((o,j)=>`<button type="button" data-a="${j}">${o}</button>`).join('')}</div><div class="feedback" id="ksFb${i}"></div></div>`).join('')}</div>
 <div class="ed-test-score"><b id="ksScore">0 / ${quiz.length}</b><span>juist beantwoord</span><div class="ed-test-bar"><i id="ksBar"></i></div><p id="ksMsg">Beantwoord alle vragen.</p></div>
 <div class="ed-controls"><button id="ksReset" type="button">Begin opnieuw</button></div>
 ${finish()}`);
}
const pages=[welcome,uitzetten,slijper,slijpen,kappen,bakjes,materiaal,schakelingen,leidingen,practice,test];
function save(){try{localStorage.setItem(stateKey,JSON.stringify(progress));const main=JSON.parse(localStorage.getItem(moduleKey)||'{}')||{};main.done=main.done||{};main.done.M23=chapters.every((_,i)=>!!progress[i]);localStorage.setItem(moduleKey,JSON.stringify(main));return true}catch(e){alert('De voortgang kon niet worden bewaard. Controleer de browserinstellingen.');return false}}
function go(index){selected=Math.max(0,Math.min(chapters.length-1,index));render();window.scrollTo({top:0,behavior:'smooth'});document.querySelector('#sidebar').classList.remove('open')}
function initInteractions(){if(window.initKsDiscover)initKsDiscover(selected);
 if(selected===0)document.querySelector('#startLesson').onclick=()=>go(1);
 if(selected===8){initSwitchSim();}
 if(selected===9){const items=document.querySelectorAll('#ksChecklist .item');const cnt=document.querySelector('#ksCheckCount');const update=()=>{const done=[...items].filter(x=>x.classList.contains('on')).length;cnt.textContent=`${done} / ${safetyCheck.length} afvinken`;};items.forEach(b=>b.onclick=()=>{b.classList.toggle('on');b.setAttribute('aria-pressed',String(b.classList.contains('on')));update()});update()}
 if(selected===10){
  document.querySelectorAll('.ks-risk-ans').forEach(box=>{const idx=Number(box.dataset.risk);box.addEventListener('click',e=>{const btn=e.target.closest('[data-ans]');if(!btn)return;box.querySelectorAll('button').forEach(x=>x.classList.remove('correct','wrong'));if(Number(btn.dataset.ans)===risks[idx].ok)btn.classList.add('correct');else btn.classList.add('wrong');document.querySelector('#ksRiskFb'+idx).textContent=btn.classList.contains('correct')?'Juist! '+risks[idx].why:'Nog niet. Denk aan veiligheid en bescherming.'})});
  let right=0;const updateScore=()=>{document.querySelector('#ksScore').textContent=right+' / '+quiz.length;document.querySelector('#ksBar').style.width=Math.round(right/quiz.length*100)+'%';document.querySelector('#ksMsg').textContent=right===quiz.length?'Alles juist! Kappen en slijpen ligt je.':(right===0?'Beantwoord alle vragen.':`${right} juist. Probeer de rest nog eens.`)};
  document.querySelector('#ksQuiz').addEventListener('click',e=>{const btn=e.target.closest('[data-a]');if(!btn)return;const q=Number(btn.closest('[data-q]').dataset.q);const box=btn.closest('.answers');if(box.querySelector('.correct'))return;box.querySelectorAll('button').forEach(x=>x.classList.remove('correct','wrong'));if(Number(btn.dataset.a)===quiz[q].ok){btn.classList.add('correct');right++;document.querySelector('#ksFb'+q).textContent='Juist.'}else{btn.classList.add('wrong');document.querySelector('#ksFb'+q).textContent='Nog niet. Bekijk de onderdelen over uitzetten, slijpen, kappen en veiligheid.'}updateScore()});
  document.querySelector('#ksReset').onclick=()=>{right=0;document.querySelectorAll('#ksQuiz button').forEach(x=>x.classList.remove('correct','wrong'));document.querySelectorAll('[id^="ksFb"]').forEach(f=>f.textContent='');updateScore()}
 }
}
function initSwitchSim(){
 const grid=document.querySelector('#ksSwitchGrid');
 if(!grid)return;
 const state={eenvoud:[false],wissel:[false,false],kruis:[false,false,false]};
 const update=()=>{
  const feed=document.querySelector('#ksSwitchFeed');
  // eenvoud
  const l1=document.querySelector('#ksLamp1');
  const on1=state.eenvoud[0];
  l1.classList.toggle('on',on1);
  document.querySelectorAll('#ksSwitchGrid .ks-wire-phase').forEach(w=>w.classList.remove('live'));
  if(on1){['.ks-w1','.ks-w2','.ks-w3'].forEach(s=>{const el=grid.querySelector(s);if(el)el.classList.add('live');});}
  else{const el=grid.querySelector('.ks-w1');if(el)el.classList.add('live');}
  // wissel
  const on2=state.wissel[0]!==state.wissel[1];
  const l2=document.querySelector('#ksLamp2');
  l2.classList.toggle('on',on2);
  if(on2){['.ks-w1','.ks-sw1','.ks-w2','.ks-w3','.ks-w4','.ks-w6'].forEach(s=>{const el=grid.querySelector(s);if(el)el.classList.add('live');});}
  else{['.ks-w1'].forEach(s=>{const el=grid.querySelector(s);if(el)el.classList.add('live');});}
  // kruis
  const on3=(state.kruis[0]+state.kruis[1]+state.kruis[2])%2===1;
  const l3=document.querySelector('#ksLamp3');
  l3.classList.toggle('on',on3);
  if(feed){
   feed.textContent=`Gewone schakelaar: de lamp ${on1?'brandt':'is uit'}. Wisselschakelaars: de lamp ${on2?'brandt':'is uit'} (precies één schakelaar om). Kruisschakelaar: de lamp ${on3?'brandt':'is uit'} (oneven aantal schakelaars om).`;
  }
 };
 grid.addEventListener('click',e=>{
  const btn=e.target.closest('.ks-switch-btn');
  if(!btn)return;
  const mode=btn.dataset.mode,i=Number(btn.dataset.i);
  state[mode][i]=!state[mode][i];
  btn.textContent=state[mode][i]?'Schakelaar aan':'Schakelaar uit';
  update();
 });
 update();
}
function render(){const count=chapters.filter((_,i)=>progress[i]).length,pct=Math.round(count/chapters.length*100);document.title=chapters[selected]+' · Kappen & slijpen | TSmartLabs';document.querySelector('#sideCount').textContent=`${count} / ${chapters.length}`;document.querySelector('#sideBar').style.width=pct+'%';document.querySelector('#lessonNav').innerHTML=chapters.map((x,i)=>`<button type="button" data-chapter="${i}" class="${i===selected?'active':''}" ${i===selected?'aria-current="step"':''}><span class="nav-number">${String(i+1).padStart(2,'0')}</span><span>${x}</span><span class="nav-check">${progress[i]?'✓':''}</span></button>`).join('');document.querySelector('#lessonContent').innerHTML=pages[selected]();document.querySelector('#previous').disabled=selected===0;document.querySelector('#next').textContent=selected===chapters.length-1?'Terug naar dashboard →':'Volgend onderdeel →';const cc=document.querySelector('#completeChapter');if(cc)cc.onclick=()=>{progress[selected]=!progress[selected];save();render()};initInteractions()}
document.querySelector('#lessonNav').addEventListener('click',e=>{const b=e.target.closest('[data-chapter]');if(b)go(Number(b.dataset.chapter))});
document.querySelector('#previous').onclick=()=>{if(selected>0)go(selected-1)};
document.querySelector('#next').onclick=()=>{if(selected===chapters.length-1)location.href=dashboard;else go(selected+1)};
document.querySelector('#menuButton').onclick=()=>document.querySelector('#sidebar').classList.toggle('open');
document.addEventListener('click',e=>{if(innerWidth<=760&&!e.target.closest('#sidebar')&&!e.target.closest('#menuButton'))document.querySelector('#sidebar').classList.remove('open')});
render();
