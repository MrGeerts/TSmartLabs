/* TSmartLabs M14 · eigen tekeningen en simulaties · deel B (winding, collector, universele motor, onderdelen, toepassingen) */
'use strict';
(()=>{
const D=window.EDD,C=D.C,r1=D.r1,COL=D.COL;
const rad=d=>d*Math.PI/180;
/* tegenwijzerzin-boog met pijlpunt (scherm) */
const arcArrow=(cx,cy,r,a0,a1,col,w=4)=>{const ccw=a1>a0;const p=a=>[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))];const s=p(a0),e=p(a1);const large=Math.abs(a1-a0)>180?1:0;const sweep=ccw?0:1;const tang=ccw?rad(a1)+Math.PI/2:rad(a1)-Math.PI/2;const ang=Math.atan2(-Math.sin(tang),Math.cos(tang));return `<path d="M${r1(s[0])} ${r1(s[1])}A${r} ${r} 0 ${large} ${sweep} ${r1(e[0])} ${r1(e[1])}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`+D.head(e[0]+Math.cos(ang)*6,e[1]+Math.sin(ang)*6,ang,col,12)};
D.arcArrow=arcArrow;

/* ---------- 5. Winding in 3D + vooraanzicht + koppelgrafiek ---------- */
D.loopState=(phi,on,comm)=>{const c=Math.cos(rad(phi));const interrupt=on&&comm&&Math.abs(c)<.06;const flowing=on&&!interrupt;const aOut=comm?c>0:true;const torque=flowing?c*(aOut?1:-1):0;return{c,interrupt,flowing,aOut,torque}};
D.loopSvg=(phi,on,comm,t)=>{const st=D.loopState(phi,on,comm),pr=D.proj(236,200,.30,.40),{P,pt,box,line}=pr;let s='';
 s+=box(-180,-125,-88,88,-95,95,...COL.N)+box(125,180,-88,88,-95,95,...COL.Z);
 const nf=P(-152,0,95),zf=P(152,0,95);s+=D.txt(nf[0],nf[1]+9,'N','#fff',26,'middle',800)+D.txt(zf[0],zf[1]+9,'Z','#fff',26,'middle',800);
 for(const z of[-70,0,70])for(const y of[-60,-20,20,60]){const a=P(-125,y,z),b=P(125,y,z),op=z<0?.35:z===0?.5:.7;s+=`<path d="M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}" stroke="${C.fl}" stroke-width="1.6" stroke-opacity="${op}" fill="none"/>`;const h=P(108,y,z);s+=`<g opacity="${op}">${D.head(h[0],h[1],0,C.fl,8)}</g>`}
 const R=72,zL=78,c=Math.cos(rad(phi)),sn=Math.sin(rad(phi));const A=[R*c,R*sn],B=[-R*c,-R*sn];
 const cuLine=(a,b,w=7)=>{const p=P(...a),q=P(...b);return `<path d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}" stroke="#77401b" stroke-width="${w+3}" stroke-linecap="round"/><path d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}" stroke="${C.cu}" stroke-width="${w}" stroke-linecap="round"/>`};
 s+=line([0,0,-130],[0,0,96],'#9aa6a1',5);
 s+=pr.poly([[A[0],A[1],-zL],[A[0],A[1],zL],[B[0],B[1],zL],[B[0],B[1],-zL]],'#c97a3f',.16);s+=cuLine([A[0],A[1],-zL],[B[0],B[1],-zL]);
 const side=(S,out,lbl)=>{let g=cuLine([S[0],S[1],-zL],[S[0],S[1],zL]);if(st.flowing){const sp=44,off=((t||0)*70)%sp;for(let i=0;i<5;i++){let z=-zL+10+((out?off:sp-off)+i*sp)%(2*zL-20);const p=P(S[0],S[1],z),q=P(S[0],S[1],z+(out?10:-10));g+=D.head(q[0],q[1],Math.atan2(q[1]-p[1],q[0]-p[0]),'#fff1d6',8)}}const lp=P(S[0],S[1],zL);g+=D.txt(lp[0]-14,lp[1]+22,lbl,'#fff',15,'middle',800);return g};
 s+=side(A,st.aOut,'A')+side(B,!st.aOut,'B');
 s+=cuLine([A[0],A[1],zL],[14*c,14*sn,100],4)+cuLine([B[0],B[1],zL],[-14*c,-14*sn,100],4);
 /* collector: vooraanzicht schijven op elkaar */
 for(const z of[96,104,112,120,126]){const p=P(0,0,z);s+=`<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="15" fill="${z===126?'#2a1a10':'#7a421d'}" stroke="none"/>`}
 const fc=P(0,0,126);const half=(a0,a1,col)=>{let d='';for(let a=a0;a<=a1+.01;a+=10){d+=(d?'L':'M')+r1(fc[0]+15*Math.cos(rad(a)))+' '+r1(fc[1]-15*Math.sin(rad(a)))}d+='L'+r1(fc[0]+4*Math.cos(rad((a0+a1)/2)))+' '+r1(fc[1]-4*Math.sin(rad((a0+a1)/2)))+'Z';return `<path d="${d}" fill="${col}" stroke="none"/>`};
 if(comm){s+=half(phi-80,phi+80,'#efb07a')+half(phi+100,phi+260,'#b8723c')}else{s+=`<circle cx="${r1(fc[0])}" cy="${r1(fc[1])}" r="15" fill="#efb07a" stroke="none"/><circle cx="${r1(fc[0])}" cy="${r1(fc[1])}" r="8" fill="#b8723c" stroke="none"/>`}
 s+=box(-46,-17,-7,7,104,118,'#3f4442','#5a605d','#2a2e2c')+box(17,46,-7,7,104,118,'#3f4442','#5a605d','#2a2e2c');
 const bl=P(-32,10,111),br=P(32,10,111);s+=D.txt(bl[0],bl[1]-4,'+','#ff8a75',18,'middle',900)+D.txt(br[0],br[1]-4,'−','#8cb8ff',18,'middle',900);
 if(st.flowing){for(const[S,out]of[[A,st.aOut],[B,!st.aOut]]){const p=P(S[0],S[1],0),q=P(S[0],S[1]+(out?50:-50),0);s+=D.arrow(p[0],p[1],q[0],q[1],C.F,5,14)}}
 if(Math.abs(st.torque)>.05){const m=P(0,0,150);s+=st.torque>0?arcArrow(m[0],m[1],30,-30,200,C.cur,4):arcArrow(m[0],m[1],30,210,-20,C.cur,4)}
 /* vooraanzicht */
 const ix=628,iy=112,ir=54;s+=`<rect x="478" y="20" width="290" height="190" rx="12" fill="#0f1d17" fill-opacity=".85" stroke="#3c5c48"/>`+D.txt(492,40,'VOORAANZICHT','#9fc79a',11,'start',800,'letter-spacing="1.4"');
 s+=D.pole(500,62,22,104,true,1,14)+D.pole(734,62,22,104,false,1,14);
 for(const y of[80,112,144])s+=`<path d="M526 ${y}L730 ${y}" stroke="${C.fl}" stroke-width="1.4" stroke-opacity=".45"/>`+`<g opacity=".5">${D.head(712,y,0,C.fl,7)}</g>`;
 s+=`<circle cx="${ix}" cy="${iy}" r="${ir}" fill="none" stroke="#9fc79a" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="4 5"/>`;
 const IA=[ix+ir*c,iy-ir*sn],IB=[ix-ir*c,iy+ir*sn];s+=`<path d="M${r1(IA[0])} ${r1(IA[1])}L${r1(IB[0])} ${r1(IB[1])}" stroke="${C.cu}" stroke-width="3"/>`;
 for(const[p,out,l]of[[IA,st.aOut,'A'],[IB,!st.aOut,'B']]){if(st.flowing)s+=D.arrow(p[0]+15,p[1],p[0]+15,p[1]+(out?-34:34),C.F,3.5,10);s+=D.wire(p[0],p[1],11,st.flowing?(out?'out':'in'):'none')+D.txt(p[0]-17,p[1]-12,l,'#fff',12,'middle',800)}
 s+=`<circle cx="${ix}" cy="${iy}" r="3" fill="#cfd8d4"/>`;
 /* koppelgrafiek */
 const gx0=500,gx1=752,gy=320,amp=46;s+=`<rect x="478" y="222" width="290" height="160" rx="12" fill="#0f1d17" fill-opacity=".85" stroke="#3c5c48"/>`+D.txt(492,242,'KOPPEL TIJDENS ÉÉN OMWENTELING','#9fc79a',11,'start',800,'letter-spacing="1.2"');
 s+=`<path d="M${gx0} ${gy}H${gx1}M${gx0} ${gy-amp-6}V${gy+amp+4}" stroke="#5f7d69" stroke-width="1.2"/>`;[0,90,180,270,360].forEach(a=>{const x=gx0+(gx1-gx0)*a/360;s+=`<path d="M${r1(x)} ${gy-3}V${gy+3}" stroke="#5f7d69"/>`+D.txt(x,gy+amp+18,a+'°','#9fc79a',10)});
 s+=D.txt(gx0+4,gy-amp+2,'linksom','#c9dcc6',10,'start',600)+D.txt(gx0+4,gy+amp-2,'rechtsom','#c9dcc6',10,'start',600);
 let d='';for(let a=0;a<=360;a+=4){const cc=Math.cos(rad(a));let v=comm?(Math.abs(cc)<.06?0:Math.abs(cc)):cc;if(!on)v=0;d+=(d?'L':'M')+r1(gx0+(gx1-gx0)*a/360)+' '+r1(gy-v*amp)}s+=`<path d="${d}" stroke="${C.cur}" stroke-width="2.4" fill="none"/>`;
 const mx=gx0+(gx1-gx0)*(((phi%360)+360)%360)/360;s+=`<path d="M${r1(mx)} ${gy-amp-4}V${gy+amp}" stroke="#ffffff" stroke-opacity=".35" stroke-dasharray="3 3"/><circle cx="${r1(mx)}" cy="${r1(gy-st.torque*amp)}" r="6" fill="#fff" stroke="${C.cur}" stroke-width="3"/>`;
 return D.svg('0 0 780 400',`Winding tussen N en Z op ${Math.round(phi)} graden. Stroom ${on?'aan':'uit'}, collector ${comm?'aan':'uit'}.`,s)};

