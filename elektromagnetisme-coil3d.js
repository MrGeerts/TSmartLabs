/* TSmartLabs · M13 – 3D-schets: het veld van een stroomvoerende spoel, draaibaar (schuin, zijaanzicht, vooraanzicht). */
'use strict';
(()=>{
 const CX=360,CY=206,R=58,HL=112,TURNS=8,S0=Math.PI+.35,S1=Math.PI-.35+2*Math.PI*TURNS,LEAD=200,DEF=-28;
 const SOL_I='#ffb347',FIELD='#8dffc0',FIELD_A='#b6ffd6';
 const f=n=>Math.round(n*10)/10;
 let beta=DEF*Math.PI/180,rev=false;
 const dirI=()=>rev?-1:1;
 /* 3D: x = as van de spoel (B binnenin naar +x, N-zijde rechts), windingen rond de x-as */
 function P(x,y,z){const cb=Math.cos(beta),sb=Math.sin(beta);return {x:CX+x*cb-z*sb,y:CY-y,d:x*sb+z*cb}}
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 const ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
 const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
 /* schroeflijn: s loopt mee met de stroomzin, x van links (Z) naar rechts (N) */
 const helixPt=s=>{const x=-HL+2*HL*(s-S0)/(S1-S0);return {...P(x,R*Math.cos(s),R*Math.sin(s)),sx:x}};
 const leadPts=start=>{const s=start?S0:S1,x=start?-HL:HL,y0=R*Math.cos(s),z=R*Math.sin(s),pts=[];for(let i=0;i<=24;i++)pts.push(P(x,y0-LEAD*i/24,z));return pts};
 /* gestileerde veldlijnen in een meridiaanvlak (x, rho): binnenin evenwijdig, buitenom terug zoals bij een staafmagneet */
 const bez=(a,b,c,d,n)=>{const o=[];for(let i=1;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}return o};
 function lineShape(ri,X,H){
  const xs=HL+16,mid=ri+(H-ri)*.42,half=[[0,ri]];
  for(let i=1;i<=8;i++)half.push([xs*i/8,ri]);
  half.push(...bez([xs,ri],[xs+(X-xs)*.62,ri],[X,ri+(mid-ri)*.25],[X,mid],22));
  half.push(...bez([X,mid],[X,mid+(H-mid)*.6],[X*.55,H],[0,H],26));
  /* gesloten lus: onderkant (binnen) naar +x, rechts omhoog, bovenaan naar -x, links omlaag */
  const right=half,ordered=[];const iTop=right.length-1;
  /* start bij (0,ri) → rechts tot top → links terug */
  for(let i=0;i<=iTop;i++)ordered.push(right[i]);
  for(let i=iTop-1;i>=1;i--)ordered.push([-right[i][0],right[i][1]]);
  ordered.push([0,ri]);
  const cum=[0];for(let i=1;i<ordered.length;i++)cum.push(cum[i-1]+Math.hypot(ordered[i][0]-ordered[i-1][0],ordered[i][1]-ordered[i-1][1]));
  return {pts:ordered,cum,len:cum[cum.length-1]};
 }
 const SHAPES=[lineShape(15,318,190),lineShape(31,255,150),lineShape(46,196,112)];
 const PLANES=[{phi:0,n:3,o:1},{phi:Math.PI,n:3,o:1},...[1,3,5,7].map(k=>({phi:k*Math.PI/4,n:2,o:.8,diag:true}))];
 const LINES=[];PLANES.forEach(p=>[[0,.5,1.7],[1,.75,2.1],[2,1,2.5]].slice(3-p.n).forEach(([k,o,w])=>LINES.push({sh:SHAPES[k],k,phi:p.phi,o:o*p.o,w,diag:!!p.diag})));
 const vis=l=>{const cb=Math.abs(Math.cos(beta)),sb=Math.abs(Math.sin(beta));return l.diag?smooth(sb,.45,.8):(cb<.12?Math.max(.15,cb/.12):1)};
 /* phi gemeten vanaf de y-as (boven) naar de z-as (diepte) */
 const lp=(l,x,r)=>({...P(x,r*Math.cos(l.phi),r*Math.sin(l.phi)),sx:x,inside:r<R-3&&Math.abs(x)<HL+2});
 const atLen=(l,u)=>{const sh=l.sh,L=((u%1)+1)%1*sh.len;let i=1;while(i<sh.cum.length-1&&sh.cum[i]<L)i++;const t=(L-sh.cum[i-1])/((sh.cum[i]-sh.cum[i-1])||1),a=sh.pts[i-1],b=sh.pts[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
 const layerOf=p=>p.inside?'M':(p.d>=0?'C':'A');
 function runs(pts,key){const out=[];let cur=null;for(let i=0;i<pts.length;i++){const k=key(pts[i]);if(!cur||cur.k!==k){cur={k,p:i?[pts[i-1],pts[i]]:[pts[i]]};out.push(cur)}else cur.p.push(pts[i])}return out}
 const pathD=pts=>pts.map((p,i)=>(i?'L':'M')+f(p.x)+' '+f(p.y)).join('');
 const wire=(pts,front,w)=>`<path d="${pathD(pts)}" fill="none" stroke="${front?'#c97a3f':'#6f3c1d'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${pathD(pts)}" fill="none" stroke="${front?'#ffd09a':'#a8683a'}" stroke-width="${f(w/3.2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${front?.85:.5}" transform="translate(-1.2 -1)"/>`;
 function staticLayers(){
  const lay={A:'',B:'',M:'',F:'',C:'',L:''};
  const cb=Math.cos(beta);
  /* veldlijnen */
  LINES.forEach(l=>{const v=vis(l);if(v<.02)return;const pts=l.sh.pts.map(([x,r])=>lp(l,x,r));runs(pts,layerOf).forEach(r=>{lay[r.k]+=`<path d="${pathD(r.p)}" fill="none" stroke="${FIELD}" stroke-width="${l.w}" opacity="${f(l.o*v)}" stroke-linecap="round" stroke-linejoin="round"/>`})});
  /* as */
  const ax=[];for(let i=0;i<=44;i++){const x=-340+680*i/44;ax.push({...P(x,0,0),sx:x,inside:Math.abs(x)<HL+2})}
  runs(ax,layerOf).forEach(r=>{lay[r.k]+=`<path d="${pathD(r.p)}" fill="none" stroke="${FIELD}" stroke-width="5" opacity=".22" stroke-linecap="round"/><path d="${pathD(r.p)}" fill="none" stroke="${FIELD}" stroke-width="2.8" stroke-linecap="round"/>`});
  if(Math.abs(cb)>.45){const e=P(345*dirI(),0,0),e0=P(325*dirI(),0,0),h=head(e.x,e.y,ang(e0,e),FIELD,1.5);lay[e.d>=0?'C':'A']+=h;const lb=P(318*dirI(),0,0);lay.L+=`<text x="${f(lb.x)}" y="${f(lb.y-16)}" text-anchor="middle" fill="${FIELD}" font-size="24" font-weight="800" stroke="none">B</text>`}
  /* vooraanzicht: kruisjes en bolletjes */
  if(Math.abs(cb)<=.45){
   const c=P(0,0,0),toward=(Math.sin(beta)>0)!==rev,fo=f(Math.max(0,Math.min(1,(.07-Math.abs(cb))/.04)));
   const mark=(q,r,tw)=>`<g opacity="${fo}"><circle cx="${f(q.x)}" cy="${f(q.y)}" r="${r}" fill="#0f2a1d" stroke="${FIELD}" stroke-width="1.8"/>`+(tw?`<circle cx="${f(q.x)}" cy="${f(q.y)}" r="${f(r*.32)}" fill="${FIELD}" stroke="none"/>`:`<path d="M${f(q.x-r*.5)} ${f(q.y-r*.5)}l${f(r)} ${f(r)}m0 -${f(r)}l-${f(r)} ${f(r)}" stroke="${FIELD}" stroke-width="2" fill="none"/>`)+'</g>';
   if(+fo>0)[45,135,225,315].forEach(a=>{const t=a*Math.PI/180;lay.C+=mark(P(0,38*Math.cos(t),38*Math.sin(t)),8,toward)+mark(P(0,150*Math.cos(t),150*Math.sin(t)),9,!toward)});
   lay.C+=`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="14" fill="#e9fff1" stroke="${FIELD}" stroke-width="2.5"/>`+(toward?`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="5" fill="#1a5a37" stroke="none"/>`:`<path d="M${f(c.x-6.5)} ${f(c.y-6.5)}l13 13m0-13l-13 13" stroke="#1a5a37" stroke-width="3" fill="none"/>`);
   lay.L+=`<text x="${f(c.x+19)}" y="${f(c.y+8)}" fill="${FIELD}" font-size="21" font-weight="800" stroke="none">B</text>`;
  }
  /* windingen en aansluitdraden */
  const hp=[];for(let i=0;i<=TURNS*72;i++)hp.push(helixPt(S0+(S1-S0)*i/(TURNS*72)));
  const hr=runs(hp,p=>p.d>=-2?1:0);
  const la=leadPts(true),lb=leadPts(false);
  const leads=[la,lb].map(p=>({p,d:p[12].d})).sort((a,b)=>a.d-b.d);
  lay.B=leads.filter(o=>o.d<-2).map(o=>wire(o.p,false,8)).join('')+hr.filter(r=>!r.k).map(r=>wire(r.p,false,7.5)).join('');
  lay.F=hr.filter(r=>r.k).map(r=>wire(r.p,true,8.5)).join('')+leads.filter(o=>o.d>=-2).map(o=>wire(o.p,true,8)).join('');
  /* labels: aansluitingen */
  const plus=rev?lb[24]:la[24],minus=rev?la[24]:lb[24],plusLeft=Math.abs(plus.x-minus.x)<4?true:plus.x<minus.x;
  const pill=(x,w,t)=>`<rect x="${f(x)}" y="420" width="${w}" height="24" rx="12" fill="#2a1f14" stroke="#9b6a3b" stroke-width="1"/><text x="${f(x+w/2)}" y="436.5" text-anchor="middle" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">${t}</text>`;
  const lx=Math.min(plus.x,minus.x),rx=Math.max(plus.x,minus.x);
  lay.L+=pill(lx-130,112,plusLeft?'van de + pool':'naar de − pool')+pill(rx+18,112,plusLeft?'naar de − pool':'van de + pool');
  /* N en Z, of het kader in vooraanzicht */
  const nearN=(Math.sin(beta)>0)!==rev;
  const iRight=Math.abs(cb)<.3?!nearN:true;
  if(Math.abs(cb)>.3){
   const nz=(sx,lab,col,stroke,txt,sub)=>{const q=P(sx,0,0),dx=q.x-CX,need=R*Math.abs(Math.sin(beta))+HL*Math.abs(cb)+48,x=CX+Math.sign(dx||sx)*Math.max(Math.abs(dx),need),y=q.y+92;return `<g><rect x="${f(x-58)}" y="${f(y-30)}" width="116" height="96" rx="12" fill="#0f1d17" fill-opacity=".82" stroke="none"/><circle cx="${f(x)}" cy="${f(y)}" r="23" fill="${col}" stroke="${stroke}" stroke-width="2"/><text x="${f(x)}" y="${f(y+8.5)}" text-anchor="middle" fill="#fff" font-size="23" font-weight="800" stroke="none">${lab}</text><text x="${f(x)}" y="${f(y+42)}" text-anchor="middle" fill="${stroke}" font-size="12" font-weight="700" stroke="none">${txt}</text><text x="${f(x)}" y="${f(y+57)}" text-anchor="middle" fill="#9fb8a6" font-size="11.5" stroke="none">${sub}</text></g>`};
   lay.L+=nz(dirI()*(HL+130),'N','#d8573f','#ffc2b5','noordzijde','B komt eruit')+nz(-dirI()*(HL+130),'Z','#3f73a8','#b9d8f5','zuidzijde','B gaat erin');
  }else{
   const bx=iRight?22:532;
   lay.L+=`<g><rect x="${bx}" y="250" width="168" height="62" rx="12" fill="${nearN?'#3a1d17':'#16263a'}" stroke="${nearN?'#ffb3a3':'#a9cdf2'}" stroke-width="1.4"/><circle cx="${bx+28}" cy="281" r="18" fill="${nearN?'#d8573f':'#3f73a8'}" stroke="none"/><text x="${bx+28}" y="288" text-anchor="middle" fill="#fff" font-size="19" font-weight="800" stroke="none">${nearN?'N':'Z'}</text><text x="${bx+54}" y="276" fill="#fff" font-size="12.5" font-weight="700" stroke="none">Je kijkt op de</text><text x="${bx+54}" y="293" fill="${nearN?'#ffc2b5':'#b9d8f5'}" font-size="12.5" font-weight="700" stroke="none">${nearN?'noordzijde':'zuidzijde'}</text></g>`;
  }
  /* I-callout op een winding vooraan */
  let ip;
  if(Math.abs(cb)<.3){ip={x:CX+(iRight?R+4:-R-4),y:CY}}
  else{let best=null;const k0=Math.round(TURNS*.25);for(let k=k0;k<=k0+1;k++)for(let j=0;j<=36;j++){const s=S0+2*Math.PI*k+j/36*2*Math.PI;if(s>S1)continue;const p=helixPt(s);if(p.d<0)continue;if(!best||p.y<best.y)best=p}ip=best||helixPt(S0+Math.PI*2)}
  const ox=Math.abs(cb)<.3?(iRight?1:-1):-1,ty=Math.abs(cb)<.3?ip.y+48:Math.max(40,ip.y-58);
  lay.L+=Math.abs(cb)<.3?`<path d="M${f(ip.x+ox*9)} ${f(ip.y+6)}L${f(ip.x+ox*48)} ${f(ip.y+40)}H${f(ip.x+ox*58)}" stroke="${SOL_I}" stroke-width="1.3" fill="none"/>`:`<path d="M${f(ip.x-4)} ${f(ip.y-7)}L${f(ip.x-34)} ${f(ty+6)}H${f(ip.x-46)}" stroke="${SOL_I}" stroke-width="1.3" fill="none"/>`;
  const tx=Math.abs(cb)<.3?ip.x+ox*62:ip.x-50,anc=ox>0?'start':'end';
  lay.L+=`<rect x="${f(anc==='start'?tx-6:tx-150)}" y="${f(ty-26)}" width="156" height="50" rx="9" fill="#0f1d17" fill-opacity=".82" stroke="none"/><text x="${f(tx)}" y="${f(ty)}" text-anchor="${anc}" fill="#ffc074" font-size="26" font-weight="700" font-style="italic" font-family="Georgia,'Times New Roman',serif" stroke="none">I</text><text x="${f(tx)}" y="${f(ty+18)}" text-anchor="${anc}" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">stroom in de windingen</text>`;
  return lay;
 }
 function svg(){
  const st=staticLayers();
  return `<svg class="em-hero3d-svg l3d-svg" id="c3dSvg" viewBox="0 0 720 450" role="img" aria-label="Draaibare driedimensionale schets van een stroomvoerende spoel met acht windingen en twee aansluitdraden. De stroom komt binnen langs de plusdraad, loopt door alle windingen in dezelfde zin en vertrekt langs de mindraad. Binnenin lopen de veldlijnen evenwijdig van de zuidzijde naar de noordzijde; buitenom sluiten ze terug, zoals bij een staafmagneet."><defs><radialGradient id="c3dBg" cx="50%" cy="48%" r="72%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="450" fill="url(#c3dBg)" stroke="none"/><g id="c3dA">${st.A}</g><g id="c3dAa"></g><g id="c3dB">${st.B}</g><g id="c3dBa"></g><g id="c3dM">${st.M}</g><g id="c3dMa"></g><g id="c3dF">${st.F}</g><g id="c3dFa"></g><g id="c3dC">${st.C}</g><g id="c3dCa"></g><g id="c3dL">${st.L}</g></svg>`;
 }
 window.emCoil3DHtml=()=>{beta=DEF*Math.PI/180;rev=false;return `<section class="panel em-hero3d"><div class="em-hero3d-head"><span class="em-visual-label">STAP 1 · HET VELD VAN DE SPOEL · DRAAIBAAR IN 3D</span><h3>Welk veld maakt een stroomvoerende spoel?</h3><p>De stroom loopt door alle windingen in <b>dezelfde zin</b>, dus hun velden <b>versterken elkaar</b>. Binnenin lopen de veldlijnen <b>evenwijdig</b>, buitenom sluiten ze terug. <b>Draai de spoel</b> met de schuifknop of door in de tekening te slepen.</p></div>${svg()}<div class="l3d-controls"><label for="c3dRange">Draai de spoel <output id="c3dDeg">${DEF}°</output></label><input type="range" id="c3dRange" min="-90" max="90" step="1" value="${DEF}" aria-describedby="c3dHint"><div class="l3d-scale" id="c3dScale" aria-hidden="true"><span>Z-zijde</span><span>zijaanzicht</span><span>N-zijde</span></div><div class="l3d-btns" role="group" aria-label="Vaste aanzichten van de spoel"><button type="button" data-c3d="-90">Vooraanzicht Z-zijde</button><button type="button" data-c3d="${DEF}" aria-pressed="true">Schuin</button><button type="button" data-c3d="0">Zijaanzicht</button><button type="button" data-c3d="90">Vooraanzicht N-zijde</button></div><div class="l3d-btns c3d-pol"><button type="button" id="c3dSwap" aria-pressed="false">⇄ Wissel + en − pool</button></div><p id="c3dHint" class="l3d-hint"></p><p id="c3dPol" class="l3d-hint" aria-live="polite"></p></div><div class="em-hero3d-legend"><div class="h3d-i"><b>Stroom I</b><span>Komt binnen langs de + draad, loopt door <b>alle windingen in dezelfde zin</b> en vertrekt langs de − draad.</span></div><div class="h3d-b"><b>Magnetisch veld B</b><span>Binnenin <b>sterk en evenwijdig</b> van Z naar N, buitenom terug van N naar Z, net als bij een <b>staafmagneet</b>.</span></div><div class="h3d-r"><b>Wissel + en −</b><span>De stroom loopt dan andersom door de windingen: het veld keert om en <b>N en Z wisselen</b>. Probeer het met de knop.</span></div></div></section>`};
 /* vergelijking: spoel met stroom ↔ staafmagneet (zelfde veldlijnen), los paneel onder de simulatie */
 window.emBarCompareHtml=()=>{
  const k=.46,CY2=178,LF='#1f8a5b',LFa='#17734a';
  const tr=(cx,x,r)=>[cx+x*k,CY2-r*k];
  const lineSvg=(cx,hideInside)=>{let o='';SHAPES.forEach((sh,i)=>{const w=[1.5,1.9,2.3][i],op=[.55,.75,1][i];[1,-1].forEach(sg=>{let d='',pen=false;sh.pts.forEach(([x,r])=>{const [X,Y]=tr(cx,x,sg*r);d+=(pen?'L':'M')+f(X)+' '+f(Y);pen=true});o+=`<path d="${d}" fill="none" stroke="${LF}" stroke-width="${w}" opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
   [.18,.5,.82].concat(hideInside?[]:[0]).forEach(u=>{const L=u*sh.len;let j=1;while(j<sh.cum.length-1&&sh.cum[j]<L)j++;const a=sh.pts[j-1],b=sh.pts[j],t=(L-sh.cum[j-1])/((sh.cum[j]-sh.cum[j-1])||1),x=a[0]+(b[0]-a[0])*t,r=a[1]+(b[1]-a[1])*t,[X,Y]=tr(cx,x,sg*r),[X2,Y2]=tr(cx,b[0],sg*b[1]);o+=`<g opacity="${Math.min(1,op+.2)}">${head(X,Y,Math.atan2(Y2-Y,X2-X)*180/Math.PI,LFa,.75)}</g>`})})});
   const [x0,y0]=tr(cx,-172,0),[x1]=tr(cx,172,0);
   o+=`<path d="M${f(x0)} ${y0}H${f(x1)}" stroke="${LF}" stroke-width="2.4" fill="none"/>`;
   o+=head(x1+4,y0,0,LFa,1)+head(cx-(HL+40)*k,y0,0,LFa,.8)+head(cx+(HL+40)*k,y0,0,LFa,.8);return o};
  /* spoel in zijaanzicht */
  const cL=182,cR=538,hp=[];for(let i=0;i<=TURNS*72;i++){const s=S0+(S1-S0)*i/(TURNS*72),x=-HL+2*HL*(s-S0)/(S1-S0),[X,Y]=tr(cL,x,R*Math.cos(s));hp.push({x:X,y:Y,fr:Math.sin(s)>=0})}
  const rr=runs(hp,p=>p.fr?1:0),wd=(p,fr)=>`<path d="${pathD(p)}" fill="none" stroke="${fr?'#c46f32':'#8a4b24'}" stroke-width="${fr?4.6:4}" stroke-linecap="round" stroke-linejoin="round"/>`+(fr?`<path d="${pathD(p)}" fill="none" stroke="#ffd09a" stroke-width="1.4" stroke-linecap="round" opacity=".8" transform="translate(-.8 -.6)"/>`:'');
  const [lxA,lyA]=tr(cL,-HL,R*Math.cos(S0)),[lxB,lyB]=tr(cL,HL,R*Math.cos(S1));
  const leads=`<path d="M${f(lxA)} ${f(lyA)}V302M${f(lxB)} ${f(lyB)}V302" stroke="#b5672f" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="${f(lxA)}" cy="312" r="10" fill="#d8573f" stroke="none"/><text x="${f(lxA)}" y="317" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" stroke="none">+</text><circle cx="${f(lxB)}" cy="312" r="10" fill="#2f3b44" stroke="none"/><text x="${f(lxB)}" y="317" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" stroke="none">−</text>`;
  const coil=rr.filter(r=>!r.k).map(r=>wd(r.p,false)).join('')+lineSvg(cL,false)+rr.filter(r=>r.k).map(r=>wd(r.p,true)).join('')+leads;
  const pole=(x,lab,col)=>`<circle cx="${f(x)}" cy="${CY2+44}" r="14" fill="${col}" stroke="#fff" stroke-width="2"/><text x="${f(x)}" y="${CY2+49.5}" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" stroke="none">${lab}</text>`;
  /* staafmagneet */
  const mw=HL*k,mh=R*k*.82;
  const magnet=lineSvg(cR,true)+`<g><rect x="${f(cR-mw)}" y="${f(CY2-mh)}" width="${f(mw)}" height="${f(2*mh)}" rx="5" fill="#3f73a8" stroke="none"/><rect x="${f(cR)}" y="${f(CY2-mh)}" width="${f(mw)}" height="${f(2*mh)}" rx="5" fill="#d8573f" stroke="none"/><rect x="${f(cR-6)}" y="${f(CY2-mh)}" width="12" height="${f(2*mh)}" fill="#d8573f" stroke="none"/><rect x="${f(cR-mw)}" y="${f(CY2-mh)}" width="${f(2*mw)}" height="${f(2*mh)}" rx="5" fill="none" stroke="#24313a" stroke-width="1.6"/><text x="${f(cR-mw/2)}" y="${CY2+8}" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" stroke="none">Z</text><text x="${f(cR+mw/2)}" y="${CY2+8}" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" stroke="none">N</text></g>`;
  const title=(x,t,sub)=>`<text x="${x}" y="30" text-anchor="middle" fill="#1d3a2a" font-size="16" font-weight="800" stroke="none">${t}</text><text x="${x}" y="48" text-anchor="middle" fill="#5b7563" font-size="12" stroke="none">${sub}</text>`;
  const svgC=`<svg class="em-barcmp-svg" viewBox="0 0 720 336" role="img" aria-label="Vergelijking: links een spoel met stroom in zijaanzicht, rechts een staafmagneet. Beide hebben precies hetzelfde veldlijnenpatroon: buitenom van N naar Z, binnenin van Z naar N. De rechterkant van de spoel is de noordzijde, net als de rode N-kant van de staafmagneet."><rect width="720" height="336" rx="12" fill="#f4f8ef" stroke="none"/>${title(cL,'Spoel met stroom','stroom van + naar − door de windingen')}${title(cR,'Staafmagneet','permanente magneet')}${coil}${pole(cL-(HL+64)*k,'Z','#3f73a8')}${pole(cL+(HL+64)*k,'N','#d8573f')}${magnet}<g><circle cx="360" cy="${CY2}" r="17" fill="#fff" stroke="#1f8a5b" stroke-width="2"/><path d="M351 ${CY2-4}H369M351 ${CY2+4}H369" stroke="#1f8a5b" stroke-width="3" stroke-linecap="round" fill="none"/></g></svg>`;
  return `<section class="panel em-barcmp"><span class="em-visual-label">STAP 3 · VERGELIJK MET EEN STAAFMAGNEET</span><h3>Een spoel met stroom heeft hetzelfde veld als een staafmagneet</h3><p class="mg-text">Leg de spoel uit de simulatie naast een staafmagneet: de veldlijnen hebben <b>precies dezelfde vorm</b>. Daarom kun je een stroomvoerende spoel zien als een <b>staafmagneet die je kunt in- en uitschakelen</b>.</p>${svgC}<div class="em-barcmp-grid"><div><b>Buiten de spoel of magneet</b><span>De veldlijnen lopen van <b>N naar Z</b>.</span></div><div><b>Binnenin</b><span>De veldlijnen lopen van <b>Z naar N</b> en zijn gesloten lussen.</span></div><div><b>N-zijde van de spoel</b><span>Dat is de kant waar de veldlijnen <b>uit de spoel komen</b>, net als bij de rode N-kant van de magneet.</span></div><div><b>Het verschil</b><span>De spoel is alleen een magneet <b>zolang er stroom loopt</b>. Je kunt het veld dus <b>in- en uitschakelen</b> en met de stroom <b>regelen</b>. Dat kan niet met een permanente magneet.</span></div></div></section>`;
 };
 let raf=0;
 window.initEMCoil3D=()=>{
  cancelAnimationFrame(raf);
  const g=id=>document.getElementById(id),svgEl=g('c3dSvg');
  if(!svgEl)return;
  const range=g('c3dRange'),out=g('c3dDeg'),hint=g('c3dHint'),btns=[...document.querySelectorAll('[data-c3d]')];
  let deg=DEF,target=null,built=null,t0=null;
  const hintFor=d=>Math.abs(d)>=80?((d>0)!==rev?'Vooraanzicht van de N-zijde: de stroom loopt tegen de klok in en B komt naar je toe (⊙). Buiten de spoel gaat het veld terug van je af (⊗).':'Vooraanzicht van de Z-zijde: de stroom loopt met de klok mee en B gaat van je af (⊗). Buiten de spoel komt het veld terug naar je toe (⊙).'):Math.abs(d)<=8?'Zijaanzicht: B loopt binnenin evenwijdig van links (Z) naar rechts (N) en buitenom terug, zoals bij een staafmagneet.':'Schuin aanzicht: zo zie je tegelijk de windingen en de veldlijnen door en rond de spoel.';
  function setDeg(d,fromUser){deg=Math.max(-90,Math.min(90,d));beta=deg*Math.PI/180;range.value=Math.round(deg);out.textContent=Math.round(deg)+'°';hint.textContent=hintFor(Math.round(deg));btns.forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(+b.dataset.c3d-Math.round(deg))<1)));if(fromUser)target=null}
  function rebuild(){const st=staticLayers();['A','B','M','F','C','L'].forEach(k=>g('c3d'+k).innerHTML=st[k]);built=deg}
  const swap=g('c3dSwap'),pol=g('c3dPol'),scale=g('c3dScale');
  function polUI(){swap.setAttribute('aria-pressed',String(rev));pol.textContent=rev?'+ en − zijn gewisseld: de stroom loopt nu andersom door de windingen, dus ook het veld keert om. N en Z wisselen van plaats.':'';const sp=scale.children;sp[0].textContent=rev?'N-zijde':'Z-zijde';sp[2].textContent=rev?'Z-zijde':'N-zijde';sp[0].style.color=rev?'#ffc2b5':'';sp[2].style.color=rev?'#a9cdf2':'';btns.forEach(b=>{const v=+b.dataset.c3d;if(Math.abs(v)===90)b.textContent='Vooraanzicht '+(((v>0)!==rev)?'N':'Z')+'-zijde'});hint.textContent=hintFor(Math.round(deg))}
  swap.onclick=()=>{rev=!rev;built=null;polUI()};
  range.oninput=e=>setDeg(+e.target.value,true);
  btns.forEach(b=>b.onclick=()=>{target=+b.dataset.c3d});
  let drag=null;
  svgEl.addEventListener('pointerdown',e=>{drag={x:e.clientX,d:deg};svgEl.setPointerCapture(e.pointerId);svgEl.classList.add('is-drag')});
  svgEl.addEventListener('pointermove',e=>{if(!drag)return;const w=svgEl.getBoundingClientRect().width||720;setDeg(drag.d+(e.clientX-drag.x)/w*240,true)});
  const end=()=>{drag=null;svgEl.classList.remove('is-drag')};svgEl.addEventListener('pointerup',end);svgEl.addEventListener('pointercancel',end);
  setDeg(DEF,true);polUI();
  const chev=(x,y,a)=>`<path d="M-3.6 -5.4L3.6 0L-3.6 5.4" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="none" stroke="#fff3df" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  function frame(now){
   if(!svgEl.isConnected)return;
   if(t0===null)t0=now;
   if(target!==null){const dd=target-deg;if(Math.abs(dd)<.6){setDeg(target);target=null}else setDeg(deg+dd*.14)}
   if(built!==deg)rebuild();
   const s=(now-t0)/1000,lay={A:'',M:'',C:'',B:'',F:''};
   LINES.forEach(l=>{const v=vis(l);if(v<.02)return;const n=l.k===0?4:3;for(let k=0;k<n;k++){const u=k/n+dirI()*s*.07,[x,r]=atLen(l,u),[x2,r2]=atLen(l,u+dirI()*.004),p=lp(l,x,r),q=lp(l,x2,r2);lay[layerOf(p)]+=`<g opacity="${f(Math.min(1,l.o+.15)*v)}">${head(p.x,p.y,ang(p,q),FIELD_A,.85)}</g>`}});
   if(Math.abs(Math.cos(beta))>.45){const ofs=rev?80-(s*70)%80:(s*70)%80;for(let x=-320+ofs;x<320;x+=80){const p={...P(x,0,0),inside:Math.abs(x)<HL+2},q=P(x+2*dirI(),0,0);lay[layerOf(p)]+=head(p.x,p.y,ang(p,q),FIELD_A,1)}}
   const endOn=Math.abs(Math.cos(beta))<.3,nearN=Math.sin(beta)>0,sa=endOn?(nearN?S1-2*Math.PI:S0):S0+.08,sl=endOn?2*Math.PI:S1-S0-.16,N=endOn?7:TURNS*3,ph0=(s*(endOn?.05*TURNS*3/7:.05))%(1/N),ph=rev?1/N-ph0:ph0;
   for(let k=0;k<N;k++){const sv=sa+sl*(k/N+ph),p=helixPt(sv),q=helixPt(sv+.02*dirI());if(p.d>=-2)lay.F+=chev(p.x,p.y,ang(p,q));else lay.B+=`<g opacity=".5">${chev(p.x,p.y,ang(p,q))}</g>`}
   const la=leadPts(true),lb=leadPts(false),lo=(s*.35)%(1/4);
   for(let k=0;k<4;k++){const u=k/4+lo,i=Math.min(23,Math.floor(u*24)),pa=rev?la[i]:la[24-i],qa=rev?la[i+1]:la[23-i],pb=rev?lb[24-i]:lb[i],qb=rev?lb[23-i]:lb[i+1];lay[pa.d>=-2?'F':'B']+=chev(pa.x,pa.y,ang(pa,qa));lay[pb.d>=-2?'F':'B']+=chev(pb.x,pb.y,ang(pb,qb))}
   g('c3dAa').innerHTML=lay.A;g('c3dMa').innerHTML=lay.M;g('c3dCa').innerHTML=lay.C;g('c3dBa').innerHTML=lay.B;g('c3dFa').innerHTML=lay.F;
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
})();
