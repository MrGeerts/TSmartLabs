/* TSmartLabs · M13 – 3D-schets: het veld rond één winding, draaibaar (schuin, zijaanzicht, vooraanzicht). */
'use strict';
(()=>{
 const CX=360,CY=214,R=118,GAP=.3,LEAD=120,EL=0,DEF=-28;
 const SOL_I='#ffb347',FIELD='#8dffc0',FIELD_A='#b6ffd6';
 const f=n=>Math.round(n*10)/10;
 let beta=DEF*Math.PI/180;
 /* 3D: x = as van de winding (B binnenin naar +x, N-zijde), lus in het y-z-vlak */
 function P(x,y,z){const cb=Math.cos(beta),sb=Math.sin(beta),x1=x*cb-z*sb,z1=x*sb+z*cb,ce=Math.cos(EL),se=Math.sin(EL);return {x:CX+x1,y:CY-(y*ce-z1*se),d:z1*ce+y*se}}
 const side=x=>{const sb=Math.sin(beta);return Math.abs(sb)<.03?-1:Math.sign(x)*Math.sign(sb)}; /* +1: vóór het vlak van de lus */
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 const ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
 /* lus en aansluitdraden */
 const loopPt=s=>P(0,R*Math.cos(s),R*Math.sin(s));
 const leadPts=front=>{const z0=(front?1:-1)*R*Math.sin(GAP),y0=-R*Math.cos(GAP),pts=[];for(let i=0;i<=24;i++){const t=i/24,y=y0-LEAD*t,z=z0;pts.push(P(0,y,z))}return pts};
 /* veldlijnen: ovalen in meridiaanvlakken rond de draad; zin = toenemende t */
 const OVS=[[30,26,1,3],[66,56,.72,2.4],[100,72,.48,1.9]];
 const PLANES=[{phi:0,n:3,o:1},{phi:Math.PI,n:3,o:1},...[1,3,5,7].map(k=>({phi:k*Math.PI/4,n:2,o:.85,diag:true}))];
 const OV=[];PLANES.forEach(p=>OVS.slice(0,p.n).forEach(([a,b,o,w],k)=>{const ry=(a+b)/2,rc=R+(b-a)/2;OV.push({phi:p.phi,ry,rc,rx:ry*1.45,o:o*p.o,w,k,diag:!!p.diag})}));
 const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
 const vis=o=>{const cb=Math.abs(Math.cos(beta)),sb=Math.abs(Math.sin(beta));return o.diag?smooth(sb,.45,.8):(cb<.12?Math.max(.15,cb/.12):1)};
 const ovP=(o,t)=>{const x=o.rx*Math.cos(t),rho=o.rc+o.ry*Math.sin(t);return {...P(x,rho*Math.cos(o.phi),rho*Math.sin(o.phi)),sx:x}};
 function runs(pts,key){const out=[];let cur=null;for(let i=0;i<pts.length;i++){const k=key(pts[i]);if(!cur||cur.k!==k){cur={k,p:i?[pts[i-1],pts[i]]:[pts[i]]};out.push(cur)}else cur.p.push(pts[i])}return out}
 const pathD=pts=>pts.map((p,i)=>(i?'L':'M')+f(p.x)+' '+f(p.y)).join('');
 function staticLayers(){
  let A='',B='',C='',L='';
  /* veld */
  OV.forEach(o=>{const vo=vis(o);if(vo<.02)return;const pts=[];for(let i=0;i<=80;i++)pts.push(ovP(o,i/80*2*Math.PI));runs(pts,p=>side(p.sx)).forEach(r=>{const s=`<path d="${pathD(r.p)}" fill="none" stroke="${FIELD}" stroke-width="${o.w}" opacity="${f(o.o*vo)}" stroke-linecap="round"/>`;if(r.k>0)C+=s;else A+=s})});
  const ax=[];for(let i=0;i<=40;i++)ax.push({...P(-330+660*i/40,0,0),sx:-330+660*i/40});
  runs(ax,p=>side(p.sx)).forEach(r=>{const s=`<path d="${pathD(r.p)}" fill="none" stroke="${FIELD}" stroke-width="5" opacity=".25" stroke-linecap="round"/><path d="${pathD(r.p)}" fill="none" stroke="${FIELD}" stroke-width="3" stroke-linecap="round"/>`;if(r.k>0)C+=s;else A+=s});
  const cb=Math.cos(beta);
  if(Math.abs(cb)>.45){const e=P(338,0,0),e0=P(320,0,0),h=head(e.x,e.y,ang(e0,e),FIELD,1.5);if(side(1)>0)C+=h;else A+=h;const lb=P(318,0,0);L+=`<text x="${f(lb.x-(cb>0?6:-6))}" y="${f(lb.y-14)}" text-anchor="middle" fill="${FIELD}" font-size="24" font-weight="800" stroke="none">B</text>`}
  if(Math.abs(cb)<=.45){const c=P(0,0,0),toward=side(1)>0,fo=f(Math.max(0,Math.min(1,(.07-Math.abs(cb))/.04))),mark=(q,r,tw)=>`<g opacity="${fo}"><circle cx="${f(q.x)}" cy="${f(q.y)}" r="${r}" fill="#0f2a1d" stroke="${FIELD}" stroke-width="1.8"/>`+(tw?`<circle cx="${f(q.x)}" cy="${f(q.y)}" r="${f(r*.32)}" fill="${FIELD}" stroke="none"/>`:`<path d="M${f(q.x-r*.5)} ${f(q.y-r*.5)}l${f(r)} ${f(r)}m0 -${f(r)}l-${f(r)} ${f(r)}" stroke="${FIELD}" stroke-width="2" fill="none"/>`)+'</g>';if(+fo>0)[45,135,225,315].forEach(a=>{const t=a*Math.PI/180;C+=mark(P(0,62*Math.cos(t),62*Math.sin(t)),9,toward)});if(+fo>0)[45,135,225,315].forEach(a=>{const t=a*Math.PI/180;C+=mark(P(0,165*Math.cos(t),165*Math.sin(t)),9,!toward)});C+=`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="15" fill="#e9fff1" stroke="${FIELD}" stroke-width="2.5"/>`+(toward?`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="5" fill="#1a5a37" stroke="none"/>`:`<path d="M${f(c.x-7)} ${f(c.y-7)}l14 14m0-14l-14 14" stroke="#1a5a37" stroke-width="3" fill="none"/>`)+`<text x="${f(c.x+22)}" y="${f(c.y-10)}" fill="${FIELD}" font-size="22" font-weight="800" stroke="none">B</text>`}
  /* lus (met diepte-arcering) en draden */
  const lp=[];for(let i=0;i<=140;i++){const s=Math.PI+GAP+(2*Math.PI-2*GAP)*i/140;lp.push(loopPt(s))}
  const lr=runs(lp,p=>p.d>=-3?1:0);
  const wire=(pts,front,w)=>`<path d="${pathD(pts)}" fill="none" stroke="${front?'#c97a3f':'#7a4220'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${pathD(pts)}" fill="none" stroke="${front?'#ffd09a':'#b5703c'}" stroke-width="${w/3.2}" stroke-linecap="round" stroke-linejoin="round" opacity="${front?.85:.55}" transform="translate(-1.5 -1)"/>`;
  const lf=leadPts(true),lb=leadPts(false),lfD=lf[12].d,lbD=lb[12].d;
  const leads=[[lb,lbD],[lf,lfD]].sort((a,b)=>a[1]-b[1]).map(([p,d])=>wire(p,d>=0||Math.abs(d)<4,9)).join('');
  B=lr.filter(r=>!r.k).map(r=>wire(r.p,false,10)).join('')+leads+lr.filter(r=>r.k).map(r=>wire(r.p,true,11)).join('');
  /* labels */
  const plus=lb[24],minus=lf[24],plusLeft=Math.abs(plus.x-minus.x)<4?true:plus.x<minus.x;
  const pill=(x,w,t,ax)=>`<rect x="${f(x)}" y="420" width="${w}" height="24" rx="12" fill="#2a1f14" stroke="#9b6a3b" stroke-width="1"/><text x="${f(x+w/2)}" y="436.5" text-anchor="middle" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">${t}</text>`;
  const lx=Math.min(plus.x,minus.x),rx=Math.max(plus.x,minus.x);
  L+=pill(lx-130,112,plusLeft?'van de + pool':'naar de − pool')+pill(rx+18,112,plusLeft?'naar de − pool':'van de + pool');
  const sA=Math.abs(cb)<.3?Math.PI/2:2.5,pa=loopPt(sA),pb2=loopPt(2*Math.PI-sA),best={p:pa.d>=pb2.d-.5?pa:pb2};const bx=best.p.x>=CX?22:532;
  const nz=(sx,lab,col,stroke,txt,sub)=>{const q=P(sx,0,0),dx=q.x-CX,need=R*Math.abs(Math.sin(beta))+78,p={x:CX+Math.sign(dx||sx)*Math.max(Math.abs(dx),need),y:q.y};return `<g><circle cx="${f(p.x)}" cy="${f(p.y+62)}" r="25" fill="${col}" stroke="${stroke}" stroke-width="2"/><text x="${f(p.x)}" y="${f(p.y+71)}" text-anchor="middle" fill="#fff" font-size="25" font-weight="800" stroke="none">${lab}</text><text x="${f(p.x)}" y="${f(p.y+106)}" text-anchor="middle" fill="${stroke}" font-size="12" font-weight="700" stroke="none">${txt}</text><text x="${f(p.x)}" y="${f(p.y+121)}" text-anchor="middle" fill="#9fb8a6" font-size="11.5" stroke="none">${sub}</text></g>`};
  if(Math.abs(cb)>.3){L+=nz(240,'N','#d8573f','#ffc2b5','noordzijde','B komt eruit')+nz(-240,'Z','#3f73a8','#b9d8f5','zuidzijde','B gaat erin')}
  else{const nside=side(1)>0;L+=`<g><rect x="${bx}" y="250" width="168" height="62" rx="12" fill="${nside?'#3a1d17':'#16263a'}" stroke="${nside?'#ffb3a3':'#a9cdf2'}" stroke-width="1.4"/><circle cx="${bx+28}" cy="281" r="18" fill="${nside?'#d8573f':'#3f73a8'}" stroke="none"/><text x="${bx+28}" y="288" text-anchor="middle" fill="#fff" font-size="19" font-weight="800" stroke="none">${nside?'N':'Z'}</text><text x="${bx+54}" y="276" fill="#fff" font-size="12.5" font-weight="700" stroke="none">Je kijkt op de</text><text x="${bx+54}" y="293" fill="${nside?'#ffc2b5':'#b9d8f5'}" font-size="12.5" font-weight="700" stroke="none">${nside?'noordzijde':'zuidzijde'}</text></g>`}
  
  const ip=best.p,ox=ip.x>=CX?1:-1;L+=`<path d="M${f(ip.x+ox*9)} ${f(ip.y+6)}L${f(ip.x+ox*48)} ${f(ip.y+40)}H${f(ip.x+ox*58)}" stroke="${SOL_I}" stroke-width="1.3" fill="none"/><text x="${f(ip.x+ox*62)}" y="${f(ip.y+48)}" text-anchor="${ox>0?'start':'end'}" fill="#ffc074" font-size="26" font-weight="700" font-style="italic" font-family="Georgia,'Times New Roman',serif" stroke="none">I</text><text x="${f(ip.x+ox*62)}" y="${f(ip.y+66)}" text-anchor="${ox>0?'start':'end'}" fill="#ffd6a3" font-size="12" font-weight="700" stroke="none">stroom in de winding</text>`;
  return {A,B,C,L};
 }
 const insetFront=`<g transform="translate(22 18)"><rect width="200" height="150" rx="12" fill="#0f1d17" stroke="#3c5c48" stroke-width="1.2"/><text x="14" y="22" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.1" stroke="none">VANAF DE N-ZIJDE</text><path d="M${f(60-35*Math.sin(.4))} ${f(82+35*Math.cos(.4))}A35 35 0 1 1 ${f(60+35*Math.sin(.4))} ${f(82+35*Math.cos(.4))}" fill="none" stroke="#c97a3f" stroke-width="5" stroke-linecap="round"/><path d="M${f(60-35*Math.sin(.4))} ${f(82+35*Math.cos(.4))}V140M${f(60+35*Math.sin(.4))} ${f(82+35*Math.cos(.4))}V140" stroke="#c97a3f" stroke-width="4" fill="none"/>${head(60,47,180,SOL_I)}${head(95,82,-90,SOL_I)}${head(25,82,90,SOL_I)}<circle cx="60" cy="82" r="12" fill="#e9fff1" stroke="#7ff0b0" stroke-width="2"/><circle cx="60" cy="82" r="4" fill="#1a5a37" stroke="none"/><text x="40" y="140" fill="#ffd6a3" font-size="11" font-weight="700" text-anchor="end" stroke="none">−</text><text x="80" y="140" fill="#ffd6a3" font-size="11" font-weight="700" stroke="none">+</text><text x="104" y="62" fill="#ffc074" font-size="12" font-weight="700" stroke="none">stroom tegen</text><text x="104" y="77" fill="#ffc074" font-size="12" font-weight="700" stroke="none">de klok in</text><text x="104" y="100" fill="#8dffc0" font-size="12" font-weight="700" stroke="none">B naar je toe</text><text x="104" y="115" fill="#8dffc0" font-size="12" font-weight="700" stroke="none">⊙ = N-zijde</text></g>`;
 const insetHand=`<g transform="translate(528 18)"><rect width="170" height="128" rx="12" fill="#0f1d17" stroke="#3c5c48" stroke-width="1.2"/><text x="14" y="22" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.1" stroke="none">RECHTERHANDREGEL</text><ellipse cx="40" cy="78" rx="12" ry="27" fill="none" stroke="${SOL_I}" stroke-width="3"/>${head(40,51,0,SOL_I,.9)}${head(40,105,180,SOL_I,.9)}<path d="M16 78H66" stroke="#8dffc0" stroke-width="3.5" stroke-linecap="round" fill="none"/>${head(70,78,0,'#8dffc0',1.1)}<text x="86" y="62" fill="#ffc074" font-size="12.5" font-weight="700" stroke="none">vingers</text><text x="86" y="77" fill="#e8f2e4" font-size="12" stroke="none">= stroom I</text><text x="86" y="98" fill="#8dffc0" font-size="12.5" font-weight="700" stroke="none">duim</text><text x="86" y="113" fill="#e8f2e4" font-size="12" stroke="none">= N-zijde</text></g>`;
 function svg(){
  const st=staticLayers();
  return `<svg class="em-hero3d-svg l3d-svg" id="l3dSvg" viewBox="0 0 720 450" role="img" aria-label="Draaibare driedimensionale schets van één winding: een koperen lusje met twee aansluitdraden. De stroom komt binnen langs de plusdraad, loopt rond de lus en vertrekt langs de mindraad. De magnetische veldlijnen gaan door het midden van de winding van de zuidzijde naar de noordzijde en sluiten buitenom terug rond de draad."><defs><radialGradient id="l3dBg" cx="50%" cy="48%" r="72%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="450" fill="url(#l3dBg)" stroke="none"/><g id="l3dA">${st.A}</g><g id="l3dAa"></g><g id="l3dB">${st.B}</g><g id="l3dBa"></g><g id="l3dC">${st.C}</g><g id="l3dCa"></g><g id="l3dL">${st.L}</g>${insetFront}${insetHand}</svg>`;
 }
 window.emLoop3DHtml=()=>{beta=DEF*Math.PI/180;return `<section class="panel em-hero3d"><div class="em-hero3d-head"><span class="em-visual-label">ZO ZIET HET ERUIT IN 3D · DRAAIBAAR</span><h3>Stroom door een winding maakt een magneet</h3><p>De draad vormt een <b>lusje</b> met twee aansluitdraden. De stroom loopt <b>rond</b> de lus. Alle veldlijnen gaan <b>door het midden</b> van de winding in dezelfde zin en sluiten <b>buitenom</b> terug. <b>Draai de winding</b> met de schuifknop of door in de tekening te slepen.</p></div>${svg()}<div class="l3d-controls"><label for="l3dRange">Draai de winding <output id="l3dDeg">${DEF}°</output></label><input type="range" id="l3dRange" min="-90" max="90" step="1" value="${DEF}" aria-describedby="l3dHint"><div class="l3d-scale" aria-hidden="true"><span>Z-zijde</span><span>zijaanzicht</span><span>N-zijde</span></div><div class="l3d-btns" role="group" aria-label="Vaste aanzichten"><button type="button" data-l3d="-90">Vooraanzicht Z-zijde</button><button type="button" data-l3d="${DEF}" aria-pressed="true">Schuin</button><button type="button" data-l3d="0">Zijaanzicht</button><button type="button" data-l3d="90">Vooraanzicht N-zijde</button></div><p id="l3dHint" class="l3d-hint"></p></div><div class="em-hero3d-legend"><div class="h3d-i"><b>Stroom I</b><span>Komt binnen langs de + draad, loopt <b>rond de lus</b> en vertrekt langs de − draad.</span></div><div class="h3d-b"><b>Magnetisch veld B</b><span>Door het midden van <b>Z naar N</b>, buitenom terug van N naar Z. Rond de draad zelf vormt het veld kleine lussen.</span></div><div class="h3d-r"><b>Rechterhandregel</b><span>Krul je vingers in de stroomzin: je duim wijst naar de <b>N-zijde</b>. Keer je de stroom om, dan wisselen N en Z.</span></div></div></section>`};
 /* bovenaanzicht van dezelfde winding (doorsnede in het horizontale vlak door het midden) */
 window.emLoopTopSvg=()=>{
  const C={x:360,y:228},A=96,TOP=C.y-A,BOT=C.y+A;
  const arr=(x,y,a,c,s)=>head(x,y,a,c,s);
  let back='',fl='';
  const RH=[24,40,60,86,120,166,232,330,470];
  RH.forEach((rho,i)=>{const d=Math.sqrt(rho*rho+A*A),op=f(Math.max(.28,1-i*.085)),w=f(Math.max(1.3,2.6-i*.15));
   [[-1,TOP],[1,BOT]].forEach(([sg,wy])=>{const cy=C.y+sg*d;fl+=`<circle cx="${C.x}" cy="${f(cy)}" r="${rho}" fill="none" stroke="${FIELD}" stroke-width="${w}" opacity="${op}"/>`;
    /* bovenste draad: stroom naar je toe → tegen de klok in; onderste: met de klok mee */
    const ts=rho<70?[Math.PI*.5,Math.PI*1.5,0,Math.PI]:[Math.PI/2-.55,Math.PI/2+.55,Math.PI/2-1.05,Math.PI/2+1.05];
    ts.forEach(t0=>{const t=sg<0?t0:-t0,x=C.x+rho*Math.cos(t),y=cy+rho*Math.sin(t);if(x<18||x>702||y<14||y>436)return;if(Math.abs(y-C.y)<6&&Math.abs(x-C.x)<70)return;const tx=sg<0?rho*Math.sin(t):-rho*Math.sin(t),ty=sg<0?-rho*Math.cos(t):rho*Math.cos(t);fl+=`<g opacity="${f(Math.min(1,+op+.15))}">${arr(x,y,Math.atan2(ty,tx)*180/Math.PI,FIELD_A,1)}</g>`})})});
  /* rechte veldlijn door het midden */
  fl+=`<path d="M18 ${C.y}H690" stroke="${FIELD}" stroke-width="3" fill="none"/>${arr(694,C.y,0,FIELD,1.5)}${arr(150,C.y,0,FIELD_A,1.1)}${arr(560,C.y,0,FIELD_A,1.1)}<text x="676" y="${C.y-14}" text-anchor="middle" fill="${FIELD}" font-size="24" font-weight="800" stroke="none">B</text>`;
  /* rest van de lus onder het snijvlak (op de kant gezien) */
  back=`<path d="M${C.x} ${TOP+20}V${BOT-20}" stroke="#7a4220" stroke-width="9" stroke-linecap="round" opacity=".55"/><path d="M${C.x} ${TOP+20}V${BOT-20}" stroke="#b5703c" stroke-width="2.4" stroke-dasharray="7 7" opacity=".7"/>`;
  const wire=(y,tw,lab)=>`<circle cx="${C.x}" cy="${y}" r="19" fill="#2a1f14" stroke="#c97a3f" stroke-width="5"/><circle cx="${C.x}" cy="${y}" r="21.5" fill="none" stroke="#ffd09a" stroke-width="1" opacity=".6"/>`+(tw?`<circle cx="${C.x}" cy="${y}" r="6" fill="#ffd6a3" stroke="none"/>`:`<path d="M${C.x-8} ${y-8}l16 16m0-16l-16 16" stroke="#ffd6a3" stroke-width="3.4" stroke-linecap="round"/>`)+`<rect x="${C.x+30}" y="${y-15}" width="${lab[2]}" height="30" rx="9" fill="#0f1d17" fill-opacity=".85" stroke="none"/><text x="${C.x+40}" y="${y-1}" fill="#ffc074" font-size="13" font-weight="700" stroke="none">${lab[0]}</text><text x="${C.x+40}" y="${y+12}" fill="#d9c3a5" font-size="11" stroke="none">${lab[1]}</text>`;
  const wires=wire(TOP,true,['I komt naar je toe','achterkant van de lus',138])+wire(BOT,false,['I gaat van je af','voorkant van de lus',126]);
  /* kompasnaald in het midden: N wijst mee met B */
  const cmp=`<g transform="translate(${C.x-120} ${C.y})"><circle r="34" fill="#0f1d17" fill-opacity=".9" stroke="#3c5c48" stroke-width="1.5"/><path d="M0 -7L27 0L0 7Z" fill="#d8573f" stroke="none"/><path d="M0 -7L-27 0L0 7Z" fill="#e9f2ec" stroke="none"/><circle r="3.4" fill="#0f1d17" stroke="#c9d3cc" stroke-width="1.2"/><text x="20" y="-12" fill="#ffc2b5" font-size="11" font-weight="800" text-anchor="middle" stroke="none">N</text></g>`;
  const nz=(x,lab,col,stroke,txt,sub)=>`<g><rect x="${x-56}" y="${C.y+34}" width="112" height="92" rx="12" fill="#0f1d17" fill-opacity=".86" stroke="none"/><circle cx="${x}" cy="${C.y+62}" r="22" fill="${col}" stroke="${stroke}" stroke-width="2"/><text x="${x}" y="${C.y+70}" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" stroke="none">${lab}</text><text x="${x}" y="${C.y+102}" text-anchor="middle" fill="${stroke}" font-size="12" font-weight="700" stroke="none">${txt}</text><text x="${x}" y="${C.y+117}" text-anchor="middle" fill="#9fb8a6" font-size="11.5" stroke="none">${sub}</text></g>`;
  const inset=`<g transform="translate(22 18)"><rect width="196" height="118" rx="12" fill="#0f1d17" fill-opacity=".92" stroke="#3c5c48" stroke-width="1.2"/><text x="14" y="22" fill="#9fc79a" font-size="10.5" font-weight="700" letter-spacing="1.1" stroke="none">BOVENAANZICHT</text><ellipse cx="52" cy="76" rx="34" ry="9" fill="none" stroke="${FIELD}" stroke-width="1.3" stroke-dasharray="4 3" opacity=".8"/><ellipse cx="52" cy="76" rx="9" ry="24" fill="none" stroke="#c97a3f" stroke-width="3.5"/><path d="M48 99V110M56 99V110" stroke="#c97a3f" stroke-width="2.6"/><path d="M52 30V45" stroke="${SOL_I}" stroke-width="2.6" stroke-linecap="round"/>${head(52,49,90,SOL_I,1)}<text x="98" y="56" fill="#e8f2e4" font-size="12" stroke="none">je kijkt van</text><text x="98" y="71" fill="#e8f2e4" font-size="12" stroke="none">bovenaf op de</text><text x="98" y="86" fill="#e8f2e4" font-size="12" stroke="none">winding uit de</text><text x="98" y="101" fill="#e8f2e4" font-size="12" stroke="none">simulatie</text></g>`;
  return `<svg class="em-hero3d-svg em-looptop-svg" viewBox="0 0 720 450" role="img" aria-label="Bovenaanzicht van de winding uit de simulatie. Bovenaan zie je de doorsnede van de draad waar de stroom naar je toe komt, onderaan de doorsnede waar de stroom van je af gaat. Rond beide draden lopen cirkelvormige veldlijnen; in het midden van de winding wijzen ze allemaal naar rechts, naar de noordzijde. Een kompasnaald in het midden wijst met zijn noordpool naar rechts."><defs><radialGradient id="l3tBg" cx="50%" cy="50%" r="72%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs><rect width="720" height="450" fill="url(#l3tBg)" stroke="none"/>${back}${fl}${wires}${cmp}${nz(84,'Z','#3f73a8','#b9d8f5','zuidzijde','B gaat erin')}${nz(636,'N','#d8573f','#ffc2b5','noordzijde','B komt eruit')}${inset}</svg>`;
 };
 let raf=0;
 window.initEMLoop3D=()=>{
  cancelAnimationFrame(raf);
  const g=id=>document.getElementById(id),svgEl=g('l3dSvg');
  if(!svgEl)return;
  const range=g('l3dRange'),out=g('l3dDeg'),hint=g('l3dHint'),btns=[...document.querySelectorAll('[data-l3d]')];
  let deg=DEF,target=null,built=null,t0=null;
  const hintFor=d=>Math.abs(d)>=80?(d>0?'Vooraanzicht van de N-zijde: de stroom loopt tegen de klok in en B komt naar je toe (⊙).':'Vooraanzicht van de Z-zijde: de stroom loopt met de klok mee en B gaat van je af (⊗).'):Math.abs(d)<=8?'Zijaanzicht: je ziet de winding op haar kant. B loopt door het midden van links (Z) naar rechts (N).':'Schuin aanzicht: zo zie je tegelijk de lus en de veldlijnen door het midden.';
  function setDeg(d,fromUser){deg=Math.max(-90,Math.min(90,d));beta=deg*Math.PI/180;range.value=Math.round(deg);out.textContent=Math.round(deg)+'°';hint.textContent=hintFor(Math.round(deg));btns.forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(+b.dataset.l3d-Math.round(deg))<1)));if(fromUser)target=null}
  function rebuild(){const st=staticLayers();g('l3dA').innerHTML=st.A;g('l3dB').innerHTML=st.B;g('l3dC').innerHTML=st.C;g('l3dL').innerHTML=st.L;built=deg}
  range.oninput=e=>setDeg(+e.target.value,true);
  btns.forEach(b=>b.onclick=()=>{target=+b.dataset.l3d});
  let drag=null;
  svgEl.addEventListener('pointerdown',e=>{drag={x:e.clientX,d:deg};svgEl.setPointerCapture(e.pointerId);svgEl.classList.add('is-drag')});
  svgEl.addEventListener('pointermove',e=>{if(!drag)return;const w=svgEl.getBoundingClientRect().width||720;setDeg(drag.d+(e.clientX-drag.x)/w*240,true)});
  const end=()=>{drag=null;svgEl.classList.remove('is-drag')};svgEl.addEventListener('pointerup',end);svgEl.addEventListener('pointercancel',end);
  setDeg(DEF,true);
  const chev=(x,y,a)=>`<path d="M-4 -6L4 0L-4 6" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="none" stroke="#fff3df" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  function frame(now){
   if(!svgEl.isConnected)return;
   if(t0===null)t0=now;
   if(target!==null){const dd=target-deg;if(Math.abs(dd)<.6){setDeg(target);target=null}else setDeg(deg+dd*.14)}
   if(built!==deg)rebuild();
   const s=(now-t0)/1000;let A='',C='',I='';
   OV.forEach(o=>{const vo=vis(o);if(vo<.02)return;const n=o.k===2?4:3;for(let k=0;k<n;k++){const t=k/n*2*Math.PI+s*(.6-.12*o.k),p=ovP(o,t),q=ovP(o,t+.02),h=`<g opacity="${f(Math.min(1,o.o+.1)*vo)}">${head(p.x,p.y,ang(p,q),FIELD_A,.9)}</g>`;if(side(p.sx)>0)C+=h;else A+=h}});
   if(Math.abs(Math.cos(beta))>.45){const ofs=(s*70)%90;for(let x=-300+ofs;x<310;x+=90){const p=P(x,0,0),q=P(x+2,0,0),h=head(p.x,p.y,ang(p,q),FIELD_A,1.05);if(side(x)>0)C+=h;else A+=h}}
   const L0=Math.PI+GAP+.05,span=2*Math.PI-2*GAP-.1,N=10,ph=(s*.09)%(1/N);
   for(let k=0;k<N;k++){const sv=L0+span*(k/N+ph),p=loopPt(sv),q=loopPt(sv+.02);I+=`<g opacity="${p.d>=0?1:.6}">${chev(p.x,p.y,ang(p,q))}</g>`}
   const lf=leadPts(true),lb=leadPts(false),lo=(s*.35)%(1/4);
   for(let k=0;k<4;k++){const u=k/4+lo,i=Math.min(23,Math.floor(u*24)),pf=lf[i],qf=lf[i+1],pb=lb[24-i],qb=lb[23-i];I+=chev(pf.x,pf.y,ang(pf,qf))+chev(pb.x,pb.y,ang(pb,qb))}
   g('l3dAa').innerHTML=A;g('l3dCa').innerHTML=C;g('l3dBa').innerHTML=I;
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
})();