/* ---------- 6. Collector in vooraanzicht ---------- */
D.commState=(phi,on)=>{const c=Math.cos(rad(phi)),g=Math.sin(rad(9));let conn=c<-g?'A+':c>g?'B+':'gap';if(!on)conn='off';return{c,conn,aOut:conn==='B+',flowing:conn==='A+'||conn==='B+'}};
D.commSvg=(phi,on,t)=>{const st=D.commState(phi,on),cx=320,cy=180,R=118;let s='';
 s+=D.pole(26,60,80,240,true,1,30)+D.pole(534,60,80,240,false,1,30);
 for(const y of[88,124,160,196,232,268])s+=`<path d="M112 ${y}L528 ${y}" stroke="${C.fl}" stroke-width="1.5" stroke-opacity=".35"/>`+`<g opacity=".45">${D.head(505,y,0,C.fl,8)}</g>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#9fc79a" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="5 6"/>`;
 const c=Math.cos(rad(phi)),sn=Math.sin(rad(phi));const A=[cx+R*c,cy-R*sn],B=[cx-R*c,cy+R*sn];
 const ri=30,ro=50,gap=9;const ring=(a0,a1,fill)=>{const p=(r,a)=>r1(cx+r*Math.cos(rad(a)))+' '+r1(cy-r*Math.sin(rad(a)));return `<path d="M${p(ro,a0)}A${ro} ${ro} 0 0 0 ${p(ro,a1)}L${p(ri,a1)}A${ri} ${ri} 0 0 1 ${p(ri,a0)}Z" fill="${fill}" stroke="#2a1a10" stroke-width="1.5"/>`};
 const aLive=st.conn==='A+'||st.conn==='B+';
 /* verbindingen lamel → zijde */
 const lead=(S,ang,live)=>`<path d="M${r1(cx+ro*Math.cos(rad(ang)))} ${r1(cy-ro*Math.sin(rad(ang)))}L${r1(S[0])} ${r1(S[1])}" stroke="${live?C.cur:'#a8743f'}" stroke-width="${live?4:3}" stroke-dasharray="${live?'none':'6 4'}"/>`;
 s+=lead(A,phi,aLive)+lead(B,phi+180,aLive);
 s+=ring(phi-90+gap,phi+90-gap,'#efb07a')+ring(phi+90+gap,phi+270-gap,'#b8723c');
 s+=D.txt(cx+40*Math.cos(rad(phi)),cy-40*Math.sin(rad(phi))+5,'1','#2a1a10',13,'middle',900)+D.txt(cx-40*Math.cos(rad(phi)),cy+40*Math.sin(rad(phi))+5,'2','#fff',13,'middle',900);
 s+=`<circle cx="${cx}" cy="${cy}" r="12" fill="url(#edgFe)" stroke="none"/>`;
 /* borstels + kring */
 const live=st.flowing;s+=`<rect x="${cx-ro-38}" y="${cy-12}" width="38" height="24" rx="3" fill="url(#edgC)" stroke="${live?C.cur:'#5a605d'}" stroke-width="1.5"/><rect x="${cx+ro}" y="${cy-12}" width="38" height="24" rx="3" fill="url(#edgC)" stroke="${live?C.cur:'#5a605d'}" stroke-width="1.5"/>`;
 const wc=live?C.cur:'#a8743f';s+=`<path d="M${cx-ro-38} ${cy}H${cx-150}V350H${cx-22}M${cx+22} 350H${cx+150}V${cy}H${cx+ro+38}" stroke="${wc}" stroke-width="3" fill="none"/>`;
 if(live)s+=`<path d="M${cx-22} 350H${cx-150}V${cy}H${cx-ro-38}" stroke="#fff1d6" stroke-width="2" stroke-dasharray="6 12" stroke-dashoffset="${r1(((t||0)*50)%18)}" fill="none"/><path d="M${cx+ro+38} ${cy}H${cx+150}V350H${cx+22}" stroke="#fff1d6" stroke-width="2" stroke-dasharray="6 12" stroke-dashoffset="${r1(((t||0)*50)%18)}" fill="none"/>`;
 s+=`<path d="M${cx-22} 334V366M${cx-8} 341V359" stroke="#eaf3ec" stroke-width="4"/><path d="M${cx-8} 350H${cx+22}" stroke="${wc}" stroke-width="3"/>`+D.txt(cx-40,340,'+','#ff8a75',18,'middle',900)+D.txt(cx+8,340,'−','#8cb8ff',18,'middle',900);
 s+=D.txt(cx-ro-50,cy+6,'+','#ff8a75',20,'middle',900)+D.txt(cx+ro+50,cy+6,'−','#8cb8ff',20,'middle',900)+D.txt(cx-ro-19,cy+28,'borstel','#9fc79a',10)+D.txt(cx+ro+19,cy+28,'borstel','#9fc79a',10);
 for(const[S,out,l]of[[A,st.aOut,'A'],[B,!st.aOut,'B']]){if(st.flowing)s+=D.arrow(S[0]+28,S[1],S[0]+28,S[1]+(out?-56:56),C.F,5,14)+D.sym(S[0]+46,S[1]+(out?-38:46),'F',C.F,18);s+=D.wire(S[0],S[1],19,st.flowing?(out?'out':'in'):'none')+D.txt(S[0]-28,S[1]-20,l,'#fff',16,'middle',800)}
 if(st.flowing)s+=arcArrow(cx,cy,R+30,phi+30,phi+75,C.cur,4);
 if(st.conn==='gap')s+=`<rect x="${cx-120}" y="16" width="240" height="30" rx="8" fill="#0f1d17" stroke="#ffb347"/>`+D.txt(cx,36,'Borstels op de spleet: geen stroom','#ffd6a3',13);
 return D.svg('0 0 640 390',`Collector bij ${Math.round(phi)} graden: ${st.conn==='gap'?'borstels op de isolatiespleet':st.conn==='off'?'stroom uit':'stroom loopt door de winding'}`,s)};

