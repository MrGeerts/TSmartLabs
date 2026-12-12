/* TSmartLabs M14 · eigen tekeningen en simulaties · deel A (basis, schommel, veldbeeld, linkerhand, F = B·I·l) */
'use strict';
(()=>{
const D=window.EDD=window.EDD||{};
const C=D.C={bg:'#0c1813',fl:'#8dffc0',fc:'#79d2ff',cur:'#ffb347',cu:'#c97a3f',F:'#ff7ad9',N:'#d8573f',Z:'#3f73a8',txt:'#d9eadc',mut:'#9fc79a',box:'#0f1d17',boxs:'#3c5c48'};
const r1=v=>Math.round(v*10)/10;D.r1=r1;
D.fmt=(n,d=3)=>Number(n).toLocaleString('nl-BE',{maximumFractionDigits:d});
D.ell=`<i class="ed-ell">l</i>`;
D.arrow=(x1,y1,x2,y2,col,w=4,h=13,op=1)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';h=Math.min(h,L*.8);const bx=x2-h*Math.cos(a),by=y2-h*Math.sin(a),s=h*.55;return `<g opacity="${op}"><path d="M${r1(x1)} ${r1(y1)}L${r1(bx)} ${r1(by)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="M${r1(x2)} ${r1(y2)}L${r1(bx+s*Math.sin(a))} ${r1(by-s*Math.cos(a))}L${r1(bx-s*Math.sin(a))} ${r1(by+s*Math.cos(a))}Z" fill="${col}" stroke="none"/></g>`};
D.head=(x,y,ang,col,h=10)=>{const bx=x-h*Math.cos(ang),by=y-h*Math.sin(ang),s=h*.6;return `<path d="M${r1(x)} ${r1(y)}L${r1(bx+s*Math.sin(ang))} ${r1(by-s*Math.cos(ang))}L${r1(bx-s*Math.sin(ang))} ${r1(by+s*Math.cos(ang))}Z" fill="${col}" stroke="none"/>`};
D.defs=()=>`<defs><radialGradient id="edgBg" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient><linearGradient id="edgN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee7c63"/><stop offset="1" stop-color="#b3432f"/></linearGradient><linearGradient id="edgZ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6898cc"/><stop offset="1" stop-color="#2c5683"/></linearGradient><radialGradient id="edgCu" cx=".35" cy=".32" r=".8"><stop offset="0" stop-color="#f6c08c"/><stop offset=".55" stop-color="#c97a3f"/><stop offset="1" stop-color="#7a421d"/></radialGradient><linearGradient id="edgCuH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b47e"/><stop offset=".5" stop-color="#c97a3f"/><stop offset="1" stop-color="#77401b"/></linearGradient><linearGradient id="edgFe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccc9"/><stop offset=".5" stop-color="#8d9894"/><stop offset="1" stop-color="#58625e"/></linearGradient><linearGradient id="edgFeD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9a96"/><stop offset="1" stop-color="#3f4845"/></linearGradient><linearGradient id="edgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5f5d"/><stop offset="1" stop-color="#262928"/></linearGradient></defs>`;
D.svg=(vb,label,inner,cls='')=>`<svg class="ed-dark-svg ${cls}" viewBox="${vb}" role="img" aria-label="${label}">${D.defs()}<rect x="0" y="0" width="100%" height="100%" fill="url(#edgBg)"/>${inner}</svg>`;
D.txt=(x,y,t,col=C.txt,size=14,anchor='middle',weight=700,extra='')=>`<text x="${r1(x)}" y="${r1(y)}" fill="${col}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" stroke="none" ${extra}>${t}</text>`;
D.sym=(x,y,t,col,size=20)=>`<text x="${r1(x)}" y="${r1(y)}" fill="${col}" font-size="${size}" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" text-anchor="middle" stroke="none">${t}</text>`;
/* geleider in doorsnede: mode out = naar je toe, in = van je af, none = geen stroom */
D.wire=(x,y,r,mode)=>{let s=`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#edgCu)" stroke="#f0b07a" stroke-width="1.5"/>`;if(mode==='out'||mode==='in')s+=`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r*.66)}" fill="#22170e" stroke="none"/>`;if(mode==='out')s+=`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r*.27)}" fill="${C.cur}" stroke="none"/>`;if(mode==='in'){const d=r*.36;s+=`<path d="M${r1(x-d)} ${r1(y-d)}L${r1(x+d)} ${r1(y+d)}M${r1(x+d)} ${r1(y-d)}L${r1(x-d)} ${r1(y+d)}" stroke="${C.cur}" stroke-width="${r1(Math.max(2,r*.16))}" stroke-linecap="round" fill="none"/>`}return s};
D.pole=(x,y,w,h,isN,op=1,size=26)=>`<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="url(#edg${isN?'N':'Z'})" stroke="none"/><rect x="${x+4}" y="${y+3}" width="${w-8}" height="${Math.min(8,h/4)}" rx="4" fill="#fff" fill-opacity=".14" stroke="none"/>${D.txt(x+w/2,y+h/2+size*.36,isN?'N':'Z','#fff',size,'middle',800)}</g>`;
/* schuine projectie voor 3D-tekeningen */
D.proj=(cx,cy,kx,ky)=>{const P=(x,y,z)=>[cx+x-z*kx,cy-y+z*ky];const pt=(x,y,z)=>{const p=P(x,y,z);return r1(p[0])+' '+r1(p[1])};const poly=(pts,fill,op=1,stroke='none',sw=1)=>`<path d="M${pts.map(p=>pt(...p)).join('L')}Z" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${sw}"/>`;const box=(x0,x1,y0,y1,z0,z1,cf,ct,cs,op=1)=>poly([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],cf,op)+poly([[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],ct,op)+poly([[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],cs,op);const line=(a,b,col,w=2,extra='')=>`<path d="M${pt(...a)}L${pt(...b)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" ${extra}/>`;const arr=(a,b,col,w=4,h=13,op=1)=>{const p=P(...a),q=P(...b);return D.arrow(p[0],p[1],q[0],q[1],col,w,h,op)};return{P,pt,poly,box,line,arr}};
const COL={N:['#d8573f','#ee7c63','#9c3a29'],Z:['#3f73a8','#6898cc','#2a5079'],Fe:['#87928e','#aab4b0','#5d6763'],base:['#22382c','#2f4b3b','#18291f']};
D.COL=COL;

/* ---------- 1. De schommelproef (3D) ---------- */
D.swingSvg=st=>{const{on,dirI,nTop,alpha,t}=st;const pr=D.proj(345,222,.55,.33),{P,pt,box,line}=pr;let s='';
 const top=nTop?COL.N:COL.Z,bot=nTop?COL.Z:COL.N;
 s+=box(-235,235,-112,-92,-230,95,...COL.base);
 s+=box(-82,82,-92,92,-195,-152,...COL.Fe);
 s+=box(-82,82,-92,-56,-152,40,...bot);
 /* veldlijnen in de luchtspleet */
 const fdown=nTop;for(const z of[-125,-70,-15])for(const x of[-58,-20,20,58]){const a=P(x,54,z),b=P(x,-54,z);s+=`<path d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}" stroke="${C.fl}" stroke-width="1.6" stroke-opacity=".55" stroke-dasharray="5 5" fill="none"/>`;s+=D.head(b[0],fdown?(a[1]+b[1])/2+6:(a[1]+b[1])/2-6,fdown?Math.PI/2:-Math.PI/2,C.fl,8)}
 s+=box(-82,82,56,92,-152,40,...top);
 const fp=P(0,-74,40),ft=P(0,74,40);s+=D.txt(fp[0],fp[1]+8,nTop?'Z':'N','#fff',22,'middle',800)+D.txt(ft[0],ft[1]+8,nTop?'N':'Z','#fff',22,'middle',800);
 /* statief */
 const zr=-22;for(const x of[-152,152])s+=box(x-5,x+5,-92,182,zr-5,zr+5,'#6d7a74','#8d9a94','#4c5752');
 s+=box(-157,157,176,186,zr-5,zr+5,'#6d7a74','#8d9a94','#4c5752');
 /* draden en batterij */
 const L=176,ar=alpha*Math.PI/180,ry=176-L*Math.cos(ar),rz=zr+L*Math.sin(ar);
 const wc=on?C.cur:'#a8743f',wop=on?1:.8;
 const bx0=-218,bx1=-170;s+=box(bx0,bx1,-92,-52,38,82,'#2b2f2d','#3d4340','#1d201f');
 const plusLeft=dirI>0;const tl=P(-206,-52,60),tr=P(-182,-52,60);s+=D.txt(tl[0],tl[1]-4,plusLeft?'+':'−',plusLeft?'#ff8a75':'#8cb8ff',18,'middle',900)+D.txt(tr[0],tr[1]-4,plusLeft?'−':'+',plusLeft?'#8cb8ff':'#ff8a75',18,'middle',900);
 const pathL=[[-206,-52,60],[-206,-92,72],[-152,-92,72],[-152,-92,zr+8],[-152,186,zr+8],[-135,186,zr]];
 const pathR=[[135,186,zr],[152,186,zr+8],[152,-92,zr+8],[152,-92,72],[135,-92,72]];
 const sw2=[[75,-92,72],[-182,-92,72],[-182,-52,60]];
 const pl=a=>'M'+a.map(p=>pt(...p)).join('L');
 s+=`<path d="${pl(pathL)}" stroke="${wc}" stroke-opacity="${wop}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="${pl(pathR)}" stroke="${wc}" stroke-opacity="${wop}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="${pl(sw2)}" stroke="${wc}" stroke-opacity="${wop}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
 /* schakelaar */
 const s1=P(135,-92,72),s0=P(75,-92,72);const la=on?0:-.42;const lx=s0[0]+60*Math.cos(la),ly=s0[1]+60*Math.sin(la);
 s+=`<circle cx="${r1(s0[0])}" cy="${r1(s0[1])}" r="5" fill="#d9eadc" stroke="none"/><circle cx="${r1(s1[0])}" cy="${r1(s1[1])}" r="5" fill="#d9eadc" stroke="none"/><path d="M${r1(s0[0])} ${r1(s0[1])}L${r1(lx)} ${r1(ly)}" stroke="#eaf3ec" stroke-width="5" stroke-linecap="round"/>`+D.txt((s0[0]+s1[0])/2,s0[1]+26,on?'schakelaar dicht':'schakelaar open',on?'#ffd6a3':C.mut,12);
 /* schommel */
 const hangL=[[-135,186,zr],[-135,ry,rz]],hangR=[[135,186,zr],[135,ry,rz]];
 s+=line(...hangL,'#c98c55',3)+line(...hangR,'#c98c55',3);
 const ra=P(-138,ry,rz),rb=P(138,ry,rz);
 s+=`<path d="M${r1(ra[0])} ${r1(ra[1])}L${r1(rb[0])} ${r1(rb[1])}" stroke="#7a421d" stroke-width="11" stroke-linecap="round"/><path d="M${r1(ra[0])} ${r1(ra[1])}L${r1(rb[0])} ${r1(rb[1])}" stroke="${C.cu}" stroke-width="8" stroke-linecap="round"/><path d="M${r1(ra[0])} ${r1(ra[1]-2)}L${r1(rb[0])} ${r1(rb[1]-2)}" stroke="#f3b47e" stroke-width="2" stroke-linecap="round"/>`;
 if(on){const route=dirI>0?[[-135,186,zr],[-135,ry,rz],[135,ry,rz],[135,186,zr]]:[[135,186,zr],[135,ry,rz],[-135,ry,rz],[-135,186,zr]];s+=`<path d="${pl(route)}" stroke="#fff1d6" stroke-width="3" stroke-dasharray="7 13" stroke-dashoffset="${r1(-(t||0)*60%20)}" fill="none" stroke-linecap="round"/>`;
  const m=P(0,ry,rz);s+=D.arrow(m[0]-dirI*40,m[1]-24,m[0]+dirI*40,m[1]-24,C.cur,3,11)+D.sym(m[0],m[1]-34,'I',C.cur,20);
  const fz=(nTop?1:-1)*dirI>0?-1:1;const f0=P(0,ry,rz),f1=P(0,ry,rz+fz*95);s+=D.arrow(f0[0],f0[1],f1[0],f1[1],C.F,5,15)+D.sym(f1[0]+(fz<0?16:-16),f1[1]+6,'F',C.F,22)}
 s+=D.txt(18,26,'SCHOMMELPROEF','#9fc79a',12,'start',800,'letter-spacing="1.5"');
 return D.svg('0 0 680 400',`Schommelproef: koperen staaf tussen de polen van een hoefijzermagneet. Stroom ${on?'aan':'uit'}.`,s)};

/* ---------- 2. Veldbeeld: waar komt de kracht vandaan? ---------- */
/* stroomlijnen in een lokaal assenstelsel: magneetveld naar beneden (+y), geleider in (0,0), c=+1 cirkelveld met de klok mee */
D.streams=(hw,hh,k0,c,step=22)=>{const out=[];const B=(x,y)=>{const r2=x*x+y*y;return[-c*k0*y/r2,1+c*k0*x/r2]};
 const trace=(x,y,closed)=>{const pts=[[x,y]];let n=0;const x0=x,y0=y;while(n<2600){const b=B(x,y),m=Math.hypot(...b)||1e-9,hs=2.2;const mx=x+b[0]/m*hs/2,my=y+b[1]/m*hs/2;const b2=B(mx,my),m2=Math.hypot(...b2)||1e-9;x+=b2[0]/m2*hs;y+=b2[1]/m2*hs;n++;if(n%2===0)pts.push([x,y]);if(Math.hypot(x,y)<14)break;if(!closed&&(y>hh||y<-hh-2||x<-hw-30||x>hw+30))break;if(closed&&n>40&&Math.hypot(x-x0,y-y0)<2.5){pts.push([x0,y0]);break}}return pts};
 for(let x=-hw;x<=hw+.1;x+=step)out.push({pts:trace(x,-hh),closed:false});
 if(k0>8){const ws=-c;for(const f of[.45,.75]){const r=16+(k0-16)*f;if(r>18)out.push({pts:trace(ws*r,0,true),closed:true})}}
 return out};
D.streamPaths=(lines,cx,cy,rot,col,w=2,op=1,heads=true)=>{const a=rot*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);const T=p=>[cx+p[0]*ca-p[1]*sa,cy+p[0]*sa+p[1]*ca];let s='';
 lines.forEach(l=>{if(l.pts.length<3)return;const q=l.pts.map(T);s+=`<path d="M${q.map(p=>r1(p[0])+' '+r1(p[1])).join('L')}" stroke="${col}" stroke-width="${w}" stroke-opacity="${op}" fill="none" stroke-linejoin="round"/>`;if(heads){const i=Math.floor(q.length*(l.closed?.25:.5)),p=q[i],pn=q[Math.min(q.length-1,i+1)];s+=D.head(pn[0],pn[1],Math.atan2(pn[1]-p[1],pn[0]-p[0]),col,9)}});return s};

D.fieldSvg=st=>{const{mode,on,out,nTop,k}=st;const cx=320,cy=205,s1=nTop?1:-1,c=out?-1:1,k0=on?16+48*k:0;let s='';
 const showMag=mode!==2,showCond=on&&(mode===2||mode===3),faint=mode===3;
 s+=D.pole(150,14,340,46,nTop,mode===2?.28:1)+D.pole(150,350,340,46,!nTop,mode===2?.28:1);
 if(showMag&&mode!==4){for(let x=170;x<=470;x+=30){const yA=64,yB=346;s+=`<path d="M${x} ${yA}L${x} ${yB}" stroke="${C.fl}" stroke-width="2" stroke-opacity="${faint?.45:.95}" fill="none"/>`;s+=D.head(x,s1>0?260:150,s1>0?Math.PI/2:-Math.PI/2,C.fl,9).replace('<path','<path opacity="'+(faint?.5:1)+'"')}}
 if(showCond){for(const r of[34,54,78,106]){s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.fc}" stroke-width="2" stroke-opacity="${faint?.6:.95}"/>`;for(const ang of[0,90,180,270]){const t=ang*Math.PI/180,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);const dir=t+(c>0?Math.PI/2:-Math.PI/2);s+=D.head(x+5*Math.cos(dir),y+5*Math.sin(dir),dir,C.fc,9)}}}
 if(mode===3&&on){const ws=-s1*c;const wx=cx+ws*70,sx=cx-ws*70;
  const pair=(x,stro)=>{let g='';g+=D.arrow(x-12,cy-30*s1,x-12,cy+30*s1,C.fl,4,11);const cd=c*(x-cx)>0?1:-1;g+=D.arrow(x+12,cy-30*cd,x+12,cy+30*cd,C.fc,4,11);g+=`<rect x="${x-46}" y="${cy+46}" width="92" height="48" rx="9" fill="#0f1d17" fill-opacity=".92" stroke="${stro?'#ffb347':'#3c5c48'}" stroke-width="1.5"/>`+D.txt(x,cy+66,stro?'versterkt':'verzwakt',stro?'#ffd6a3':'#c9dcc6',13,'middle',800)+D.txt(x,cy+84,stro?'STERK veld':'zwak veld',stro?'#ffb347':'#9fc79a',12,'middle',800);return g};
  s+=pair(wx,false)+pair(sx,true)}
 if(mode===4){if(on){s+=D.streamPaths(D.streams(160,141,k0,c,20),cx,cy,nTop?0:180,C.fl,2,.95)}else{for(let x=170;x<=470;x+=20){s+=`<path d="M${x} 64L${x} 346" stroke="${C.fl}" stroke-width="2" fill="none"/>`+D.head(x,s1>0?260:150,s1>0?Math.PI/2:-Math.PI/2,C.fl,9)}}
  if(on){const ws=-s1*c,L=40+90*k;s+=D.arrow(cx+ws*24,cy,cx+ws*(24+L),cy,C.F,6,17)+D.sym(cx+ws*(30+L)+ws*8,cy-12,'F',C.F,24);
   const bw=Math.abs(1-k0/70),bs=1+k0/70;const bar=(x,v,lbl,strong)=>{const H=Math.min(150,v*70);return `<rect x="${x-14}" y="${cy+80-150}" width="28" height="150" rx="5" fill="#ffffff10" stroke="#3c5c48"/><rect x="${x-14}" y="${r1(cy+80-H)}" width="28" height="${r1(H)}" rx="5" fill="${strong?'#ffb347':'#7fae91'}" stroke="none"/>`+D.txt(x,cy+100,lbl,strong?'#ffd6a3':'#c9dcc6',12,'middle',800)+D.txt(x,cy+116,strong?'sterk':'zwak',strong?'#ffb347':'#9fc79a',11,'middle',700)};
   s+=bar(60,ws<0?bw:bs,'links',ws>0)+bar(580,ws>0?bw:bs,'rechts',ws<0)}}
 s+=D.wire(cx,cy,19,on?(out?'out':'in'):'none');
 if(!on&&mode!==1)s+=`<rect x="${cx-130}" y="${cy+30}" width="260" height="34" rx="8" fill="#0f1d17" fill-opacity=".9" stroke="#3c5c48"/>`+D.txt(cx,cy+52,'Geen stroom: geen cirkelveld rond de draad',C.txt,13);
 const titles={1:'1 · veld van de magneet',2:'2 · veld rond de stroomdraad',3:'3 · beide velden samen',4:'4 · resulterend veld en kracht'};
 return D.svg('0 0 640 410',`Doorsnede: ${nTop?'N boven, Z onder':'Z boven, N onder'}, stroom ${on?(out?'naar je toe':'van je af'):'uit'}. ${titles[mode]}`,s)};

/* ---------- 3. Linkerhand (eigen afbeelding + aanduidingen) ---------- */
D.handSvg=()=>{let s=`<image href="assets/elektrodynamica/linkerhand.jpg" x="0" y="0" width="1108" height="648" preserveAspectRatio="xMidYMid slice"/>`;
 const marks=[[505,300],[560,280],[615,300],[530,345],[590,345],[480,250],[650,250],[420,190],[740,190],[400,420],[760,430],[455,120],[380,330]];
 marks.forEach(([x,y],i)=>{const r=i<5?15:12,op=i<5?.95:.7;s+=`<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${r}" fill="#0c1813" fill-opacity=".55" stroke="${C.fl}" stroke-width="2.5"/><path d="M${x-r*.5} ${y-r*.5}L${x+r*.5} ${y+r*.5}M${x+r*.5} ${y-r*.5}L${x-r*.5} ${y+r*.5}" stroke="${C.fl}" stroke-width="2.5" stroke-linecap="round"/></g>`});
 s+=D.arrow(718,400,718,100,C.cur,8,24)+D.sym(748,130,'I',C.cur,40);
 s+=D.arrow(268,292,72,292,C.F,8,24)+D.sym(100,270,'F',C.F,40);
 s+=D.sym(200,470,'B',C.fl,36)+D.txt(200,498,'veld de handpalm in',C.fl,20,'middle',700);
 s+=`<rect x="796" y="210" width="300" height="196" rx="16" fill="#0f1d17" fill-opacity=".9" stroke="#3c5c48" stroke-width="2"/>`+D.txt(820,248,'LINKERHAND','#9fc79a',19,'start',800,'letter-spacing="2"')+D.txt(820,290,'handpalm: veld B erin',C.fl,20,'start',700)+D.txt(820,330,'vingers: stroomzin I',C.cur,20,'start',700)+D.txt(820,370,'duim: kracht F',C.F,20,'start',700);
 return `<svg class="ed-dark-svg ed-hand-svg" viewBox="0 0 1108 648" role="img" aria-label="Linkerhand met de handpalm naar je toe: veldlijnen gaan de handpalm in, de vingers wijzen omhoog in de stroomzin, de duim wijst naar links in de krachtzin.">${s}</svg>`};

/* ---------- 3b. Trainer: situatie in doorsnede ---------- */
D.dirVec={down:[0,1],up:[0,-1],left:[-1,0],right:[1,0]};
D.forceDir=(b,out)=>{const v=D.dirVec[b],Bx=v[0],By=-v[1],Iz=out?1:-1;const Fx=-Iz*By,Fy=Iz*Bx;const sx=Fx,sy=-Fy;return sx>0?'right':sx<0?'left':sy>0?'down':'up'};
D.trainSvg=(q,sol)=>{const cx=180,cy=135;let s='';const v=D.dirVec[q.b];const rot={down:0,up:180,left:90,right:-90}[q.b];
 /* polen: N aan de kant waar het veld vandaan komt */
 const nPos=[cx-v[0]*112,cy-v[1]*112],zPos=[cx+v[0]*112,cy+v[1]*112];const vert=v[0]===0;
 const pole=(p,isN)=>vert?D.pole(p[0]-90,p[1]-17,180,34,isN,1,20):D.pole(p[0]-17,p[1]-80,34,160,isN,1,20);
 s+=pole(nPos,true)+pole(zPos,false);
 if(sol){s+=D.streamPaths(D.streams(vert?82:70,vert?92:92,40,q.out?-1:1,vert?20:18),cx,cy,rot,C.fl,1.8,.9,true)}else{for(let o=-80;o<=80;o+=32){if(vert){s+=`<path d="M${cx+o} ${cy-92}L${cx+o} ${cy+92}" stroke="${C.fl}" stroke-width="2" fill="none"/>`+D.head(cx+o,cy+v[1]*30,v[1]>0?Math.PI/2:-Math.PI/2,C.fl,9)}else{s+=`<path d="M${cx-92} ${cy+o*.8}L${cx+92} ${cy+o*.8}" stroke="${C.fl}" stroke-width="2" fill="none"/>`+D.head(cx+v[0]*30,cy+o*.8,v[0]>0?0:Math.PI,C.fl,9)}}}
 s+=D.wire(cx,cy,17,q.out?'out':'in');
 if(sol){const f=D.dirVec[D.forceDir(q.b,q.out)];s+=D.arrow(cx+f[0]*22,cy+f[1]*22,cx+f[0]*92,cy+f[1]*92,C.F,6,16)+D.sym(cx+f[0]*92+(f[0]===0?20:0),cy+f[1]*92+(f[1]===0?-12:f[1]>0?6:10),'F',C.F,22)}
 return D.svg('0 0 360 270',`Situatie: veld ${({down:'naar beneden',up:'naar boven',left:'naar links',right:'naar rechts'})[q.b]}, stroom ${q.out?'naar je toe':'van je af'}`,s,'ed-train-svg')};

/* ---------- 4. F = B · I · l (3D) ---------- */
D.forceSvg=(B,I,l,t)=>{const pr=D.proj(380,215,.6,.32),{P,pt,box}=pr;let s='';const Lp=l*800,F=B*I*l;const op=.45+.55*Math.min(1,B/1);
 s+=box(-95,95,-102,-70,-Lp/2,Lp/2,COL.Z[0],COL.Z[1],COL.Z[2],op);
 const nb=Math.max(1,Math.round(B*7));const xs=[];for(let i=0;i<nb;i++)xs.push(nb===1?0:-78+156*i/(nb-1));const zs=[];const nz=Math.max(1,Math.round(Lp/45));for(let j=0;j<nz;j++)zs.push(nz===1?0:-Lp/2+18+(Lp-36)*j/(nz-1));
 const fline=(x,z)=>{const a=P(x,68,z),b=P(x,-68,z);return `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}" stroke="${C.fl}" stroke-width="1.8" stroke-opacity=".85" fill="none"/>`+D.head((a[0]+b[0])/2,(a[1]+b[1])/2+8,Math.PI/2,C.fl,8)};
 xs.forEach(x=>zs.filter(z=>z<0).forEach(z=>s+=fline(x,z)));
 /* geleider: van voor (z+) naar achter (z-), stroom van je af */
 const a=P(0,0,200),b=P(0,0,-200),ia=P(0,0,Lp/2),ib=P(0,0,-Lp/2);
 s+=`<path d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}" stroke="#7a421d" stroke-width="13" stroke-linecap="round"/><path d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}" stroke="${C.cu}" stroke-width="9" stroke-linecap="round"/>`;
 if(I>0)s+=`<path d="M${r1(ia[0])} ${r1(ia[1])}L${r1(ib[0])} ${r1(ib[1])}" stroke="${C.cur}" stroke-width="15" stroke-opacity=".35" stroke-linecap="round"/>`;
 s+=`<path d="M${r1(a[0])} ${r1(a[1]-2.5)}L${r1(b[0])} ${r1(b[1]-2.5)}" stroke="#f3b47e" stroke-width="2" stroke-linecap="round"/>`;
 if(I>0){const n=9,sp=400/n,off=((t||0)*(14+I*14))%sp;for(let i=0;i<n;i++){const z=200-off-i*sp;if(z<-195||z>195)continue;const p=P(0,0,z),q=P(0,0,z-14);const ang=Math.atan2(q[1]-p[1],q[0]-p[0]);s+=D.head(q[0],q[1],ang,'#fff1d6',6+I*.9)}}
 xs.forEach(x=>zs.filter(z=>z>=0).forEach(z=>s+=fline(x,z)));
 s+=box(-95,95,70,102,-Lp/2,Lp/2,COL.N[0],COL.N[1],COL.N[2],op);
 const nf=P(0,86,Lp/2),zf=P(0,-86,Lp/2);s+=D.txt(nf[0],nf[1]+8,'N','#fff',22,'middle',800)+D.txt(zf[0],zf[1]+8,'Z','#fff',22,'middle',800);
 /* maat l */
 const d0=P(112,-70,Lp/2),d1=P(112,-70,-Lp/2);s+=`<path d="M${r1(d0[0])} ${r1(d0[1])}L${r1(d1[0])} ${r1(d1[1])}" stroke="#eaf3ec" stroke-width="1.6"/>`+D.head(d0[0],d0[1],Math.atan2(d0[1]-d1[1],d0[0]-d1[0]),'#eaf3ec',8)+D.head(d1[0],d1[1],Math.atan2(d1[1]-d0[1],d1[0]-d0[0]),'#eaf3ec',8)+D.sym((d0[0]+d1[0])/2+18,(d0[1]+d1[1])/2+16,'l','#eaf3ec',22);
 const fi=P(0,0,175);s+=D.sym(fi[0]-24,fi[1]+4,'I',C.cur,22);const bl=P(-140,0,0);s+=D.sym(bl[0],bl[1],'B',C.fl,22);
 if(F>0){const m=P(0,0,0),Lf=18+F/1.5*230;s+=D.arrow(m[0]-10,m[1],m[0]-10-Lf,m[1],C.F,7,18)+D.sym(m[0]-10-Lf-6,m[1]-14,'F',C.F,24)}
 s+=D.txt(18,26,'KRACHT OP HET STUK GELEIDER IN HET VELD','#9fc79a',12,'start',800,'letter-spacing="1.5"');
 return D.svg('0 0 720 400',`Geleider in een magnetisch veld: B ${B} T, I ${I} A, lengte in het veld ${l} m, kracht ${F.toFixed(3)} N.`,s)};
})();
