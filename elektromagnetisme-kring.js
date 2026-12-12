/* TSmartLabs · M13 – 06 Magnetische kring & luchtspleet: analogie, simulatie met anker, ringkern, toepassingen en oefeningen. */
'use strict';
(()=>{
 const FIELD='#8dffc0',FIELD_A='#b6ffd6',CU='#c97a3f',SOL_I='#ffb347';
 const f=n=>Math.round(n*10)/10;
 const nl=n=>String(n).replace('.',',');
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 const chev=(x,y,a,o=1)=>`<path d="M-3.2 -4.6L3.2 0L-3.2 4.6" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="none" stroke="#fff3df" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
 const pathD=pts=>pts.map((p,i)=>(i?'L':'M')+f(p[0])+' '+f(p[1])).join('');

 /* ───────── model (relatieve eenheden) ─────────
    ijzeren pad 30 cm met μr ≈ 1000  ≙  0,3 mm lucht
    reluctantie per mm lucht = 1,99 ; luchtspleet telt 2× (links en rechts) */
 const R_FE=.6,R_MM=1.99,D_MIN=.2,D_SPRING=2.5;
 const R=d=>R_FE+R_MM*2*d,PHI=d=>R(D_MIN)/R(d),FORCE=d=>PHI(d)*PHI(d),F_S=FORCE(D_SPRING);

 /* ───────── 1 · analogie elektrische ↔ magnetische kring ───────── */
 function analogySvg(){
  const lab=(x,y,t,c='#1d3a2a',w=700,sz=13,anc='middle')=>`<text x="${x}" y="${y}" text-anchor="${anc}" fill="${c}" font-size="${sz}" font-weight="${w}" stroke="none">${t}</text>`;
  /* elektrisch */
  let e=`<path d="M70 70H300V230H70Z" fill="none" stroke="#b5672f" stroke-width="5" stroke-linejoin="round"/>`;
  e+=`<rect x="56" y="128" width="28" height="44" fill="#f4f8ef" stroke="none"/><path d="M58 140H82M64 160H76" stroke="#24313a" stroke-width="4" stroke-linecap="round"/>${lab(40,143,'+','#d8573f',800,16)}${lab(40,166,'−','#24313a',800,16)}`;
  e+=`<rect x="286" y="118" width="28" height="64" rx="4" fill="#f6e2c8" stroke="#8a5a2b" stroke-width="2.5"/>${lab(300,156,'R','#6b3f17',800,15)}`;
  e+=[[150,70,0],[230,70,0],[300,98,90],[185,230,180],[70,104,-90]].map(([x,y,a])=>head(x,y,a,'#e8891c',1.5)).join('');
  e+=lab(185,52,'stroom I','#c4660f')+lab(20,205,'spanning U','#1d3a2a',700,12,'start')+lab(300,202,'weerstand R','#6b3f17',700,12);
  /* magnetisch */
  const X0=440,X1=660,Y0=70,Y1=230,T=30;
  let m=`<path d="M${X1} 162V${Y1}H${X0}V${Y0}H${X1}V138" fill="none" stroke="#9aa3a8" stroke-width="${T}" stroke-linejoin="miter" stroke-linecap="butt"/>`;
  m+=`<path d="M${X1-T/2} 138H${X1+T/2}M${X1-T/2} 162H${X1+T/2}" stroke="#6d767c" stroke-width="1.5"/>`;
  for(let k=0;k<6;k++){const y=104+k*17;m+=`<path d="M${X0-22} ${y}L${X0+22} ${y+5}" stroke="#c46f32" stroke-width="5" stroke-linecap="round"/><path d="M${X0-22} ${y}L${X0+22} ${y+5}" stroke="#ffd09a" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>`}
  m+=`<path d="M${X0} ${Y0}H${X1}V${Y1}H${X0}Z" fill="none" stroke="#1f8a5b" stroke-width="2" stroke-dasharray="6 5" opacity=".9"/>`;
  m+=[[550,Y0,0],[X1,104,90],[X1,196,90],[550,Y1,180],[X0,86,-90]].map(([x,y,a])=>head(x,y,a,'#17734a',1.4)).join('');
  m+=lab(550,48,'flux Φ','#17734a')+lab(X0-34,96,'spoel','#8a4b24',700,12,'end')+lab(X0-34,112,'MMK = N·I','#1d3a2a',700,12,'end');
  m+=`<path d="M${X1-38} 150H${X1-20}" stroke="#2f7a4f" stroke-width="1.3"/>`+lab(X1-42,140,'luchtspleet','#2f7a4f',700,12,'end')+lab(X1-42,155,'= grote','#2f7a4f',400,11.5,'end')+lab(X1-42,169,'reluctantie','#2f7a4f',400,11.5,'end');
  m+=lab(530,198,'weekijzer','#5b6b72',700,12)+lab(530,213,'geleidt flux goed','#5b6b72',400,11.5);
  const mid=`<g><circle cx="378" cy="150" r="20" fill="#fff" stroke="#1f8a5b" stroke-width="2"/><text x="378" y="157" text-anchor="middle" fill="#1f8a5b" font-size="20" font-weight="800" stroke="none">↔</text></g>`;
  return `<svg class="em-barcmp-svg" viewBox="0 0 760 270" role="img" aria-label="Vergelijking tussen een elektrische kring en een magnetische kring. Links duwt de spanning van de batterij een stroom door de draad en de weerstand. Rechts duwt de magnetomotorische kracht van de spoel een flux door de weekijzeren kern; de luchtspleet werkt als een grote magnetische weerstand."><rect width="760" height="270" rx="12" fill="#f4f8ef" stroke="none"/>${lab(185,256,'Elektrische kring','#1d3a2a',800,14)}${lab(550,256,'Magnetische kring','#1d3a2a',800,14)}${e}${m}${mid}</svg>`;
 }
 const analogyHtml=()=>`<section class="panel em-kr-intro"><span class="em-visual-label">EERST BEGRIJPEN · DE VERGELIJKING</span><h3>Een magnetische kring werkt zoals een elektrische kring</h3><p class="mg-text">In een elektrische kring duwt de <b>spanning</b> een <b>stroom</b> door de draden. In een magnetische kring duwt de <b>spoel</b> een <b>magnetische flux Φ</b> door de kern. De flux loopt altijd in een <b>gesloten lus</b>, net zoals stroom alleen loopt in een gesloten kring.</p>${analogySvg()}<table class="em-kr-table"><thead><tr><th>Elektrische kring</th><th>Magnetische kring</th><th>Wat betekent het?</th></tr></thead><tbody><tr><td>spanning <b>U</b> (V)</td><td>magnetomotorische kracht <b>MMK = N·I</b> (A)</td><td>de “duw”: hoe meer windingen en hoe meer stroom, hoe sterker</td></tr><tr><td>stroom <b>I</b> (A)</td><td>flux <b>Φ</b> (Wb)</td><td>wat er door de kring loopt</td></tr><tr><td>weerstand <b>R</b> (Ω)</td><td>reluctantie <b>R<sub>m</sub></b></td><td>de magnetische weerstand: hoe moeilijk de flux erdoor kan</td></tr><tr><td>koper geleidt goed, plastic slecht</td><td><b>weekijzer</b> geleidt flux goed, <b>lucht</b> slecht</td><td>lucht geleidt flux ongeveer <b>1000 keer slechter</b> dan weekijzer</td></tr></tbody></table></section>`;

 /* ───────── 2 · simulatie: kern, anker en luchtspleet ───────── */
 const XL=70,LW=46,XR=370,YT=60,YW=46,YP=262,AH=44,GPX=9;
 const cL=XL+LW/2,cR=XR-LW/2,cT=YT+YW/2;
 function seg(out,a,b,n){for(let i=1;i<=n;i++)out.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])}
 function arc(out,cx,cy,r,a0,a1,n=8){for(let i=1;i<=n;i++){const a=a0+(a1-a0)*i/n;out.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}}
 function quad(out,a,c,b,n=10){for(let i=1;i<=n;i++){const t=i/n,u=1-t;out.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]])}}
 /* één veldlijn in wijzerzin: links omhoog, boven naar rechts, rechts omlaag, door het anker naar links */
 function fluxLoop(o,gapPx){
  const yA=YP+gapPx,xl=cL-o,xr=cR+o,yt=cT-o,yb=yA+AH/2+o,r=12,bul=gapPx*(.28+.012*(o+17)),mid=YP+gapPx/2,p=[[xl,YP]];
  seg(p,[xl,YP],[xl,yt+r],10);arc(p,xl+r,yt+r,r,Math.PI,1.5*Math.PI);seg(p,[xl+r,yt],[xr-r,yt],14);arc(p,xr-r,yt+r,r,-.5*Math.PI,0);seg(p,[xr,yt+r],[xr,YP],10);
  quad(p,[xr,YP],[xr+bul,mid],[xr,yA],6);seg(p,[xr,yA],[xr,yb-r],2);arc(p,xr-r,yb-r,r,0,.5*Math.PI);seg(p,[xr-r,yb],[xl+r,yb],14);arc(p,xl+r,yb-r,r,.5*Math.PI,Math.PI);seg(p,[xl,yb-r],[xl,yA],2);quad(p,[xl,yA],[xl-bul,mid],[xl,YP],6);
  const cum=[0];for(let i=1;i<p.length;i++)cum.push(cum[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return {p,cum,len:cum[cum.length-1]};
 }
 const at=(lp,u)=>{const L=((u%1)+1)%1*lp.len;let i=1;while(i<lp.cum.length-1&&lp.cum[i]<L)i++;const t=(L-lp.cum[i-1])/((lp.cum[i]-lp.cum[i-1])||1),a=lp.p[i-1],b=lp.p[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI]};
 /* spoelen: links stroom vooraan naar rechts (flux omhoog), rechts vooraan naar links (flux omlaag) */
 const LC=[];for(let k=0;k<7;k++){const y=130+15*k;LC.push({f:[[XL-12,y],[XL+LW+12,y+5]],b:[[XL+LW+12,y+5],[XL-12,y+12]]})}
 const RCo=[];for(let k=0;k<7;k++){const y=236-15*k;RCo.push({b:[[XR-LW-12,y+10],[XR+12,y]],f:[[XR+12,y],[XR-LW-12,y-5]]})}
 function coilBack(){return [...LC,...RCo].map(t=>`<path d="${pathD(t.b)}" stroke="#6f3c1d" stroke-width="5.5" stroke-linecap="round"/>`).join('')}
 function coilFront(){return [...LC,...RCo].map(t=>`<path d="${pathD(t.f)}" stroke="${CU}" stroke-width="6" stroke-linecap="round"/><path d="${pathD(t.f)}" stroke="#ffd09a" stroke-width="1.8" stroke-linecap="round" opacity=".85" transform="translate(0 -1)"/>`).join('')}
 const leads=()=>`<path d="M20 130H${XL-12}" stroke="${CU}" stroke-width="4.5" stroke-linecap="round"/><path d="M${XL+LW+12} 225V246H${XR-LW-12}" fill="none" stroke="${CU}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${XR+12} 131H420" stroke="${CU}" stroke-width="4.5" stroke-linecap="round"/><circle cx="20" cy="130" r="11" fill="#d8573f" stroke="none"/><text x="20" y="135.5" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" stroke="none">+</text><circle cx="422" cy="131" r="11" fill="#2f3b44" stroke="#9fb8a6" stroke-width="1"/><text x="422" y="136.5" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" stroke="none">−</text>`;
 const coreSvg=()=>`<path d="M${XL} ${YP}V${YT+8}Q${XL} ${YT} ${XL+8} ${YT}H${XR-8}Q${XR} ${YT} ${XR} ${YT+8}V${YP}H${XR-LW}V${YT+YW}H${XL+LW}V${YP}Z" fill="url(#krFe)" stroke="#48525a" stroke-width="1.4"/>`;
 function simSvg(){
  return `<svg class="em-hero3d-svg kr-svg" id="krSvg" viewBox="0 0 720 450" role="img" aria-label="Simulatie van een magnetische kring: een U-vormige weekijzeren kern met twee spoelen, daaronder een beweegbaar anker aan een veer. Tussen kern en anker zit een instelbare luchtspleet. Rechts staan balken voor de reluctantie, de flux en de kracht, en een grafiek van de kracht in functie van de luchtspleet."><defs><linearGradient id="krFe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3cacf"/><stop offset=".5" stop-color="#959ea5"/><stop offset="1" stop-color="#6a737a"/></linearGradient><linearGradient id="krAn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd5d9"/><stop offset=".5" stop-color="#9aa3a9"/><stop offset="1" stop-color="#5f686f"/></linearGradient><radialGradient id="krBg" cx="40%" cy="45%" r="80%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="450" fill="url(#krBg)" stroke="none"/>
  <rect x="140" y="424" width="160" height="12" rx="4" fill="#2f3b35" stroke="none"/>
  <g id="krSpring"></g><g id="krLeak"></g>
  <g>${coilBack()}</g>${coreSvg()}<g id="krAnker"></g><g id="krFlux"></g><g>${coilFront()}${leads()}</g><g id="krAnim"></g><g id="krLab"></g><g id="krMeter"></g></svg>`;
 }
 const simHtml=()=>`<section class="panel em-hero3d kr-panel"><div class="em-hero3d-head"><span class="em-visual-label">SIMULATIE · KERN, ANKER EN LUCHTSPLEET</span><h3>Wat doet de luchtspleet met de flux en de kracht?</h3><p>Twee spoelen op een U-vormige <b>weekijzeren kern</b>. Onder de kern hangt een beweegbaar <b>anker</b> aan een <b>veer</b>. Stel de <b>luchtspleet δ</b> in, schakel de stroom in en <b>laat het anker los</b>. Is de magneet sterker dan de veer?</p></div>${simSvg()}<div class="l3d-controls"><label for="krGap">Luchtspleet δ <output id="krGapOut">3,0 mm</output></label><input type="range" id="krGap" min="0.5" max="6" step="0.1" value="3"><div class="l3d-scale" aria-hidden="true"><span>klein (0,5 mm)</span><span>groot (6 mm)</span></div><div class="l3d-btns"><button type="button" id="krPower" aria-pressed="false">Schakel de stroom in</button><button type="button" id="krRelease" aria-pressed="false">Laat het anker los</button><button type="button" id="krLeakBtn" aria-pressed="true">Toon lekflux</button></div><p id="krInfo" class="l3d-hint" aria-live="polite"></p></div><div class="em-hero3d-legend"><div class="h3d-b"><b>Flux Φ</b><span>De groene lijnen lopen in een <strong>gesloten lus</strong> door kern, luchtspleet en anker. Hoe meer lijnen, hoe meer flux.</span></div><div class="h3d-i"><b>Luchtspleet</b><span>Lucht geleidt flux zeer slecht. Al bij een paar millimeter zit <strong>bijna alle reluctantie in de lucht</strong>, niet in het ijzer.</span></div><div class="h3d-r"><b>Lekflux en uitwaaiering</b><span>Een deel van de flux gaat <strong>niet</strong> door het anker maar sluit kort door de lucht (stippellijnen). Bij de spleet waaieren de lijnen uit.</span></div></div></section>`;

 /* ───────── 3 · waarom klapt het anker dicht ───────── */
 const whyHtml=()=>`<section class="panel"><span class="em-visual-label">VERKLAREN</span><h3>Waarom trekt het anker naar de kern, en waarom met een “klak”?</h3><div class="em-flow"><div><b>1 · De spoel duwt flux rond</b><span>Met stroom maakt de spoel een MMK = N·I. Die stuurt flux door kern, luchtspleet en anker.</span></div><div><b>2 · De spleet wil kleiner</b><span>De magnetische kracht trekt het anker zo dat de luchtspleet <strong>kleiner</strong> wordt. Zo daalt de reluctantie van de kring.</span></div><div><b>3 · Hoe dichter, hoe sterker</b><span>Kleinere spleet → meer flux → nog grotere kracht. Het anker <strong>versnelt</strong> en klapt dicht.</span></div></div><p class="mg-text">De kracht stijgt heel sterk als de spleet klein wordt: halveer je de luchtspleet, dan wordt de kracht ongeveer <b>vier keer</b> zo groot. Daarom hoor je een relais of contactor “klakken”.</p><div class="em-barcmp-grid"><div><b>De veer</b><span>Zonder stroom trekt een veer het anker terug. De magneet moet dus sterker zijn dan de veer om het anker aan te trekken.</span></div><div><b>Het kleefplaatje</b><span>Vaak zit er een dun niet-magnetisch plaatje of stiftje tussen kern en anker. Zo blijft er een minieme spleet en <strong>blijft het anker niet plakken</strong> door restmagnetisme.</span></div></div></section>`;

 /* ───────── 4 · gesloten kring: de ringkern ───────── */
 function torusSvg(){
  const cx=230,cy=180,Ro=126,Ri=74,Rm=(Ro+Ri)/2;let w='';
  const N=22;for(let k=0;k<N;k++){const a=-Math.PI/2+k*2*Math.PI/N+.06;if(Math.abs(a-Math.PI)<.25)continue;const ca=Math.cos(a),sa=Math.sin(a);w+=`<path d="M${f(cx+(Ri-5)*ca)} ${f(cy+(Ri-5)*sa)}L${f(cx+(Ro+5)*Math.cos(a+.05))} ${f(cy+(Ro+5)*Math.sin(a+.05))}" stroke="${CU}" stroke-width="5" stroke-linecap="round"/><path d="M${f(cx+(Ri-5)*ca)} ${f(cy+(Ri-5)*sa)}L${f(cx+(Ro+5)*Math.cos(a+.05))} ${f(cy+(Ro+5)*Math.sin(a+.05))}" stroke="#ffd09a" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>`}
  let ar='';for(let k=0;k<6;k++){const a=-Math.PI/2+k*Math.PI/3+.28,x=cx+Rm*Math.cos(a),y=cy+Rm*Math.sin(a);ar+=head(x,y,a*180/Math.PI+90,FIELD_A,1.3)}
  const aX=cx+Rm*Math.cos(.62),aY=cy+Rm*Math.sin(.62);
  const txt=(y,b,t,c)=>`<text x="452" y="${y}" fill="${c}" font-size="13.5" font-weight="800" stroke="none">${b}</text><text x="476" y="${y}" fill="#d6e6d6" font-size="12.5" stroke="none">${t}</text>`;
  return `<svg class="em-hero3d-svg kr-torus-svg" viewBox="0 0 720 360" role="img" aria-label="Ringkern: een gesloten ring van weekijzer met N windingen. Een stippellijn toont de gemiddelde lengte l van de veldlijnen, een gemarkeerde doorsnede toont de oppervlakte A. De flux loopt rond in de ring zonder luchtspleet."><defs><radialGradient id="krTo" cx="50%" cy="50%" r="50%"><stop offset=".55" stop-color="#6c757c"/><stop offset=".78" stop-color="#c3cacf"/><stop offset="1" stop-color="#7d868d"/></radialGradient><radialGradient id="krBg2" cx="40%" cy="50%" r="80%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="360" fill="url(#krBg2)" stroke="none"/>
  <path d="M${cx-Ro} ${cy}a${Ro} ${Ro} 0 1 0 ${2*Ro} 0a${Ro} ${Ro} 0 1 0 ${-2*Ro} 0ZM${cx-Ri} ${cy}a${Ri} ${Ri} 0 1 1 ${2*Ri} 0a${Ri} ${Ri} 0 1 1 ${-2*Ri} 0Z" fill="url(#krTo)" fill-rule="evenodd" stroke="#48525a" stroke-width="1.4"/>
  ${w}<circle cx="${cx}" cy="${cy}" r="${Rm}" fill="none" stroke="${FIELD}" stroke-width="2.4" stroke-dasharray="8 6"/>${ar}
  <ellipse cx="${f(aX)}" cy="${f(aY)}" rx="${(Ro-Ri)/2-3}" ry="${(Ro-Ri)/2-12}" transform="rotate(${f(.62*180/Math.PI+90)} ${f(aX)} ${f(aY)})" fill="#3f73a8" fill-opacity=".85" stroke="#b9d8f5" stroke-width="2"/>
  <path d="M${f(aX+16)} ${f(aY+22)}L${f(aX+60)} ${f(aY+70)}H${f(aX+80)}" stroke="#b9d8f5" stroke-width="1.3" fill="none"/><text x="${f(aX+86)}" y="${f(aY+75)}" fill="#b9d8f5" font-size="15" font-weight="800" stroke="none">A</text><text x="${f(aX+86)}" y="${f(aY+92)}" fill="#9fb8a6" font-size="11.5" stroke="none">doorsnede</text>
  <path d="M${cx} ${cy-Rm+2}L${cx-40} ${cy-36}" stroke="${FIELD}" stroke-width="1.2" fill="none"/><text x="${cx-46}" y="${cy-26}" text-anchor="middle" fill="${FIELD}" font-size="16" font-weight="800" font-style="italic" font-family="Georgia,'Times New Roman',serif" stroke="none">l</text><text x="${cx}" y="${cy+6}" text-anchor="middle" fill="#9fb8a6" font-size="11.5" stroke="none">gemiddelde lengte</text><text x="${cx}" y="${cy+21}" text-anchor="middle" fill="#9fb8a6" font-size="11.5" stroke="none">van de veldlijn</text>
  <path d="M30 ${cy-10}H${cx-Ro-6}M30 ${cy+10}H${cx-Ro-6}" stroke="${CU}" stroke-width="4" stroke-linecap="round"/>${head(70,cy-10,0,SOL_I,1.3)}${head(84,cy+10,180,SOL_I,1.3)}<text x="58" y="${cy-20}" fill="#ffc074" font-size="20" font-weight="700" font-style="italic" font-family="Georgia,'Times New Roman',serif" stroke="none">I</text>
  <text x="${cx}" y="${cy-Ro-14}" text-anchor="middle" fill="#ffd6a3" font-size="14" font-weight="800" stroke="none">N windingen</text>
  <rect x="432" y="40" width="268" height="280" rx="12" fill="#0f1d17" fill-opacity=".9" stroke="#3c5c48" stroke-width="1.2"/><text x="452" y="66" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.1" stroke="none">RINGKERN · GEEN LUCHTSPLEET</text>
  ${txt(98,'N','= aantal windingen','#ffd6a3')}${txt(124,'I','= stroom door de spoel (A)','#ffc074')}${txt(150,'l','= gemiddelde lengte van de','#8dffc0')}<text x="476" y="166" fill="#d6e6d6" font-size="12.5" stroke="none">veldlijn in de kern (m)</text>${txt(192,'A','= doorsnede van de kern (m²)','#b9d8f5')}
  <path d="M452 210H680" stroke="#3c5c48" stroke-width="1"/><text x="452" y="234" fill="#e8f2e4" font-size="12.5" stroke="none">De flux blijft helemaal in het ijzer:</text><text x="452" y="252" fill="#e8f2e4" font-size="12.5" stroke="none">de <tspan font-weight="800" fill="#8dffc0">kleinste reluctantie</tspan> die je kunt</text><text x="452" y="270" fill="#e8f2e4" font-size="12.5" stroke="none">maken. In 07 reken je hiermee:</text><text x="566" y="302" text-anchor="middle" fill="#ffd6a3" font-size="17" font-weight="800" stroke="none">H = N · I / l</text></svg>`;
 }
 const torusHtml=()=>`<section class="panel em-hero3d"><div class="em-hero3d-head"><span class="em-visual-label">DE IDEALE KRING</span><h3>De ringkern: een magnetische kring zonder luchtspleet</h3><p>Bij een <b>ringkern</b> is het ijzer helemaal gesloten. De flux hoeft nergens door lucht: zo is de reluctantie het kleinst en heb je de minste stroom nodig. Daarom hebben transformatoren een gesloten kern. Voor de berekeningen in 07 heb je de <b>gemiddelde lengte l</b> van de veldlijn en de <b>doorsnede A</b> nodig.</p></div>${torusSvg()}</section>`;

 /* ───────── 5 · toepassingen ───────── */
 const usesHtml=()=>`<section class="panel"><span class="em-visual-label">IN DE PRAKTIJK</span><h3>Waar zie je een magnetische kring met luchtspleet?</h3><div class="em-kr-uses"><div><b>Relais en contactor</b><span>De spoel trekt het anker aan; het anker duwt de contacten om. De veer brengt alles terug als de stroom wegvalt.</span></div><div><b>Deurbel</b><span>Het anker met hamer wordt aangetrokken en slaat op de bel. Bij een gelijkstroombel onderbreekt het anker zelf de stroom.</span></div><div><b>Hijsmagneet</b><span>Het stuk staal dat je optilt is zelf het “anker”: het sluit de magnetische kring.</span></div><div><b>Transformator</b><span>Hier wil je <strong>geen</strong> luchtspleet: een gesloten kern geeft de kleinste reluctantie en de minste verliezen.</span></div></div></section>`;

 /* ───────── 6 · oefeningen ───────── */
 const QS=[
  {q:'Waar zit in een kring met kern, luchtspleet en anker de grootste reluctantie?',a:['In het ijzer van de kern','In de luchtspleet','In de koperdraad van de spoel'],ok:1,why:'Lucht geleidt flux ongeveer 1000 keer slechter dan weekijzer. Zelfs een spleet van 1 mm heeft meer reluctantie dan het hele ijzeren pad.'},
  {q:'De luchtspleet wordt kleiner, de stroom en het aantal windingen blijven gelijk. Wat gebeurt er met de flux?',a:['Ze wordt groter','Ze blijft gelijk','Ze wordt kleiner'],ok:0,why:'Minder reluctantie geeft meer flux, net zoals een kleinere weerstand meer stroom geeft bij dezelfde spanning.'},
  {q:'Welke grootheid speelt in een magnetische kring de rol van de spanning?',a:['De flux Φ','De MMK = N·I','De reluctantie'],ok:1,why:'De MMK = N·I is de “duw” die de flux door de kring stuurt, zoals de spanning de stroom door een elektrische kring duwt.'},
  {q:'Waarom klapt het anker van een relais met een “klak” dicht?',a:['De kracht wordt steeds groter naarmate de spleet kleiner wordt','De veer duwt het anker naar de kern','Het anker wordt warm en zet uit'],ok:0,why:'Kleinere spleet → meer flux → grotere kracht. Het anker versnelt tot het tegen de kern slaat. De veer werkt juist tegen.'}
 ];
 const quizHtml=()=>`<section class="panel"><div class="chapter-line"><span>OEFENINGEN / MAGNETISCHE KRING</span><span class="label">MET FEEDBACK</span></div><h3>Test jezelf</h3>${QS.map((q,i)=>`<article class="em-prompt"><h4>${i+1} · ${q.q}</h4><div class="em-controls">${q.a.map((a,j)=>`<button type="button" data-kr-q="${i}" data-kr-a="${j}" aria-pressed="false">${a}</button>`).join('')}</div><div class="em-question-feedback" id="kr-answer-${i}" aria-live="polite"></div></article>`).join('')}</section>`;

 window.emKringHtml=()=>analogyHtml()+simHtml()+whyHtml()+torusHtml()+usesHtml()+quizHtml();

 let raf=0;
 window.initEMKring=()=>{
  cancelAnimationFrame(raf);
  const g=id=>document.getElementById(id);
  /* oefeningen */
  document.querySelectorAll('[data-kr-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.krQ,j=+b.dataset.krA,q=QS[i],art=b.closest('.em-prompt'),fb=g('kr-answer-'+i),good=j===q.ok;art.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('is-right',x===b&&good)});fb.innerHTML=good?`<b>✓ Juist!</b> ${q.why}`:'<b>Nog niet helemaal.</b> Denk aan de vergelijking met de elektrische kring.';fb.style.color=good?'':'#a25730';fb.classList.toggle('is-ok',good);art.classList.toggle('is-solved',good)});
  const svgEl=g('krSvg');if(!svgEl)return;
  const range=g('krGap'),out=g('krGapOut'),bPow=g('krPower'),bRel=g('krRelease'),bLeak=g('krLeakBtn'),info=g('krInfo');
  let on=false,rel=false,showLeak=true,d0=3,d=3,v=0,klak=0,t0=null,last=null,fa=0,lastTx='';
  function ui(){
   bPow.textContent=on?'Schakel de stroom uit':'Schakel de stroom in';bPow.setAttribute('aria-pressed',String(on));
   bRel.textContent=rel?'Zet het anker terug':'Laat het anker los';bRel.setAttribute('aria-pressed',String(rel));
   bLeak.setAttribute('aria-pressed',String(showLeak));out.textContent=nl(d0.toFixed(1))+' mm';
  }
  function text(){
   const pAir=Math.round(R_MM*2*d/R(d)*100),F=FORCE(d);
   if(!on)return '<b>Stroom uit.</b> Er is geen flux. De veer houdt het anker op afstand.'+(rel?'':' Schakel de stroom in.');
   if(rel&&d<=D_MIN+.01)return '<b>Klak!</b> Het anker is dichtgeklapt. De luchtspleet is bijna nul, de flux is maximaal en de kracht is het grootst.';
   if(rel&&F<F_S)return `<b>Te grote luchtspleet.</b> De magnetische kracht (${Math.round(F*100)} %) is kleiner dan de veerkracht. Het anker blijft hangen. Maak de spleet kleiner dan ${nl(D_SPRING.toFixed(1))} mm.`;
   if(rel)return '<b>Het anker wordt aangetrokken…</b> hoe kleiner de spleet, hoe sneller het gaat.';
   return `<b>Stroom aan.</b> Bij ${nl(d.toFixed(1))} mm zit <b>${pAir} %</b> van de reluctantie in de lucht. Flux: ${Math.round(PHI(d)*100)} %, kracht: ${Math.round(F*100)} %. Laat het anker los: is de magneet sterker dan de veer?`;
  }
  range.oninput=e=>{d0=+e.target.value;if(!(rel&&on&&d<=D_MIN+.01)){d=d0;v=0}ui()};
  bPow.onclick=()=>{on=!on;ui()};
  bRel.onclick=()=>{rel=!rel;if(!rel){d=d0;v=0}ui()};
  bLeak.onclick=()=>{showLeak=!showLeak;ui()};
  ui();
  const spring=(yTop)=>{const y0=yTop,y1=424,n=9,pts=[[220,y0],[220,y0+8]];for(let i=1;i<n;i++)pts.push([220+(i%2?14:-14),y0+8+(y1-y0-16)*i/n]);pts.push([220,y1-8],[220,y1]);return `<path d="${pathD(pts)}" fill="none" stroke="#c9d3cc" stroke-width="2.4" stroke-linejoin="round"/>`};
  const meter=()=>{
   const X=452,Wb=222,F=FORCE(d),phi=PHI(d),fe=R_FE/R(d);let m=`<rect x="440" y="16" width="266" height="418" rx="12" fill="#0f1d17" fill-opacity=".92" stroke="#3c5c48" stroke-width="1.2"/><text x="${X}" y="40" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.1" stroke="none">METINGEN · RELATIEF</text><text x="${X}" y="68" fill="#fff" font-size="19" font-weight="800" stroke="none">δ = ${nl(d.toFixed(1))} mm</text>`;
   m+=`<text x="${X}" y="98" fill="#e8f2e4" font-size="12" font-weight="700" stroke="none">Reluctantie van de kring</text><rect x="${X}" y="106" width="${f(Wb*fe)}" height="16" fill="#9aa3a8" stroke="none"/><rect x="${f(X+Wb*fe)}" y="106" width="${f(Wb*(1-fe))}" height="16" fill="#5aa9e6" stroke="none"/><rect x="${X}" y="106" width="${Wb}" height="16" fill="none" stroke="#3c5c48" stroke-width="1"/><circle cx="${X+5}" cy="138" r="5" fill="#9aa3a8" stroke="none"/><text x="${X+15}" y="142" fill="#c9d3cc" font-size="11.5" stroke="none">ijzer (30 cm): ${Math.round(fe*100)} %</text><circle cx="${X+5}" cy="157" r="5" fill="#5aa9e6" stroke="none"/><text x="${X+15}" y="161" fill="#b9d8f5" font-size="11.5" stroke="none">lucht (2 × ${nl(d.toFixed(1))} mm): ${Math.round((1-fe)*100)} %</text>`;
   const bar=(y,lab,val,col,txt)=>`<text x="${X}" y="${y}" fill="#e8f2e4" font-size="12" font-weight="700" stroke="none">${lab}</text><text x="${X+Wb}" y="${y}" text-anchor="end" fill="${col}" font-size="12" font-weight="800" stroke="none">${txt}</text><rect x="${X}" y="${y+7}" width="${Wb}" height="13" rx="6.5" fill="#fff" fill-opacity=".08" stroke="none"/><rect x="${X}" y="${y+7}" width="${f(Math.max(3,Wb*val*fa))}" height="13" rx="6.5" fill="${col}" stroke="none"/>`;
   m+=bar(190,'Flux Φ',phi,FIELD,on?Math.round(phi*100)+' %':'0 %')+bar(232,'Kracht op het anker F',F,SOL_I,on?Math.round(F*100)+' %':'0 %');
   /* grafiek F(δ), y-as tot 20 % */
   const gx0=468,gx1=692,gy0=404,gy1=292,YM=.2,px=dd=>gx0+(gx1-gx0)*dd/6,py=F2=>gy0-(gy0-gy1)*Math.min(1,F2/YM);let c='';for(let i=0;i<=60;i++){const dd=.2+5.8*i/60;c+=(i?'L':'M')+f(px(dd))+' '+f(py(FORCE(dd)))}
   m+=`<text x="${X}" y="276" fill="#e8f2e4" font-size="12" font-weight="700" stroke="none">Kracht in functie van de luchtspleet</text><path d="M${gx0} ${gy1-4}V${gy0}H${gx1+4}" stroke="#6f8a78" stroke-width="1.2" fill="none"/><path d="M${gx0} ${f(py(F_S))}H${gx1}" stroke="#c9d3cc" stroke-width="1.2" stroke-dasharray="5 4" fill="none"/><text x="${gx1}" y="${f(py(F_S)-5)}" text-anchor="end" fill="#c9d3cc" font-size="10.5" stroke="none">veerkracht</text><path d="${c}" fill="none" stroke="${SOL_I}" stroke-width="2.4"/><text x="${gx0+44}" y="${gy1+6}" fill="#ffc074" font-size="10.5" stroke="none">↑ loopt nog veel hoger op</text>`;
   m+=[0,2,4,6].map(t=>`<text x="${f(px(t))}" y="${gy0+15}" text-anchor="middle" fill="#9fb8a6" font-size="10.5" stroke="none">${t}</text>`).join('')+`<text x="${gx1}" y="${gy0+28}" text-anchor="end" fill="#9fb8a6" font-size="10.5" stroke="none">δ in mm</text>`;
   if(on)m+=`<circle cx="${f(px(d))}" cy="${f(py(F))}" r="5.5" fill="#fff" stroke="${SOL_I}" stroke-width="2.5"/>`;
   return m};
  function frame(now){
   if(!svgEl.isConnected)return;
   if(t0===null){t0=now;last=now}
   const dt=Math.min(.04,(now-last)/1000);last=now;const s=(now-t0)/1000;
   fa+=((on?1:0)-fa)*Math.min(1,dt*6);
   /* anker */
   if(rel){if(on&&FORCE(d)>=F_S){v+=(FORCE(d)-F_S)*900*dt+2*dt;d-=v*dt;if(d<=D_MIN){d=D_MIN;if(v>.5)klak=1;v=0}}else if(!on&&d<d0){d=Math.min(d0,d+(d0-d)*dt*7+.6*dt);v=0}}
   klak=Math.max(0,klak-dt*1.6);
   const gapPx=d*GPX,yA=YP+gapPx;
   g('krSpring').innerHTML=spring(yA+AH);
   g('krAnker').innerHTML=`<rect x="${XL-12}" y="${f(yA)}" width="${XR-XL+24}" height="${AH}" rx="5" fill="url(#krAn)" stroke="#48525a" stroke-width="1.4"/><text x="${XR+14}" y="${f(yA+AH-6)}" fill="#c9d3cc" font-size="12.5" font-weight="800" stroke="none">anker</text>`;
   /* flux */
   let F='',A='',Lk='';const phi=PHI(d);
   if(fa>.02){const n=Math.max(1,Math.min(5,Math.round(1+4*Math.pow(phi,.6))));const loops=[];for(let k=0;k<n;k++){const o=n===1?0:-15+30*k/(n-1);loops.push(fluxLoop(o,gapPx))}
    loops.forEach((lp,k)=>{F+=`<path d="${pathD(lp.p)}" fill="none" stroke="${FIELD}" stroke-width="2.2" opacity="${f(.85*fa)}" stroke-linejoin="round"/>`;for(let j=0;j<4;j++){const [x,y,a]=at(lp,j/4+s*.09+k*.05);A+=`<g opacity="${f(fa)}">${head(x,y,a,FIELD_A,.85)}</g>`}});
    if(showLeak){const lf=R_MM*2*d/(R_MM*2*d+6),op=f((.25+.65*lf)*fa);[[180,22],[218,30]].forEach(([y,sag],i)=>{if(i===1&&lf<.35)return;const p=[];quad(p,[XR-LW,y],[(XL+XR)/2,y+sag],[XL+LW,y],16);p.unshift([XR-LW,y]);Lk+=`<path d="${pathD(p)}" fill="none" stroke="${FIELD}" stroke-width="1.8" stroke-dasharray="5 5" opacity="${op}"/>`;const q=p[8],q2=p[9];Lk+=`<g opacity="${op}">${head(q[0],q[1],Math.atan2(q2[1]-q[1],q2[0]-q[0])*180/Math.PI,FIELD_A,.8)}</g>`})}}
   g('krFlux').innerHTML=F;g('krLeak').innerHTML=Lk;
   /* stroom-pijltjes */
   let I='';if(on){const ph=(s*.9)%1;[...LC].forEach(t=>{const [a,b]=t.f,x=a[0]+(b[0]-a[0])*ph,y=a[1]+(b[1]-a[1])*ph;I+=chev(x,y,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI)});RCo.forEach(t=>{const [a,b]=t.f,x=a[0]+(b[0]-a[0])*ph,y=a[1]+(b[1]-a[1])*ph;I+=chev(x,y,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI)});I+=chev(20+ (XL-32)*ph,130,0)+chev(420-(420-XR-12)*ph,131,180)}
   g('krAnim').innerHTML=A+I;
   /* labels */
   let L='';if(fa>.05)L+=`<g opacity="${f(fa)}"><text x="${XL+LW+12}" y="${YP-6}" fill="#b9d8f5" font-size="17" font-weight="800" stroke="none">Z</text><text x="${XR-LW-12}" y="${YP-6}" text-anchor="end" fill="#ffc2b5" font-size="17" font-weight="800" stroke="none">N</text></g>`;
   L+=`<path d="M${XR+18} ${YP}H${XR+40}M${XR+18} ${f(yA)}H${XR+40}M${XR+32} ${YP+2}V${f(yA-2)}" stroke="#ffd6a3" stroke-width="1.3" fill="none"/><text x="${XR+44}" y="${f(YP+gapPx/2+5)}" fill="#ffd6a3" font-size="14" font-weight="800" font-style="italic" font-family="Georgia,'Times New Roman',serif" stroke="none">δ</text>`;
   L+=`<text x="${(XL+XR)/2}" y="${YT-10}" text-anchor="middle" fill="#c9d3cc" font-size="12.5" font-weight="800" stroke="none">weekijzeren kern</text><text x="246" y="404" fill="#9fb8a6" font-size="11.5" stroke="none">veer</text>`;
   if(klak>0)L+=`<g opacity="${f(Math.min(1,klak*1.4))}"><rect x="${(XL+XR)/2-44}" y="${YP-44}" width="88" height="30" rx="15" fill="#ffb347" stroke="none"/><text x="${(XL+XR)/2}" y="${YP-23}" text-anchor="middle" fill="#2a1a08" font-size="16" font-weight="800" stroke="none">klak!</text></g>`;
   g('krLab').innerHTML=L;g('krMeter').innerHTML=meter();
   const tx=text();if(tx!==lastTx){info.innerHTML=tx;lastTx=tx}
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
})();