/* ---------- 7. Universele motor ---------- */
D.uniSvg=st=>{const{ac,t,rot,swapA}=st;const i=ac?Math.sin(2*Math.PI*.3*t):1,ir=i*(swapA?-1:1),cx=230,cy=205;let s='';
 const mag=Math.abs(i),leftN=i>=0;
 /* stator */
 s+=`<circle cx="${cx}" cy="${cy}" r="170" fill="url(#edgFeD)" stroke="none"/><circle cx="${cx}" cy="${cy}" r="146" fill="#10201a" stroke="none"/>`;
 const poleShape=sgn=>{const x0=cx+sgn*146,x1=cx+sgn*100,xs=cx+sgn*92;return `<path d="M${x0} ${cy-38}L${x1} ${cy-38}Q${xs} ${cy-70} ${cx+sgn*58} ${cy-76}A92 92 0 0 ${sgn>0?1:0} ${cx+sgn*58} ${cy+76}Q${xs} ${cy+70} ${x1} ${cy+38}L${x0} ${cy+38}Z" fill="url(#edgFe)" stroke="none"/>`};
 s+=poleShape(-1)+poleShape(1);
 for(const sg of[-1,1])for(let k=0;k<4;k++){const x=cx+sg*(108+k*9);s+=`<rect x="${x-4}" y="${cy-62}" width="8" height="20" rx="3" fill="url(#edgCuH)"/><rect x="${x-4}" y="${cy+42}" width="8" height="20" rx="3" fill="url(#edgCuH)"/>`}
 const pl=(sg,isN)=>`<g opacity="${.3+.7*mag}"><circle cx="${cx+sg*124}" cy="${cy}" r="16" fill="${isN?C.N:C.Z}" stroke="none"/>${D.txt(cx+sg*124,cy+6,isN?'N':'Z','#fff',16,'middle',800)}</g>`;
 s+=pl(-1,leftN)+pl(1,!leftN);
 /* veldlijnen */
 if(mag>.05)for(const y of[-48,-16,16,48]){s+=`<path d="M${cx-86} ${cy+y}L${cx+86} ${cy+y}" stroke="${C.fl}" stroke-width="1.6" stroke-opacity="${r1(.15+.6*mag)}"/>`;s+=`<g opacity="${r1(.2+.7*mag)}">${D.head(cx+(leftN?70:-70),cy+y,leftN?0:Math.PI,C.fl,8)}</g>`}
 /* rotor */
 s+=`<circle cx="${cx}" cy="${cy}" r="84" fill="url(#edgFe)" stroke="none" fill-opacity=".92"/>`;
 for(let k=0;k<12;k++){const a=rot+k*30,ca=Math.cos(rad(a)),sa=Math.sin(rad(a));const x=cx+70*ca,y=cy-70*sa;let mode='none';if(Math.abs(ca)>.3&&Math.abs(ir)>.06){mode=(ca<0)===(ir>0)?'in':'out'}s+=`<circle cx="${r1(cx+84*ca)}" cy="${r1(cy-84*sa)}" r="7" fill="#10201a"/>`+D.wire(x,y,9,mode);
  if(mode!=='none'&&Math.abs(ca)>.6){const Iz=mode==='out'?1:-1,Fup=Iz*i;const L=10+26*Math.abs(Fup)*Math.abs(i>0?1:1);s+=D.arrow(x+(ca>0?14:-14),y,x+(ca>0?14:-14),y-Math.sign(Fup)*L,C.F,3.5,9)}}
 s+=`<circle cx="${cx}" cy="${cy}" r="14" fill="#5d6763"/><circle cx="${cx}" cy="${cy}" r="6" fill="#c3ccc9"/>`;
 const T=i*ir;if(Math.abs(T)>.02)s+=T>0?arcArrow(cx,cy,190,20,70,C.cur,5):arcArrow(cx,cy,190,70,20,C.cur,5);
 /* grafiek */
 const gx0=470,gx1=760,per=1/.3,win=2*per;const gx=tt=>gx0+(gx1-gx0)*((tt%win)/win);
 const panel=(y0,h,title)=>`<rect x="452" y="${y0}" width="322" height="${h}" rx="12" fill="#0f1d17" fill-opacity=".85" stroke="#3c5c48"/>`+D.txt(466,y0+20,title,'#9fc79a',11,'start',800,'letter-spacing="1.2"');
 s+=panel(18,176,'STROOM I EN VELD B')+panel(206,176,'KOPPEL T ∼ B · I');
 const y1=112,a1=52,y2=300,a2=70,sw=swapA?-1:1;s+=`<path d="M${gx0} ${y1}H${gx1}M${gx0} ${y2}H${gx1}" stroke="#5f7d69"/>`;
 let dI='',dB='',dT='';for(let k=0;k<=120;k++){const tt=win*k/120,iv=ac?Math.sin(2*Math.PI*.3*tt):1,x=r1(gx0+(gx1-gx0)*k/120);dI+=(k?'L':'M')+x+' '+r1(y1-iv*a1);dB+=(k?'L':'M')+x+' '+r1(y1-iv*a1*.72);dT+=(k?'L':'M')+x+' '+r1(y2-iv*iv*sw*a2*.8)}
 s+=`<path d="${dB}" stroke="${C.fl}" stroke-width="2.2" fill="none"/><path d="${dI}" stroke="${C.cur}" stroke-width="2.4" fill="none"/><path d="${dT}" stroke="${C.F}" stroke-width="2.4" fill="none"/>`;
 const mx=gx(t);s+=`<path d="M${r1(mx)} 46V186M${r1(mx)} 236V364" stroke="#fff" stroke-opacity=".4" stroke-dasharray="3 3"/><circle cx="${r1(mx)}" cy="${r1(y1-i*a1)}" r="5" fill="${C.cur}"/><circle cx="${r1(mx)}" cy="${r1(y2-i*i*sw*a2*.8)}" r="5" fill="${C.F}"/>`;
 s+=D.txt(gx1,40,'I','#ffd6a3',12,'end',800)+D.txt(gx1-16,40,'B',C.fl,12,'end',800)+D.txt(466,y1+70,ac?'wisselstroom: I en B keren samen om':'gelijkstroom: I en B constant','#c9dcc6',11,'start',600)+D.txt(466,y2+70,swapA?'T blijft negatief: andere draaizin, maar constant':'T blijft positief: altijd dezelfde draaizin','#c9dcc6',11,'start',600);
 return D.svg('0 0 790 400',`Universele seriemotor op ${ac?'wisselstroom':'gelijkstroom'}`,s)};

