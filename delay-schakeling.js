/* Module 06 · eigen tekeningen: eerste schakeling (schema + bedrading), toestel, voorspellen, foutzoeken */
'use strict';
(()=>{
const r1=v=>Math.round(v*10)/10;
const C={fl:'#8dffc0',cur:'#ffb347',plus:'#ff8a75',min:'#8cb8ff',txt:'#d9eadc',mut:'#9fc79a',idle:'#5f7d69',lamp:'#ffd84d'};
const T=(x,y,t,col=C.txt,size=13,anchor='middle',weight=700,extra='')=>`<text x="${r1(x)}" y="${r1(y)}" fill="${col}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" stroke="none" ${extra}>${t}</text>`;
const BG=`<defs><radialGradient id="dl2Bg" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient><radialGradient id="dl2Lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c4"/><stop offset=".55" stop-color="#ffd84d"/><stop offset="1" stop-color="#ffb000" stop-opacity="0"/></radialGradient><linearGradient id="dl2Mod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f4f2"/><stop offset="1" stop-color="#c9d1cd"/></linearGradient><linearGradient id="dl2Psu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6662"/><stop offset="1" stop-color="#36403c"/></linearGradient></defs>`;
const svg=(vb,label,inner,cls='')=>{const[x,y,w,h]=vb.split(' ');return `<svg class="dl2-svg ${cls}" viewBox="${vb}" role="img" aria-label="${label}">${BG}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#dl2Bg)"/>${inner}</svg>`};
const flow=(d,t,w=3)=>`<path d="${d}" stroke="#fff1d6" stroke-width="${w}" stroke-dasharray="6 12" stroke-dashoffset="${r1(-(t*45)%18)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
/* klokje met voortgang */
const clock=(cx,cy,r,prog,running,remain)=>{let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0f1d17" stroke="${running?C.cur:'#3c5c48'}" stroke-width="2"/>`;if(running&&prog>0){const a=-Math.PI/2+prog*2*Math.PI,large=prog>.5?1:0;s+=`<path d="M${cx} ${cy-r+4}A${r-4} ${r-4} 0 ${large} 1 ${r1(cx+(r-4)*Math.cos(a))} ${r1(cy+(r-4)*Math.sin(a))}" stroke="${C.cur}" stroke-width="5" fill="none" stroke-linecap="round"/>`}s+=`<path d="M${cx} ${cy}L${cx} ${cy-r+8}" stroke="${running?C.cur:'#6f8f7a'}" stroke-width="2" transform="rotate(${running?r1(prog*360):0} ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="2.5" fill="${C.txt}"/>`;if(running)s+=T(cx,cy+r+15,remain.toFixed(1).replace('.',',')+' s',C.cur,12,'middle',800);return s};

/* ---------- toestand: S0 (NC), S1 (NO), overnamecontact 13–14 ---------- */
function makeState(kind){return{kind,T:kind==='on'?3:2,s1:false,s0:false,hold:true,coil:false,contact:false,due:null,now:0,events:[{t:0,s1:false,coil:false,c:false}]}}
function rec(st){const l=st.events[st.events.length-1];if(l.s1!==st.s1||l.coil!==st.coil||l.c!==st.contact)st.events.push({t:st.now,s1:st.s1,coil:st.coil,c:st.contact});while(st.events.length>300)st.events.shift()}
function evalCircuit(st){const coil=!st.s0&&(st.s1||(st.hold&&st.coil));if(coil!==st.coil){st.coil=coil;if(st.kind==='on'){if(coil)st.due=st.now+st.T;else{st.due=null;st.contact=false}}else{if(coil){st.contact=true;st.due=null}else if(st.contact)st.due=st.now+st.T}}rec(st)}
function step(st,now){st.now=now;if(st.due!==null&&now>=st.due){st.contact=st.kind==='on';st.due=null}evalCircuit(st)}
const running=st=>st.due!==null;
const progress=st=>running(st)?Math.min(1,1-(st.due-st.now)/st.T):0;
const remain=st=>running(st)?Math.max(0,st.due-st.now):0;

/* ---------- symbolen ---------- */
function coilSym(x,y,kind,lit){return `<rect x="${x-30}" y="${y}" width="60" height="34" fill="${lit?'#2f8a4f':'#0f1d17'}" stroke="${lit?'#7ff0b0':C.txt}" stroke-width="2"/>`+(kind==='on'?`<rect x="${x-30}" y="${y}" width="16" height="34" fill="none" stroke="${lit?'#7ff0b0':C.txt}" stroke-width="2"/><path d="M${x-30} ${y}L${x-14} ${y+34}M${x-14} ${y}L${x-30} ${y+34}" stroke="${lit?'#7ff0b0':C.txt}" stroke-width="1.6"/>`:`<rect x="${x-30}" y="${y}" width="16" height="34" fill="${lit?'#7ff0b0':C.txt}" stroke="none"/>`)}
/* maakcontact: vaste draad boven tot y1+6, beweegbaar mes vanaf y2; draden lopen door tot yTop en yBot */
function contactSym(x,y1,y2,closed,kind,col,yTop,yBot,dash=''){const top=y1+6;const bx=closed?x:x-22,by=closed?top:top+4;let s=`<path d="M${x} ${yTop}L${x} ${top}M${x} ${y2}L${x} ${yBot}" stroke="${col}" stroke-width="2.5" ${dash}/><path d="M${x} ${y2}L${bx} ${by}" stroke="${col}" stroke-width="2.5" stroke-linecap="round" ${dash}/>`;if(kind){const my=(y2+by)/2+2,mx=(x+bx)/2;const ax=x-58;s+=`<path d="M${ax+(kind==='on'?0:10)} ${my}L${mx-2} ${my}" stroke="${C.txt}" stroke-width="1.6" stroke-dasharray="4 3"/>`;s+=kind==='on'?`<path d="M${ax+10} ${my-10}A10 10 0 0 0 ${ax+10} ${my+10}" stroke="${C.txt}" stroke-width="2" fill="none"/>`:`<path d="M${ax} ${my-10}A10 10 0 0 1 ${ax} ${my+10}" stroke="${C.txt}" stroke-width="2" fill="none"/>`}return s}
const pushHead=(x,my,pressed)=>{const o=pressed?7:0;return `<path d="M${x-50+o} ${my}L${x-4} ${my}" stroke="${C.txt}" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${x-46+o} ${my-9}L${x-54+o} ${my-9}L${x-54+o} ${my+9}L${x-46+o} ${my+9}" stroke="${pressed?C.cur:C.txt}" stroke-width="2.2" fill="none"/>`};
/* drukknop maakcontact (NO) */
function pushNO(x,y1,y2,pressed,col,yTop,yBot){const top=y1+6;const bx=pressed?x:x-22,by=pressed?top:top+4;const my=r1((y2+by)/2+2);return `<path d="M${x} ${yTop}L${x} ${top}M${x} ${y2}L${x} ${yBot}" stroke="${col}" stroke-width="2.5"/><path d="M${x} ${y2}L${bx} ${by}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`+pushHead(x+(bx-x)/2,my,pressed)}
/* drukknop verbreekcontact (NC) */
function pushNC(x,y1,y2,pressed,col,yTop,yBot){const hook=y1+8;const ex=pressed?x+26:x+20,ey=pressed?hook+14:hook-4;const my=r1((y2+ey)/2);const mx=r1(x+(ex-x)*(y2-my)/(y2-ey));return `<path d="M${x} ${yTop}L${x} ${hook}L${x+16} ${hook}M${x} ${y2}L${x} ${yBot}" stroke="${col}" stroke-width="2.5" fill="none"/><path d="M${x} ${y2}L${ex} ${ey}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`+pushHead(mx,my,pressed)}
function lampSym(x,y,lit){return (lit?`<circle cx="${x}" cy="${y}" r="42" fill="url(#dl2Lamp)"/>`:'')+`<circle cx="${x}" cy="${y}" r="20" fill="${lit?'#ffe27a':'#0f1d17'}" stroke="${lit?'#fff1b0':C.txt}" stroke-width="2.2"/><path d="M${x-14} ${y-14}L${x+14} ${y+14}M${x+14} ${y-14}L${x-14} ${y+14}" stroke="${lit?'#7a5a00':C.txt}" stroke-width="2"/>`}
const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`;

/* ---------- 1. stuurstroomschema ---------- */
function schemaSvg(st,t){const k=st.kind,c1=170,h=262,c2=470,coil=st.coil,on2=st.contact,cn=k==='on'?['67','68']:['57','58'];let s='';
 const wMain=coil?C.cur:C.idle,wS1=coil&&st.s1?C.cur:C.idle,wH=st.hold?(coil?C.cur:C.idle):'#4a5a50',w2=on2?C.cur:C.idle;
 s+=`<path d="M70 40H540" stroke="${C.plus}" stroke-width="3"/><path d="M70 420H540" stroke="${C.min}" stroke-width="3"/>`+T(40,45,'+24 V',C.plus,13,'middle',800)+T(40,425,'0 V',C.min,13,'middle',800);
 s+=dot(c1,40,C.plus)+dot(c2,40,C.plus)+dot(c1,420,C.min)+dot(c2,420,C.min);
 /* S0 */
 s+=pushNC(c1,70,122,st.s0,wMain,40,140)+T(c1-64,104,'S0',C.txt,15,'end',800)+T(c1-64,120,'STOP','#ff9d8a',9,'end',800)+T(c1+24,80,'11',C.mut,11,'start')+T(c1+10,136,'12',C.mut,11,'start');
 /* S1 en overnamecontact */
 s+=`<path d="M${c1} 140H${h}M${c1} 230H${h}" stroke="${wH}" stroke-width="2.5" ${st.hold?'':'stroke-dasharray="5 5"'}/>`;
 s+=pushNO(c1,170,200,st.s1,wS1,140,230)+T(c1-80,190,'S1',C.txt,15,'end',800)+T(c1-80,206,'START','#8dffc0',9,'end',800)+T(c1+10,162,'13',C.mut,11,'start')+T(c1+10,216,'14',C.mut,11,'start');
 s+=contactSym(h,170,200,coil&&st.hold,null,wH,140,230,st.hold?'':'stroke-dasharray="5 5"')+T(h+12,190,'K1',C.txt,14,'start',800)+T(h+12,162,'13',C.mut,11,'start')+T(h+12,216,'14',C.mut,11,'start');
 s+=st.hold?T(h+12,128,'overnamecontact',coil?C.cur:C.mut,10,'start',800):T(h+12,128,'niet aangesloten','#ff9d8a',10,'start',800);
 s+=dot(c1,140,wMain)+dot(c1,230,wMain);
 /* spoel */
 s+=`<path d="M${c1} 230L${c1} 330M${c1} 364L${c1} 420" stroke="${wMain}" stroke-width="2.5"/>`;
 s+=coilSym(c1,330,k,coil)+T(c1-42,346,'K1',C.txt,15,'end',800)+T(c1-42,361,BLOCK[k].model,C.mut,10,'end',800)+T(c1-42,376,`T = ${fmtT(st.T)} s`,C.cur,12,'end',700)+T(c1+10,326,'A1',C.mut,11,'start')+T(c1+10,380,'A2',C.mut,11,'start');
 s+=clock(c1+80,347,18,progress(st),running(st),remain(st));
 /* lampkring */
 s+=contactSym(c2,110,160,on2,k,w2,40,327)+`<path d="M${c2} 367L${c2} 420" stroke="${w2}" stroke-width="2.5"/>`;
 s+=T(c2-70,136,'K1',C.txt,15,'end',800)+T(c2-70,151,BLOCK[k].model,C.mut,10,'end',800)+T(c2+10,106,cn[0],C.mut,11,'start')+T(c2+10,176,cn[1],C.mut,11,'start');
 s+=lampSym(c2,347,on2)+T(c2-34,353,'E1',C.txt,15,'end',800)+T(c2+10,321,'X1',C.mut,11,'start')+T(c2+10,384,'X2',C.mut,11,'start');
 if(coil){let d=`M${c1} 40L${c1} 140`;if(st.s1)d+=`M${c1} 140L${c1} 230`;if(st.hold)d+=`M${c1} 140L${h} 140L${h} 230L${c1} 230`;d+=`M${c1} 230L${c1} 330M${c1} 364L${c1} 420`;s+=flow(d,t)}
 if(on2)s+=flow(`M${c2} 40L${c2} 327M${c2} 367L${c2} 420`,t);
 s+=`<g class="dl2-click" data-dl2-btn="s0"><rect x="${c1-90}" y="62" width="130" height="72" fill="#fff" fill-opacity="0"/></g><g class="dl2-click" data-dl2-btn="s1"><rect x="${c1-100}" y="150" width="120" height="72" fill="#fff" fill-opacity="0"/></g>`;
 s+=T(215,446,'SPOELKRING · ingang',C.mut,11,'middle',800,'letter-spacing="1"')+T(c2,446,'LAMPKRING · uitgang',C.mut,11,'middle',800,'letter-spacing="1"');
 return svg('0 0 600 460',`Stuurstroomschema: S0 en S1 bedienen spoel K1 met overnamecontact 13–14; tijdcontact van opzetblok ${BLOCK[k].model} bedient lamp E1. Spoel ${coil?'bekrachtigd':'niet bekrachtigd'}, tijdcontact ${on2?'gesloten':'open'}.`,s,'dl2-schema')}

/* ---------- contactor met opzetblok (LADT2 / LADR0) ---------- */
const fmtT=v=>(Math.round(v*10)/10).toString().replace('.',',');
const BLOCK={on:{model:'LADT2',sub:'Travail / On delay',range:'1-30s',min:1,max:30,tl:['55','NC'],tr:['67','NO'],bl:['56','NC'],br:['68','NO'],no:'tr',scale:['1','3','10','30']},off:{model:'LADR2',sub:'Repos / Off delay',range:'1-30s',min:1,max:30,tl:['57','NO'],tr:['65','NC'],bl:['58','NO'],br:['66','NC'],no:'tl',scale:['1','3','10','30']}};
/* relatieve klemposities (breedte 170, hoogte 240) */
const KP={A1:[15,12],k13:[45,12],A2:[15,228],k14:[45,228],tl:[78,44],tr:[150,44],bl:[78,196],br:[150,196],dial:[114,122]};
function drawK(kind,st,opt={}){const b=BLOCK[kind],coil=st?st.coil:false,Tv=st?st.T:3;let s='';
 const term=(x,y,dark)=>`<circle cx="${x}" cy="${y}" r="7" fill="${dark?'#b8bdbb':'#c9d1cd'}" stroke="#1d2220" stroke-width="1.4"/><path d="M${x-4} ${y-1.5}l8 3" stroke="#1d2220" stroke-width="1.6"/>`;
 s+=`<rect x="0" y="0" width="170" height="240" rx="8" fill="url(#dl2Mod)" stroke="#8b9893" stroke-width="1.5"/>`;
 s+=`<rect x="4" y="24" width="54" height="192" rx="5" fill="${coil?'#d7f5e1':'#e3e8e6'}" stroke="#b5bfba"/>`;
 s+=T(31,108,opt.name||'K1','#24372d',16,'middle',900)+T(31,124,'contactor','#4b5652',8,'middle',800)+T(31,146,coil?'AAN':'UIT',coil?'#1f7a3a':'#7c8783',10,'middle',900);
 for(const[k,l]of[['A1','A1'],['k13','13'],['A2','A2'],['k14','14']]){const[x,y]=KP[k];s+=term(x,y)+T(x,y<100?y+22:y-12,l,'#24372d',10,'middle',900)}
 s+=`<rect x="62" y="22" width="104" height="196" rx="8" fill="#343937" stroke="#1c1f1e" stroke-width="1.5"/>`+T(114,36,'−  ←  ▾  →  +','#e9eeec',8,'middle',800);
 for(const c of['tl','tr','bl','br']){const[x,y]=KP[c],[n,ty]=b[c],top=y<100;s+=term(x,y,1)+T(x,top?y+20:y-22,n,'#f1f4f2',10,'middle',900)+T(x,top?y+31:y-11,ty,c===b.no?'#ffcf8a':'#c7cfcb',7.5,'middle',800)}
 const[dx,dy]=KP.dial;s+=`<circle cx="${dx}" cy="${dy}" r="38" fill="#151817"/><circle cx="${dx}" cy="${dy}" r="31" fill="#2b302e"/><path d="M${dx-26} ${dy+17}A31 31 0 1 1 ${dx+26} ${dy+17}" stroke="#e9eeec" stroke-width="2.2" fill="none"/>`;
 b.scale.forEach((l,i)=>{if(!l)return;const a=(150+i*80)*Math.PI/180;s+=T(dx+34.5*Math.cos(a),dy+34.5*Math.sin(a)+2.3,l,'#e9eeec',6,'middle',800)});
 s+=T(dx,dy-9,'Schneider','#ffffff',7.5,'middle',900)+T(dx,dy+3,b.model,'#e9eeec',8.5,'middle',800)+T(dx,dy+12,b.sub.split(' / ')[1],'#c7cfcb',6,'middle',700)+T(dx,dy+21,b.range,'#e9eeec',6.5,'middle',800);
 const frac=Math.log(Tv/b.min)/Math.log(b.max/b.min),pa=(150+Math.max(0,Math.min(1,frac))*240)*Math.PI/180;
 s+=`<path d="M${r1(dx+31*Math.cos(pa))} ${r1(dy+31*Math.sin(pa))}L${r1(dx+38*Math.cos(pa))} ${r1(dy+38*Math.sin(pa))}" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round"/>`;
 if(st&&running(st)){const pr=progress(st),a=-Math.PI/2+pr*2*Math.PI;s+=`<path d="M${dx} ${dy-42}A42 42 0 ${pr>.5?1:0} 1 ${r1(dx+42*Math.cos(a))} ${r1(dy+42*Math.sin(a))}" stroke="${C.cur}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 return s}
const kAbs=(ox,oy,k,sc=1)=>[r1(ox+KP[k][0]*sc),r1(oy+KP[k][1]*sc)];
/* ---------- contactor LC1D12 + opzetblok, getekend zoals in het echt ---------- */
const KSC=.86,KBX=47,KBY=97;
const FB={tl:[22,30],tr:[148,30],bl:[22,140],br:[148,140],dial:[85,92]};
const FP={L1:[50,24],L2:[120,24],L3:[190,24],k13:[112,80],k21:[160,80],A1:[208,80],k14:[112,256],k22:[160,256],A2:[208,256],T1:[50,308],T2:[120,308],T3:[190,308]};
for(const k in FB)FP[k]=[r1(KBX+FB[k][0]*KSC),r1(KBY+FB[k][1]*KSC)];
const fAbs=(ox,oy,k,sc=1)=>[r1(ox+FP[k][0]*sc),r1(oy+FP[k][1]*sc)];
const kScrew=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r+3}" fill="#1a1d1f"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d3d8d6" stroke="#6d7573" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="#bfc5c3" stroke="#8a9290" stroke-width=".8"/><path d="M${r1(x-r*.55)} ${y}H${r1(x+r*.55)}M${x} ${r1(y-r*.55)}V${r1(y+r*.55)}" stroke="#4d5553" stroke-width="1.6"/>`;
function drawContactor(opt={}){let s='';const W='#e6ebe9';
 s+=`<defs><linearGradient id="kfBody" x1="0" x2="1"><stop offset="0" stop-color="#2f3436"/><stop offset=".5" stop-color="#40464a"/><stop offset="1" stop-color="#2f3436"/></linearGradient><linearGradient id="kfGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd08f"/><stop offset=".35" stop-color="#3fa654"/><stop offset="1" stop-color="#2b8a41"/></linearGradient></defs>`;
 s+=`<rect x="0" y="0" width="240" height="330" rx="8" fill="url(#kfBody)" stroke="#141718" stroke-width="1.5"/>`;
 s+=`<path d="M6 46H234M6 291H234" stroke="#24292b" stroke-width="2"/>`;
 [['L1','1','L1'],['L2','3','L2'],['L3','5','L3'],['T1','2','T1'],['T2','4','T2'],['T3','6','T3']].forEach(([k,a,b])=>{const[x,y]=FP[k];s+=kScrew(x,y,10)+T(x-27,y+5,a,W,12,'end',800)+T(x-16,y+7,b,W,9,'end',800)});
 [['k13','13','NO'],['k21','21','NC'],['A1','A1',''],['k14','14','NO'],['k22','22','NC'],['A2','A2','']].forEach(([k,n,ty])=>{const[x,y]=FP[k],yy=y<150?y-18:y+30;s+=T(x,yy,n,W,12,'middle',800)+(ty?T(x+10,yy,ty,'#c7cfcb',8.5,'start',800):'')});
 for(const k of['k13','k21','A1','k14','k22','A2']){const[x,y]=FP[k];s+=kScrew(x,y,9)}
 s+=T(10,86,'LC1D12',W,10,'start',800);
 s+=`<rect x="6" y="102" width="228" height="38" rx="3" fill="url(#kfGreen)"/>`+T(16,126,'TeSys','#ffffff',13,'start',800)+T(226,120,'Schneider','#ffffff',10,'end',900)+T(226,131,'Electric','#eaf6ec',6.5,'end',700);
 s+=T(12,166,'Control',W,9.5,'start',700)+`<rect x="74" y="148" width="92" height="88" rx="4" fill="#15181a" stroke="#0b0d0e"/><rect x="82" y="156" width="76" height="72" rx="3" fill="#1f2325"/>`;
 let q='';for(let i=0;i<6;i++)for(let j=0;j<6;j++)if((i*7+j*3+i*j)%3!==1)q+=`<rect x="${14+i*5}" y="${238+j*5}" width="5" height="5" fill="#111"/>`;
 s+=`<rect x="12" y="236" width="34" height="34" fill="#f4f6f5"/>${q}`;
 if(opt.name)s+=`<rect x="4" y="190" width="36" height="20" rx="2" fill="#f4f6f5" stroke="#0b0d0e"/>`+T(22,205,opt.name,'#111',12,'middle',900);
 return s}
function drawBlock(kind,opt={}){const b=BLOCK[kind],Tv=opt.T||(kind==='on'?3:2);let s='';const W='#eef2f0';
 s+=`<defs><linearGradient id="kfBlock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c5154"/><stop offset="1" stop-color="#3a3e41"/></linearGradient></defs>`;
 s+=`<rect x="70" y="-6" width="30" height="10" rx="2" fill="#3a3e41" stroke="#1b1e20"/><rect x="164" y="76" width="9" height="34" rx="2" fill="#2a2d30" stroke="#1b1e20"/>`;
 s+=`<rect x="0" y="0" width="170" height="170" rx="8" fill="url(#kfBlock)" stroke="#1b1e20" stroke-width="1.5"/>`;
 s+=T(40,16,'−',W,13,'middle',900)+T(130,16,'+',W,12,'middle',900)+`<path d="M54 14Q85 4 116 14" stroke="${W}" stroke-width="1.4" fill="none"/><path d="M54 14l7 -4M54 14l7 2.5M116 14l-7 -4M116 14l-7 2.5" stroke="${W}" stroke-width="1.4" fill="none"/>`;
 for(const c of['tl','tr','bl','br']){const[x,y]=FB[c],[n,ty]=b[c],top=y<90,col=c===b.no?'#ffcf8a':'#d6dcda';const lx=x<85?13:157;s+=kScrew(x,y,8)+T(lx,top?y-16:y+27,n,W,12,'middle',800)+T(lx,top?y+28:y-20,ty,col,9.5,'middle',800)}
 const[dx,dy]=FB.dial;
 s+=`<circle cx="${dx}" cy="${dy}" r="64" fill="#26292c" stroke="#15171a" stroke-width="2"/><circle cx="${dx}" cy="${dy}" r="59" fill="#303437"/>`;
 /* lichtgrijze schaalboog: smal bovenaan, breed onderaan (zoals op het blok) */
 const pt=(r,a)=>[r1(dx+r*Math.cos(a*Math.PI/180)),r1(dy+r*Math.sin(a*Math.PI/180))];
 let o=[],n=[];for(let a=250;a>=40;a-=10){const w=1.5+(250-a)/210*7;o.push(pt(55,a));n.push(pt(55-w,a))}
 s+=`<path d="M${o.map(p=>p.join(' ')).join('L')}L${n.reverse().map(p=>p.join(' ')).join('L')}Z" fill="#b9bfbd" stroke="none"/>`;
 const ang=v=>240-Math.log(v/b.min)/Math.log(b.max/b.min)*190;
 b.scale.forEach(l=>{if(!l)return;const v=parseFloat(l.replace(',','.')),[x,y]=pt(v===b.min?45:41,ang(v));s+=T(x,y+3.5,l,'#d6dcda',10,'middle',800)});
 s+=T(dx+2,dy-22,'Schneider','#ffffff',11,'middle',900)+T(dx+8,dy-13,'Electric','#d6dcda',7,'middle',700);
 s+=T(dx,dy+5,b.model,'#ffffff',12,'middle',700)+T(dx,dy+19,b.sub,'#e3e7e5',7.5,'middle',600)+T(dx,dy+31,b.range,'#e3e7e5',7.5,'middle',600);
 const[ax,ay]=pt(48,ang(Math.max(b.min,Math.min(b.max,Tv)))),[bx,by]=pt(62,ang(Math.max(b.min,Math.min(b.max,Tv))));
 s+=`<path d="M${ax} ${ay}L${bx} ${by}" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round"/>`;
 return s}
function drawKFoto(kind,opt={}){return drawContactor({name:opt.name||'K1'})+`<rect x="${KBX+4}" y="${KBY+5}" width="${170*KSC}" height="${170*KSC}" rx="8" fill="#0b0d0e" opacity=".5"/><g transform="translate(${KBX} ${KBY}) scale(${KSC})">${drawBlock(kind,opt)}</g>`}

/* ---------- 2. bedrading ---------- */
function wiresFor(kind){const on=kind==='on',b=BLOCK[kind],no=on?['67','68']:['57','58'];return[
 {n:1,col:C.plus,d:'M65 358V18H235V66',lbl:[150,18],txt:'+24 V → S0 klem 11'},
 {n:2,col:'#e8ecea',d:'M235 106H250V166H235',lbl:[250,136],txt:'S0 klem 12 → S1 klem 13'},
 {n:3,col:'#e8ecea',d:'M235 166H260V20H427V105',lbl:[320,20],txt:'S1 klem 13 → K1 klem 13',hold:1},
 {n:4,col:'#e8ecea',d:'M235 206H280V15H523V105',lbl:[400,15],txt:'S1 klem 14 → K1 klem A1'},
 {n:5,col:'#e8ecea',d:'M427 281H260V206H235',lbl:[340,281],txt:'K1 klem 14 → S1 klem 14',hold:1},
 {n:6,col:C.min,d:'M523 281V358H110',lbl:[300,358],txt:'K1 klem A2 → 0 V'},
 {n:7,col:C.plus,d:on?'M45 358V6H489V148':'M45 358V6H381V148',lbl:[150,6],txt:`+24 V → ${b.model} klem ${no[0]}`},
 {n:8,col:'#e8ecea',d:on?'M489 242H550V112H655':'M381 242H550V112H655',lbl:[556,200],txt:`${b.model} klem ${no[1]} → E1 klem X1`},
 {n:9,col:C.min,d:'M523 281V358H655V228',lbl:[590,358],txt:'A2 → 0 V-rail → E1 klem X2'}]}
function term(x,y){return `<circle cx="${x}" cy="${y}" r="6" fill="#c9d1cd" stroke="#3a4440"/><path d="M${x-3.5} ${y}h7" stroke="#3a4440" stroke-width="1.5"/>`}
function wiringSvg(st,t,hl){const k=st.kind,coil=st.coil,on2=st.contact;let s='';
 const wires=wiresFor(k);
 s+=`<rect x="20" y="340" width="150" height="72" rx="6" fill="url(#dl2Psu)" stroke="#7c8a84"/>`+T(95,380,'VOEDING 24 V DC','#e6f2e8',11,'middle',800)+T(95,398,'ingang 230 V ~','#b9c9bf',10,'middle',600);
 for(const[x,l,c]of[[45,'+',C.plus],[65,'+',C.plus],[110,'−',C.min],[130,'−',C.min]])s+=term(x,358)+T(x,382,l,c,13,'middle',900);
 s+=`<rect x="155" y="34" width="90" height="226" rx="8" fill="url(#dl2Mod)" stroke="#8b9893"/>`;
 const btn=(cy,col,dark,pressed,l1,l2)=>`<circle cx="200" cy="${cy}" r="22" fill="#26302c"/><circle cx="200" cy="${cy}" r="${pressed?15:18}" fill="${pressed?dark:col}" stroke="${pressed?'#111':'#ffffff'}" stroke-opacity=".5" stroke-width="2"/>`+T(200,cy+38,l1,'#24372d',12,'middle',900)+T(200,cy+50,l2,'#4b5652',9,'middle',800);
 s+=btn(80,'#e2453a','#8f241d',st.s0,'S0','STOP')+btn(180,'#3fbf5f','#1f7a3a',st.s1,'S1','START');
 for(const[y,l]of[[66,'11'],[106,'12'],[166,'13'],[206,'14']])s+=term(235,y)+T(233,y+4,l,'#24372d',10,'end',900);
 s+=`<g class="dl2-click" data-dl2-btn="s0"><rect x="175" y="50" width="50" height="80" fill="#fff" fill-opacity="0"/></g><g class="dl2-click" data-dl2-btn="s1"><rect x="175" y="150" width="50" height="80" fill="#fff" fill-opacity="0"/></g>`;
 s+=`<g transform="translate(315 25)">${drawKFoto(k,{T:st.T})}</g>`;
 s+=`<rect x="620" y="112" width="70" height="116" rx="8" fill="url(#dl2Mod)" stroke="#8b9893"/>`+(on2?`<circle cx="655" cy="170" r="52" fill="url(#dl2Lamp)"/>`:'')+`<circle cx="655" cy="170" r="24" fill="${on2?'#ffe27a':'#b7a46a'}" stroke="#6b5d33" stroke-width="2"/>`+T(655,140,'E1','#24372d',12,'middle',900);
 s+=term(655,112)+term(655,228)+T(673,108,'X1','#d9eadc',11,'start',800)+T(673,240,'X2','#d9eadc',11,'start',800);
 s+=clock(745,170,22,progress(st),running(st),remain(st))+T(745,130,'tijd',C.mut,10,'middle',800);
 wires.forEach(w=>{const off=w.hold&&!st.hold,dim=(hl&&hl!==w.n)||off;s+=`<path d="${w.d}" stroke="#0a120e" stroke-width="7" fill="none" stroke-linejoin="round" opacity="${dim?.3:1}"/><path d="${w.d}" stroke="${w.col}" stroke-width="${hl===w.n?5:3.5}" fill="none" stroke-linejoin="round" opacity="${dim?.22:1}" ${off?'stroke-dasharray="6 6"':''}/>`});
 if(!hl&&coil){const W=n=>wires[n-1].d;let d=W(1)+W(2)+W(4)+W(6);if(st.hold)d+=W(3)+W(5);s+=flow(d,t,2)}
 if(!hl&&on2)s+=flow(wires[6].d+wires[7].d+wires[8].d,t,2);
 wires.forEach(w=>{const off=w.hold&&!st.hold,dim=(hl&&hl!==w.n)||off;s+=`<g opacity="${dim?.3:1}"><circle cx="${w.lbl[0]}" cy="${w.lbl[1]}" r="10" fill="${hl===w.n?C.cur:'#0f1d17'}" stroke="${w.col}" stroke-width="2"/>${T(w.lbl[0],w.lbl[1]+4,w.n,hl===w.n?'#1a1408':'#fff',11,'middle',900)}</g>`});
 if(hl){const w=wires[hl-1];s+=`<rect x="440" y="352" width="330" height="40" rx="9" fill="#0f1d17" stroke="${C.cur}"/>`+T(605,377,`Draad ${w.n}: ${w.txt}`,'#ffd6a3',12.5,'middle',800)}
 else s+=T(610,405,'Kruisende draden zonder bolletje zijn niet verbonden.',C.mut,10,'middle',700);
 return svg('0 -14 780 432',`Bedradingsschema: voeding, drukknoppen S0 en S1, contactor K1 met opzetblok ${BLOCK[k].model} en lamp E1 met negen draden.`,s,'dl2-wiring')}

/* ---------- 3. mini-tijdgrafiek ---------- */
function timeline(st){const w=600,x0=110,span=Math.max(12,Math.ceil(st.T+8)),left=Math.max(0,st.now-span),right=Math.max(span,st.now),X=v=>x0+(v-left)/(right-left)*w;let s='';
 for(let i=0;i<=6;i++){const v=left+(right-left)*i/6,px=x0+i*w/6;s+=`<path d="M${r1(px)} 10V184" stroke="#ffffff" stroke-opacity=".08"/>`+T(px,202,v.toFixed(0)+' s',C.mut,10)}
 const rows=[['S1 · drukknop','s1',48,'#cfe3d2'],['spoel K1','coil',108,'#7ff0b0'],['contact · lamp','c',168,C.cur]];
 rows.forEach(([l,key,y,col])=>{s+=T(8,y-8,l,C.txt,11,'start',800)+`<path d="M${x0} ${y}H${x0+w}" stroke="#3c5c48"/>`;let act=st.events[0][key];for(const e of st.events){if(e.t<=left)act=e[key];else break}let d=`M${x0} ${act?y-26:y}`;for(const e of st.events){if(e.t<=left||e.t>right)continue;d+=`H${r1(X(e.t))}V${e[key]?y-26:y}`}d+=`H${r1(X(Math.min(st.now,right)))}`;s+=`<path d="${d}" stroke="${col}" stroke-width="3" fill="none"/>`});
 if(running(st)){const a=X(st.due-st.T),b=X(st.due);s+=`<rect x="${r1(Math.max(x0,a))}" y="118" width="${r1(Math.max(0,Math.min(b,x0+w)-Math.max(x0,a)))}" height="16" rx="4" fill="${C.cur}" fill-opacity=".25"/>`+T(Math.max(x0+30,Math.min((a+b)/2,x0+w-30)),130,'T loopt',C.cur,10,'middle',800)}
 return svg('0 0 720 212','Tijdgrafiek van drukknop S1, de spoel en het tijdcontact',s,'dl2-timeline')}

/* ---------- HTML + init ---------- */
window.dlCircuitHtml=kind=>{const on=kind==='on',cn=on?'67–68':'57–58',b=BLOCK[kind];return `<div class="dl2-lab" data-dl2="${kind}"><div class="dl2-head"><span>INTERACTIEF / JE EERSTE ${on?'ON':'OFF'}-DELAY SCHAKELING · ${b.model}</span><h3>${on?'Lamp gaat later aan':'Lamp gaat later uit'}</h3><p>Op contactor K1 is vooraan een opzetblok <b>${b.model}</b> (${on?'ON-delay':'OFF-delay'}, 1–30 s) geklikt, net als in de klas. Druk kort op <b>S1 (START)</b>: de spoel A1–A2 van K1 krijgt spanning. Het <b>hulpcontact K1 13–14</b> sluit meteen en neemt als overnamecontact de taak van S1 over. <b>S0 (STOP)</b> onderbreekt de spoel. Het tijdcontact ${cn} (NO) van het opzetblok schakelt lamp E1. Bekijk de schakeling als <b>schema</b> of als <b>bedrading</b>.</p></div><div class="dl2-chips" data-dl2-views><button type="button" data-view="schema" aria-pressed="true">Stuurstroomschema</button><button type="button" data-view="wiring" aria-pressed="false">Bedrading in de kast</button></div><div class="dl2-stage"></div><div class="dl2-wsteps" hidden><b>Aansluiten in 9 stappen:</b><div class="dl2-chips">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<button type="button" data-wstep="${i}" aria-pressed="${i===0}">${i?'Draad '+i:'Alles'}</button>`).join('')}</div><p>Draad 1 tot 6 vormen de <b>spoelkring</b> (ingang); draad 3 en 5 zijn het <b>overnamecontact</b>, parallel over S1. Draad 7 tot 9 vormen de <b>lampkring</b> (uitgang). De kleuren zijn didactisch: rood = +24 V, blauw = 0 V, wit = geschakelde draad.</p></div><div class="dl2-controls"><button type="button" class="dl2-start" data-dl2-btn="s1">S1 · START</button><button type="button" class="dl2-stop" data-dl2-btn="s0">S0 · STOP</button><label class="dl2-hold"><input type="checkbox" checked data-hold> Overnamecontact 13–14 aangesloten</label><label>Tijd T <b data-tval>${on?'3':'2'} s</b><input type="range" min="1" max="30" step="1" value="${on?3:2}" data-trange></label><button type="button" data-dl2-reset>Opnieuw</button></div><p class="dl2-hint">Klik kort op een drukknop, of houd hem ingedrukt. Je kan ook rechtstreeks op S0 en S1 in de tekening klikken.</p><div class="dl2-status" aria-live="polite"></div><div class="dl2-tl"></div></div>`};
window.initDlCircuit=root=>{if(!root)return;const kind=root.dataset.dl2;let st=makeState(kind);let view='schema',hl=0,t0=performance.now(),lastKey='',held=null,heldAt=0;
 const stage=root.querySelector('.dl2-stage'),status=root.querySelector('.dl2-status'),tl=root.querySelector('.dl2-tl');
 const now=()=>(performance.now()-t0)/1000;
 const text=()=>{const on=kind==='on',cn=on?'67–68':'57–58',rem=remain(st).toFixed(1).replace('.',',');
  if(st.s0&&!st.coil&&!running(st)&&!st.contact)return `<b>S0 ingedrukt</b>De stopknop onderbreekt de spoelkring. Zolang S0 ingedrukt is, kan de spoel niet aantrekken.`;
  if(on){if(!st.coil&&!st.contact)return st.hold?`<b>Rust</b>De spoel A1–A2 heeft geen spanning, het tijdcontact ${cn} is open en de lamp is uit. <i>Druk kort op S1.</i>`:`<b>Zonder overnamecontact</b>De spoel krijgt alleen spanning zolang je S1 ingedrukt houdt. Laat je los voor de tijd T voorbij is, dan begint alles opnieuw. <i>Probeer S1 ${fmtT(st.T)} s ingedrukt te houden, of sluit het overnamecontact weer aan.</i>`;
   if(st.coil&&running(st))return `<b>De tijd loopt · nog ${rem} s</b>${st.hold?'Het overnamecontact 13–14 is gesloten en houdt de spoel aan, ook nu S1 losgelaten is.':'Je houdt S1 ingedrukt: alleen zo blijft de spoel aan.'} Het tijdcontact ${cn} blijft nog <u>open</u>, de lamp is nog uit.`;
   if(st.coil&&st.contact)return `<b>Tijd voorbij: ${cn} sluit</b>Na T = ${fmtT(st.T)} s sluit het tijdcontact en brandt de lamp. <i>Druk op S0 en kijk wat er meteen gebeurt.</i>`}
  else{if(!st.coil&&!st.contact)return st.hold?`<b>Rust</b>De spoel heeft geen spanning en het tijdcontact ${cn} is open. <i>Druk kort op S1.</i>`:`<b>Zonder overnamecontact</b>De spoel blijft alleen aan zolang je S1 ingedrukt houdt. <i>Houd S1 even ingedrukt en laat dan los.</i>`;
   if(st.coil)return `<b>Spoel aan: ${cn} sluit meteen</b>${st.hold?'Het overnamecontact 13–14 houdt de spoel aan na het loslaten van S1.':'Je houdt S1 ingedrukt.'} Het tijdcontact is <u>onmiddellijk</u> gesloten, de lamp brandt. <i>${st.hold?'Druk op S0.':'Laat S1 los.'}</i>`;
   if(running(st))return `<b>Naloop · nog ${rem} s</b>De spoel heeft geen spanning meer en het overnamecontact is open, maar ${cn} blijft nog <u>gesloten</u>. De lamp brandt nog.`}
  return '<b>Klaar</b>'};
 const draw=()=>{const t=now();step(st,t);stage.innerHTML=view==='schema'?schemaSvg(st,t):wiringSvg(st,t,hl);tl.innerHTML=timeline(st);const key=[st.s0,st.s1,st.hold,st.coil,st.contact,running(st)?Math.ceil(remain(st)*10):0].join(':');if(key!==lastKey){lastKey=key;status.innerHTML=text();root.querySelectorAll('.dl2-controls [data-dl2-btn]').forEach(b=>b.setAttribute('aria-pressed',String(!!st[b.dataset.dl2Btn])))}};
 const press=b=>{st.now=now();st[b]=true;held=b;heldAt=performance.now();evalCircuit(st)};
 const release=()=>{if(!held)return;const b=held;held=null;const wait=Math.max(0,220-(performance.now()-heldAt));setTimeout(()=>{if(held!==b){st.now=now();st[b]=false;evalCircuit(st)}},wait)};
 root.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-dl2-btn]');if(b){e.preventDefault();press(b.dataset.dl2Btn)}});
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
 root.addEventListener('keydown',e=>{const b=e.target.closest('.dl2-controls [data-dl2-btn]');if(b&&(e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press(b.dataset.dl2Btn)}});
 root.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')release()});
 root.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){view=v.dataset.view;root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===v)));root.querySelector('.dl2-wsteps').hidden=view!=='wiring';return}const w=e.target.closest('[data-wstep]');if(w){hl=+w.dataset.wstep;root.querySelectorAll('[data-wstep]').forEach(b=>b.setAttribute('aria-pressed',String(b===w)));return}if(e.target.closest('[data-dl2-reset]')){st=Object.assign(makeState(kind),{T:st.T,hold:st.hold});t0=performance.now();lastKey=''}});
 root.querySelector('[data-hold]').onchange=e=>{st.hold=e.target.checked;st.now=now();evalCircuit(st);lastKey=''};
 root.querySelector('[data-trange]').oninput=e=>{const Tv=+e.target.value;root.querySelector('[data-tval]').textContent=fmtT(Tv)+' s';st=Object.assign(makeState(kind),{T:Tv,hold:st.hold});t0=performance.now();lastKey=''};
 const loop=()=>{if(!root.isConnected){window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release);return}draw();requestAnimationFrame(loop)};loop()};

/* ---------- toestel leren kennen: contactor K1 + LADT2 ---------- */
window.dlOpbouwHtml=()=>{const cap=(x,y,a,b)=>T(x,y,a,'#ffffff',13,'middle',800)+T(x,y+17,b,'#c9dcc6',11,'middle',600);
 let s=`<g transform="translate(30 20)">${drawContactor()}</g>`+cap(150,378,'CONTACTOR','Schneider TeSys LC1D12');
 s+=T(306,196,'+','#9fc79a',34,'middle',900);
 s+=`<g transform="translate(345 100)">${drawBlock('on')}</g>`+cap(430,378,'OPZETBLOK','LADT2 (ON) of LADR2 (OFF)');
 s+=`<path d="M545 184H585M575 174l10 10-10 10" stroke="#9fc79a" stroke-width="3" fill="none"/>`;
 s+=`<g transform="translate(610 20)">${drawKFoto('on')}</g>`+cap(730,378,'SAMEN: K1','het blok klikt vooraan op de contactor');
 return svg('0 0 870 410','Opbouw: contactor LC1D12 plus opzetblok geeft contactor K1 met tijdcontacten',s,'dl2-device')};
window.dlDeviceHtml=()=>{let s='';const ox=230,oy=20,P=k=>fAbs(ox,oy,k);
 s+=`<g transform="translate(${ox} ${oy})">${drawKFoto('on',{T:3})}</g>`;
 const call=(p,lx,ly,n,col)=>`<path d="M${p[0]} ${p[1]}L${lx} ${ly}" stroke="${col}" stroke-width="2"/><circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${col}"/><circle cx="${lx}" cy="${ly}" r="14" fill="${col}"/>${T(lx,ly+5,n,'#0c1813',13,'middle',900)}`;
 const lab=(lx,ly,a,h,t,col)=>`<text x="${lx}" y="${ly}" fill="${col}" font-size="13" font-weight="800" text-anchor="${a}" stroke="none">${h}</text><text x="${lx}" y="${ly+17}" fill="#c9dcc6" font-size="11.5" font-weight="600" text-anchor="${a}" stroke="none">${t}</text>`;
 const d=P('dial');
 s+=`<path d="M${P('L1')[0]-46} ${P('L1')[1]}L170 18M${P('T1')[0]-46} ${P('T1')[1]}L170 334" stroke="#8a9a90" stroke-width="1.5" stroke-dasharray="4 3"/>`;
 s+=call(P('A1'),540,40,1,'#7ff0b0')+call(P('A2'),540,330,1,'#7ff0b0')+call(P('tr'),540,124,2,'#ffb347')+call(P('br'),540,262,2,'#ffb347')+call([d[0]+56,d[1]],540,d[1],3,'#79d2ff')+call(P('tl'),170,160,4,'#e8ecea')+call(P('k13'),170,92,5,'#d0b3ff')+call(P('k14'),170,262,5,'#d0b3ff');
 s+=lab(562,36,'start','A1 – A2 · SPOEL VAN K1','hier komt de stuurspanning','#8dffc0')+lab(562,326,'start','','(A2 gaat naar 0 V)','#8dffc0')
  +lab(562,120,'start','67 – 68 · TIJDCONTACT NO','maakcontact: sluit vertraagd','#ffc074')+lab(562,258,'start','','schakelt bv. een lamp of spoel','#ffc074')
  +lab(562,d[1]-4,'start','INSTELKNOP T · 1 – 30 s','draai tot de gewenste tijd','#9bdcff')+lab(148,156,'end','55 – 56 · TIJDCONTACT NC','verbreekcontact: opent vertraagd','#eef3f0')
  +lab(148,88,'end','13 – 14 · HULPCONTACT (NO)','schakelt meteen: het overnamecontact','#d0b3ff')+lab(148,258,'end','','14 zit onderaan','#d0b3ff')
  +lab(148,14,'end','1L1 – 6T3 · HOOFDCONTACTEN','voor een motor; hier niet gebruikt','#b7c4bc')+lab(148,330,'end','','2T1 · 4T2 · 6T3 onderaan','#b7c4bc');
 return svg('-80 -16 880 380','Contactor K1 (TeSys LC1D12) met opzetblok LADT2 vooraan: spoel A1–A2, hulpcontact 13–14, hoofdcontacten, tijdcontacten 67–68 en 55–56 en instelknop',s,'dl2-device')};

