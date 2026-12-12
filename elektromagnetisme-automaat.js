/* TSmartLabs · M13 – 10 De automaat: simulatie overgenomen uit M11 (Veilige elektrische installatie, 02),
   aangevuld met de link naar de elektromagneet, een vergelijking en controlevragen. */
'use strict';
(()=>{
const SH_ASSET='assets/veilige-huisinstallatie/';
function shBreakerFlow(which){
  // Illustratief pad door de componenten, met voeding aan de bovenste klem.
  const supply='M 450 130 L 488 130 L 494 195 L 548 205 L 552 254 L 552 300 L 681 325 L 553 329 L 682 350 L 553 352 L 682 375 L 553 377 L 682 400 L 553 402 L 682 425 L 553 427 L 682 450 L 553 452 L 682 475 L 553 477 L 682 503 L 682 527 L 718 532 L 560 536 L 554 578 L 529 595';
  const lower=which==='rust'?'M 529 595 L 529 610 L 600 619 L 682 625 L 698 650 Q 670 665 650 700 Q 662 726 669 743 Q 672 775 650 801 L 625 797 L 390 810 L 391 833 L 427 838 L 427 870 L 490 875 L 490 930':which==='thermal'?'M 529 642 L 595 650 L 682 639 L 698 650 Q 672 670 650 700 Q 662 725 669 743 Q 672 780 650 813 L 615 815 L 390 811 L 390 834 L 427 838 L 427 870 L 490 875 L 490 930':'M 529 628 L 600 633 L 682 625 L 698 650 Q 670 665 650 700 Q 662 726 669 743 Q 672 775 650 801 L 625 797 L 390 810 L 391 833 L 427 838 L 427 870 L 490 875 L 490 930';
  return `<svg class="sh-flow-overlay ${which==='rust'?'sh-flow-closed':'sh-flow-open'}" viewBox="0 0 1024 1038" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="sh-flow-base" d="${supply}"/><path class="sh-flow-supply" d="${supply}"/><path class="sh-flow-base" d="${lower}"/><path class="sh-flow-lower" d="${lower}"/></svg>`;
}
function shBreakerEffects(which){
 const heat=which==='thermal'?'M 249 820 Q 410 798 625 828':'M 249 821 L 625 790';
 return `<svg class="sh-effect-overlay" viewBox="0 0 1024 1038" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><radialGradient id="sh-coil-glow-${which}"><stop offset="0" stop-color="#ffed77" stop-opacity=".82"/><stop offset=".5" stop-color="#ff9b18" stop-opacity=".52"/><stop offset="1" stop-color="#ff6c06" stop-opacity="0"/></radialGradient></defs><ellipse class="sh-effect-coil" cx="619" cy="408" rx="119" ry="166" fill="url(#sh-coil-glow-${which})"/><g class="sh-effect-heat"><path d="${heat}" class="sh-heat-halo"/><path d="${heat}" class="sh-heat-core"/><path d="${heat}" class="sh-heat-hot"/></g></svg>`;
}
const SH_BREAKER_PARTS=[
 ['Behuizing','De isolerende buitenkant van de automaat.'],
 ['Bovenste aansluitklem','Hier kan een geleider worden aangesloten.'],
 ['Onderste aansluitklem','De andere aansluiting van deze pool.'],
 ['Vlamboogbluskamer','Metalen lamellen helpen de vlamboog bij het openen te doven.'],
 ['Spoel','Bedient de snelle magnetische uitschakeling bij een grote stroom.'],
 ['Anker / palletje van de spoel','Bedient het schakelmechanisme bij magnetische uitschakeling.'],
 ['Vast contactpunt','Het bovenste gele contactpunt.'],
 ['Bewegend contactpunt','Het onderste gele contactpunt opent mee met de contactarm.'],
 ['Beweegbare contactarm','Draagt het bewegende contactpunt.'],
 ['Schakelmechanisme','Het brede blauwe deel dat de uitschakeling doorgeeft.'],
 ['Blauw haakje','Wordt bij thermische uitschakeling door het bimetaal bediend.'],
 ['Bimetaal','Warmt op bij overstroom en buigt bij voldoende overbelasting.'],
 ['Rode soepele verbinding','Verbindt de contactarm met het bimetaal.'],
 ['Koperen verbinding','Geleidende verbinding in de schets van de automaat.'],
 ['Bedieningsknop','Voor handmatig in- en uitschakelen; springt ook af bij een fout.'],
 ['Verbindingsstang','De kleine blauwe verbinding tussen mechanisme en knop.']
];
function shBreakerLabels(which){
 const thermal=which==='thermal',magnetic=which==='magnetic';
 const points=[
  [104,365,151,365],[369,39,374,108],[558,994,510,948],[321,217,342,334],
  [750,326,667,378],[745,512,620,magnetic?576:556],
  [461,563,528,595],[457,652,529,thermal?642:magnetic?628:610],
  [483,700,558,thermal?653:magnetic?637:626],[775,683,747,thermal?615:607],
  [552,891,579,thermal?841:844],[435,897,469,thermal?810:805],
  [722,765,663,741],[143,583,213,550],[974,377,941,405],[886,526,827,549]
 ];
 return `<svg class="sh-part-labels" viewBox="0 0 1024 1038" aria-hidden="true">${points.map(([x,y,tx,ty],i)=>`<g><path d="M ${x} ${y} L ${tx} ${ty}"/><circle cx="${x}" cy="${y}" r="19"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central">${i+1}</text></g>`).join('')}</svg>`;
}

 const card=(id,img,alt,title,detail)=>`<figure class="sh-recreated-picture sh-sim-card ${id==='rust'?'is-active':''}" data-sim-card="${id}" aria-hidden="${id==='rust'?'false':'true'}"><div class="sh-flow-picture"><img src="${SH_ASSET}automaat-eigen/${img}" alt="${alt}">${id==='rust'?shBreakerFlow(id):''}${shBreakerEffects(id)}${shBreakerLabels(id)}</div><figcaption><strong>${title}</strong><span>${detail}</span></figcaption></figure>`;
 const simHtml=()=>`<div class="sh-breaker-learning em-auto-sim"><div class="sh-breaker-heading"><span class="sh-mini-label">SIMULATIE · WERKING VAN DE INSTALLATIEAUTOMAAT</span><h3>Bekijk wat er binnenin gebeurt</h3><p>Kies een actie: de simulatie toont de stand die daarbij hoort. Kijk vooral naar de <b>spoel (5)</b> en het <b>palletje (6)</b> bij een kortsluiting, en naar het <b>bimetaal (12)</b> bij een overbelasting. Herstel de automaat om opnieuw te beginnen.</p></div>
  <div class="sh-live-panel"><div class="sh-breaker-controls" role="group" aria-label="Bediening van de automaatsimulatie"><button type="button" data-asim-reset>Herstellen · startstand</button><button type="button" data-asim-start="thermal">Overbelasting</button><button type="button" data-asim-start="magnetic">Kortsluiting</button><button type="button" data-asim-flow aria-pressed="true">Stroomweg verbergen</button><button type="button" data-asim-labels aria-pressed="true">Onderdelen verbergen</button></div>
  <div class="sh-breaker-sim-status" id="emAutoStatus" role="status" aria-live="polite"><strong>Startstand · contacten gesloten</strong><span>De stroom kan via de spoel, de contacten en het bimetaal door de automaat lopen.</span></div>
  <ol class="sh-sim-timeline" aria-label="Verloop van de simulatie"><li data-asim-step="1" class="is-current"><b>1</b><span>Contacten gesloten</span></li><li data-asim-step="2"><b>2</b><span>Overstroom</span></li><li data-asim-step="3"><b>3</b><span>Contacten open</span></li></ol>
  <div class="sh-flow-legend"><span><i class="sh-flow-dot orange"></i> Stroom bij gesloten contacten</span><span>Bij geopende contacten loopt geen stroom.</span></div>
  <div class="sh-recreated-breaker sh-states-compare sh-single-simulation" id="shBreakerStates">
    ${card('rust','rust-met-contactpunten.png','Automaat in startstand met gesloten gele contactpunten','01 · Startstand','Contacten gesloten: stroom kan door de automaat lopen.')}
    ${card('thermal','thermisch-contact-voor-blauw.png','Overbelasting met gebogen bimetaal en geopende contacten','02 · Overbelasting','Het bimetaal buigt en de contacten openen.')}
    ${card('magnetic','kortsluiting-schets.png','Kortsluiting met uitgeduwd palletje van de spoel en geopende contacten','03 · Kortsluiting','Het palletje van de spoel bedient het mechanisme.')}
  </div></div>
  <section class="sh-parts-legend" aria-label="Onderdelen van de installatieautomaat"><h4>Onderdelen van de automaat</h4><p>De nummers staan op de tekening. De benamingen zijn gebaseerd op deze vereenvoudigde doorsnede.</p><ol>${SH_BREAKER_PARTS.map(([name,detail],i)=>`<li><b>${i+1}</b><span><strong>${name}</strong><small>${detail}</small></span></li>`).join('')}</ol></section>
  <p class="sh-state-note">De stroom wordt alleen in de startstand weergegeven. De simulatie wisselt tussen drie vaste tekeningen; de wachttijden zijn voor de demonstratie. Het oplichten is een didactisch effect. Dezelfde simulatie vind je in de module <a class="mg-link" href="veilige-huisinstallatie.html">Veilige elektrische installatie ↗</a>.</p></div>`;

 const QS=[
  {q:'Welk onderdeel van de automaat is een elektromagneet?',a:['Het bimetaal','De spoel met het palletje (anker)','De vlamboogbluskamer'],ok:1,why:'De spoel wordt bij een grote stroom een sterke elektromagneet en trekt het palletje aan, net zoals de kern het anker van een relais aantrekt.'},
  {q:'Waarom reageert de magnetische uitschakeling pas bij een kortsluiting en niet bij de normale stroom?',a:['De magnetische kracht groeit met de stroom: pas bij een zeer grote stroom is ze sterk genoeg','De spoel werkt alleen bij gelijkstroom','Het bimetaal blokkeert de spoel'],ok:0,why:'MMK = N · I (07): hoe groter de stroom, hoe sterker het veld. Een veer houdt het palletje op zijn plaats tot de kracht groot genoeg is.'},
  {q:'Wat gebeurt er bij een langdurige overbelasting?',a:['De spoel schakelt meteen uit','Het bimetaal warmt op, buigt en schakelt na een tijd uit','Er gebeurt niets'],ok:1,why:'De thermische uitschakeling is traag: het bimetaal moet eerst opwarmen. Hoe groter de overstroom, hoe sneller.'},
  {q:'Wat heeft de automaat gemeen met het relais uit deze les?',a:['Beide hebben een spoel die een anker aantrekt en zo contacten bedient','Beide hebben een bimetaal','Beide werken alleen met een drukknop'],ok:0,why:'In beide toestellen maakt een stroom door een spoel een elektromagneet die een beweegbaar anker aantrekt. Bij het relais sluit of opent dat contacten, bij de automaat ontgrendelt het het mechanisme.'}
 ];

 window.emAutomaatHtml=()=>`<section class="panel em-bel-intro"><span class="em-visual-label">TOEPASSING VAN DE ELEKTROMAGNEET</span><h3>De thermomagnetische automaat: twee beveiligingen in één toestel</h3><p class="mg-text">Een installatieautomaat beveiligt de leiding tegen <b>overstroom</b>. Hij heeft daarvoor twee manieren om uit te schakelen. Eén daarvan werkt met een <b>elektromagneet</b>: dezelfde spoel en hetzelfde anker die je in 05, 06 en bij het relais leerde kennen.</p><div class="em-bel-how"><div><b>Magnetisch · kortsluiting</b><span>Een zeer grote stroom loopt door de <b>spoel</b>. De spoel wordt een sterke elektromagneet en trekt het <b>palletje</b> (anker) aan. Dat ontgrendelt het mechanisme: de contacten openen <b>meteen</b>.</span></div><div><b>Thermisch · overbelasting</b><span>Een te grote stroom die blijft duren, warmt het <b>bimetaal</b> op. Het bimetaal buigt en ontgrendelt het mechanisme: de contacten openen <b>na een tijd</b>. Dit deel werkt met warmte, niet met magnetisme.</span></div></div></section>
 <section class="panel em-auto-panel">${simHtml()}</section>
 <section class="panel em-bel-cmp"><span class="em-visual-label">VERGELIJK</span><h3>Thermisch en magnetisch naast elkaar</h3><table class="em-kr-table em-bel-table"><thead><tr><th></th><th>Thermisch</th><th>Magnetisch</th></tr></thead><tbody>
 <tr><td><b>Fout</b></td><td>overbelasting: te veel stroom, langdurig</td><td>kortsluiting: plots een zeer grote stroom</td></tr>
 <tr><td><b>Onderdeel</b></td><td>bimetaal (12)</td><td>spoel (5) met palletje of anker (6)</td></tr>
 <tr><td><b>Principe</b></td><td>warmte: twee metalen zetten verschillend uit, het plaatje buigt</td><td>elektromagnetisme: de spoel trekt het weekijzeren palletje aan (05, 06)</td></tr>
 <tr><td><b>Snelheid</b></td><td>traag: seconden tot minuten</td><td>snel: enkele milliseconden</td></tr>
 <tr><td><b>Verwant aan</b></td><td>een thermostaat met bimetaal</td><td>het relais en de bel uit deze les</td></tr></tbody></table>
 <p class="mg-text em-auto-safe"><b>Veiligheid.</b> Een automaat moet bij de installatie en de foutstroom passen. Schakel niet opnieuw in zonder de oorzaak te onderzoeken. Werk aan installaties gebeurt spanningsloos en onder bevoegd toezicht.</p></section>
 <section class="panel em-bel-quiz"><span class="em-visual-label">CONTROLEER JEZELF</span><h3>Begrijp je hoe de automaat werkt?</h3>${QS.map((q,i)=>`<article class="em-prompt"><h4>${i+1} · ${q.q}</h4><div class="em-controls">${q.a.map((a,j)=>`<button type="button" data-au-q="${i}" data-au-a="${j}" aria-pressed="false">${a}</button>`).join('')}</div><div class="em-question-feedback" id="au-answer-${i}" aria-live="polite"></div></article>`).join('')}</section>`;

 let timer=null,raf=0;
 window.initEMAutomaat=()=>{
  const box=document.getElementById('shBreakerStates');if(!box)return;
  const root=box.closest('.em-auto-sim');
  const setState=(state,title,detail)=>{box.querySelectorAll('[data-sim-card]').forEach(c=>{const a=c.dataset.simCard===state;c.classList.toggle('is-active',a);c.setAttribute('aria-hidden',String(!a))});document.getElementById('emAutoStatus').innerHTML=`<strong>${title}</strong><span>${detail}</span>`};
  const setStep=(step,label)=>{root.querySelectorAll('[data-asim-step]').forEach(it=>{const n=+it.dataset.asimStep;it.classList.toggle('is-current',n===step);it.classList.toggle('is-complete',n<step);if(n===2&&label)it.querySelector('span').textContent=label})};
  const reset=()=>{if(timer!==null){clearTimeout(timer);timer=null}box.classList.remove('pre-thermal','pre-magnetic','after-thermal','after-magnetic');setStep(1,'Overstroom');setState('rust','Startstand · contacten gesloten','De stroom kan via de spoel, de contacten en het bimetaal door de automaat lopen.')};
  const start=kind=>{if(timer!==null)clearTimeout(timer);const th=kind==='thermal';box.classList.remove('pre-thermal','pre-magnetic','after-thermal','after-magnetic');box.classList.add('pre-'+kind);setStep(2,th?'Bimetaal warmt op':'Spoel reageert');
   setState('rust',th?'Overbelasting · bimetaal warmt op':'Kortsluiting · grote stroom door de spoel',th?'Zolang de contacten nog gesloten zijn, loopt de overstroom door de automaat. Het bimetaal wordt warm: dat duurt even.':'De grote kortsluitstroom loopt door de spoel. De spoel wordt meteen een sterke elektromagneet.');
   timer=setTimeout(()=>{timer=null;if(!box.isConnected)return;box.classList.remove('pre-'+kind);box.classList.add('after-'+kind);setStep(3);setState(kind,th?'Thermisch uitgeschakeld':'Magnetisch uitgeschakeld',th?'Het bimetaal is gebogen en bedient het haakje. De knop springt af en de contacten openen.':'De elektromagneet trekt het palletje aan. Dat duwt op het mechanisme: de knop springt af en de contacten openen.')},th?3000:1100)};
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-asim-start'))start(b.dataset.asimStart);
   else if(b.hasAttribute('data-asim-reset'))reset();
   else if(b.hasAttribute('data-asim-labels')){const off=box.classList.toggle('hide-labels');b.setAttribute('aria-pressed',String(!off));b.textContent=off?'Onderdelen tonen':'Onderdelen verbergen'}
   else if(b.hasAttribute('data-asim-flow')){const off=box.classList.toggle('hide-flow');b.setAttribute('aria-pressed',String(!off));b.textContent=off?'Stroomweg tonen':'Stroomweg verbergen'}});
  reset();
  cancelAnimationFrame(raf);let off=0,last=null;
  const tick=now=>{if(!box.isConnected)return;if(last===null)last=now;const dt=Math.min(.1,(now-last)/1000);last=now;const fast=box.classList.contains('pre-magnetic')?3:box.classList.contains('pre-thermal')?1.7:1;off-=46*fast*dt;if(off<-6000)off+=6000;box.querySelectorAll('.sh-sim-card.is-active .sh-flow-closed .sh-flow-supply,.sh-sim-card.is-active .sh-flow-closed .sh-flow-lower').forEach(p=>{p.style.strokeDashoffset=off.toFixed(1)});raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick);
  const g=id=>document.getElementById(id);
  document.querySelectorAll('[data-au-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.auQ,j=+b.dataset.auA,q=QS[i],art=b.closest('.em-prompt'),fb=g('au-answer-'+i),good=j===q.ok;art.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('is-right',x===b&&good)});fb.innerHTML=good?`<b>✓ Juist!</b> ${q.why}`:'<b>Nog niet helemaal.</b> Bekijk de simulatie nog eens.';fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good)});
 };
})();