/* ---------- 8. Onderdelen: explosietekening ---------- */
const cyl=(x0,x1,cy,ry,rx,body,face,stroke='none')=>`<path d="M${x0} ${cy-ry}L${x1} ${cy-ry}L${x1} ${cy+ry}L${x0} ${cy+ry}A${rx} ${ry} 0 0 1 ${x0} ${cy-ry}Z" fill="${body}" stroke="${stroke}"/><ellipse cx="${x1}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${face}" stroke="${stroke}"/>`;
D.motorParts=['Stator met veldspoelen','Rotor (anker)','Collector','Koolborstels','Gelamelleerde kern','As en lagers','Ventilator','Lagerschilden'];
D.motorSvg=active=>{const cy=225;let s='';const g=(i,inner)=>`<g class="ed-part${active===i?' is-active':''}" data-part="${i}" tabindex="0" role="button" aria-label="${D.motorParts[i]}">${inner}</g>`;
 /* as */
 s+=g(5,`<path d="M300 ${cy-6}H800V${cy+6}H300Z" fill="url(#edgFe)"/><ellipse cx="800" cy="${cy}" rx="3" ry="6" fill="#dfe5e3"/>`+cyl(318,338,cy,17,5,'url(#edgFe)','#9aa5a1')+`<ellipse cx="338" cy="${cy}" rx="2" ry="8" fill="#3d4542"/>`+cyl(752,772,cy,17,5,'url(#edgFe)','#9aa5a1')+`<ellipse cx="772" cy="${cy}" rx="2" ry="8" fill="#3d4542"/>`);
 /* lagerschilden */
 s+=g(7,cyl(30,52,cy,104,24,'url(#edgFeD)','#56605c')+`<ellipse cx="52" cy="${cy}" rx="6" ry="24" fill="#2b3230"/>`+cyl(838,860,cy,104,24,'url(#edgFeD)','#56605c')+`<ellipse cx="860" cy="${cy}" rx="6" ry="24" fill="#2b3230"/>`);
 /* stator: gelamelleerd pakket */
 let lam='';for(let x=96;x<=252;x+=6)lam+=`<path d="M${x} ${cy-120}V${cy+120}" stroke="#ffffff" stroke-opacity=".12"/>`;
 const face=`<g transform="translate(258 ${cy}) scale(.26 1)"><circle r="120" fill="#7f8a86"/><circle r="96" fill="#14241d"/><path d="M-38 -96H38V-80Q50 -66 60 -60A66 66 0 0 1 -60 -60Q-50 -66 -38 -80Z" fill="#a9b3af"/><path d="M-38 96H38V80Q50 66 60 60A66 66 0 0 0 -60 60Q-50 66 -38 80Z" fill="#a9b3af"/></g>`;
 s+=g(4,cyl(90,258,cy,120,30,'url(#edgFe)','#7f8a86')+lam+face);
 /* veldspoelen: spoelkoppen op het eindvlak */
 s+=g(0,`<path d="M250 ${cy-104}Q282 ${cy-104} 282 ${cy-80}Q282 ${cy-58} 250 ${cy-58}Z" fill="url(#edgCuH)" stroke="#77401b"/><path d="M250 ${cy+58}Q282 ${cy+58} 282 ${cy+80}Q282 ${cy+104} 250 ${cy+104}Z" fill="url(#edgCuH)" stroke="#77401b"/>`+[0,1,2,3].map(k=>`<path d="M${254+k*6} ${cy-100+k*2}V${cy-62-k*2}M${254+k*6} ${cy+62+k*2}V${cy+100-k*2}" stroke="#77401b" stroke-opacity=".6"/>`).join(''));
 /* ventilator */
 let blades='';for(let a=0;a<360;a+=30){blades+=`<path d="M0 0L${r1(60*Math.cos(rad(a)))} ${r1(60*Math.sin(rad(a)))}" stroke="#2b3230" stroke-width="7"/>`}
 s+=g(6,cyl(364,378,cy,62,14,'#4d5753','#6f7a76')+`<g transform="translate(378 ${cy}) scale(.22 1)">${blades}<circle r="16" fill="#2b3230"/></g>`);
 /* rotor */
 let rl='';for(let x=416;x<=590;x+=5)rl+=`<path d="M${x} ${cy-72}V${cy+72}" stroke="#ffffff" stroke-opacity=".10"/>`;
 let slots='';for(let a=-70;a<=70;a+=20){const y=cy+72*Math.sin(rad(a));slots+=`<path d="M412 ${r1(y)}H592" stroke="#77401b" stroke-width="${r1(5*Math.cos(rad(a)))}"/><path d="M412 ${r1(y)}H592" stroke="#e6a06a" stroke-width="${r1(2*Math.cos(rad(a)))}"/>`}
 let teeth='';for(let a=0;a<360;a+=20)teeth+=`<path d="M${r1(50*Math.cos(rad(a)))} ${r1(50*Math.sin(rad(a)))}L${r1(70*Math.cos(rad(a)))} ${r1(70*Math.sin(rad(a)))}" stroke="#c97a3f" stroke-width="7"/>`;
 s+=g(1,cyl(410,592,cy,72,18,'url(#edgFe)','#8d9894')+rl+slots+`<g transform="translate(592 ${cy}) scale(.25 1)">${teeth}<circle r="20" fill="#5d6763"/></g><path d="M594 ${cy-66}Q616 ${cy-60} 616 ${cy}Q616 ${cy+60} 594 ${cy+66}" stroke="url(#edgCuH)" stroke-width="10" fill="none"/>`);
 /* collector */
 let seg='';for(let a=-75;a<=75;a+=15){const y=cy+34*Math.sin(rad(a));seg+=`<path d="M640 ${r1(y)}H690" stroke="#3a2112" stroke-width="1.6"/>`}
 s+=g(2,cyl(640,690,cy,34,9,'url(#edgCuH)','#d89056')+seg+`<ellipse cx="690" cy="${cy}" rx="3" ry="10" fill="#5d6763"/>`);
 /* koolborstels (uit elkaar getrokken) */
 const brush=(y,up)=>{const sgn=up?-1:1;return `<rect x="648" y="${y}" width="34" height="34" rx="3" fill="url(#edgC)"/><rect x="644" y="${up?y-38:y+34}" width="42" height="38" rx="4" fill="#9aa5a1" stroke="#5d6763"/><path d="M665 ${up?y-30:y+64}${[0,1,2,3,4].map(k=>`l${k%2?8:-8} ${sgn*-5}`).join('')}" stroke="#2b3230" stroke-width="2" fill="none"/>`};
 s+=g(3,brush(cy-110,true)+brush(cy+76,false)+`<path d="M665 ${cy-74}V${cy-40}M665 ${cy+76}V${cy+40}" stroke="#ffb347" stroke-opacity=".5" stroke-dasharray="3 4"/>`);
 /* labels */
 const lab=(i,x,y,lx,ly)=>{const on=active===i;return `<path d="M${x} ${y}L${lx} ${ly}" stroke="${on?'#ffb347':'#6f8f7a'}" stroke-width="1.4"/><g class="ed-part-label" data-part="${i}"><circle cx="${lx}" cy="${ly}" r="13" fill="${on?'#ffb347':'#0f1d17'}" stroke="${on?'#ffb347':'#6f8f7a'}" stroke-width="2"/>${D.txt(lx,ly+5,i+1,on?'#1a1408':'#d9eadc',13,'middle',900)}</g>`};
 s+=lab(0,268,cy-90,300,40)+lab(4,170,cy-110,170,40)+lab(7,40,cy-95,40,40)+lab(6,372,cy-55,372,400)+lab(1,500,cy-70,500,40)+lab(2,665,cy+30,610,400)+lab(3,690,cy-120,740,40)+lab(5,780,cy,800,400);
 return D.svg('0 0 900 430','Explosietekening van een universele motor. Klik op een onderdeel.',s,'ed-motor-svg')};

