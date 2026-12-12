/* TSmartLabs · M13 – Startbeeld: 3D-schets van het veld rond een stroomvoerende geleider. */
'use strict';
(()=>{
 const CX=360,CY=250,K=.34,TOP=42,BOT=446,WR=12;
 const RINGS=[{r:82,w:3.4,o:1,n:3},{r:142,w:2.7,o:.78,n:4},{r:205,w:2.1,o:.55,n:5}];
 const f=n=>Math.round(n*10)/10;
 const pt=(r,t)=>[CX+r*Math.cos(t),CY+K*r*Math.sin(t)];
 const tangent=t=>Math.atan2(-K*Math.cos(t),Math.sin(t))*180/Math.PI; /* zin van B bij stroom omhoog */
 const arc=(r,a,b)=>{const [x1,y1]=pt(r,a),[x2,y2]=pt(r,b);return `M${f(x1)} ${f(y1)}A${r} ${f(K*r)} 0 0 1 ${f(x2)} ${f(y2)}`};
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 function needle(r,t){
  const [x,y]=pt(r,t),L=15,w=4.2,tx=Math.sin(t),tz=-Math.cos(t),nx=Math.cos(t),nz=Math.sin(t);
  const P=(a,b)=>`${f(x+a*tx*L+b*nx*w)} ${f(y+K*(a*tz*L+b*nz*w))}`;
  return `<g><ellipse cx="${f(x)}" cy="${f(y+2)}" rx="19" ry="${f(19*K)}" fill="#0b1712" opacity=".45" stroke="none"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="19" ry="${f(19*K)}" fill="#e9efe6" stroke="#9fb3a3" stroke-width="1.4"/><path d="M${P(0,1)}L${P(1,0)}L${P(0,-1)}Z" fill="#e0533d" stroke="none"/><path d="M${P(0,1)}L${P(-1,0)}L${P(0,-1)}Z" fill="#5b7f9f" stroke="none"/><circle cx="${f(x)}" cy="${f(y)}" r="2" fill="#24372b" stroke="none"/></g>`;
 }
 const NEEDLES=[[112,.35],[112,2.05],[112,3.75],[112,5.35]];
 const isFront=t=>Math.sin(t)>0;
 function svg(){
  const plane=`<path d="M150 150H570L672 352H48Z" fill="url(#h3dPlane)" stroke="#5f8b6c" stroke-width="1.5" opacity=".93"/>`+
   `<g stroke="#9fd3ae" stroke-width=".8" opacity=".16" fill="none">${[0.2,0.4,0.6,0.8].map(p=>{const y=150+202*p,hw=210+102*p;return `<path d="M${f(360-hw)} ${f(y)}H${f(360+hw)}"/>`}).join('')}${[-.75,-.5,-.25,0,.25,.5,.75].map(p=>`<path d="M${f(360+210*p)} 150L${f(360+312*p)} 352"/>`).join('')}</g>`;
  const back=RINGS.map(g=>`<path d="${arc(g.r,Math.PI,2*Math.PI)}" fill="none" stroke="#7ff0b0" stroke-width="${g.w}" opacity="${g.o}" stroke-linecap="round"/>`).join('');
  const front=RINGS.map(g=>`<path d="${arc(g.r,0,Math.PI)}" fill="none" stroke="#8dffc0" stroke-width="${g.w}" opacity="${g.o}" stroke-linecap="round" filter="url(#h3dGlow)"/>`).join('');
  const wire=(y1,y2)=>`<rect x="${CX-WR}" y="${y1}" width="${2*WR}" height="${y2-y1}" fill="url(#h3dCopper)" stroke="none"/>`;
  const topview=`<g transform="translate(22 20)"><rect width="196" height="132" rx="12" fill="#0f1d17" stroke="#3c5c48" stroke-width="1.2"/><text x="14" y="23" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.2" stroke="none">BOVENAANZICHT</text><circle cx="60" cy="78" r="36" fill="none" stroke="#7ff0b0" stroke-width="2.2"/>${head(96,78,-90,'#7ff0b0')}${head(24,78,90,'#7ff0b0')}${head(60,42,180,'#7ff0b0')}${head(60,114,0,'#7ff0b0')}<circle cx="60" cy="78" r="13" fill="url(#h3dCopperR)" stroke="#8a4b1f" stroke-width="1.5"/><circle cx="60" cy="78" r="4" fill="#2a1a0e" stroke="none"/><text x="116" y="62" fill="#ffc074" font-size="12.5" font-weight="700" stroke="none">⊙ stroom</text><text x="116" y="78" fill="#ffc074" font-size="12.5" font-weight="700" stroke="none">naar je toe</text><text x="116" y="98" fill="#8dffc0" font-size="12.5" font-weight="700" stroke="none">veld tegen</text><text x="116" y="114" fill="#8dffc0" font-size="12.5" font-weight="700" stroke="none">de klok in</text></g>`;
  const hand=`<g transform="translate(528 20)"><rect width="170" height="118" rx="12" fill="#0f1d17" stroke="#3c5c48" stroke-width="1.2"/><text x="14" y="23" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.2" stroke="none">RECHTERHANDREGEL</text><path d="M40 98V42" stroke="#ffb347" stroke-width="4" stroke-linecap="round" fill="none"/>${head(40,38,-90,'#ffb347',1.15)}<path d="M20 72A20 7 0 0 0 60 72" fill="none" stroke="#8dffc0" stroke-width="2.6"/><path d="M60 72A20 7 0 0 0 20 72" fill="none" stroke="#8dffc0" stroke-width="2.2" stroke-dasharray="3 4" opacity=".7"/>${head(44,79,0,'#8dffc0')}<text x="74" y="56" fill="#ffc074" font-size="12.5" font-weight="700" stroke="none">duim</text><text x="74" y="71" fill="#e8f2e4" font-size="12" stroke="none">= stroom I</text><text x="74" y="91" fill="#8dffc0" font-size="12.5" font-weight="700" stroke="none">vingers</text><text x="74" y="106" fill="#e8f2e4" font-size="12" stroke="none">= veld B</text></g>`;
  const [bx,by]=pt(205,.42);
  const labels=`<path d="M398 210V96" stroke="#ffb347" stroke-width="5" stroke-linecap="round" fill="none" filter="url(#h3dGlowO)"/>${head(398,88,-90,'#ffb347',1.6)}<text x="412" y="150" fill="#ffc074" font-size="32" font-weight="700" font-style="italic" font-family="Georgia,'Times New Roman',serif" stroke="none">I</text><text x="414" y="170" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">stroomzin</text>`+
   `<path d="M${f(bx+4)} ${f(by+4)}L${f(bx+22)} ${f(by+38)}H${f(bx+36)}" stroke="#8dffc0" stroke-width="1.3" fill="none"/><text x="${f(bx+40)}" y="${f(by+46)}" fill="#8dffc0" font-size="26" font-weight="800" stroke="none">B</text><text x="${f(bx+40)}" y="${f(by+63)}" fill="#c6f5d8" font-size="12" font-weight="700" stroke="none">magnetisch veld</text>`+
   `<g><rect x="${CX+22}" y="22" width="112" height="24" rx="12" fill="#2a1f14" stroke="#9b6a3b" stroke-width="1"/><text x="${CX+78}" y="38.5" text-anchor="middle" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">naar de − pool</text><path d="M${CX+22} 34H${CX+WR+3}" stroke="#9b6a3b" stroke-width="1" fill="none"/></g>`+
   `<g><rect x="${CX+22}" y="398" width="112" height="24" rx="12" fill="#2a1f14" stroke="#9b6a3b" stroke-width="1"/><text x="${CX+78}" y="414.5" text-anchor="middle" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">van de + pool</text><path d="M${CX+22} 410H${CX+WR+3}" stroke="#9b6a3b" stroke-width="1" fill="none"/></g>`+
   `<text x="34" y="386" fill="#c6f5d8" font-size="12.5" font-weight="700" stroke="none">Dicht bij de draad: sterk veld</text><text x="34" y="403" fill="#8fb39a" font-size="12" stroke="none">Verder weg: zwakker veld (dunnere lijnen)</text>`+
   `<g transform="translate(516 392)"><path d="M0 6L9 2L9 10Z" fill="#5b7f9f" stroke="none"/><path d="M9 2L22 6L9 10Z" fill="#e0533d" stroke="none"/><text x="30" y="10.5" fill="#c6f5d8" font-size="12" font-weight="700" stroke="none">Kompasnaald</text><text x="30" y="27" fill="#8fb39a" font-size="12" stroke="none">rood = noordpool</text><text x="30" y="43" fill="#8fb39a" font-size="12" stroke="none">wijst mee met B</text></g>`;
  const defs=`<defs><radialGradient id="h3dBg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient><linearGradient id="h3dPlane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3227"/><stop offset="1" stop-color="#2c4d3b"/></linearGradient><linearGradient id="h3dCopper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e3a17"/><stop offset=".28" stop-color="#d98a4b"/><stop offset=".45" stop-color="#ffd09a"/><stop offset=".7" stop-color="#b8692f"/><stop offset="1" stop-color="#5a2e12"/></linearGradient><radialGradient id="h3dCopperR"><stop offset="0" stop-color="#ffd09a"/><stop offset="1" stop-color="#b8692f"/></radialGradient><filter id="h3dGlow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="h3dGlowO" filterUnits="userSpaceOnUse" x="370" y="60" width="60" height="170"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  return `<svg class="em-hero3d-svg" viewBox="0 0 720 450" role="img" aria-label="Driedimensionale schets: een koperen geleider staat rechtop en steekt door een horizontaal vlak. De conventionele stroom I loopt omhoog, van de pluspool naar de minpool. Rond de geleider liggen drie cirkelvormige magnetische veldlijnen B in het vlak. Van boven gezien draaien ze tegen de klok in. Kompasnaalden op het vlak wijzen met hun noordpool mee in de zin van het veld. Dicht bij de draad is het veld het sterkst.">${defs}<rect width="720" height="450" fill="url(#h3dBg)" stroke="none"/>${wire(CY,BOT)}${plane}<ellipse cx="${CX}" cy="${CY}" rx="${WR+6}" ry="${f((WR+6)*K)}" fill="#08110d" opacity=".75" stroke="none"/>${back}${NEEDLES.filter(n=>!isFront(n[1])).map(n=>needle(...n)).join('')}<g id="h3dBack"></g>${wire(TOP,CY)}<ellipse cx="${CX}" cy="${TOP}" rx="${WR}" ry="${f(WR*K)}" fill="#f2b47a" stroke="#8a4b1f" stroke-width="1"/><g id="h3dCurrent"></g>${front}${NEEDLES.filter(n=>isFront(n[1])).map(n=>needle(...n)).join('')}<g id="h3dFront"></g>${topview}${hand}${labels}</svg>`;
 }
 window.emHero3DHtml=()=>`<section class="panel em-hero3d"><div class="em-hero3d-head"><span class="em-visual-label">ZO ZIET HET ERUIT IN 3D</span><h3>Stroom door een geleider maakt een magnetisch veld</h3><p>De stroom heeft een <b>zin</b> langs de draad. Het veld vormt <b>cirkels rond de draad</b>, in een vlak loodrecht op de geleider, en heeft ook een zin.</p></div>${svg()}<div class="em-hero3d-legend"><div class="h3d-i"><b>Stroom I</b><span>Conventionele zin: van de + pool naar de − pool. Hier loopt de stroom <b>omhoog</b>.</span></div><div class="h3d-b"><b>Magnetisch veld B</b><span>Gesloten cirkels rond de draad. Van boven gezien draaien ze hier <b>tegen de klok in</b>.</span></div><div class="h3d-r"><b>Rechterhandregel</b><span>Duim in de stroomzin, je gekromde vingers tonen de zin van het veld. Keert de stroom om, dan keert ook het veld om.</span></div></div></section>`;
 let raf=0;
 window.initEMHero3D=()=>{
  cancelAnimationFrame(raf);
  const backG=document.getElementById('h3dBack'),frontG=document.getElementById('h3dFront'),curG=document.getElementById('h3dCurrent');
  if(!backG)return;
  let t0=null;
  function frame(now){
   if(!backG.isConnected)return;
   if(t0===null)t0=now;
   const s=(now-t0)/1000;let b='',fr='';
   RINGS.forEach((g,i)=>{for(let k=0;k<g.n;k++){const t=((k/g.n)*2*Math.PI-s*(.55-i*.1))%(2*Math.PI)+2*Math.PI,[x,y]=pt(g.r,t),a=tangent(t),sc=.85+.35*Math.sin(t)*.5+.15*(2-i)/2,h=head(x,y,a,'#b6ffd6',sc);if(isFront(t))fr+=`<g opacity="${g.o<1?.95:1}">${h}</g>`;else if(Math.abs(x-CX)>WR+4)b+=`<g opacity="${f(g.o*.85)}">${h}</g>`}});
   backG.innerHTML=b;frontG.innerHTML=fr;
   let c='';const off=(s*46)%38;
   for(let y=CY-14-off;y>TOP+10;y-=38)c+=`<path d="M${CX-7} ${f(y+5)}L${CX} ${f(y-3)}L${CX+7} ${f(y+5)}" fill="none" stroke="#fff3df" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
   for(let y=BOT-6-off;y>364;y-=38)c+=`<path d="M${CX-7} ${f(y+5)}L${CX} ${f(y-3)}L${CX+7} ${f(y+5)}" fill="none" stroke="#fff3df" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
   curG.innerHTML=c;
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
})();