/* ---------- voorspel de uitgang ---------- */
function outFor(kind,pulses,Tv,end=12){/* geeft lijst [start,eind] van uitgang */const out=[];if(kind==='on'){pulses.forEach(([a,b])=>{if(b-a>=Tv)out.push([a+Tv,b])})}else{let cur=null;pulses.forEach(([a,b])=>{if(cur&&a<=cur[1])cur[1]=Math.min(end,b+Tv);else{if(cur)out.push(cur);cur=[a,Math.min(end,b+Tv)]}});if(cur)out.push(cur)}return out}
function wave(segs,y,col,x0,w,end){let d=`M${x0} ${y}`;segs.forEach(([a,b])=>{const xa=x0+a/end*w,xb=x0+b/end*w;d+=`H${r1(xa)}V${y-24}H${r1(xb)}V${y}`});d+=`H${x0+w}`;return `<path d="${d}" stroke="${col}" stroke-width="3" fill="none"/>`}
function grid(x0,w,end,y1,y2){let s='';for(let i=0;i<=end;i++){const x=x0+i/end*w;s+=`<path d="M${r1(x)} ${y1}V${y2}" stroke="#fff" stroke-opacity="${i%2?.05:.12}"/>`;if(i%2===0)s+=T(x,y2+13,i+' s',C.mut,9)}return s}
window.dlPredictTasks=[{kind:'on',p:[[1,8]],alt:[[[1,8]],[[1,11]]]},{kind:'on',p:[[1,3]],alt:[[[4,6]],[[1,3]]]},{kind:'off',p:[[2,5]],alt:[[[5,8]],[[2,5]]]},{kind:'off',p:[[1,3],[4,6]],alt:[[[1,6]],[[1,6],[7,9]]]}];
window.dlPredictHtml=(i,order)=>{const q=window.dlPredictTasks[i],Tv=3,end=12,x0=120,w=550;const ok=outFor(q.kind,q.p,Tv);const opts=[ok,...q.alt];
 const inSvg=svg('0 0 700 72',`Ingang: ${q.p.map(([a,b])=>`aan van ${a} tot ${b} s`).join(' en ')}`,grid(x0,w,end,12,52)+T(14,46,'spoel · ingang','#8dffc0',12,'start',800)+wave(q.p,48,'#7ff0b0',x0,w,end),'dl2-wave');
 const optSvg=k=>svg('0 0 700 72',`Mogelijke uitgang ${'ABC'[k]}`,grid(x0,w,end,12,52)+T(14,46,`${'ABC'[k]} · uitgang`,C.cur,12,'start',800)+wave(opts[order[k]],48,C.cur,x0,w,end),'dl2-wave');
 return `<article class="dl2-q" data-pq="${i}"><h4>${i+1} · ${q.kind==='on'?'ON-delay':'OFF-delay'} met T = 3 s. Welke uitgang hoort bij deze ingang?</h4><div class="dl2-in">${inSvg}</div><div class="dl2-opts">${[0,1,2].map(k=>`<button type="button" data-pq="${i}" data-po="${k}" data-ok="${order[k]===0}" aria-label="Uitgang ${'ABC'[k]}">${optSvg(k)}</button>`).join('')}</div><p class="dl2-fb" aria-live="polite"></p></article>`};
window.dlMiniHtml=(kind,label)=>{const x0=86,w=300,end=10,p=[[2,6]],o=outFor(kind,p,2.5,end);return svg('0 0 400 104',label,grid(x0,w,end,10,82)+T(8,40,'ingang',C.txt,11,'start',800)+wave(p,40,'#7ff0b0',x0,w,end)+T(8,78,'uitgang',C.txt,11,'start',800)+wave(o,78,C.cur,x0,w,end),'dl2-mini')};
window.dlPredictWhy=['De uitgang gaat 3 s na het inschakelen aan en gaat meteen uit wanneer de spoel afvalt.','De spoel is maar 2 s aan: korter dan T. De ON-delay haalt de tijd niet, de uitgang blijft uit.','De uitgang gaat meteen aan en blijft na het uitschakelen nog 3 s aan (tot 8 s).','De pauze tussen de pulsen (1 s) is korter dan T. De uitgang blijft aan en gaat pas 3 s na de laatste puls uit (9 s).'];

})();