/* ---------- 9. Meer windingen ---------- */
D.multiTorque=(phi,n)=>{let T=0;for(let k=0;k<n;k++){T+=Math.abs(Math.cos(rad(phi+k*180/n)))}return T/n};
D.multiSvg=(n,phi)=>{const cx=190,cy=190,R=95;let s='';s+=D.pole(22,70,44,240,true,1,22)+D.pole(314,70,44,240,false,1,22);
 for(const y of[100,145,190,235,280])s+=`<path d="M70 ${y}L310 ${y}" stroke="${C.fl}" stroke-width="1.4" stroke-opacity=".35"/>`+`<g opacity=".45">${D.head(296,y,0,C.fl,8)}</g>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R+14}" fill="url(#edgFe)" fill-opacity=".35"/>`;
 for(let k=0;k<n;k++){const a=phi+k*180/n,c=Math.cos(rad(a)),sn=Math.sin(rad(a));const P1=[cx+R*c,cy-R*sn],P2=[cx-R*c,cy+R*sn];s+=`<path d="M${r1(P1[0])} ${r1(P1[1])}L${r1(P2[0])} ${r1(P2[1])}" stroke="${C.cu}" stroke-opacity=".45" stroke-width="2"/>`;
  for(const[p,cc]of[[P1,c],[P2,-c]]){const live=Math.abs(cc)>.05,out=cc>0;if(live)s+=D.arrow(p[0],p[1]+(out?-12:12),p[0],p[1]+(out?-40:40),C.F,3,9);s+=D.wire(p[0],p[1],n>6?8:11,live?(out?'out':'in'):'none')}}
 const T=D.multiTorque(phi,n);
 const gx0=420,gx1=760,gy=300,amp=180;s+=`<rect x="400" y="30" width="376" height="330" rx="12" fill="#0f1d17" fill-opacity=".85" stroke="#3c5c48"/>`+D.txt(414,52,'TOTAAL KOPPEL (gemiddelde per winding)','#9fc79a',11,'start',800,'letter-spacing="1.1"');
 s+=`<path d="M${gx0} ${gy}H${gx1}M${gx0} ${gy}V${gy-amp-10}" stroke="#5f7d69"/>`;[0,90,180,270,360].forEach(a=>s+=D.txt(gx0+(gx1-gx0)*a/360,gy+18,a+'°','#9fc79a',10));
 let d1='',d='';for(let a=0;a<=360;a+=3){const x=r1(gx0+(gx1-gx0)*a/360);d1+=(a?'L':'M')+x+' '+r1(gy-D.multiTorque(a,1)*amp);d+=(a?'L':'M')+x+' '+r1(gy-D.multiTorque(a,n)*amp)}
 s+=`<path d="${d1}" stroke="#ffffff" stroke-opacity=".25" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/><path d="${d}" stroke="${C.cur}" stroke-width="2.6" fill="none"/>`;
 const mx=gx0+(gx1-gx0)*(((phi%360)+360)%360)/360;s+=`<circle cx="${r1(mx)}" cy="${r1(gy-T*amp)}" r="6" fill="#fff" stroke="${C.cur}" stroke-width="3"/>`;
 let mn=9,mxv=0;for(let a=0;a<360;a+=1){const v=D.multiTorque(a,n);mn=Math.min(mn,v);mxv=Math.max(mxv,v)}
 s+=D.txt(414,340,`gestippeld: 1 winding · oranje: ${n} winding${n>1?'en':''}`,'#c9dcc6',11,'start',600);
 return {svg:D.svg('0 0 790 380',`${n} windingen: het koppel schommelt ${Math.round((mxv-mn)/mxv*100)} procent`,s),ripple:Math.round((mxv-mn)/mxv*100)}};

