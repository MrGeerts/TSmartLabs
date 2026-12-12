/* TSmartLabs · M21 Kastgenerator · kern v2 (configurator met kleurgroepen) · eigen lesmateriaal */
(()=>{
'use strict';
const KG=window.KG={};
const r1=v=>Math.round(v*10)/10;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=(x,y,t,col='#26332c',size=11,anchor='middle',weight=700,extra='')=>`<text x="${r1(x)}" y="${r1(y)}" fill="${col}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="Arial,sans-serif" ${extra}>${t}</text>`;
KG.T=T;KG.esc=esc;
const uid=p=>p+Math.random().toString(36).slice(2,8);

/* ---------------- gegevens ---------------- */
KG.KASTEN=[
 {id:'k1x13',name:'Geerts Electro opbouwkast 1 rij',rows:1,cols:13},
 {id:'k2x13',name:'Geerts Electro opbouwkast 2 rijen',rows:2,cols:13},
 {id:'k3x13',name:'Geerts Electro opbouwkast 3 rijen',rows:3,cols:13},
 {id:'k4x13',name:'Geerts Electro opbouwkast 4 rijen',rows:4,cols:13},
 {id:'k3x18',name:'Geerts Electro opbouwkast 3 rijen breed',rows:3,cols:18},
 {id:'k4x18',name:'Geerts Electro opbouwkast 4 rijen breed',rows:4,cols:18},
 {id:'k5x18',name:'Geerts Electro opbouwkast 5 rijen breed',rows:5,cols:18},
 {id:'k6x18',name:'Geerts Electro opbouwkast 6 rijen breed',rows:6,cols:18}];
KG.kast=id=>KG.KASTEN.find(k=>k.id===id)||KG.KASTEN[3];
KG.dim=K=>({b:K.cols*18+90,h:K.rows*150+100});

KG.TYPES={
 hoofd:{name:'Hoofddifferentieel 300 mA',kind:'rcd',def:{mA:300,In:40,rtype:'A',poles:2}},
 rcd30:{name:'Differentieelschakelaar 30 mA',kind:'rcd',def:{mA:30,In:40,rtype:'A',poles:2}},
 mcb1:{name:'Automaat 1P+N',kind:'mcb',w:1,def:{In:20,curve:'C',kt:'stopcontacten',mm:2.5,name:'',pts:6}},
 mcb2:{name:'Automaat 2P',kind:'mcb',w:2,def:{In:20,curve:'C',kt:'stopcontacten',mm:2.5,name:'',pts:6}},
 mcb4:{name:'Automaat 4P',kind:'mcb',w:4,def:{In:16,curve:'C',kt:'warmtepomp',mm:2.5,name:'',pts:6}},
 spd:{name:'Overspanningsbeveiliger type 2',kind:'spd',def:{poles:2,link:''}},
 dim1:{name:'Niko modulaire dimmer 330-00700',kind:'dim',w:1,def:{model:'330',link:'',lamp:'led',W:150}},
 dim6:{name:'Niko universele dimmer 65-410',kind:'dim',w:6,def:{model:'410',link:'',lamp:'halogeen',W:600}},
 stopc:{name:'Modulair stopcontact',kind:'acc',w:3,def:{link:''}},
 bel:{name:'Beltrafo 8-12 V',kind:'acc',w:2,def:{link:''}},
 klem:{name:'Klemmenstrook (doorverbindingsklemmen)',kind:'klem',w:1,def:{kl:['bruin','blauw','gg']}},
 aard:{name:'Aardingsklem (PE-verzamelklem)',kind:'aard',w:4,def:{mw:4}},
 blind:{name:'Afdekstrook (1 module)',kind:'blind',w:1,def:{}}};
KG.klemList=d=>Array.isArray(d.kl)?d.kl:['grijs','blauw','gg'];
KG.w=d=>{const k=KG.TYPES[d.t].kind;if(k==='rcd'||k==='spd')return d.poles===4?4:2;if(k==='klem')return Math.max(1,Math.ceil(KG.klemList(d).length/3));if(k==='aard')return [2,4,6,8].includes(d.mw)?d.mw:4;return KG.TYPES[d.t].w};
KG.kind=d=>KG.TYPES[d.t].kind;
KG.poleLabel=d=>d.t==='mcb1'?'1P+N':d.t==='mcb2'?'2P':d.t==='mcb4'?'4P':(d.poles||2)+'P';

KG.KT={
 verlichting:{label:'Verlichting',In:16,mm:1.5,maxIn:16,minMm:1.5,need30:true},
 stopcontacten:{label:'Stopcontacten',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:true,pts:true},
 gemengd:{label:'Gemengd (licht + stopcontacten)',In:16,mm:2.5,maxIn:16,minMm:2.5,need30:true,pts:true},
 badkamer:{label:'Badkamer',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:true},
 wasmachine:{label:'Wasmachine',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:true},
 droogkast:{label:'Droogkast',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:true},
 vaatwasser:{label:'Vaatwasser',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:true},
 buiten:{label:'Buitenverlichting / tuin',In:16,mm:1.5,maxIn:16,minMm:1.5,need30:true},
 oven:{label:'Oven',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:false},
 kookplaat:{label:'Kookplaat',In:32,mm:6,maxIn:40,minMm:6,need30:false,two:true},
 boiler:{label:'Boiler',In:20,mm:2.5,maxIn:20,minMm:2.5,need30:false},
 verwarming:{label:'Verwarming',In:20,mm:2.5,maxIn:32,minMm:2.5,need30:false},
 warmtepomp:{label:'Warmtepomp',In:16,mm:2.5,maxIn:32,minMm:2.5,need30:false},
 laadpaal:{label:'Laadpaal',In:32,mm:6,maxIn:40,minMm:6,need30:true,own:true,two:true},
 spd:{label:'Voorbeveiliging overspanningsbeveiliger',In:20,mm:6,maxIn:32,minMm:2.5,need30:false}};
KG.MAXMM={1.5:16,2.5:20,4:25,6:40,10:63};
KG.IN=[6,10,16,20,25,32,40];
KG.MM=[1.5,2.5,4,6,10];
KG.GCOL=['#1d1f1e','#1f6fd6','#f2b705','#22a33a','#18bfd2','#7a4a24','#8b4fd8','#d8463a','#ff8a1f','#d24f9b'];
KG.GNAME=['zwart','blauw','geel','groen','cyaan','bruin','paars','rood','oranje','roze'];
const darkText=c=>['#f2b705','#18bfd2','#ff8a1f','#c9ced2'].includes(c);

KG.SCEN=[
 {id:'vrij',name:'Vrij ontwerp',text:'Ontwerp je eigen kast. De controle volgt de algemene regels.'},
 {id:'studio',name:'Opdracht 1 · Studio',text:'Een studio met leefruimte, kitchenette en badkamer. Voorzie: 2 verlichtingskringen, 3 stopcontactkringen, de badkamer, een wasmachine en een kookplaat.',req:{verlichting:2,stopcontacten:3,badkamer:1,wasmachine:1,kookplaat:1},spd:false,dim:0},
 {id:'rij',name:'Opdracht 2 · Rijwoning',text:'Een rijwoning met 3 slaapkamers. Voorzie: 4 verlichtingskringen (de living wordt gedimd met een Niko modulaire dimmer), 6 stopcontactkringen, badkamer, wasmachine, droogkast, vaatwasser, oven, kookplaat, boiler, een beltrafo en een overspanningsbeveiliger.',req:{verlichting:4,stopcontacten:6,badkamer:1,wasmachine:1,droogkast:1,vaatwasser:1,oven:1,kookplaat:1,boiler:1},spd:true,dim:1,bel:1},
 {id:'laad',name:'Opdracht 3 · Woning met laadpaal (3-fase)',text:'Een vrijstaande woning met een driefasige aansluiting 3N400 V. Voorzie: 5 verlichtingskringen (2 gedimd met Niko modulaire dimmers), 7 stopcontactkringen, buitenverlichting, badkamer, wasmachine, droogkast, vaatwasser, oven, kookplaat, een warmtepomp (4P), een laadpaal met eigen differentieel en een overspanningsbeveiliger.',req:{verlichting:5,stopcontacten:7,buiten:1,badkamer:1,wasmachine:1,droogkast:1,vaatwasser:1,oven:1,kookplaat:1,warmtepomp:1,laadpaal:1},spd:true,dim:2,phases:3}];

KG.make=(t,extra={})=>({id:uid('d'),t,row:0,pos:0,par:'',...JSON.parse(JSON.stringify(KG.TYPES[t].def)),...extra});

/* ---------------- analyse (expliciete koppeling) ---------------- */
KG.order=st=>st.devs.slice().sort((a,b)=>a.row-b.row||a.pos-b.pos);
KG.analyse=st=>{const ord=KG.order(st),byId=Object.fromEntries(st.devs.map(d=>[d.id,d]));
 const main=st.devs.find(d=>d.t==='hoofd')||st.devs.find(d=>KG.kind(d)==='rcd'&&!byId[d.par])||null;
 const groups=[];if(main)groups.push(main);st.devs.forEach(d=>{if(KG.kind(d)==='rcd'&&d!==main)groups.push(d)});
 const group={},letters={};let L=0;
 const par=d=>{const p=byId[d.par];return p&&KG.kind(p)==='rcd'?p.id:null};
 st.devs.forEach(d=>{const k=KG.kind(d);if(k==='rcd'){group[d.id]=d.id;d._parent=d===main?null:(par(d)||(main?main.id:null))}else if(k==='mcb'||k==='spd')group[d.id]=par(d)});
 st.devs.forEach(d=>{const k=KG.kind(d);if(k==='dim'||k==='acc'){const m=byId[d.link];group[d.id]=m?group[m.id]||null:null}if(k==='klem'||k==='blind'||k==='aard')group[d.id]=null});
 ord.forEach(d=>{if(KG.kind(d)==='mcb'){letters[d.id]=L<26?String.fromCharCode(65+L):'A'+String.fromCharCode(65+L-26);L++}});
 const gcol={};groups.forEach((g,i)=>gcol[g.id]=i===0&&g===main?KG.GCOL[0]:KG.GCOL[1+((i-(main?1:0))%(KG.GCOL.length-1))]);
 const gname={};groups.forEach((g,i)=>gname[g.id]=g===main?'Hoofddifferentieel':'Δ'+i);
 return{ord,main,group,letters,groups,gcol,gname,byId}};
KG.free=st=>{const K=KG.kast(st.kast);let used=0;st.devs.forEach(d=>{if(d.t!=='blind')used+=KG.w(d)});return{total:K.rows*K.cols,used}};
KG.fits=(st,row,pos,w,ignore)=>{const K=KG.kast(st.kast);if(row<0||row>=K.rows||pos<0||pos+w>K.cols)return false;return!st.devs.some(d=>d.id!==ignore&&d.row===row&&pos<d.pos+KG.w(d)&&d.pos<pos+w)};
KG.firstFree=(st,w,from)=>{const K=KG.kast(st.kast);let r0=from?from.row:0,p0=from?from.pos:0;for(let r=r0;r<K.rows;r++)for(let p=(r===r0?p0:0);p+w<=K.cols;p++)if(KG.fits(st,r,p,w))return{row:r,pos:p};if(from)return KG.firstFree(st,w,null);return null};

/* ---------------- automatisch schikken ---------------- */
KG.sequence=st=>{const A=KG.analyse(st),used=new Set(),seq=[];const push=d=>{if(d&&!used.has(d.id)){used.add(d.id);seq.push(d)}};
 const byPos=a=>a.slice().sort((x,y)=>x.row-y.row||x.pos-y.pos);
 const kids=gid=>byPos(st.devs.filter(d=>KG.kind(d)==='mcb'&&A.group[d.id]===gid&&d.kt!=='spd'));
 const acc=gid=>byPos(st.devs.filter(d=>(KG.kind(d)==='dim'||KG.kind(d)==='acc')&&A.group[d.id]===gid));
 if(A.main){push(A.main);st.devs.filter(d=>d.t==='spd').forEach(s=>{push(A.byId[s.link]);push(s)});st.devs.filter(d=>d.kt==='spd').forEach(push);kids(A.main.id).forEach(push);acc(A.main.id).forEach(push)}
 A.groups.filter(g=>g!==A.main).forEach(g=>{push(g);kids(g.id).forEach(push);acc(g.id).forEach(push)});
 byPos(st.devs).filter(d=>!used.has(d.id)&&KG.kind(d)!=='klem'&&KG.kind(d)!=='blind'&&KG.kind(d)!=='aard').forEach(push);
 byPos(st.devs).filter(d=>KG.kind(d)==='aard').forEach(push);byPos(st.devs).filter(d=>KG.kind(d)==='klem').forEach(push);byPos(st.devs).filter(d=>KG.kind(d)==='blind').forEach(push);return seq};
const pack=(seq,K)=>{let r=0,p=0;const out=[];for(const d of seq){const w=KG.w(d);if(w>K.cols)return null;if(p+w>K.cols){r++;p=0}if(r>=K.rows)return null;out.push([d,r,p]);p+=w}return out};
KG.bySize=()=>KG.KASTEN.slice().sort((a,b)=>a.rows*a.cols-b.rows*b.cols||a.cols-b.cols);
/* geeft {ok,upsized} terug */
KG.arrange=(st,allowUp=true)=>{const seq=KG.sequence(st);let K=KG.kast(st.kast),pl=pack(seq,K),up=false;
 if(!pl&&allowUp){const cap=K.rows*K.cols;for(const k of KG.bySize()){if(k.rows*k.cols<cap)continue;const t=pack(seq,k);if(t){pl=t;K=k;up=k.id!==st.kast;break}}}
 if(!pl)return{ok:false};st.kast=K.id;pl.forEach(([d,r,p])=>{d.row=r;d.pos=p});if(st.autoComb!==false)KG.autoComb(st);return{ok:true,upsized:up}};
/* plaats één nieuw toestel zonder de rest te verschuiven */
KG.placeManual=(st,d)=>{const A=KG.analyse(st),gid=KG.kind(d)==='rcd'?null:(d.par||(A.byId[d.link]&&A.group[d.link]));const mates=st.devs.filter(x=>gid&&(x.id===gid||A.group[x.id]===gid)).sort((a,b)=>b.row-a.row||b.pos-a.pos);
 const last=mates[0];let s=KG.firstFree(st,KG.w(d),last?{row:last.row,pos:last.pos+KG.w(last)}:null);
 if(!s){const K=KG.kast(st.kast);for(const k of KG.bySize()){if(k.rows<K.rows||k.cols<K.cols||k.id===K.id)continue;const t={...st,kast:k.id};const s2=KG.firstFree(t,KG.w(d),null);if(s2){st.kast=k.id;s=s2;break}}if(!s)return false;d.row=s.row;d.pos=s.pos;st.devs.push(d);return 'up'}
 d.row=s.row;d.pos=s.pos;st.devs.push(d);return true};

KG.assignPhases=st=>{if(st.phases!==3)return;const A=KG.analyse(st),load=[0,0,0,0],todo=[];
 const forced=d=>{const p=A.byId[d.par];return KG.kind(d)==='mcb'&&p&&p!==A.main&&KG.kind(p)==='rcd'&&p.poles!==4};
 const wt=d=>KG.kind(d)==='rcd'?Math.max(1,st.devs.filter(x=>x.par===d.id&&KG.kind(x)==='mcb').length):1;
 A.ord.filter(d=>(d.t==='rcd30'&&d.poles!==4)||((d.t==='mcb1'||d.t==='mcb2')&&!forced(d)&&d.kt!=='spd')).forEach(d=>{if([1,2,3].includes(d.ph))load[d.ph]+=wt(d);else todo.push(d)});
 todo.sort((a,b)=>wt(b)-wt(a)).forEach(d=>{let b=1;for(let p=2;p<=3;p++)if(load[p]<load[b])b=p;d.ph=b;load[b]+=wt(d)})};
KG.autoComb=st=>{KG.assignPhases(st);const A=KG.analyse(st);st.combs=[];const K=KG.kast(st.kast);
 for(let r=0;r<K.rows;r++){const row=st.devs.filter(d=>d.row===r).sort((a,b)=>a.pos-b.pos);let run=[];
  const flush=()=>{if(run.length>=2)st.combs.push({id:uid('c'),row:r,from:run[0].pos,to:run[run.length-1].pos+KG.w(run[run.length-1])});run=[]};
  row.forEach(d=>{const ok=KG.kind(d)==='mcb'&&d.kt!=='spd'&&A.group[d.id];if(!ok){flush();return}const last=run[run.length-1];if(last&&(last.pos+KG.w(last)!==d.pos||last.t!==d.t||A.group[last.id]!==A.group[d.id]||KG.ph(st,last,A)!==KG.ph(st,d,A)))flush();run.push(d)});flush()}};

/* oude opslag (op positie gegroepeerd) omzetten */
KG.migrate=st=>{st.devs.forEach(d=>{if(d.t==='mcb1'){d.t='mcb2';st._widened=true}});if(!st.devs.length||st.devs.some(d=>d.par!==undefined))return st;const ord=KG.order(st);let main=null,cur=null;
 ord.forEach(d=>{const k=KG.kind(d);if(k==='rcd'){if(!main){main=d;d.par=''}else d.par=main.id;cur=d}else if(k==='mcb'||k==='spd')d.par=cur?cur.id:'';else d.par='';if(d.t==='spd'){const vb=ord.find(x=>x.row===d.row&&x.pos+KG.w(x)===d.pos&&x.kt==='spd');d.link=vb?vb.id:''}});
 if(main&&main.mA>=300)main.t='hoofd';st.phases=st.net==='3f'?3:1;return st};

/* ---------------- controle ---------------- */
KG.check=st=>{const A=KG.analyse(st),out=[],byId=A.byId;const E=(m,ids=[])=>out.push({l:'err',m,ids}),W=(m,ids=[])=>out.push({l:'warn',m,ids}),O=(m,ids=[])=>out.push({l:'ok',m,ids});
 const lbl=d=>{const k=KG.kind(d);if(k==='mcb')return `kring ${A.letters[d.id]}${d.name?' ('+esc(d.name)+')':''}`;if(k==='rcd')return `${A.gname[d.id]} ${d.mA} mA`;return KG.TYPES[d.t].name};
 if(!st.devs.length){W('De kast is nog leeg. Voeg toestellen toe met de knoppen + en −.');return out}
 const main=A.main,three=st.phases===3;
 if(!main)E('Er is geen hoofddifferentieel. Elke installatie begint met een differentieelschakelaar van ten hoogste 300 mA.');
 else{if(main.mA!==300)W(`De hoofddifferentieel is ${main.mA} mA. In een woning gebruik je een algemene differentieel van 300 mA; de 30 mA-differentiëlen komen erachter.`,[main.id]);
  if(main.In<40)E('De hoofddifferentieel moet minstens 40 A nominale stroom hebben.',[main.id]);
  if(three&&main.poles!==4)E('Bij een driefasige aansluiting is de hoofddifferentieel 4-polig.',[main.id]);
  if(!three&&main.poles===4)E('Bij een eenfasige aansluiting is de hoofddifferentieel 2-polig.',[main.id]);
  if(st.devs.filter(d=>d.t==='hoofd').length>1)E('Er staan twee hoofddifferentiëlen in de kast. Een installatie heeft er één.',st.devs.filter(d=>d.t==='hoofd').map(d=>d.id));
  else O('Er is één hoofddifferentieel van '+main.mA+' mA, '+main.In+' A.',[main.id])}
 const rcds=st.devs.filter(d=>KG.kind(d)==='rcd');
 rcds.forEach(d=>{if(d.rtype==='AC')E(`Type AC is niet toegelaten in een woning: kies minstens type A (${lbl(d)}).`,[d.id])});
 if(rcds.length&&rcds.every(d=>d.rtype!=='AC'))O('Alle differentieelschakelaars zijn minstens type A.');
 rcds.filter(d=>main&&d!==main).forEach(d=>{if(d.mA>=300)W('Achter de hoofddifferentieel plaats je differentiëlen van 30 mA, geen tweede 300 mA.',[d.id]);if(d._parent&&d._parent!==main.id)W(`${lbl(d)} hangt achter een andere 30 mA-differentieel. Plaats alle 30 mA-differentiëlen rechtstreeks achter de hoofddifferentieel.`,[d.id])});
 if(!three){const p4=st.devs.filter(d=>d.t==='mcb4'||(KG.kind(d)==='rcd'&&d.poles===4&&d!==main)||(d.t==='spd'&&d.poles===4));if(p4.length)E('Vierpolige toestellen horen niet in een eenfasige installatie. Kies 3 fase of vervang ze door 2-polige.',p4.map(d=>d.id))}
 else st.devs.filter(d=>d.t==='spd'&&d.poles!==4).forEach(d=>W('Bij een driefasige aansluiting kies je een vierpolige overspanningsbeveiliger (3P+N).',[d.id]));
 const mcbs=A.ord.filter(d=>KG.kind(d)==='mcb');
 if(!mcbs.length)W('Er staan nog geen automaten in de kast.');
 let okNeed=true,okCable=true,okType=true;
 mcbs.forEach(d=>{const kt=KG.KT[d.kt],gid=A.group[d.id],gr=gid?byId[gid]:null;
  if(!gr){E(`${lbl(d)} is niet aangesloten op een differentieel. Klik op de automaat en kies "Aangesloten op".`,[d.id]);okNeed=false;return}
  if(kt.need30&&gr.mA>30){E(`${lbl(d)}: ${kt.label.toLowerCase()} moet achter een differentieel van 30 mA.`,[d.id]);okNeed=false}
  if(d.In>(KG.MAXMM[d.mm]||0)){E(`${lbl(d)}: ${d.In} A is te veel voor een kabel van ${String(d.mm).replace('.',',')} mm² (max ${KG.MAXMM[d.mm]} A).`,[d.id]);okCable=false}
  if(d.mm<kt.minMm){E(`${lbl(d)}: voor ${kt.label.toLowerCase()} gebruik je minstens ${String(kt.minMm).replace('.',',')} mm².`,[d.id]);okCable=false}
  if(d.In>kt.maxIn){E(`${lbl(d)}: een automaat van ${d.In} A is te groot voor ${kt.label.toLowerCase()} (max ${kt.maxIn} A).`,[d.id]);okType=false}
  if(kt.pts&&d.pts>8){E(`${lbl(d)}: hoogstens 8 contactdozen per kring (een meervoudige doos telt als 1).`,[d.id]);okType=false}
  if(kt.two&&d.t==='mcb1')W(`${lbl(d)}: voor een ${kt.label.toLowerCase()} van ${d.In} A kies je meestal een automaat 2P${three?' of 4P':''}.`,[d.id]);
  if(d.kt==='warmtepomp'&&three&&d.t!=='mcb4')W(`${lbl(d)}: een driefasige warmtepomp krijgt een automaat 4P.`,[d.id]);
  if(d.t==='mcb4'&&gr.poles!==4)E(`${lbl(d)}: een automaat 4P moet achter een 4-polige differentieel.`,[d.id]);
  if(!d.name)W(`${lbl(d)} heeft nog geen naam: elke kring krijgt een duidelijk etiket.`,[d.id])});
 if(mcbs.length){if(okNeed)O('Elke kring hangt achter de juiste differentieel.');if(okCable)O('Kabeldoorsnede en automaat passen bij elkaar.');if(okType)O('Elke automaat past bij zijn soort kring.')}
 A.groups.forEach(r=>{if(r===main)return;const kids=mcbs.filter(d=>A.group[d.id]===r.id&&d.kt!=='spd');
  if(r.mA<=30&&kids.length>8)E(`${A.gname[r.id]} (${r.mA} mA) beveiligt ${kids.length} kringen: hoogstens 8 eindkringen per 30 mA.`,[r.id]);
  if(!kids.length)W(`${A.gname[r.id]} beveiligt nog geen enkele kring.`,[r.id]);
  const lp=kids.filter(d=>d.kt==='laadpaal');if(lp.length&&kids.length>lp.length)E('Een laadpaal krijgt een eigen differentieel: zet er geen andere kringen achter.',[r.id,...lp.map(d=>d.id)]);
  if(lp.length&&r.rtype!=='B')W(`De laadpaal hangt achter een differentieel type ${r.rtype}. Dat mag alleen als de laadpaal zelf DC-lekstromen detecteert; anders kies je type B.`,[r.id])});
 const lv=mcbs.filter(d=>d.kt==='verlichting').length;if(mcbs.length>=5&&lv<2)W('Een woning met meer dan twee kamers heeft minstens twee verlichtingskringen.');
 /* kamgeleiders */
 let combOk=true;(st.combs||[]).forEach(c=>{const on=st.devs.filter(d=>d.row===c.row&&d.pos<c.to&&c.from<d.pos+KG.w(d));
  if(on.some(d=>KG.kind(d)==='rcd')){E('Een kamgeleider ligt over een differentieel: zo overbrug je de differentieel.',[c.id]);combOk=false}
  if(on.some(d=>!['mcb'].includes(KG.kind(d)))){E('Een kamgeleider past alleen op automaten, niet op dimmers, klemmen of andere toestellen.',[c.id]);combOk=false}
  if(new Set(on.filter(d=>KG.kind(d)==='mcb').map(d=>d.t)).size>1){W('Deze kamgeleider ligt over automaten van verschillende uitvoering: een kamgeleider past op één soort automaat.',[c.id]);combOk=false}
  if(new Set(on.map(d=>A.group[d.id])).size>1){E('Deze kamgeleider verbindt automaten van verschillende differentiëlen (andere kleur).',[c.id]);combOk=false}
  if(three&&new Set(on.filter(d=>d.t!=='mcb4').map(d=>KG.ph(st,d,A))).size>1){E('Deze kamgeleider verbindt automaten op verschillende fasen (L1, L2, L3): dat geeft kortsluiting tussen de fasen.',[c.id]);combOk=false}});
 const covered=d=>(st.combs||[]).some(c=>c.row===d.row&&d.pos<c.to&&c.from<d.pos+KG.w(d));
 const lonely=mcbs.filter(d=>d.kt!=='spd'&&!covered(d)&&mcbs.some(o=>o.id!==d.id&&o.row===d.row&&o.t===d.t&&A.group[o.id]===A.group[d.id]&&KG.ph(st,o,A)===KG.ph(st,d,A)&&o.kt!=='spd'&&Math.abs(o.pos-d.pos)<=KG.w(d)));
 if(lonely.length){W(`${lonely.length} ${lonely.length===1?'automaat ligt':'automaten liggen'} naast een automaat van dezelfde groep zonder kamgeleider. Zet "Kamgeleiders automatisch" aan.`,lonely.map(d=>d.id));combOk=false}
 if(combOk&&(st.combs||[]).length)O('De kamgeleiders liggen telkens over de automaten van één groep.');
 /* groepen bij elkaar */
 const scattered=A.groups.filter(g=>{const m=KG.order({devs:st.devs.filter(d=>A.group[d.id]===g.id&&KG.kind(d)==='mcb')});if(m.length<2)return false;const idx=m.map(d=>A.ord.indexOf(d));const between=A.ord.slice(Math.min(...idx),Math.max(...idx)+1).filter(d=>KG.kind(d)==='mcb'&&A.group[d.id]!==g.id);return between.length>0});
 scattered.forEach(g=>W(`De automaten van ${A.gname[g.id]} staan verspreid in de kast. Zet de automaten van één differentieel naast elkaar: dat is overzichtelijk en maakt een kamgeleider mogelijk.`,[g.id]));
 /* overspanningsbeveiliger */
 const spds=st.devs.filter(d=>d.t==='spd');
 spds.forEach(s=>{if(!main||A.group[s.id]!==main.id)E('De overspanningsbeveiliger hangt rechtstreeks achter de hoofddifferentieel, niet achter een 30 mA-differentieel.',[s.id]);
  const vb=byId[s.link];if(!vb||KG.kind(vb)!=='mcb')E('De overspanningsbeveiliger heeft een eigen automaat als voorbeveiliging nodig.',[s.id]);
  else if(main&&A.group[s.id]===main.id)O('De overspanningsbeveiliger hangt achter de hoofddifferentieel met zijn eigen voorbeveiliging.',[s.id,vb.id])});
 if(!spds.length)W('Er is geen overspanningsbeveiliger. Hij beschermt de toestellen tegen spanningspieken (bliksem, schakelingen op het net) en wordt sterk aanbevolen.');
 /* dimmers en toebehoren */
 st.devs.filter(d=>KG.kind(d)==='dim').forEach(d=>{const m=byId[d.link],nm=d.model==='330'?'330-00700':'65-410';
  if(!m){E(`Niko-dimmer ${nm}: kies welke verlichtingskring hij dimt.`,[d.id]);return}
  if(!['verlichting','buiten'].includes(m.kt))E(`Niko-dimmer ${nm} hangt aan kring ${A.letters[m.id]}, maar dat is geen verlichtingskring.`,[d.id,m.id]);
  if(m.In>16)E(`Niko-dimmer ${nm}: de automaat ervoor mag hoogstens 16 A zijn (kring ${A.letters[m.id]} is ${m.In} A).`,[d.id,m.id]);
  if(d.model==='330'){const max=d.lamp==='led'?200:350;if(d.W>max)E(`Niko-dimmer 330-00700: ${d.W} W is te veel (max ${max} W voor ${d.lamp==='led'?'ledlampen':'halogeen/gloeilampen'}).`,[d.id]);else if(d.W<5)E('Niko-dimmer 330-00700: minimaal 5 W belasting.',[d.id]);else O(`Niko-dimmer 330-00700 dimt kring ${A.letters[m.id]} (${d.W} W) binnen zijn grenzen.`,[d.id])}
  else{if(d.lamp==='led')E('De Niko 65-410 is bedoeld voor gloei- en halogeenlampen. Voor ledlampen kies je de 330-00700.',[d.id]);else if(d.W>1400)E('Niko-dimmer 65-410: maximaal 1400 W.',[d.id]);else if(d.W<100)E('Niko-dimmer 65-410: minimaal 100 W belasting.',[d.id]);else O(`Niko-dimmer 65-410 dimt kring ${A.letters[m.id]} (${d.W} W) binnen zijn grenzen.`,[d.id])}});
 st.devs.filter(d=>d.t==='stopc').forEach(d=>{const m=byId[d.link];if(!m)E('Modulair stopcontact: kies door welke kring het gevoed wordt.',[d.id]);else{const g=byId[A.group[m.id]];if(!g||g.mA>30)E('Het modulaire stopcontact hangt aan een kring zonder 30 mA-differentieel. Een stopcontact vraagt 30 mA.',[d.id]);else if(m.In>20)E('Modulair stopcontact: de automaat ervoor is hoogstens 16 à 20 A.',[d.id]);else O(`Het modulaire stopcontact wordt gevoed door kring ${A.letters[m.id]}.`,[d.id])}});
 st.devs.filter(d=>d.t==='bel').forEach(d=>{const m=byId[d.link];if(!m)E('Beltrafo: kies door welke kring hij gevoed wordt.',[d.id]);else if(m.In>16)W(`Beltrafo: een automaat van ${m.In} A is groot; een beltrafo gebruik je meestal op een verlichtingskring van 10 à 16 A.`,[d.id]);else O(`De beltrafo wordt gevoed door kring ${A.letters[m.id]}.`,[d.id])});
 /* klemmen en reserve */
 const kc={bruin:0,zwart:0,grijs:0,blauw:0,gg:0};st.devs.filter(d=>d.t==='klem').forEach(d=>KG.klemList(d).forEach(c=>kc[c]=(kc[c]||0)+1));const nL=kc.bruin+kc.zwart+kc.grijs,nN=kc.blauw,nPE=kc.gg;
 if(nL+nN+nPE){const ids=st.devs.filter(d=>d.t==='klem').map(d=>d.id);if(nL&&nN<nL)W(`Klemmen: ${nL} faseklem${nL>1?'men':''} maar slechts ${nN} nulklem${nN===1?'':'men'} (blauw). Elke kring heeft een fase én een nul nodig.`,ids);else if(nL&&nPE<nL)W(`Klemmen: ${nPE} geelgroene aardingsklem${nPE===1?'':'men'} voor ${nL} faseklemmen. Geef elke kring ook een aardingsklem, of sluit de beschermingsgeleiders aan op de aardingsklem (PE-verzamelklem).`,ids);else O(`Klemmen: ${nL} fase (bruin/zwart/grijs), ${nN} nul (blauw) en ${nPE} aarding (geelgroen).`,ids)}
 const aards=st.devs.filter(d=>d.t==='aard');if(mcbs.length){if(!aards.length)W('Er is geen aardingsklem in de kast. Voorzie een aardingsklem (PE-verzamelklem) waarop je de beschermingsgeleiders van alle kringen samenbrengt.');else{const pts=aards.reduce((a,d)=>a+KG.w(d)*4,0),need=mcbs.filter(d=>d.kt!=='spd').length+2;if(pts<need)W(`De aardingsklem heeft ${pts} aansluitingen, maar je hebt er ongeveer ${need} nodig (één per kring + aanvoer + overspanningsbeveiliger). Kies een bredere aardingsklem.`,aards.map(d=>d.id));else O(`De aardingsklem heeft ${pts} aansluitingen voor de beschermingsgeleiders.`,aards.map(d=>d.id))}}
 if(three){const c=[0,0,0,0];mcbs.filter(d=>d.t!=='mcb4'&&d.kt!=='spd').forEach(d=>c[KG.ph(st,d,A)]++);const mx=Math.max(c[1],c[2],c[3]),mn=Math.min(c[1],c[2],c[3]);if(c[1]+c[2]+c[3]>=3){if(mx-mn>2)W(`De kringen zijn ongelijk over de fasen verdeeld (L1 ${c[1]} · L2 ${c[2]} · L3 ${c[3]}). Kies bij een differentieel 2P of een automaat een andere fase.`);else O(`Fasen evenwichtig verdeeld: L1 ${c[1]} · L2 ${c[2]} · L3 ${c[3]} kringen.`)}}
 const f=KG.free(st),pct=Math.round((f.total-f.used)/f.total*100);if(pct<20)W(`Nog maar ${pct} % vrije plaats. Hou ongeveer 20 % reserve voor latere uitbreidingen (laadpaal, thuisbatterij, extra kring).`);else O(`${pct} % van de kast blijft vrij als reserve.`);
 /* opdracht */
 const sc=KG.SCEN.find(s=>s.id===st.scen);if(sc&&sc.req){const cnt={};mcbs.forEach(d=>cnt[d.kt]=(cnt[d.kt]||0)+1);let all=true;
  Object.entries(sc.req).forEach(([k,n])=>{const h=cnt[k]||0;if(h<n){E(`Opdracht: nog ${n-h} × ${KG.KT[k].label.toLowerCase()} nodig (${h}/${n}). Stel bij een automaat de soort kring in.`);all=false}else if(h>n)W(`Opdracht: je hebt ${h} × ${KG.KT[k].label.toLowerCase()}, gevraagd is ${n}.`)});
  const nd=st.devs.filter(d=>KG.kind(d)==='dim').length;if(nd<(sc.dim||0)){E(`Opdracht: nog ${sc.dim-nd} Niko modulaire dimmer${sc.dim-nd>1?'s':''} nodig.`);all=false}
  if(sc.spd&&!spds.length){E('Opdracht: een overspanningsbeveiliger is gevraagd.');all=false}
  if(sc.bel&&!st.devs.some(d=>d.t==='bel')){E('Opdracht: een beltrafo is gevraagd.');all=false}
  if(sc.phases===3&&!three){E('Opdracht: deze woning heeft een driefasige aansluiting. Zet "Aantal fasen" op 3 fase.');all=false}
  if(all)O('Alle gevraagde kringen en toestellen van de opdracht zijn aanwezig.')}
 return out};
KG.score=list=>({e:list.filter(x=>x.l==='err').length,w:list.filter(x=>x.l==='warn').length,o:list.filter(x=>x.l==='ok').length});

/* ---------------- toestellen tekenen (Geerts Electro-stijl) ---------------- */
const MW=34,DH=150;KG.MW=MW;KG.DH=DH;
/* zones van een toestel (y t.o.v. bovenkant): klemmen boven 0-36, merkband 36-48, waarde 48-72, hendels 72-106, etiket 106-117, klemmen onder 117-150 */
const RED='#e2001a',EDGE='#3d4144';
KG.KCOL={bruin:'#7b4a26',zwart:'#2a2b2c',grijs:'#9aa0a5',blauw:'#2f6fd0',gg:'#2f9a44'};
KG.KNAME={bruin:'bruin',zwart:'zwart',grijs:'grijs',blauw:'blauw',gg:'geelgroen'};
const screw=(cx,cy,r)=>`<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="#b4b6b8" stroke="#5d6266" stroke-width=".9"/><path d="M${r1(cx-r*.55)} ${r1(cy+r*.28)}L${r1(cx+r*.55)} ${r1(cy-r*.28)}" fill="none" stroke="#6f7478" stroke-width="1.1"/>`;
function body(x,y,W,np,pl,fill='#f3f3f3'){const cw=W/np,r=Math.min(6.5,cw*.3);
 let s=`<rect x="${x+.5}" y="${y}" width="${W-1}" height="${DH}" fill="${fill}" stroke="${EDGE}" stroke-width="1"/><rect x="${x+.5}" y="${y}" width="${W-1}" height="36" fill="#ececec" stroke="${EDGE}" stroke-width=".9"/><rect x="${x+.5}" y="${y+117}" width="${W-1}" height="33" fill="#ececec" stroke="${EDGE}" stroke-width=".9"/>`;
 for(let i=0;i<np;i++){const cx=x+cw*(i+.5);if(i)s+=`<path d="M${r1(x+cw*i)} ${y}V${y+36}M${r1(x+cw*i)} ${y+117}V${y+DH}" fill="none" stroke="${EDGE}" stroke-width=".8"/>`;
  s+=screw(cx,y+14,r)+screw(cx,y+134,r);if(pl&&pl[i])s+=T(cx,y+31,pl[i],'#2b2f31',cw<20?6.6:8,'middle',800)}
 return s}
function band(x,y,W,nob){return `<rect x="${x+.5}" y="${y+36}" width="${W-1}" height="12" fill="${RED}"/>`+T(x+3.5,y+45.2,'GE','#ffffff',7,'start',900,'font-style="italic"')+(W>=60&&!nob?T(x+W-4,y+45,'Geerts Electro','#ffffff',5.6,'end',700):'')}
const face=(x,y,W)=>`<rect x="${x+.5}" y="${y+48}" width="${W-1}" height="24" fill="#fbfbfb"/><path d="M${x+.5} ${y+72}H${x+W-.5}" fill="none" stroke="#c9cdd0" stroke-width=".8"/>`;
function handle(cx,y,w){return `<rect x="${r1(cx-w/2)}" y="${y+76}" width="${r1(w)}" height="23" fill="#58595b" stroke="#2f3133" stroke-width=".8"/><rect x="${r1(cx-w/2)}" y="${y+76}" width="${r1(w)}" height="10" fill="#13a84a" stroke="#0b6e30" stroke-width=".8"/>`}
const hbar=(x1,x2,y)=>`<rect x="${r1(x1)}" y="${y+98}" width="${r1(x2-x1)}" height="7" fill="#5a5c5e" stroke="#2f3133" stroke-width=".8"/>`;
const sticker=(x,y,W,col,lab)=>`<rect x="${x+.5}" y="${y+106}" width="${W-1}" height="11" fill="${col}"/>`+(lab?T(x+W/2,y+114.4,lab,darkText(col)?'#1d1f1e':'#ffffff',W<40?7:7.8,'middle',900):'');
KG.dev=(d,x,y,o={})=>{const W=KG.w(d)*MW,k=KG.kind(d),cx=x+W/2;let s='';const col=o.col||'#c9ced2',lab=o.lab||'',pl=o.pl||KG.poleLabels(null,d);
 if(k==='mcb'){const np=d.t==='mcb4'?4:2,cw=W/np;s+=body(x,y,W,np,pl)+band(x,y,W)+face(x,y,W);
  if(d.t==='mcb1')s+=T(x+3,y+68,d.curve,'#3a3f42',8,'start',800)+T(x+W-3,y+68.5,d.In,'#111111',14,'end',400)+handle(cx,y,14)+hbar(x+6,x+W-6,y);
  else{s+=T(x+5,y+68,d.curve,'#3a3f42',10,'start',800)+T(x+W-5,y+69.5,d.In,'#111111',19,'end',400);for(let i=0;i<np;i++){const hx=x+cw*(i+.5);s+=handle(hx,y,cw*.62);if(i)s+=`<rect x="${r1(x+cw*i-3)}" y="${y+80}" width="6" height="16" fill="#d9dbdd" stroke="#8d9296" stroke-width=".6"/>`}s+=hbar(x+5,x+W-5,y)}
  s+=sticker(x,y,W,col,lab)}
 else if(k==='rcd'){const np=d.poles===4?4:2,cw=W/np,hx=x+W-cw/2,lx=x+(W-cw)/2;s+=body(x,y,W,np,pl)+band(x,y,W,true)+`<ellipse cx="${r1(hx)}" cy="${y+42.5}" rx="8.5" ry="5.6" fill="#58595b" stroke="#232425" stroke-width=".9"/>`+T(hx,y+44.8,'T','#e9ecee',6,'middle',900)+face(x,y,W);
  s+=T(x+4,y+60,'IΔn','#3a3f42',6.8,'start',800)+T(x+4,y+69,'mA','#3a3f42',6.8,'start',800)+T(x+W-5,y+69.5,d.mA,'#111111',19,'end',400);
  s+=handle(hx,y,cw*.62)+hbar(hx-cw*.36,hx+cw*.36,y)+T(lx,y+87,`${d.In} A`,'#26332c',9,'middle',900)+T(lx,y+98,`type ${d.rtype}`,'#59656c',7.5,'middle',700)+sticker(x,y,W,col,lab)}
 else if(k==='spd'){const np=KG.w(d),cw=W/np;s+=body(x,y,W,np,pl)+band(x,y,W)+face(x,y,W)+T(x+5,y+66,'SPD','#3a3f42',8,'start',900)+T(x+W-5,y+68,'T2','#111111',15,'end',400);
  for(let i=0;i<np;i++){const px=x+cw*i+4;s+=`<rect x="${r1(px)}" y="${y+76}" width="${r1(cw-8)}" height="28" rx="2" fill="#d4d7da" stroke="#8e959b" stroke-width=".8"/><rect x="${r1(px+5)}" y="${y+81}" width="${r1(cw-18)}" height="7" rx="1.5" fill="#13a84a"/>`+T(px+(cw-8)/2,y+99,'1,5 kV','#59656c',5.6,'middle',800)}
  s+=sticker(x,y,W,col,lab)}
 else if(k==='dim'){if(d.model==='330'){s+=body(x,y,W,2,null,'#f6f6f4')+`<rect x="${x+.5}" y="${y+36}" width="${W-1}" height="12" fill="#2b2f2d"/>`+T(cx,y+45,'niko','#ffffff',7.5,'middle',900,'font-style="italic"')+face(x,y,W)+T(cx,y+64,'dim','#3a3f42',8,'middle',800)+`<circle cx="${cx}" cy="${y+80}" r="2.6" fill="#3b9ae1"/><rect x="${cx-9}" y="${y+86}" width="18" height="16" rx="3" fill="#e1e3e2" stroke="#7d847f"/>`+sticker(x,y,W,col,lab)}
  else{s+=body(x,y,W,4,null,'#f4f4f2')+`<rect x="${x+.5}" y="${y+36}" width="${W-1}" height="12" fill="#2b2f2d"/>`+T(x+6,y+45.2,'niko','#ffffff',8,'start',900,'font-style="italic"')+face(x,y,W)+T(x+6,y+60,'universele dimmer','#3a3f42',8,'start',800)+T(x+6,y+69,'1400 VA · 65-410','#59656c',7,'start',700)+`<circle cx="${cx}" cy="${y+89}" r="13" fill="#d8dad7" stroke="#7d847f"/><path d="M${cx} ${y+78}v8" fill="none" stroke="#3a403c" stroke-width="2"/>`+sticker(x,y,W,col,lab)}}
 else if(d.t==='stopc'){s+=body(x,y,W,2,pl)+band(x,y,W)+`<rect x="${x+.5}" y="${y+48}" width="${W-1}" height="58" fill="#fbfbfb"/><circle cx="${cx}" cy="${y+77}" r="24" fill="#f1f2f1" stroke="#9aa1a7"/><circle cx="${cx}" cy="${y+77}" r="17" fill="#e6e8e9" stroke="#b9bfc4"/><circle cx="${cx-7}" cy="${y+77}" r="2.8" fill="#3c4247"/><circle cx="${cx+7}" cy="${y+77}" r="2.8" fill="#3c4247"/><rect x="${cx-2}" y="${y+60}" width="4" height="6" rx="1" fill="#9aa1a7"/>`+sticker(x,y,W,col,lab)}
 else if(d.t==='bel'){s+=body(x,y,W,2,pl)+band(x,y,W)+face(x,y,W)+T(x+W-5,y+68,'8-12 V','#111111',10,'end',400)+`<path d="M${cx-9} ${y+97}q0 -17 9 -17t9 17l3 4h-24z" fill="#e6e8e9" stroke="#59656c" stroke-width="1.2"/><circle cx="${cx}" cy="${y+103}" r="2.4" fill="#59656c"/>`+sticker(x,y,W,col,lab)}
 else if(k==='klem'){const list=KG.klemList(d),tw=MW/3;
  if(!list.length)s+=`<rect x="${x+2}" y="${y+10}" width="${W-4}" height="${DH-20}" rx="2" fill="#ffffff" fill-opacity=".5" stroke="#8d949a" stroke-dasharray="4 3"/>`+T(cx,y+78,'leeg','#59656c',8);
  list.forEach((c,i)=>{const px=x+i*tw+.6,pw=tw-1.2,fc=KG.KCOL[c]||'#9aa0a5',mx=px+pw/2;
   s+=`<rect x="${r1(px)}" y="${y+8}" width="${r1(pw)}" height="${DH-16}" rx="1.5" fill="${fc}" stroke="#202325" stroke-width=".7"/>`;
   if(c==='gg')for(let yy=y+16;yy<y+DH-12;yy+=16)s+=`<path d="M${r1(px)} ${yy}h${r1(pw)}" fill="none" stroke="#f2d13b" stroke-width="5"/>`;
   s+=`<rect x="${r1(px+1.4)}" y="${y+13}" width="${r1(pw-2.8)}" height="15" rx="1" fill="#141617" fill-opacity=".45"/><circle cx="${r1(mx)}" cy="${y+20.5}" r="3" fill="#d6dadc" stroke="#52585c" stroke-width=".6"/><rect x="${r1(px+1.4)}" y="${y+DH-28}" width="${r1(pw-2.8)}" height="15" rx="1" fill="#141617" fill-opacity=".45"/><circle cx="${r1(mx)}" cy="${y+DH-20.5}" r="3" fill="#d6dadc" stroke="#52585c" stroke-width=".6"/><rect x="${r1(px+1.4)}" y="${y+67}" width="${r1(pw-2.8)}" height="15" rx="1" fill="#ffffff" fill-opacity=".9"/>`+T(mx,y+77.5,i+1,'#1d1f1e',6.5,'middle',900)});
  if(list.length){const ex=x+list.length*tw;s+=`<rect x="${r1(ex-.2)}" y="${y+14}" width="2.4" height="${DH-28}" rx="1" fill="#8d949a"/>`}}
 else if(k==='aard'){const n=KG.w(d)*4;
  s+=`<rect x="${x+2}" y="${y+38}" width="${W-4}" height="74" rx="4" fill="#2f9a44" stroke="#1f5e2c" stroke-width=".9"/><path d="M${x+3} ${y+45}H${x+W-3}M${x+3} ${y+105}H${x+W-3}" fill="none" stroke="#f2d13b" stroke-width="5"/><rect x="${x+5}" y="${y+56}" width="${W-10}" height="38" rx="2" fill="#d1ab45" stroke="#8a6a1c" stroke-width=".9"/><path d="M${x+6} ${y+58}H${x+W-6}" fill="none" stroke="#f1d27a" stroke-width="1.4"/>`;
  for(let i=0;i<n;i++){const hx=x+5+(W-10)*(i+.5)/n;s+=screw(hx,y+67,3)+`<rect x="${r1(hx-2.6)}" y="${y+76}" width="5.2" height="12" rx="1.2" fill="#6b5212"/>`}
  s+=`<path d="M${cx} ${y+16}v9M${cx-8} ${y+25}h16M${cx-5} ${y+29}h10M${cx-2} ${y+33}h4" fill="none" stroke="#2f9a44" stroke-width="2"/>`+T(cx,y+128,'PE','#1f5e2c',11,'middle',900)}
 else if(k==='blind'){s+=`<rect x="${x+1}" y="${y+32}" width="${W-2}" height="86" rx="2" fill="#f1f2f3" stroke="#b9bfc4"/><path d="M${x+6} ${y+75}H${x+W-6}" fill="none" stroke="#d3d7da" stroke-width="2"/>`}
 if(o.err)s+=`<circle cx="${x+W-7}" cy="${y+60}" r="6" fill="#d8573f" stroke="#fff" stroke-width="1.5"/>`+T(x+W-7,y+63.5,'!','#fff',9,'middle',900);
 if(o.dim)s+=`<rect x="${x}" y="${y}" width="${W}" height="${DH}" fill="#ffffff" fill-opacity=".62"/>`;
 if(o.sel)s+=`<rect x="${x-1.5}" y="${y-3}" width="${W+3}" height="${DH+6}" rx="5" fill="none" stroke="#ff8a1f" stroke-width="3.5"/>`;
 return s};
/* polen van een toestel (x-midden) en hun opschrift L1 / N */
KG.poleXs=(d,x)=>{const W=KG.w(d)*MW,k=KG.kind(d),np=d.t==='mcb4'||((k==='rcd'||k==='spd')&&d.poles===4)?4:2;return Array.from({length:np},(_,i)=>x+W*(i+.5)/np)};
KG.ph=(st,d,A)=>{if(!st||st.phases!==3)return 1;A=A||KG.analyse(st);const k=KG.kind(d),p=A.byId[d.par];
 if(k==='mcb'&&p&&p!==A.main&&KG.kind(p)==='rcd'&&p.poles!==4)return p.ph||1;
 if((k==='dim'||k==='acc')&&A.byId[d.link])return KG.ph(st,A.byId[d.link],A);return d.ph||1};
KG.poleLabels=(st,d,A)=>{const k=KG.kind(d);if(d.t==='mcb4'||((k==='rcd'||k==='spd')&&d.poles===4))return['L1','L2','L3','N'];if(k==='mcb'||k==='rcd'||k==='spd'||d.t==='stopc'||d.t==='bel')return['L'+KG.ph(st,d,A),'N'];return null};
/* kamgeleider: grijze strook onder de automaten met L / N, pinnen in de onderste klemmen en voeding (rood L, blauw N) */
KG.comb=(x1,x2,y,teeth,labs)=>{const by=y+DH+3;let s='';
 (teeth||[]).forEach(t=>{s+=`<rect x="${r1(t-3.5)}" y="${y+DH-4}" width="7" height="9" rx="1" fill="#d9822b" stroke="#8a4f14" stroke-width=".7"/>`});
 if(teeth&&teeth.length>1)s+=`<path d="M${r1(teeth[0])} ${by+20}v10" fill="none" stroke="#d8352a" stroke-width="3" stroke-linecap="round"/><path d="M${r1(teeth[1])} ${by+20}v10" fill="none" stroke="#1f6fd6" stroke-width="3" stroke-linecap="round"/>`;
 s+=`<rect x="${x1+2}" y="${by}" width="${x2-x1-4}" height="20" rx="2" fill="#eef0f1" stroke="#7f878d" stroke-width="1"/><path d="M${x1+3} ${by+2}H${x2-3}" fill="none" stroke="#ffffff" stroke-width="1.2"/>`;
 (teeth||[]).forEach((t,i)=>{s+=T(t,by+14.5,(labs&&labs[i])||'','#2b2f31',9,'middle',800)});return s};
KG.devMeta=(st,A,d)=>{const k=KG.kind(d),gid=A.group[d.id];const col=k==='rcd'?A.gcol[d.id]:gid?A.gcol[gid]:'#c9ced2';let lab='';
 if(k==='mcb')lab=A.letters[d.id];else if(k==='rcd')lab=d===A.main?'HOOFD':A.gname[d.id];else if(k==='spd')lab='SPD';else if(k==='dim')lab='DIM';else if(d.t==='stopc')lab='STOPC.';else if(d.t==='bel')lab='BEL';else if(k==='klem')lab='X';else if(k==='aard')lab='PE';return{col,lab}};

/* ---------------- de kast tekenen ---------------- */
KG.layout=st=>{const K=KG.kast(st.kast),pad=52,top=62,ROWH=DH+46;return{K,pad,top,ROWH,W:K.cols*MW+pad*2,H:top+K.rows*ROWH+26,x:p=>pad+p*MW,y:r=>top+r*ROWH+14}};
const DEFS=`<defs><linearGradient id="kgRailG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f7f8"/><stop offset=".14" stop-color="#c3c9cd"/><stop offset=".5" stop-color="#e6e9eb"/><stop offset=".86" stop-color="#b3babf"/><stop offset="1" stop-color="#eef0f2"/></linearGradient><linearGradient id="kgCabG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e5e7"/></linearGradient><linearGradient id="kgGlassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeaf5" stop-opacity=".34"/><stop offset=".5" stop-color="#b4dbea" stop-opacity=".14"/><stop offset="1" stop-color="#9ccbe0" stop-opacity=".30"/></linearGradient></defs>`;
function rail(x1,x2,cy){const y0=cy-32,w=x2-x1;let s=`<rect x="${x1}" y="${y0}" width="${w}" height="64" rx="1.5" fill="url(#kgRailG)" stroke="#8d949a" stroke-width=".8"/><rect x="${x1}" y="${y0+9}" width="${w}" height="46" fill="#cdd2d6" stroke="#9aa1a7" stroke-width=".6"/><path d="M${x1} ${y0+9.6}H${x2}" fill="none" stroke="#f7f9fa" stroke-width="1.2"/><path d="M${x1} ${y0+54.4}H${x2}" fill="none" stroke="#7f878d" stroke-width="1"/>`;
 for(let x=x1+18;x+26<=x2-14;x+=46)s+=`<rect x="${x}" y="${cy-5}" width="26" height="10" rx="5" fill="#495056"/><path d="M${x+5} ${cy+4.4}H${x+21}" fill="none" stroke="#eef0f2" stroke-width=".8"/>`;
 return s+screw(x1+8,cy,4.5)+screw(x2-8,cy,4.5)}
function brand(cx,y,size=13){const tw=size*0.6*14;const x0=cx-(tw+30)/2;return `<rect x="${r1(x0)}" y="${r1(y-size)}" width="${r1(size*1.9)}" height="${r1(size*1.45)}" rx="4" fill="${RED}"/>`+T(x0+size*.95,y-size*.02,'GE','#ffffff',size*.78,'middle',900,'font-style="italic"')+T(x0+size*1.9+7,y,'Geerts Electro','#2b2f31',size,'start',800)}
KG.brand=brand;
KG.board=(st,o={})=>{const L=KG.layout(st),K=L.K,A=KG.analyse(st),errs=new Set();(o.checks||[]).forEach(c=>{if(c.l==='err')c.ids.forEach(i=>errs.add(i))});
 const hiG=o.hiGroup||null,RW=K.cols*MW;
 let s=DEFS+`<rect x="4" y="6" width="${L.W-8}" height="${L.H-8}" rx="14" fill="#000" fill-opacity=".07"/><rect x="2" y="2" width="${L.W-6}" height="${L.H-6}" rx="14" fill="url(#kgCabG)" stroke="#b3b9be" stroke-width="2"/>`+brand(L.W/2,32)+T(L.W-22,30,`${K.rows} × ${K.cols} · IP40`,'#8d949a',9,'end',700)+`<rect x="${L.pad-30}" y="${L.top-6}" width="${RW+60}" height="${K.rows*L.ROWH+2}" rx="6" fill="#e5e8ea" stroke="#cdd2d6"/>`;
 [[L.pad-22,L.top+2],[L.pad+RW+22,L.top+2],[L.pad-22,L.top+K.rows*L.ROWH-12],[L.pad+RW+22,L.top+K.rows*L.ROWH-12]].forEach(([a,b])=>s+=screw(a,b,4));
 for(let r=0;r<K.rows;r++){const y=L.y(r);s+=rail(L.pad-26,L.pad+RW+26,y+DH/2)+T(L.pad-40,y+DH/2+4,r+1,'#8d949a',10,'middle',800);
  if(!o.cover){for(let p=0;p<K.cols;p++){const x=L.x(p),tg=o.target&&o.target.row===r&&p>=o.target.pos&&p<o.target.pos+(o.target.w||1),bad=tg&&o.target.ok===false;
    s+=`<g data-slot="${r},${p}" class="kg-slot"><rect x="${x+.5}" y="${y}" width="${MW-1}" height="${DH}" fill="${tg?(bad?'#d8573f':'#4fae6e'):'#ffffff'}" fill-opacity="${tg?.38:0}" stroke="${tg?(bad?'#d8573f':'#4fae6e'):'none'}" stroke-width="2"/>${tg?'':`<path d="M${x} ${y+3}v9M${x} ${y+DH-12}v9" fill="none" stroke="#bfc5c9" stroke-width="1"/>`}</g>`}
   s+=`<path d="M${L.x(K.cols)} ${y+3}v9M${L.x(K.cols)} ${y+DH-12}v9" fill="none" stroke="#bfc5c9" stroke-width="1"/>`}}
 st.devs.forEach(d=>{const x=L.x(d.pos),y=L.y(d.row),m=KG.devMeta(st,A,d);const dim=hiG&&A.group[d.id]!==hiG&&d.id!==hiG;s+=`<g data-dev="${d.id}" class="kg-dev">${KG.dev(d,x,y,{sel:o.sel===d.id,err:errs.has(d.id),col:m.col,lab:m.lab,dim,pl:KG.poleLabels(st,d,A)})}</g>`});
 if(!o.cover)(st.combs||[]).forEach(c=>{const teeth=[],labs=[];st.devs.filter(d=>d.row===c.row&&d.pos>=c.from&&d.pos+KG.w(d)<=c.to&&KG.kind(d)==='mcb').sort((a,b)=>a.pos-b.pos).forEach(d=>{teeth.push(...KG.poleXs(d,L.x(d.pos)));const pl=KG.poleLabels(st,d,A)||[];labs.push(...pl.map(x=>st.phases===3?x:x.replace('L1','L')))});s+=`<g class="kg-comb" data-comb="${c.id}" pointer-events="none">${KG.comb(L.x(c.from),L.x(c.to),L.y(c.row),teeth,labs)}</g>`});
 if(o.drag){const d=o.drag.d,x=o.drag.x-KG.w(d)*MW/2,y=o.drag.y-DH/2,m=KG.devMeta(st,A,d);s+=`<g opacity=".8" pointer-events="none">${KG.dev(d,x,y,{col:m.col,lab:m.lab,pl:KG.poleLabels(st,d,A)})}</g>`}
 if(o.cover){for(let r=0;r<K.rows;r++){const y=L.y(r);s+=`<path fill-rule="evenodd" d="M${L.pad-18} ${y-10}H${L.pad+RW+18}V${y+DH+24}H${L.pad-18}Z M${L.pad-1} ${y+32}H${L.pad+RW+1}V${y+118}H${L.pad-1}Z" fill="#fbfbfb" stroke="#cdd2d6"/><rect x="${L.pad}" y="${y+124}" width="${RW}" height="19" rx="2" fill="#ffffff" stroke="#c4c9cc"/>`;
   st.devs.filter(d=>d.row===r).forEach(d=>{const x=L.x(d.pos),W=KG.w(d)*MW,m=KG.devMeta(st,A,d);s+=`<rect x="${x+1}" y="${y+125}" width="${W-2}" height="4" fill="${m.col}"/>`+T(x+W/2,y+140,m.lab==='HOOFD'?'H':m.lab,'#1f2a24',KG.kind(d)==='mcb'?10.5:8.5,'middle',900)})}
  st.devs.forEach(d=>{const x=L.x(d.pos),y=L.y(d.row);s+=`<g data-dev="${d.id}" class="kg-dev"><rect x="${x}" y="${y+32}" width="${KG.w(d)*MW}" height="86" fill="#fff" fill-opacity="0"/>${o.sel===d.id?`<rect x="${x-1}" y="${y+30}" width="${KG.w(d)*MW+2}" height="90" rx="4" fill="none" stroke="#ff8a1f" stroke-width="3"/>`:''}</g>`})}
 if(o.door){const dx=12,dy=44,dw=L.W-26,dh=L.H-58;s+=`<g pointer-events="none" class="kg-door"><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="10" fill="url(#kgGlassG)" stroke="#a9b2b8" stroke-width="7"/><rect x="${dx+5}" y="${dy+5}" width="${dw-10}" height="${dh-10}" rx="7" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.2"/><path d="M${r1(dx+dw*.10)} ${dy+6}L${r1(dx+dw*.30)} ${dy+6}L${r1(dx+dw*.12)} ${dy+dh-6}L${dx+6} ${dy+dh-6}L${dx+6} ${r1(dy+dh*.72)}Z" fill="#ffffff" fill-opacity=".16"/><path d="M${r1(dx+dw*.36)} ${dy+6}L${r1(dx+dw*.42)} ${dy+6}L${r1(dx+dw*.24)} ${dy+dh-6}L${r1(dx+dw*.18)} ${dy+dh-6}Z" fill="#ffffff" fill-opacity=".12"/><rect x="${dx+dw-19}" y="${r1(dy+dh/2-30)}" width="10" height="60" rx="5" fill="#59626a" stroke="#2f3438"/><rect x="${dx-4}" y="${dy+34}" width="7" height="30" rx="2" fill="#8d949a"/><rect x="${dx-4}" y="${dy+dh-64}" width="7" height="30" rx="2" fill="#8d949a"/>`+T(L.W/2,dy+dh-12,'Geerts Electro','#59626a',10,'middle',800,'opacity=".75"')+`</g>`}
 return `<svg class="kg-svg" viewBox="0 0 ${L.W} ${L.H}" role="img" aria-label="Geerts Electro verdeelkast ${esc(K.name)} met ${st.devs.length} toestellen">${s}</svg>`};
KG.mini=(d,col='#1f6fd6',lab='')=>{const W=KG.w(d)*MW;return `<svg class="kg-svg kg-mini" viewBox="-2 -4 ${W+4} ${DH+8}" role="img" aria-label="${esc(KG.TYPES[d.t].name)}">${KG.dev(d,0,0,{col,lab})}</svg>`};

/* ---------------- voorbeeldoplossing ---------------- */
KG.example=(st,scenId)=>{const sc=KG.SCEN.find(s=>s.id===scenId&&s.req)||KG.SCEN[2],req=sc.req,three=(sc.phases||st.phases||1)===3,P=three?4:2,devs=[];const add=(t,p={})=>{const d=KG.make(t,p);devs.push(d);return d};
 const main=add('hoofd',{poles:P,In:40}),aard=add('aard',{mw:4});
 if(sc.spd){const vb=add(three?'mcb4':'mcb2',{kt:'spd',In:20,mm:6,name:'Voorbeveiliging SPD',par:main.id});add('spd',{poles:P,link:vb.id,par:main.id})}
 ['kookplaat','oven','boiler','verwarming','warmtepomp'].forEach(k=>{for(let i=0;i<(req[k]||0);i++){const K=KG.KT[k];add(k==='warmtepomp'&&three?'mcb4':'mcb2',{kt:k,In:K.In,mm:K.mm,name:K.label,par:main.id})}});
 const NAMES={verlichting:['Licht living','Licht keuken','Licht slaapkamers','Licht hal en trap','Licht zolder'],stopcontacten:['Stopc. living','Stopc. keuken','Stopc. slaapkamer 1','Stopc. slaapkamer 2','Stopc. bureau','Stopc. garage','Stopc. zolder']};
 const c30=[];['verlichting','stopcontacten','buiten','badkamer','wasmachine','droogkast','vaatwasser'].forEach(k=>{for(let i=0;i<(req[k]||0);i++)c30.push({kt:k,In:KG.KT[k].In,mm:KG.KT[k].mm,name:(NAMES[k]&&NAMES[k][i])||KG.KT[k].label})});
 const nG=Math.max(three&&c30.length>=3?3:1,Math.ceil(c30.length/7)),per=Math.ceil(c30.length/nG);const lights=[];for(let i=0;i<c30.length;i+=per){const r=add('rcd30',{par:main.id});c30.slice(i,i+per).forEach(c=>{const m=add('mcb2',{...c,par:r.id});if(c.kt==='verlichting')lights.push(m)})}
 if(req.laadpaal){const r=add('rcd30',{par:main.id,rtype:'B',poles:2});add('mcb2',{kt:'laadpaal',In:32,mm:6,name:'Laadpaal',par:r.id})}
 for(let i=0;i<(sc.dim||0);i++)add('dim1',{link:lights[i]?lights[i].id:'',W:120});
 if(sc.bel){const l=lights[lights.length-1];add('bel',{link:l?l.id:''})}
 {const need=devs.filter(d=>KG.kind(d)==='mcb'&&d.kt!=='spd').length+2;aard.mw=Math.min(8,Math.max(2,2*Math.ceil(need/8)))}
 const out={...st,phases:three?3:1,net:three?'3f':'1f',devs,combs:[],scen:sc.id,autoComb:true,autoLayout:true};let kast=st.kast;
 for(const k of KG.bySize()){out.kast=k.id;const seq=KG.sequence(out);const pl=pack(seq,k);if(pl){const f=seq.reduce((a,d)=>a+KG.w(d),0);if((k.rows*k.cols-f)/(k.rows*k.cols)>=0.2){kast=k.id;break}}}
 out.kast=kast;KG.arrange(out,true);return out};
})();
