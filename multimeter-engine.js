/* TSmartLabs · M15 · virtuele multimeter (Elix 15152) + kringsimulator · eigen lesmateriaal */
(()=>{
'use strict';
const MM=window.MM={};
const r1=v=>Math.round(v*10)/10;
const T=(x,y,t,col='#e9f2ea',size=12,anchor='middle',weight=700,extra='')=>`<text x="${r1(x)}" y="${r1(y)}" fill="${col}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" stroke="none" ${extra}>${t}</text>`;
const C={txt:'#e9f2ea',mut:'#9fc79a',wire:'#a9bdb0',live:'#ff7a66',zero:'#6fa8ff',mid:'#ffb347',float:'#7c8a83',green:'#7ff0b0',cur:'#ffb347'};
MM.T=T;MM.r1=r1;MM.C=C;
const BG=`<defs><linearGradient id="mm2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></linearGradient><radialGradient id="mm2Glow"><stop offset="0" stop-color="#ffe27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs>`;
MM.BG=BG;

/* ================= 1. de meter ================= */
const POS=[['o200','200Ω','ohm',200],['o2k','2kΩ','ohm',2e3],['o20k','20kΩ','ohm',2e4],['o200k','200kΩ','ohm',2e5],['o2M','2MΩ','ohm',2e6],['o20M','20MΩ','ohm',2e7],['o200M','200MΩ','ohm',2e8],
 ['v200m','200mV','vdc',.2],['v2','2V','vdc',2],['v20','20V','vdc',20],['v200','200V','vdc',200],['v1000','1000V','vdc',1000],
 ['va750','750V','vac',750],['va200','200V','vac',200],['va20','20V','vac',20],['va2','2V','vac',2],['test','TEST','na'],
 ['ia20m','20mA','iac',.02],['ia200m','200mA','iac',.2],['ia20','20A','iac',20],
 ['id20','20A','idc',20],['id200m','200mA','idc',.2],['id20m','20mA','idc',.02],['id2m','2mA','idc',.002],['id200u','200µA','idc',2e-4],
 ['hfe','hFE','na'],['hz','Hz','na'],['temp','°C/°F','na'],['cap','2000µF','na'],['beep','','beep']];
POS.forEach((p,i)=>{p.ang=-36+i*12;p.i=i});
const P=Object.fromEntries(POS.map(p=>[p[0],p]));
MM.POS=P;MM.POSLIST=POS;
const FN={ohm:'Ω · weerstand',vdc:'V⎓ · gelijkspanning',vac:'V~ · wisselspanning',idc:'A⎓ · gelijkstroom',iac:'A~ · wisselstroom',beep:'doorgang (piep) en diode',na:'niet gebruikt in deze module'};
MM.FN=FN;
function unitFor(fn,range){
 if(fn==='ohm')return range<=200?['Ω',1]:range<=2e5?['kΩ',1e3]:['MΩ',1e6];
 if(fn==='vdc'||fn==='vac')return range<1?['mV',1e-3]:['V',1];
 if(fn==='idc'||fn==='iac')return range<1e-3?['µA',1e-6]:range<1?['mA',1e-3]:['A',1];
 return['',1]}
function fmtVal(v,fn,range){const[u,f]=unitFor(fn,range);const R=Math.round(range/f*1000)/1000;const dec=R>=750?0:R>=200?1:R>=20?2:3;const s=v/f;const max=R>=750?R:R*.9995;
 if(!isFinite(s)||Math.abs(s)>max)return{txt:'OL',unit:u};let t=Math.abs(s).toFixed(dec);return{txt:(s<0&&parseFloat(t)!==0?'-':'')+t,unit:u}}
MM.fmtVal=fmtVal;MM.unitFor=unitFor;
MM.needSocket=pos=>{const p=P[pos];if(!p)return'VΩ';if(p[2]==='idc'||p[2]==='iac')return p[3]>=20?'20A':'mA';return'VΩ'};

/* leest de meter af op basis van de elektrische toestand tussen de pennen */
function meterRead(m,ms){
 if(!m.on)return{off:true,txt:'',unit:'',ann:''};
 const p=P[m.pos],fn=p[2],rg=p[3],both=ms.both;const o={ann:'',beep:false,hint:'',danger:''};
 if(fn==='na')return{...o,txt:'----',unit:'',hint:'Deze stand gebruik je niet in deze module.'};
 if(fn==='vdc'||fn==='vac'){o.ann=fn==='vdc'?'DC':'AC';
  if(m.red!=='VΩ')return{...o,...fmtVal(0,fn,rg),hint:'De rode stekker zit in een stroombus. Voor spanning hoort rood in VΩ.'};
  let v=both&&ms.v!=null?ms.v:0;if(fn==='vac'){v=both?Math.abs(ms.vac||0):0;if(both&&Math.abs(ms.v||0)>.5)o.hint='Je staat op V~ (wisselspanning), maar deze kring werkt met gelijkspanning. Kies V⎓.'}
  const fv=fmtVal(v,fn,rg);if(fv.txt==='OL'&&!o.hint)o.hint='OL bij spanning: de spanning is groter dan het gekozen bereik. Draai naar een groter bereik.';return{...o,...fv}}
 if(fn==='ohm'||fn==='beep'){
  if(m.red!=='VΩ')return{...o,txt:'OL',unit:fn==='ohm'?unitFor(fn,rg)[0]:'Ω',hint:'Voor weerstand en doorgang hoort de rode stekker in VΩ.'};
  if(both&&ms.live)return{...o,txt:'----',unit:'',danger:'live'};
  const R=both?ms.r:Infinity;
  if(fn==='beep'){o.beep=R<40;return{...o,...(R<1999.95?{txt:R.toFixed(1),unit:'Ω'}:{txt:'OL',unit:'Ω'})}}
  return{...o,...fmtVal(R,fn,rg)}}
 if(fn==='idc'||fn==='iac'){o.ann=fn==='idc'?'DC':'AC';const need=rg>=20?'20A':'mA';
  if(m.red==='VΩ')return{...o,...fmtVal(0,fn,rg),hint:`De rode stekker zit in VΩ: zo meet je geen stroom. Steek rood in de ${need}-bus.`};
  if(m.red!==need)return{...o,...fmtVal(0,fn,rg),hint:`Bij dit bereik hoort de rode stekker in de ${need}-bus.`};
  if((need==='mA'&&!m.fuseMA)||(need==='20A'&&!m.fuse20))return{...o,...fmtVal(0,fn,rg),hint:'De zekering in de meter is doorgebrand: de meter meet geen stroom meer.'};
  let i=both?ms.i:0;if(fn==='iac'){if(both&&Math.abs(ms.i)>1e-3)o.hint='Je staat op A~, maar deze kring werkt met gelijkstroom. Kies A⎓.';i=0}const fi=fmtVal(i,fn,rg);if(fi.txt==='OL')o.hint='OL bij stroom: de stroom is groter dan dit bereik. Kies een groter bereik (en de juiste bus).';return{...o,...fi}}
 return{...o,txt:'',unit:''}}
MM.meterRead=meterRead;

const lab=(x,y,t,col,size,anchor)=>T(x,y,t,col,size,anchor,700);
function dcSym(x,y,col,w=10){return `<path d="M${x} ${y}h${w}" stroke="${col}" stroke-width="1.4"/><path d="M${x} ${y+3}h${w}" stroke="${col}" stroke-width="1.4" stroke-dasharray="2 1.4"/>`}
function meterSvg(m,rd,opt={}){const W=340,cx=170,cy=382;let s='';
 s+=`<rect x="4" y="4" width="${W-8}" height="612" rx="38" fill="#f3ae1c" stroke="#b97c0c" stroke-width="3"/><rect x="18" y="16" width="${W-36}" height="588" rx="22" fill="#2c3032" stroke="none"/>`;
 s+=T(34,44,'elix','#ffffff',19,'start',900)+T(80,44,'15152','#ffffff',13,'start',700,'font-style="italic"')+T(W-32,43,'DIGITAL MULTIMETER','#ffffff',8.5,'end',800);
 s+=`<rect x="34" y="56" width="${W-68}" height="116" rx="6" fill="${m.on?'#c7d2bd':'#8f9a89'}" stroke="#15181a" stroke-width="3"/>`;
 if(m.on&&!rd.off){const ink='#22302a';
  s+=T(46,76,'APO',ink,10,'start',800);if(rd.ann)s+=T(46,104,rd.ann,ink,14,'start',900);if(m.hold)s+=T(46,126,'H',ink,13,'start',900);
  if(rd.beep)s+=`<path d="M46 140h6l7-6v20l-7-6h-6z" fill="${ink}" stroke="none"/><path d="M63 138q5 6 0 12M67 134q9 10 0 20" stroke="${ink}" stroke-width="1.8" fill="none"/>`;
  s+=T(W-50,146,rd.txt,'#1b2520',52,'end',700,'font-family="\'Courier New\',monospace"');
  s+=T(W-44,165,rd.unit,ink,14,'end',900);}
 [['POWER',52,'power'],['HOLD',143,'hold'],['MAX',234,'']].forEach(([l,x,act])=>{s+=T(x+27,192,l,'#ffffff',8.5,'middle',800)+`<g ${act?`data-mm-btn="${act}" class="mm2-hit"`:''}><rect x="${x}" y="198" width="54" height="22" rx="6" fill="${act==='hold'&&m.hold||act==='power'&&!m.on?'#ffd36b':'#f3ae1c'}" stroke="#a86f08"/></g>`});
 s+=`<circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="#d39a1a" stroke-width="5" stroke-dasharray="2 3"/>`;
 POS.forEach(p=>{const a=p.ang*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a),alt=Math.abs(cs)>.85&&p.i%2,rr=alt?122:102;
  const x=cx+rr*sn,y=cy-rr*cs+3,anc=Math.abs(sn)<.35?'middle':sn>0?'start':'end',sel=m.pos===p[0],used=p[2]!=='na',col=sel?'#ffd34d':used?'#f1f4f2':'#9aa19d';
  s+=`<path d="M${r1(cx+82*sn)} ${r1(cy-82*cs)}L${r1(cx+(alt?112:91)*sn)} ${r1(cy-(alt?112:91)*cs)}" stroke="${sel?'#ffd34d':'#8d9490'}" stroke-width="${sel?2.4:1}"/>`;
  let t;if(p[0]==='beep'){t=`<path d="M${r1(x-22)} ${r1(y-8)}l7 4-7 4z" fill="${col}" stroke="none"/><path d="M${r1(x-15)} ${r1(y-8)}v8" stroke="${col}" stroke-width="1.3"/><path d="M${r1(x-10)} ${r1(y-8)}q3 4 0 8M${r1(x-6)} ${r1(y-10)}q5 6 0 12" stroke="${col}" stroke-width="1.2" fill="none"/>`}
  else t=T(x,y,p[1],col,sel?10:used?8.6:7.6,anc,sel?900:700);
  const hx=p[0]==='beep'?x-14:anc==='start'?x+12:anc==='end'?x-12:x;
  s+=`<g data-mm-pos="${p[0]}" class="mm2-hit">${t}<circle cx="${r1(hx)}" cy="${r1(y-3)}" r="11" fill="#fff" fill-opacity="0" stroke="none"/></g>`});
 s+=T(cx,cy-138,'Ω','#f1f4f2',13,'middle',900);
 s+=T(W-26,cy-74,'V','#f1f4f2',13,'end',900)+dcSym(W-30,cy-68,'#f1f4f2');
 s+=T(W-24,cy+72,'V~','#f1f4f2',13,'end',900);
 s+=T(cx,cy+142,'A~','#f1f4f2',13,'middle',900);
 s+=T(28,cy+72,'A','#f1f4f2',13,'start',900)+dcSym(29,cy+78,'#f1f4f2');
 const ang=P[m.pos].ang;
 s+=`<circle cx="${cx}" cy="${cy}" r="58" fill="#212426" stroke="#121415" stroke-width="2"/><g data-mm-knob="1" class="mm2-hit" transform="rotate(${ang} ${cx} ${cy})"><rect x="${cx-14}" y="${cy-70}" width="28" height="140" rx="13" fill="#3d4143" stroke="#151718" stroke-width="1.5"/><path d="M${cx-9} ${cy-52}h18" stroke="#55595b" stroke-width="2"/><path d="M${cx-6} ${cy-56}L${cx} ${cy-68}L${cx+6} ${cy-56}Z" fill="#f4f6f5" stroke="none"/></g>`;
 const SK=[['20A',62],['mA',130],['COM',210],['VΩ',278]];
 SK.forEach(([l,x])=>{s+=`<g data-mm-sock="${l}" class="mm2-hit"><circle cx="${x}" cy="560" r="15" fill="#0b0d0e" stroke="${l==='COM'?'#8c9a93':'#c0473a'}" stroke-width="4"/><circle cx="${x}" cy="560" r="6" fill="#2b2e30" stroke="none"/><circle cx="${x}" cy="560" r="21" fill="#fff" fill-opacity="0" stroke="none"/></g>`+T(x,532,l,'#f1f4f2',12,'middle',900)});
 s+=T(96,598,'max 200 mA · 20 A max 10 s',"#c8ccc9",7.5,'middle',700)+T(244,598,'CAT III 600 V',"#c8ccc9",7.5,'middle',700);
 const plug=(x,col)=>`<circle cx="${x}" cy="560" r="11" fill="${col}" stroke="#000" stroke-width="1.5"/><path d="M${x} 571C${x} 590 ${x+(x<170?-8:8)} 600 ${x+(x<170?-14:14)} 620" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 const rx=SK.find(k=>k[0]===m.red)[1];
 s+=plug(210,'#1c1f20')+plug(rx,'#d23a2c');
 return `<svg class="mm2-meter" viewBox="0 0 ${W} 620" role="img" aria-label="Virtuele multimeter Elix 15152: stand ${P[m.pos][1]||'doorgang'}, rode stekker in ${m.red}, display ${rd.txt||'uit'} ${rd.unit||''}">${s}</svg>`}
MM.meterSvg=meterSvg;

/* ================= 2. de rekenkern ================= */
function nodal(nodes,ideal,res,ref,inj){
 const par={};nodes.forEach(n=>par[n]=n);const f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x};
 ideal.forEach(([a,b])=>{const A=f(a),B=f(b);if(A!==B)par[A]=B});
 const R=f(ref),groups=[...new Set(nodes.map(f))].filter(g=>g!==R),idx=new Map(groups.map((g,i)=>[g,i])),n=groups.length;
 const M=Array.from({length:n},()=>new Float64Array(n+1));
 res.forEach(([a,b,g])=>{const A=f(a),B=f(b);if(A===B)return;const i=idx.get(A),j=idx.get(B);if(i!==undefined)M[i][i]+=g;if(j!==undefined)M[j][j]+=g;if(i!==undefined&&j!==undefined){M[i][j]-=g;M[j][i]-=g}});
 for(let i=0;i<n;i++)M[i][i]+=1e-11;
 for(const k in inj){const i=idx.get(f(k));if(i!==undefined)M[i][n]+=inj[k]}
 for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;if(p!==c){const t=M[p];M[p]=M[c];M[c]=t}const d=M[c][c];if(!d)continue;
  for(let r=0;r<n;r++){if(r===c)continue;const fct=M[r][c]/d;if(!fct)continue;for(let k=c;k<=n;k++)M[r][k]-=fct*M[c][k]}}
 const x=groups.map((g,i)=>M[i][i]?M[i][n]/M[i][i]:0);const V={};nodes.forEach(nd=>{const G=f(nd);V[nd]=G===R?0:x[idx.get(G)]});
 return{V,find:f}}
MM.nodal=nodal;

function faultOf(st,id){return st.faults&&st.faults[id]||null}
function closedOf(e,st,coil){const f=faultOf(st,e.id);
 if(e.faultOnly)return f==='closed';
 if(f==='open')return false;if(f==='closed')return true;
 const pr=b=>!!(st.pressed[b]||st.hold[b]);
 switch(e.t){case'wire':return!st.open[e.id];case'no':return pr(e.btn);case'nc':return!pr(e.btn);
  case'kno':return!!(coil[e.coil]||st.manual[e.coil]);case'knc':return!(coil[e.coil]||st.manual[e.coil]);}
 return false}
function resOf(e,st,hot){const f=faultOf(st,e.id);if(e.faultOnly)return f==='closed'?e.r:null;if(f==='open')return null;if(f==='short')return e.rShort||.5;
 if(e.t==='fuse')return st.trip[e.id]?null:(e.r||.05);
 if(e.t==='lamp')return hot?e.rHot:e.rCold;
 if(e.t==='coil'||e.t==='R')return e.r;return null}
const SWT=['wire','no','nc','kno','knc'];

/* stroomkring onder spanning (met de meter erbij) */
function solvePower(sc,st,meterG){
 const nodes=Object.keys(sc.nodes),src=sc.source,on=src&&st.power;let coil={...st.coil},sol,ideal,res;
 for(let it=0;it<10;it++){ideal=[];res=[];
  sc.els.forEach(e=>{if(SWT.includes(e.t)){if(closedOf(e,st,coil))ideal.push([e.a,e.b])}else{const r=resOf(e,st,true);if(r)res.push([e.a,e.b,1/r,e.id])}});
  if(meterG&&st.probe.red&&st.probe.black)res.push([st.probe.red,st.probe.black,meterG,'meter']);
  (st.extraRes||[]).forEach(x=>res.push(x));
  const inj={};if(on){res.push([src.p,src.n,1/.05,'src']);inj[src.p]=src.v/.05}
  sol=nodal(nodes,ideal,res,src?src.n:nodes[0],inj);
  const nc={...coil};let same=true;
  sc.els.forEach(e=>{if(e.t!=='coil')return;const r=resOf(e,st,true);const v=r?Math.abs(sol.V[e.a]-sol.V[e.b]):0;const was=!!coil[e.coil];const now=was?v>8:v>16.8;nc[e.coil]=now;if(now!==was)same=false});
  coil=nc;if(same)break}
 sol.coil=coil;sol.ideal=ideal;sol.res=res;sol.on=on;
 sol.Isrc=on?(src.v-(sol.V[src.p]-sol.V[src.n]))/.05:0;
 sol.Im=(meterG&&st.probe.red&&st.probe.black)?(sol.V[st.probe.red]-sol.V[st.probe.black])*meterG:0;
 sol.Ifuse={};sc.els.forEach(e=>{if(e.t==='fuse'){const r=resOf(e,st,true);sol.Ifuse[e.id]=r?(sol.V[e.a]-sol.V[e.b])/r:0}});
 return sol}
/* weerstand tussen twee punten (spanningsloos) */
function solveOhm(sc,st,a,b){const nodes=Object.keys(sc.nodes);const ideal=[],res=[];const coil={};
 sc.els.forEach(e=>{if(SWT.includes(e.t)){if(closedOf(e,st,coil))ideal.push([e.a,e.b])}else{const r=resOf(e,st,false);if(r)res.push([e.a,e.b,1/r])}});
 (st.extraRes||[]).forEach(x=>res.push(x));
 const sol=nodal(nodes,ideal,res,b,{[a]:1});if(sol.find(a)===sol.find(b))return 0;const R=sol.V[a];return R>1e9?Infinity:R}
MM.solvePower=solvePower;MM.solveOhm=solveOhm;

/* ================= 3. schemasymbolen (donkere stijl) ================= */
const S={};
S.wire=(d,col=C.wire,w=2.5,extra='')=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
S.dot=(x,y,col=C.wire)=>`<circle cx="${x}" cy="${y}" r="4" fill="${col}"/>`;
S.lbl=(x,y,t,anchor='end',col=C.txt,size=14)=>T(x,y,t,col,size,anchor,800);
S.klem=(x,y,t,anchor='start',dx=8)=>T(x+(anchor==='start'?dx:-dx),y+4,t,C.mut,10.5,anchor,700);
/* contact: NO of NC, verticaal van y1 tot y2; act = 'push' | 'k' */
S.contact=(x,y1,y2,closed,nc,col=C.wire,act='',btn='')=>{const a=y1+14,b=y2-14;let s=S.wire(`M${x} ${y1}V${a}M${x} ${b}V${y2}`,col);
 let tip;if(nc){s+=S.wire(`M${x} ${a}H${x+12}`,col);tip=closed?[x+13,a-1]:[x-12,a+7]}else{tip=closed?[x+1,a]:[x-15,a+4]}
 s+=S.wire(`M${x} ${b}L${tip[0]} ${tip[1]}`,col,2.6);
 const mx=r1((x+tip[0])/2-2),my=r1((b+tip[1])/2);
 if(act==='push'){s+=`<path d="M${mx} ${my}H${x-40}" stroke="${C.txt}" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${x-40} ${my-8}V${my+8}M${x-40} ${my-8}h-6M${x-40} ${my+8}h-6" stroke="${C.txt}" stroke-width="2" fill="none"/>`}
 if(act==='k')s+=`<path d="M${mx} ${my}H${x-26}" stroke="${C.txt}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
 if(btn)s=`<g data-btn="${btn}" class="mm2-btn">${s}<rect x="${x-56}" y="${y1}" width="74" height="${y2-y1}" fill="#fff" fill-opacity="0"/></g>`;
 return s};
S.coil=(x,y,on,label='K1')=>`<rect x="${x-28}" y="${y}" width="56" height="30" rx="2" fill="${on?'#2f8a4f':'#0f1d17'}" stroke="${on?'#7ff0b0':C.txt}" stroke-width="2"/>`+(on?T(x,y+20,'AAN','#eafff1',10,'middle',900):'')+S.lbl(x-36,y+20,label);
S.lamp=(x,y,on,label)=>(on?`<circle cx="${x}" cy="${y}" r="40" fill="url(#mm2Glow)"/>`:'')+`<circle cx="${x}" cy="${y}" r="17" fill="${on?'#ffe27a':'#0f1d17'}" stroke="${on?'#fff1b0':C.txt}" stroke-width="2.2"/><path d="M${x-12} ${y-12}L${x+12} ${y+12}M${x+12} ${y-12}L${x-12} ${y+12}" stroke="${on?'#7a5a00':C.txt}" stroke-width="2"/>`+(label?S.lbl(x-26,y+5,label):'');
S.fuse=(x,y1,y2,ok=true,label='F1')=>{const m=(y1+y2)/2;return S.wire(`M${x} ${y1}V${m-17}M${x} ${m+17}V${y2}`)+`<rect x="${x-7}" y="${m-17}" width="14" height="34" fill="#0f1d17" stroke="${C.txt}" stroke-width="2"/><path d="M${x} ${m-17}V${m+17}" stroke="${ok?C.txt:'#0f1d17'}" stroke-width="1.6"/>`+S.lbl(x-14,m+5,label)};
S.R=(x,y1,y2,label)=>{const m=(y1+y2)/2;return S.wire(`M${x} ${y1}V${m-20}M${x} ${m+20}V${y2}`)+`<rect x="${x-9}" y="${m-20}" width="18" height="40" fill="#0f1d17" stroke="${C.txt}" stroke-width="2"/>`+(label?S.lbl(x-16,m+5,label):'')};
S.wnr=(x,y,n)=>`<rect x="${x-9}" y="${y-8}" width="18" height="15" rx="7" fill="#24423a" stroke="#4f7a64"/>`+T(x,y+3.5,n,'#cfe9d6',9.5,'middle',800);
MM.S=S;

/* ================= 4. een simulatie op de pagina zetten ================= */
MM.mount=(root,sc,opt={})=>{if(!root)return null;
 const st={meter:{pos:opt.pos||'v20',red:opt.red||'VΩ',on:true,fuseMA:true,fuse20:true,hold:false,holdRd:null},probe:{red:null,black:null},pt:{red:null,black:null},active:'red',power:sc.source?(opt.power!==false):false,
  pressed:{},hold:{},manual:{},open:{},faults:opt.faults||{},coil:{},trip:{},supplyTrip:false,showPot:!!opt.showPot,count:0,extraRes:[],flags:{}};
 const api={st,sc,root};
 root.classList.add('mm2-sim');
 root.innerHTML=`<div class="mm2-grid"><div class="mm2-stage"></div><div class="mm2-meterbox"></div></div><div class="mm2-bar"></div><div class="mm2-status" aria-live="polite"></div>`;
 const stage=root.querySelector('.mm2-stage'),mbox=root.querySelector('.mm2-meterbox'),bar=root.querySelector('.mm2-bar'),status=root.querySelector('.mm2-status');
 const termLabel=n=>{const col=st.probe.red===n?'red':st.probe.black===n?'black':null;const t=col!=null&&sc.terms[st.pt[col]]&&sc.terms[st.pt[col]].n===n?sc.terms[st.pt[col]]:(sc.terms||[]).find(t=>t.n===n);return t&&t.l||n};
 function meterG(){const r=st.meter.red;if(r==='mA')return st.meter.fuseMA?1/4.5:0;if(r==='20A')return st.meter.fuse20?1/.05:0;return 1e-7}
 function compute(){let ev=[];let sol;
  for(let k=0;k<4;k++){sol=solvePower(sc,st,meterG());let again=false;
   const cand=[];
   if(st.meter.red==='mA'&&st.meter.fuseMA)cand.push([Math.abs(sol.Im)/.2,'fuseMA']);
   if(st.meter.red==='20A'&&st.meter.fuse20)cand.push([Math.abs(sol.Im)/20,'fuse20']);
   sc.els.forEach(e=>{if(e.t==='fuse'&&!st.trip[e.id])cand.push([Math.abs(sol.Ifuse[e.id]||0)/(e.rating||2),'trip:'+e.id])});
   if(sol.on)cand.push([sol.Isrc/6,'supply']);
   cand.sort((a,b)=>b[0]-a[0]);if(!cand.length||cand[0][0]<=1)break;const w=cand[0][1];ev.push(w);
   if(w==='fuseMA')st.meter.fuseMA=false;else if(w==='fuse20')st.meter.fuse20=false;else if(w==='supply'){st.power=false;st.supplyTrip=true}else st.trip[w.slice(5)]=true}
  st.coil=sol.coil;
  const both=!!(st.probe.red&&st.probe.black);const ms={both,live:false,v:null,r:null,i:0};
  if(both){ms.v=sol.on?sol.V[st.probe.red]-sol.V[st.probe.black]:0;ms.i=st.meter.red==='VΩ'?0:sol.Im;ms.live=!!sol.on;ms.r=ms.live?null:solveOhm(sc,st,st.probe.red,st.probe.black);if(ms.r!=null&&isFinite(ms.r))ms.r+=(opt.leadR??.3)}
  let rd=meterRead(st.meter,ms);if(st.meter.hold&&st.meter.holdRd)rd={...st.meter.holdRd,beep:false};
  api.sol=sol;api.ms=ms;api.rd=rd;if(ev.length)api.events=(api.events||[]).concat(ev);return ev}
 api.compute=compute;
 /* reachability for potential colouring */
 function floatSet(sol){const adj={};const add=(a,b)=>{(adj[a]=adj[a]||[]).push(b);(adj[b]=adj[b]||[]).push(a)};sol.ideal.forEach(([a,b])=>add(a,b));sol.res.forEach(([a,b,g,id])=>{if(id!=='meter'&&id!=='src')add(a,b)});
  const seen=new Set();const q=[];if(sc.source){q.push(sc.source.p,sc.source.n)}q.forEach(n=>seen.add(n));while(q.length){const n=q.shift();(adj[n]||[]).forEach(m=>{if(!seen.has(m)){seen.add(m);q.push(m)}})}return seen}
 function potCol(n){const sol=api.sol;if(!st.showPot||!sol||!sol.on)return C.wire;if(!api._reach)api._reach=floatSet(sol);if(!api._reach.has(n))return C.float;const v=sol.V[n]-sol.V[sc.source.n];return v>sc.source.v*.85?C.live:v<.8?C.zero:C.mid}
 api.potCol=potCol;
 function ctx(){const sol=api.sol;return{st,sol,on:!!(sol&&sol.on),V:n=>sol.V[n],potCol,coil:c=>!!sol.coil[c],
  lampOn:id=>{const e=sc.els.find(x=>x.id===id);if(!sol.on||!e)return false;const r=resOf(e,st,true);return!!r&&Math.abs(sol.V[e.a]-sol.V[e.b])>sc.source.v*.5},
  closed:id=>{const e=sc.els.find(x=>x.id===id);return closedOf(e,st,sol.coil)},open:id=>!!st.open[id],pressed:b=>!!(st.pressed[b]||st.hold[b]),manual:c=>!!st.manual[c]}}
 function probeSvg(){let s='';const pr=(n,col,side)=>{const t=sc.terms[st.pt[col]];if(!t)return'';const vb=sc.vb.split(' ').map(Number),x=t.x,y=t.y,dx=side*30,dy=side>0?(y<vb[1]+75?44:-44):(y>vb[1]+vb[3]-75?-44:44);
   return `<g class="mm2-probe" pointer-events="none"><path d="M${x+side*3} ${y+(dy<0?-4:4)}L${x+dx} ${y+dy}L${x+dx*1.45} ${y+dy*1.5}" stroke="#e9f2ea" stroke-opacity=".85" stroke-width="${col==='red'?0:11}" fill="none" stroke-linecap="round"/><path d="M${x+side*3} ${y+(dy<0?-4:4)}L${x+dx} ${y+dy}" stroke="${col==='red'?'#d23a2c':'#151819'}" stroke-width="8" stroke-linecap="round"/><path d="M${x+dx} ${y+dy}L${x+dx*1.45} ${y+dy*1.5}" stroke="${col==='red'?'#d23a2c':'#151819'}" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y}L${x+side*5} ${y-7}" stroke="#d9dedb" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="#ffffff"/>${T(x+dx+side*10,y+dy+(dy<0?2:12),col==='red'?'+':'COM',col==='red'?'#ff8f80':'#e1e6e3',col==='red'?14:9,side>0?'start':'end',900)}</g>`};
  if(st.probe.red)s+=pr(st.probe.red,'red',1);if(st.probe.black)s+=pr(st.probe.black,'black',-1);return s}
 function termsSvg(){return(sc.terms||[]).map((t,i)=>`<g class="mm2-term${st.pt.red===i||st.pt.black===i?' on':''}" data-term="${i}"><circle cx="${t.x}" cy="${t.y}" r="11" fill="#fff" fill-opacity="0"/><circle class="mm2-term-dot" cx="${t.x}" cy="${t.y}" r="4.5"/><title>${t.l||t.n}</title></g>`).join('')}
 function wiresSvg(c){return(sc.wires||[]).map(w=>{const a=w.a,col=potCol(a)===C.float&&potCol(w.b)!==C.float?potCol(w.b):potCol(a);const op=st.open[w.id];
   let s=`<g ${w.openable?`data-wire="${w.id}" class="mm2-wire-hit"`:''}>${S.wire(w.d,op?'#5d7066':col,2.6)}${w.openable?`<path d="${w.d}" stroke="#fff" stroke-opacity="0" stroke-width="16" fill="none"/>`:''}`;
   if(op&&w.cut){const[x,y]=w.cut;s+=`<rect x="${x-9}" y="${y-9}" width="18" height="18" fill="#132a20"/><circle cx="${x}" cy="${y-9}" r="3" fill="${C.mid}"/><circle cx="${x}" cy="${y+9}" r="3" fill="${C.mid}"/>`}
   if(w.nr&&w.mid)s+=S.wnr(w.mid[0],w.mid[1],w.nr);return s+'</g>'}).join('')}
 function render(){api._reach=null;compute();const c=ctx();
  stage.innerHTML=`<svg class="mm2-svg" viewBox="${sc.vb}" role="img" aria-label="${sc.label||'Schakeling'}">${BG}<rect x="${sc.vb.split(' ')[0]}" y="${sc.vb.split(' ')[1]}" width="${sc.vb.split(' ')[2]}" height="${sc.vb.split(' ')[3]}" fill="url(#mm2Bg)"/>${wiresSvg(c)}${sc.draw(c)}${termsSvg()}${probeSvg()}</svg>`;
  mbox.innerHTML=meterSvg(st.meter,api.rd);
  renderBar();renderStatus();logIt();opt.onUpdate&&opt.onUpdate(api)}
 api.log=[];
 function logIt(){const p=st.probe;if(!p.red||!p.black||!st.meter.on)return;const rd=api.rd;if(rd.danger)return;const key=[p.red,p.black,st.meter.pos,st.meter.red,rd.txt,st.power].join('|');if(api._lastKey===key)return;api._lastKey=key;
  api.log.unshift({red:termLabel(p.red),black:termLabel(p.black),stand:(P[st.meter.pos][1]||'doorgang')+' · rood '+st.meter.red,val:(rd.txt||'')+' '+(rd.unit||''),power:!!(sc.source&&st.power)});if(api.log.length>12)api.log.pop();
  if(opt.logEl){const el=typeof opt.logEl==='string'?document.querySelector(opt.logEl):opt.logEl;if(el)el.innerHTML=api.log.map((l,i)=>`<tr${i===0?' class="new"':''}><td>${l.red}</td><td>${l.black}</td><td>${l.stand}</td><td><b>${l.val}</b></td><td>${sc.source?(l.power?'aan':'uit'):'—'}</td></tr>`).join('')}}
 api.render=render;
 function btn(id,label,pressed,extra=''){return `<button type="button" data-ctl="${id}" ${pressed!==undefined?`aria-pressed="${!!pressed}"`:''} ${extra}>${label}</button>`}
 function renderBar(){let h=`<div class="mm2-group"><span>Pennen</span>${btn('pr','<i class="mm2-pen red"></i> rode pen',st.active==='red')}${btn('pb','<i class="mm2-pen black"></i> zwarte pen',st.active==='black')}${btn('px','pennen weg')}</div>`;
  if(sc.source)h+=`<div class="mm2-group"><span>Voeding ${sc.source.v} V</span>${btn('pw',st.power?'AAN · schakel uit':'UIT · schakel in',st.power)}</div>`;
  const hb=(sc.buttons||[]).map(b=>btn('h:'+b.id,b.toggle?`${b.id} ${st.hold[b.id]?'AAN (gesloten)':'UIT (open)'}`:`${b.id} ${st.hold[b.id]?'ingedrukt':'vasthouden'}`,st.hold[b.id])).join('');
  const mk=(sc.manual||[]).map(k=>btn('m:'+k,`${k} manueel ${st.manual[k]?'ingedrukt':'indrukken'}`,st.manual[k])).join('');
  if(hb||mk)h+=`<div class="mm2-group"><span>Bedienen</span>${hb}${mk}</div>`;
  const tr=Object.keys(st.trip).filter(k=>st.trip[k]);if(tr.length||!st.meter.fuseMA||!st.meter.fuse20||st.supplyTrip)h+=`<div class="mm2-group warn"><span>Herstel</span>${btn('fix','zekering(en) vervangen · voeding resetten')}</div>`;
  if(opt.potToggle)h+=`<div class="mm2-group"><span>Hulp</span>${btn('pot','kleur volgens potentiaal',st.showPot)}</div>`;
  if(opt.extraBar)h+=opt.extraBar(api);
  bar.innerHTML=h}
 function renderStatus(){const p=st.probe,rd=api.rd;let h=`<b>Rode pen:</b> ${p.red?termLabel(p.red):'—'} · <b>Zwarte pen:</b> ${p.black?termLabel(p.black):'—'} · <b>Stand:</b> ${P[st.meter.pos][1]||'doorgang'} (${FN[P[st.meter.pos][2]]}) · <b>rood in</b> ${st.meter.red}`;
  const msg=[];
  if(rd.danger==='live')msg.push('<em class="bad">Stop! Je meet weerstand of doorgang op een kring onder spanning. Schakel eerst de voeding uit en controleer dat de kring spanningsloos is.</em>');
  if(rd.hint)msg.push(rd.hint);
  (api.events||[]).forEach(e=>{if(e==='fuseMA')msg.push('<em class="bad">Pang! De stroom door de meter was groter dan 200 mA: de zekering van de mA-bus is doorgebrand. Een stroommeter mag nooit parallel over een spanning staan.</em>');
   if(e==='fuse20')msg.push('<em class="bad">De zekering van de 20A-bus is doorgebrand.</em>');
   if(e.startsWith('trip:'))msg.push(`<em class="bad">Kortsluiting: zekering ${e.slice(5)} is doorgeslagen.</em>`);
   if(e==='supply')msg.push('<em class="bad">Kortsluiting: de voeding schakelt af door overbelasting.</em>');
   if(e==='manual')msg.push('<em class="bad">Een contactor manueel indrukken doe je enkel op een spanningsloze schakeling. Schakel eerst de voeding uit.</em>')});
  api.events=[];
  if(opt.statusExtra){const x=opt.statusExtra(api);if(x)msg.push(x)}
  status.innerHTML=h+(msg.length?`<div class="mm2-msg">${msg.join('<br>')}</div>`:'')}
 /* gebeurtenissen */
 function place(i){const a=st.active,n=sc.terms[i].n;st.pt[a]=i;if(st.probe[a]!==n){st.probe[a]=n;if(st.probe.red&&st.probe.black)st.count++}
  if(a==='red'&&!st.probe.black)st.active='black';else if(a==='black'&&!st.probe.red)st.active='red';st.meter.holdRd=null;render()}
 api.place=(lbl,col)=>{if(col)st.active=col;const i=sc.terms.findIndex(t=>t.l===lbl||t.n===lbl);if(i>=0)place(i)};
 stage.addEventListener('click',e=>{const t=e.target.closest('[data-term]');if(t){place(+t.dataset.term);return}
  const w=e.target.closest('[data-wire]');if(w){st.open[w.dataset.wire]=!st.open[w.dataset.wire];render();return}
  if(opt.onStageClick)opt.onStageClick(e,api)});
 stage.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-btn]');if(!b)return;e.preventDefault();const bd=(sc.buttons||[]).find(x=>x.id===b.dataset.btn);if(bd&&bd.toggle){st.hold[bd.id]=!st.hold[bd.id];render();return}st.pressed[b.dataset.btn]=true;render();
  const up=()=>{st.pressed={};render();window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)};window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)});
 mbox.addEventListener('click',e=>{const m=st.meter;const pos=e.target.closest('[data-mm-pos]'),sk=e.target.closest('[data-mm-sock]'),kn=e.target.closest('[data-mm-knob]'),bt=e.target.closest('[data-mm-btn]');
  if(pos)m.pos=pos.dataset.mmPos;else if(kn)m.pos=POS[(P[m.pos].i+1)%POS.length][0];else if(sk){if(sk.dataset.mmSock!=='COM')m.red=sk.dataset.mmSock}
  else if(bt){if(bt.dataset.mmBtn==='power')m.on=!m.on;if(bt.dataset.mmBtn==='hold'){m.hold=!m.hold;m.holdRd=m.hold?api.rd:null}}else return;
  if(!bt)m.holdRd=m.hold?m.holdRd:null;render()});
 bar.addEventListener('click',e=>{const b=e.target.closest('[data-ctl]');if(!b)return;const c=b.dataset.ctl;
  if(c==='pr')st.active='red';else if(c==='pb')st.active='black';else if(c==='px'){st.probe={red:null,black:null};st.pt={red:null,black:null};st.active='red'}
  else if(c==='pw'){st.power=!st.power;st.supplyTrip=false}
  else if(c.startsWith('h:'))st.hold[c.slice(2)]=!st.hold[c.slice(2)];
  else if(c.startsWith('m:')){const k=c.slice(2);if(st.power&&!st.manual[k]){api.events=['manual']}else st.manual[k]=!st.manual[k]}
  else if(c==='fix'){st.trip={};st.meter.fuseMA=true;st.meter.fuse20=true;st.supplyTrip=false}
  else if(c==='pot')st.showPot=!st.showPot;
  else if(opt.onBar){opt.onBar(c,api)}
  render()});
 render();return api};
})();