/* ---------- 10. Luidspreker ---------- */
D.speakerSvg=(i,t)=>{let s='';const dx=-i*16;
 s+=`<rect x="60" y="62" width="40" height="216" rx="4" fill="url(#edgFe)"/><rect x="100" y="62" width="58" height="60" fill="#4a4f55"/><rect x="100" y="218" width="58" height="60" fill="#4a4f55"/>`+D.txt(129,96,'magneet','#d9eadc',10)+D.txt(129,252,'magneet','#d9eadc',10);
 s+=`<rect x="158" y="62" width="34" height="62" fill="url(#edgFe)"/><rect x="158" y="216" width="34" height="62" fill="url(#edgFe)"/>`;
 s+=`<rect x="100" y="146" width="104" height="48" rx="3" fill="url(#edgN)"/>`+D.txt(124,176,'N','#fff',18,'middle',800)+D.txt(176,96,'Z','#fff',15,'middle',800)+D.txt(176,256,'Z','#fff',15,'middle',800);
 for(const x of[166,184]){s+=D.arrow(x,144,x,128,C.fl,2,6)+D.arrow(x,196,x,212,C.fl,2,6)}
 /* spoel + conus */
 const cx0=200+dx;s+=`<rect x="${r1(cx0-30)}" y="128" width="40" height="5" fill="#d9c7a8"/><rect x="${r1(cx0-30)}" y="207" width="40" height="5" fill="#d9c7a8"/>`;
 const md=i>.06?'out':i<-.06?'in':'none',md2=i>.06?'in':i<-.06?'out':'none';s+=D.wire(cx0-14,136,7,md)+D.wire(cx0,136,7,md)+D.wire(cx0-14,204,7,md2)+D.wire(cx0,204,7,md2);
 s+=`<path d="M${r1(cx0+10)} 130L${r1(400+dx*.4)} 34L${r1(410+dx*.2)} 30M${r1(cx0+10)} 210L${r1(400+dx*.4)} 306L${r1(410+dx*.2)} 310" stroke="#d9c7a8" stroke-width="4" fill="none"/><path d="M${r1(cx0+10)} 130Q${r1(cx0+30)} 170 ${r1(cx0+10)} 210" stroke="#d9c7a8" stroke-width="3" fill="#d9c7a8" fill-opacity=".25"/>`;
 s+=`<path d="M192 62L412 26M192 278L412 314" stroke="#5d6763" stroke-width="2" stroke-dasharray="5 5"/>`;
 if(Math.abs(i)>.06){const L=20+28*Math.abs(i),sg=i>0?-1:1;s+=D.arrow(cx0+12,170,cx0+12+sg*L,170,C.F,5,12)+D.sym(cx0+12+sg*(L*.5),194,'F',C.F,18)}
 for(let k=0;k<4;k++){const ph=(((t||0)*.8+k/4)%1);s+=`<path d="M${r1(440+ph*110)} ${r1(110-ph*30)}Q${r1(470+ph*120)} 170 ${r1(440+ph*110)} ${r1(230+ph*30)}" stroke="#9fc79a" stroke-opacity="${r1(.7*(1-ph))}" stroke-width="2.5" fill="none"/>`}
 return D.svg('0 0 600 340','Luidspreker in doorsnede: spreekspoel in het veld van een permanente magneet',s)};

/* ---------- 10b. Draaispoelmeter ---------- */
D.meterSvg=I=>{let s='';const cx=260,cy=210;const ang=Math.max(-52,Math.min(52,-45+90*I));
 s+=`<rect x="70" y="100" width="56" height="220" rx="6" fill="url(#edgN)"/><rect x="394" y="100" width="56" height="220" rx="6" fill="url(#edgZ)"/>`;
 s+=`<path d="M120 100H170Q205 130 205 210Q205 290 170 320H120Z" fill="url(#edgN)"/><path d="M400 100H350Q315 130 315 210Q315 290 350 320H400Z" fill="url(#edgZ)"/>`;
 s+=D.txt(98,218,'N','#fff',22,'middle',800)+D.txt(422,218,'Z','#fff',22,'middle',800)+`<circle cx="${cx}" cy="${cy}" r="42" fill="url(#edgFe)"/>`;
 for(const y of[-50,-20,10,40])s+=`<g opacity=".5">${D.arrow(207,cy+y,226,cy+y,C.fl,2,6)}${D.arrow(294,cy+y,313,cy+y,C.fl,2,6)}</g>`;
 const coil=-(ang)*1;s+=`<g transform="rotate(${r1(ang)} ${cx} ${cy})"><rect x="${cx-52}" y="${cy-62}" width="104" height="124" rx="6" fill="none" stroke="${C.cu}" stroke-width="6"/>${D.wire(cx-52,cy,10,I>.02?'out':I<-.02?'in':'none')}${D.wire(cx+52,cy,10,I>.02?'in':I<-.02?'out':'none')}<path d="M${cx} ${cy}V${cy-160}" stroke="#ffffff" stroke-width="3"/><path d="M${cx} ${cy-160}l-5 14h10Z" fill="#fff"/></g>`;
 s+=`<path d="M${cx-118} ${cy-110}A160 160 0 0 1 ${cx+118} ${cy-110}" stroke="#d9eadc" stroke-width="2" fill="none" transform="translate(0 6)"/>`;
 for(let k=0;k<=10;k++){const a=rad(-45+9*k-90),r0=162,r2=k%5?170:176;s+=`<path d="M${r1(cx+r0*Math.cos(a))} ${r1(cy+r0*Math.sin(a))}L${r1(cx+r2*Math.cos(a))} ${r1(cy+r2*Math.sin(a))}" stroke="#d9eadc" stroke-width="2"/>`;if(k%5===0)s+=D.txt(cx+190*Math.cos(a),cy+190*Math.sin(a)+4,k*10,'#d9eadc',12)}
 s+=`<circle cx="${cx}" cy="${cy}" r="5" fill="#2b3230"/>`;
 if(Math.abs(I)>.02){s+=D.txt(cx,380,I>0?'koppel rechtsom ⟶ wijzer slaat uit':'stroom omgekeerd ⟶ wijzer tegen de aanslag','#ffd6a3',13)}
 return D.svg('0 0 520 400','Draaispoelmeter: spoel in een magnetisch veld met wijzer en veer',s)};
})();
