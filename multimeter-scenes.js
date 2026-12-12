/* TSmartLabs · M15 · schakelingen, materiaal en foutzoek-opdrachten · eigen lesmateriaal */
(()=>{
'use strict';
const MM=window.MM,S=MM.S,T=MM.T,C=MM.C;
function pathMid(d){const pts=[];let x=0,y=0;(d.match(/[MLHV][^MLHV]*/g)||[]).forEach(seg=>{const c=seg[0],n=seg.slice(1).trim().split(/[\s,]+/).map(Number);if(c==='M'||c==='L'){x=n[0];y=n[1]}else if(c==='H')x=n[0];else if(c==='V')y=n[0];pts.push([x,y])});
 let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);let h=L/2;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(h<=l){const t=l?h/l:0;return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t]}h-=l}return pts[0]||[0,0]}
function scene(o){o.els=o.els||[];(o.wires||[]).forEach(w=>{o.els.push({id:w.id,t:'wire',a:w.a,b:w.b});if(!w.mid)w.mid=pathMid(w.d);if(!w.cut)w.cut=w.mid});
 const nodes={};o.els.forEach(e=>{nodes[e.a]=1;nodes[e.b]=1});(o.terms||[]).forEach(t=>nodes[t.n]=1);if(o.source){nodes[o.source.p]=1;nodes[o.source.n]=1}o.nodes=nodes;return o}
const supply=(c,yTop,yBot,v='24 V')=>{const ct=c.potCol('P'),cb=c.potCol('N'),m=(yTop+yBot)/2;
 return S.wire(`M60 ${yTop}H30V${m-34}`,ct)+S.wire(`M30 ${m+34}V${yBot}H60`,cb)+`<rect x="12" y="${m-34}" width="36" height="68" rx="5" fill="#0f1d17" stroke="${C.txt}" stroke-width="2"/>`+T(30,m-14,'+','#ff8f80',15)+T(30,m+6,v,C.txt,10)+T(30,m+18,'DC',C.mut,9)+T(30,m+30,'−','#8fb8ff',15)+T(30,m-42,'G1',C.txt,12)};
const fuseH=(x1,x2,y,ok=true,label='F1')=>{const m=(x1+x2)/2;return S.wire(`M${x1} ${y}H${m-20}M${m+20} ${y}H${x2}`)+`<rect x="${m-20}" y="${y-7}" width="40" height="14" fill="#0f1d17" stroke="${C.txt}" stroke-width="2"/><path d="M${m-20} ${y}H${m+20}" stroke="${ok?C.txt:'#0f1d17'}" stroke-width="1.6"/>`+T(m,y-14,label,C.txt,13)};

/* ---------- A. eenvoudige lampkring ---------- */
MM.lampScene=()=>scene({vb:'0 0 520 400',label:'Lampkring 24 V met zekering F1, schakelaar S1 en lamp E1',source:{p:'P',n:'N',v:24},
 buttons:[{id:'S1',toggle:true}],
 els:[{id:'F1',t:'fuse',a:'Fa',b:'A',rating:2},{id:'S1',t:'no',btn:'S1',a:'S1a',b:'S1b'},{id:'E1',t:'lamp',a:'X1',b:'X2',rCold:20,rHot:192}],
 wires:[{id:'w1',a:'P',b:'Fa',d:'M60 40H120',openable:true},{id:'w2',a:'A',b:'S1a',d:'M210 40H330V96',openable:true,cut:[330,70]},{id:'w3',a:'S1b',b:'X1',d:'M330 166V214',openable:true},{id:'w4',a:'X2',b:'N',d:'M330 286V360',openable:true,cut:[330,322]}],
 terms:[{n:'P',x:60,y:40,l:'+24V'},{n:'Fa',x:120,y:40,l:'F1:1'},{n:'A',x:210,y:40,l:'F1:2'},{n:'S1a',x:330,y:96,l:'S1:1'},{n:'S1b',x:330,y:166,l:'S1:2'},{n:'X1',x:330,y:214,l:'E1:X1'},{n:'X2',x:330,y:286,l:'E1:X2'},{n:'N',x:60,y:360,l:'0V'}],
 draw(c){let s=supply(c,40,360);s+=S.wire('M60 360H330',c.potCol('N'));
  s+=fuseH(120,210,40,!c.st.trip.F1&&!(c.st.faults.F1==='open'));
  s+=S.contact(330,96,166,c.closed('S1'),false,C.txt,'',  'S1')+S.lbl(300,136,'S1');
  s+=S.wire('M330 214V233M330 267V286')+S.lamp(330,250,c.lampOn('E1'),'E1');
  s+=S.klem(330,96,'1')+S.klem(330,166,'2')+S.klem(330,214,'X1')+S.klem(330,286,'X2');
  s+=T(400,250,c.lampOn('E1')?'lamp brandt':'lamp uit',c.lampOn('E1')?'#ffe27a':C.mut,12,'start');
  s+=T(470,384,'klik op S1 om te schakelen',C.mut,10,'end',600);
  s+=T(60,24,'+24V',C.txt,11,'start')+T(60,384,'0V',C.txt,11,'start')+T(165,62,'2 A',C.mut,9);
  return s}});

/* ---------- B. start-stopschakeling ---------- */
const SSW=[
 {id:'w1',nr:1,a:'P',b:'Fa',d:'M60 50H96'},
 {id:'w2',nr:2,a:'L',b:'S0a',d:'M260 50V100',mid:[260,76]},
 {id:'w3',nr:3,a:'S0b',b:'S1a',d:'M260 170V205',mid:[260,188]},
 {id:'w4',nr:4,a:'S1a',b:'K13',d:'M260 205H400',mid:[332,205]},
 {id:'w5',nr:5,a:'S1b',b:'A1',d:'M260 275V318',mid:[260,297]},
 {id:'w6',nr:6,a:'K14',b:'S1b',d:'M400 275H260',mid:[332,275]},
 {id:'w7',nr:7,a:'A2',b:'N',d:'M260 356V430',mid:[260,394]},
 {id:'w8',nr:8,a:'L',b:'K23',d:'M560 50V205',mid:[560,128]},
 {id:'w9',nr:9,a:'K24',b:'X1',d:'M560 275V308',mid:[560,291]},
 {id:'w10',nr:10,a:'X2',b:'N',d:'M560 368V430',mid:[560,400]}];
MM.ssScene=(opt={})=>scene({vb:'0 0 640 465',label:'Start-stopschakeling 24 V DC met S0, S1, contactor K1 en lamp E1',source:{p:'P',n:'N',v:24},
 buttons:[{id:'S1'},{id:'S0'}],manual:opt.manual?['K1']:[],
 els:[{id:'F1',t:'fuse',a:'Fa',b:'L',rating:2},{id:'S0',t:'nc',btn:'S0',a:'S0a',b:'S0b'},{id:'S1',t:'no',btn:'S1',a:'S1a',b:'S1b'},{id:'K1c',t:'coil',coil:'K1',a:'A1',b:'A2',r:105},
  {id:'K13',t:'kno',coil:'K1',a:'K13',b:'K14'},{id:'K23',t:'kno',coil:'K1',a:'K23',b:'K24'},{id:'E1',t:'lamp',a:'X1',b:'X2',rCold:20,rHot:192}],
 wires:SSW.map(w=>({...w,openable:!!opt.openable})),
 terms:[{n:'P',x:60,y:50,l:'+24V'},{n:'Fa',x:96,y:50,l:'F1:1'},{n:'L',x:166,y:50,l:'F1:2'},{n:'S0a',x:260,y:100,l:'S0:11'},{n:'S0b',x:260,y:170,l:'S0:12'},{n:'S1a',x:260,y:205,l:'S1:13'},{n:'S1b',x:260,y:275,l:'S1:14'},
  {n:'K13',x:400,y:205,l:'K1:13'},{n:'K14',x:400,y:275,l:'K1:14'},{n:'A1',x:260,y:318,l:'K1:A1'},{n:'A2',x:260,y:356,l:'K1:A2'},{n:'K23',x:560,y:205,l:'K1:23'},{n:'K24',x:560,y:275,l:'K1:24'},{n:'X1',x:560,y:308,l:'E1:X1'},{n:'X2',x:560,y:368,l:'E1:X2'},{n:'N',x:60,y:430,l:'0V'}],
 draw(c){const k=c.coil('K1')||c.manual('K1');let s=supply(c,50,430);
  s+=S.wire('M166 50H560',c.potCol('L'))+S.dot(260,50,c.potCol('L'))+S.wire('M60 430H560',c.potCol('N'))+S.dot(260,430,c.potCol('N'));
  s+=fuseH(96,166,50,!c.st.trip.F1);
  s+=S.contact(260,100,170,c.closed('S0'),true,C.txt,'push','S0')+S.lbl(206,140,'S0');
  s+=S.contact(260,205,275,c.closed('S1'),false,C.txt,'push','S1')+S.lbl(206,245,'S1')+S.dot(260,205)+S.dot(260,275);
  s+=S.contact(400,205,275,c.closed('K13'),false,C.txt,'k')+S.lbl(368,245,'K1');
  s+=S.contact(560,205,275,c.closed('K23'),false,C.txt,'k')+S.lbl(528,245,'K1');
  s+=S.wire('M260 318V322M260 352V356')+S.coil(260,322,c.coil('K1'));
  s+=S.wire('M560 308V321M560 355V368')+S.lamp(560,338,c.lampOn('E1'),'E1');
  [['11',260,100],['12',260,170],['13',260,205],['14',260,275],['13',400,205],['14',400,275],['A1',260,318],['A2',260,356],['23',560,205],['24',560,275],['X1',560,308],['X2',560,368]].forEach(([t,x,y])=>s+=S.klem(x,y+(y===205?-10:y===275||y===356||y===368?10:0),t));
  s+=T(60,30,'+24V',C.txt,11,'start')+T(60,452,'0V',C.txt,11,'start')+T(131,72,'2 A',C.mut,9);
  s+=T(330,330,k?'K1 aangetrokken':'K1 afgevallen',k?'#7ff0b0':C.mut,11,'start')+T(330,346,c.manual('K1')?'(manueel ingedrukt)':'',C.mut,10,'start');
  s+=T(625,458,'houd S1 of S0 ingedrukt (klik en houd vast)',C.mut,9.5,'end',600);
  return s}});
MM.SSFAULTS=[
 ['f1','Zekering F1 doorgeslagen',{F1:'open'}],['f2','Draad 2 onderbroken (F1 → S0:11)',{w2:'open'}],['f3','Draad 3 onderbroken (S0:12 → S1:13)',{w3:'open'}],['f4','Stopknop S0: NC-contact blijft open',{S0:'open'}],
 ['f5','Startknop S1 maakt geen contact',{S1:'open'}],['f6','Draad 5 onderbroken (S1:14 → K1:A1)',{w5:'open'}],['f7','Spoel K1 onderbroken (A1–A2)',{K1c:'open'}],['f8','Draad 7 onderbroken (K1:A2 → 0V)',{w7:'open'}],
 ['f9','Draad 4 onderbroken (S1:13 → K1:13)',{w4:'open'}],['f10','Draad 6 onderbroken (K1:14 → S1:14)',{w6:'open'}],['f11','Hulpcontact K1 13–14 sluit niet',{K13:'open'}],['f12','Startknop S1 kleeft (blijft gesloten)',{S1:'closed'}],
 ['f13','Draad 8 onderbroken (F1 → K1:23)',{w8:'open'}],['f14','Hulpcontact K1 23–24 sluit niet',{K23:'open'}],['f15','Lamp E1 defect (gloeidraad onderbroken)',{E1:'open'}],['f16','Draad 10 onderbroken (E1:X2 → 0V)',{w10:'open'}]];

/* ---------- C. materiaal op de meettafel ---------- */
const dev=(x,y,w,h,title,col='#d9dfdc')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${col}" stroke="#7f8c86" stroke-width="2"/>`+(title?T(x+w/2,y+h+20,title,C.txt,12):'');
const screw=(x,y,l,below=false)=>below==='right'?`<circle cx="${x}" cy="${y}" r="10" fill="#b9c2bd" stroke="#59645e" stroke-width="1.6"/><path d="M${x-6} ${y}H${x+6}M${x} ${y-6}V${y+6}" stroke="#59645e" stroke-width="1.8"/>`+T(x+16,y+5,l,'#1d2a23',14,'start',900):`<circle cx="${x}" cy="${y}" r="10" fill="#b9c2bd" stroke="#59645e" stroke-width="1.6"/><path d="M${x-6} ${y}H${x+6}M${x} ${y-6}V${y+6}" stroke="#59645e" stroke-width="1.8"/>`+T(x,below?y+27:y-16,l,'#1d2a23',14,'middle',900);
const BENCH={};
BENCH.knop={title:'Drukknoppen S0 (stop) en S1 (start)',hint:'Meet elk contact in rust en terwijl je de knop indrukt (klik op de knopkap en houd vast).',
 expect:'S0 11–12 (NC): ± 0 Ω in rust, OL bediend · S1 13–14 (NO): OL in rust, ± 0 Ω bediend · tussen beide contacten: OL',
 faults:[['NC-contact van S0 blijft open',{S0:'open'}],['NO-contact van S1 sluit niet (versleten)',{S1:'open'}],['S1 kleeft: blijft gesloten',{S1:'closed'}]],
 sc:()=>scene({vb:'0 0 640 340',label:'Twee drukknoppen met contactblokken',buttons:[{id:'S0'},{id:'S1'}],
  els:[{id:'S0',t:'nc',btn:'S0',a:'a11',b:'a12'},{id:'S1',t:'no',btn:'S1',a:'b13',b:'b14'}],
  terms:[{n:'a11',x:175,y:128,l:'S0:11'},{n:'a12',x:175,y:282,l:'S0:12'},{n:'b13',x:465,y:128,l:'S1:13'},{n:'b14',x:465,y:282,l:'S1:14'}],
  draw(c){let s='';[[175,'S0','#d23a2c','NC 11–12',true],[465,'S1','#2f8a4f','NO 13–14',false]].forEach(([x,id,col,typ,nc])=>{const p=c.pressed(id);
   s+=`<g data-btn="${id}" class="mm2-btn"><rect x="${x-60}" y="20" width="120" height="58" rx="10" fill="#2a2f2c" stroke="#111"/><circle cx="${x}" cy="${p?52:46}" r="${p?22:25}" fill="${col}" stroke="#111" stroke-width="2"/>${T(x,p?57:51,id==='S0'?'O':'I','#fff',16)}</g>`;
   s+=dev(x-60,100,120,200,'')+screw(x,128,nc?'11':'13')+screw(x,282,nc?'12':'14','right');
   s+=S.wire(`M${x} 138V160M${x} 240V272`,'#2b3a32')+S.contact(x,160,240,c.closed(id),nc,'#2b3a32')+T(x,326,id+' · '+typ,C.txt,12)});
  return s}})};
BENCH.k1={title:'Contactor K1 (LC1D12)',hint:'Meet de spoel A1–A2, de hoofdcontacten en de hulpcontacten. Klik op de drukker (testknop) in het midden om de contacten manueel te bedienen.',
 expect:'Spoel A1–A2: ± 105 Ω (24 V DC) · 1–2, 3–4, 5–6 en 13–14 (NO): OL in rust, ± 0 Ω bediend · 21–22 (NC): ± 0 Ω in rust, OL bediend',
 faults:[['Spoel onderbroken (A1–A2 = OL)',{K1c:'open'}],['Spoel kortgesloten (A1–A2 veel te laag)',{K1s:'closed'}],['Hoofdcontact 3–4 verbrand: sluit niet',{M2:'open'}],['Hulpcontact 13–14 sluit niet',{K13:'open'}],['Hulpcontact 21–22 blijft open',{K21:'open'}]],
 sc:()=>scene({vb:'0 0 640 380',label:'Contactor LC1D12, vooraanzicht met klemmen',manual:['K1'],
  els:[{id:'M1',t:'kno',coil:'K1',a:'L1',b:'T1'},{id:'M2',t:'kno',coil:'K1',a:'L2',b:'T2'},{id:'M3',t:'kno',coil:'K1',a:'L3',b:'T3'},{id:'K13',t:'kno',coil:'K1',a:'k13',b:'k14'},{id:'K21',t:'knc',coil:'K1',a:'k21',b:'k22'},{id:'K1c',t:'R',a:'A1',b:'A2',r:105},{id:'K1s',t:'R',faultOnly:true,a:'A1',b:'A2',r:1.6}],
  terms:[{n:'L1',x:200,y:58,l:'K1:1/L1'},{n:'L2',x:280,y:58,l:'K1:3/L2'},{n:'L3',x:360,y:58,l:'K1:5/L3'},{n:'k13',x:200,y:118,l:'K1:13'},{n:'k21',x:280,y:118,l:'K1:21'},{n:'A1',x:440,y:118,l:'K1:A1'},
   {n:'k14',x:200,y:262,l:'K1:14'},{n:'k22',x:280,y:262,l:'K1:22'},{n:'A2',x:440,y:262,l:'K1:A2'},{n:'T1',x:200,y:322,l:'K1:2/T1'},{n:'T2',x:280,y:322,l:'K1:4/T2'},{n:'T3',x:360,y:322,l:'K1:6/T3'}],
  draw(c){const m=c.manual('K1');let s=dev(150,20,340,346,'')+`<rect x="160" y="150" width="320" height="76" rx="6" fill="#4d9c45"/>`+T(180,172,'TeSys',"#fff",13,'start',900)+T(180,190,'LC1D12 · spoel 24 V DC',"#eaffea",10,'start',700);
   s+=`<g data-manual="K1" class="mm2-btn"><rect x="306" y="${m?172:164}" width="72" height="44" rx="6" fill="${m?'#9aa39f':'#c4ccc8'}" stroke="#3c4641" stroke-width="2"/>${T(342,m?199:191,'drukker','#25302a',10)}</g>`;
   [['1L1',200,58],['3L2',280,58],['5L3',360,58],['13 NO',200,118],['21 NC',280,118],['A1',440,118]].forEach(([l,x,y])=>s+=screw(x,y,l));
   [['14',200,262],['22',280,262],['A2',440,262],['2T1',200,322],['4T2',280,322],['6T3',360,322]].forEach(([l,x,y])=>s+=screw(x,y,l,true));
   s+=T(560,90,m?'manueel bediend':'in rust',m?'#7ff0b0':C.mut,12)+T(560,112,'klik op de drukker',C.mut,10,'middle',600);
   return s}})};
BENCH.zek={title:'Smeltzekering F1 en automaat Q1',hint:'Meet de smeltzekering over haar twee kapjes. Meet de automaat over 1–2 in stand AAN en UIT (klik op de hendel).',
 expect:'Zekering intact: ± 0 Ω · doorgeslagen: OL · automaat AAN: ± 0 Ω, UIT: OL',
 faults:[['Smeltzekering doorgeslagen',{F1:'open'}],['Automaat maakt geen contact in stand AAN',{Q1:'open'}]],
 sc:()=>scene({vb:'0 0 640 340',label:'Smeltzekering en automaat',buttons:[{id:'Q1',toggle:true}],
  els:[{id:'F1',t:'R',a:'f1',b:'f2',r:.02},{id:'Q1',t:'no',btn:'Q1',a:'q1',b:'q2'}],
  terms:[{n:'f1',x:110,y:170,l:'F1 kapje 1'},{n:'f2',x:290,y:170,l:'F1 kapje 2'},{n:'q1',x:470,y:100,l:'Q1:1'},{n:'q2',x:470,y:256,l:'Q1:2'}],
  draw(c){const on=c.pressed('Q1');let s=`<rect x="122" y="146" width="156" height="48" rx="9" fill="#efe6cf" stroke="#8a7a52" stroke-width="2"/><rect x="104" y="140" width="22" height="60" rx="5" fill="#c9ced0" stroke="#666"/><rect x="274" y="140" width="22" height="60" rx="5" fill="#c9ced0" stroke="#666"/>`+T(200,166,'gG 10 A','#3b3324',12)+T(200,184,'10 × 38 · 500 V','#3b3324',9.5)+T(200,232,'F1 · smeltzekering',C.txt,12);
   s+=dev(420,70,100,210,'')+T(470,130,'C16','#25302a',15,'middle',900)+screw(470,100,'1')+screw(470,256,'2')+T(470,306,'Q1 · automaat',C.txt,12);
   s+=`<g data-btn="Q1" class="mm2-btn"><rect x="452" y="144" width="36" height="72" rx="5" fill="#2b2f2d"/><rect x="456" y="${on?150:180}" width="28" height="30" rx="4" fill="${on?'#2f8a4f':'#c0473a'}"/>${T(470,on?170:200,on?'I':'O','#fff',12)}</g>`+T(540,180,on?'AAN':'UIT',on?'#7ff0b0':'#ff9b8c',13);
   return s}})};
BENCH.lamp={title:'Halogeenlamp E1 (klasmodel)',hint:'Meet de koude, losgenomen lamp over haar twee contactpennen. Kies een geschikt Ω-bereik.',
 expect:'Koud: ± 80 Ω (klasrichtwaarde) · gloeidraad onderbroken: OL',
 faults:[['Gloeidraad onderbroken',{E1:'open'}]],
 sc:()=>scene({vb:'0 0 640 340',label:'Losse halogeenlamp met twee pennen',els:[{id:'E1',t:'lamp',a:'p1',b:'p2',rCold:80,rHot:80}],
  terms:[{n:'p1',x:296,y:292,l:'E1 pen 1'},{n:'p2',x:344,y:292,l:'E1 pen 2'}],
  draw(c){const br=c.st.faults.E1==='open';return `<path d="M270 70Q270 30 320 30Q370 30 370 70V220H270Z" fill="#e8f1f4" fill-opacity=".85" stroke="#9fb4bb" stroke-width="2"/><path d="M296 220V150M344 220V150" stroke="#8b949a" stroke-width="2.5"/><path d="M296 150Q300 110 310 120T320 110T330 120T344 150" fill="none" stroke="#6b5330" stroke-width="2"/><rect x="262" y="220" width="116" height="34" rx="5" fill="#d8dcd5" stroke="#88908a"/><path d="M296 254V292M344 254V292" stroke="#c9ced0" stroke-width="5"/>`+T(320,322,'halogeenlamp · G-pennen',C.txt,12)+T(470,150,'Meet koud en los!',C.mut,12,'start')+(br?'':'')}})};
BENCH.kabel={title:'Kabel 3G2,5 (10 m)',hint:'Meet elke ader van begin tot einde (doorgang) en meet tussen de aders onderling (ze moeten gescheiden zijn).',
 expect:'Elke ader: ± 0,1 Ω (10 m × 2,5 mm²) + snoerweerstand · tussen twee aders: OL · let op: een echte isolatiemeting doe je met een isolatiemeter (500 V)',
 faults:[['Bruine ader onderbroken',{c1:'open'}],['Blauwe ader onderbroken',{c2:'open'}],['Kortsluiting tussen bruin en blauw',{s12:'closed'}],['Geel-groene ader onderbroken',{c3:'open'}]],
 sc:()=>scene({vb:'0 0 640 340',label:'Kabel met drie aders, begin en einde',
  els:[{id:'c1',t:'R',a:'L1a',b:'L1b',r:.075},{id:'c2',t:'R',a:'Na',b:'Nb',r:.075},{id:'c3',t:'R',a:'PEa',b:'PEb',r:.075},{id:'s12',t:'R',faultOnly:true,a:'L1a',b:'Na',r:.6}],
  terms:[{n:'L1a',x:92,y:110,l:'bruin begin'},{n:'Na',x:92,y:170,l:'blauw begin'},{n:'PEa',x:92,y:230,l:'geel-groen begin'},{n:'L1b',x:548,y:110,l:'bruin einde'},{n:'Nb',x:548,y:170,l:'blauw einde'},{n:'PEb',x:548,y:230,l:'geel-groen einde'}],
  draw(){const core=(y,col,dash)=>`<path d="M92 ${y}H190M450 ${y}H548" stroke="${col}" stroke-width="9" stroke-linecap="round" ${dash?'stroke-dasharray="10 10"':''}/>${dash?`<path d="M92 ${y}H190M450 ${y}H548" stroke="#ffd13b" stroke-width="9" stroke-linecap="round" stroke-dasharray="10 10" stroke-dashoffset="10"/>`:''}`;
   return `<path d="M190 120Q250 60 320 170T450 220" fill="none" stroke="#b9c4be" stroke-width="40" stroke-linecap="round"/>`+core(110,'#8a5a2b')+core(170,'#3f73c8')+core(230,'#3a9a4a',true)+`<rect x="180" y="86" width="22" height="168" rx="8" fill="#c7d0cb"/><rect x="438" y="86" width="22" height="168" rx="8" fill="#c7d0cb"/>`+T(140,290,'begin',C.txt,12)+T(500,290,'einde (10 m verder)',C.txt,12)+T(320,320,'XVB 3G2,5',C.mut,11)}})};
BENCH.motor={title:'Driefasige motor · klemmenbord',hint:'Meet de drie wikkelingen (U1–U2, V1–V2, W1–W2), meet tussen de wikkelingen en van elke wikkeling naar de massa (PE). Haal eerst de brugjes weg!',
 expect:'U1–U2 = V1–V2 = W1–W2 ± 12 Ω (onderling gelijk) · tussen wikkelingen: OL · wikkeling – massa: OL (een echte isolatiemeting doe je met 500 V, minimaal 1 MΩ)',
 faults:[['Wikkeling V onderbroken',{wV:'open'}],['Wikkeling W gedeeltelijk kortgesloten (te lage waarde)',{wW:'short'}],['Isolatiefout: wikkeling U raakt de massa',{gU:'closed'}]],
 sc:()=>scene({vb:'0 0 640 340',label:'Klemmenbord van een driefasige motor zonder brugjes',
  els:[{id:'wU',t:'R',a:'U1',b:'U2',r:12},{id:'wV',t:'R',a:'V1',b:'V2',r:12},{id:'wW',t:'R',a:'W1',b:'W2',r:12,rShort:4.1},{id:'gU',t:'R',faultOnly:true,a:'U2',b:'PE',r:2400}],
  terms:[{n:'U1',x:220,y:120,l:'U1'},{n:'V1',x:320,y:120,l:'V1'},{n:'W1',x:420,y:120,l:'W1'},{n:'W2',x:220,y:220,l:'W2'},{n:'U2',x:320,y:220,l:'U2'},{n:'V2',x:420,y:220,l:'V2'},{n:'PE',x:530,y:270,l:'PE (massa)'}],
  draw(){let s=`<rect x="160" y="60" width="320" height="210" rx="12" fill="#4b5652" stroke="#222" stroke-width="2"/><rect x="180" y="80" width="280" height="170" rx="8" fill="#d8dcd5"/>`;
   [['U1',220,120],['V1',320,120],['W1',420,120]].forEach(([l,x,y])=>s+=screw(x,y,l));[['W2',220,220],['U2',320,220],['V2',420,220]].forEach(([l,x,y])=>s+=screw(x,y,l,true));
   s+=`<circle cx="530" cy="270" r="12" fill="#b9c2bd" stroke="#3a9a4a" stroke-width="3"/>`+T(530,302,'PE / massa',C.txt,11)+T(320,40,'klemmenbord · brugjes verwijderd',C.mut,11)+T(110,175,'motor 3~',C.txt,12)+T(110,193,'400 V Δ / 0,75 kW',C.mut,9.5);
   return s}})};
/* ---------- D. interactieve scenes voor M15 onderdelen 04–07 ---------- */
/* 04 · spanning meten: dezelfde geslaagde oefenkring als het meetlabo,
   maar gericht op het plasseren van de pennen en het aflezen van V. */
MM.voltScene=()=>{const s=MM.lampScene();s.label='Oefenkring 24 V DC — meet de spanning over de voeding, het contact en de lamp';return s};

/* 05 · stroom meten: een kring met een onderbreekpunt. De meter gaat in serie
   door de pennen over het open draad te plaatsen; parallel over de bron =  kortsluiting. */
MM.ampScene=()=>scene({vb:'0 0 600 420',label:'Beveiligde oefenkring 24 V DC met een onderbreekpunt — plaats de stroommeter in serie',source:{p:'P',n:'N',v:24},
 els:[{id:'F1',t:'fuse',a:'Fa',b:'A',rating:2},{id:'E1',t:'lamp',a:'X1',b:'X2',rCold:20,rHot:192}],
 wires:[{id:'w1',a:'P',b:'Fa',d:'M60 60H150'},{id:'w2',a:'A',b:'B1',d:'M240 60H360'},
  {id:'wbreak',a:'B1',b:'B2',d:'M360 60H440',openable:true,cut:[400,60]},{id:'w3',a:'B2',b:'X1',d:'M440 60V183'},
  {id:'w4',a:'X2',b:'N',d:'M440 217V360'}],
 terms:[{n:'P',x:60,y:60,l:'+24V'},{n:'Fa',x:150,y:60,l:'F1:1'},{n:'A',x:240,y:60,l:'F1:2'},{n:'B1',x:360,y:60,l:'klem 3'},
  {n:'B2',x:440,y:60,l:'klem 4'},{n:'X1',x:440,y:160,l:'E1:X1'},{n:'X2',x:440,y:240,l:'E1:X2'},{n:'N',x:60,y:360,l:'0V'}],
 draw(c){let s=supply(c,60,360);s+=S.wire('M60 360H440',c.potCol('N'));s+=S.wire('M60 60H150',c.potCol('P'));
  s+=fuseH(150,240,60,!c.st.trip.F1);
  s+=S.wire('M240 60H360',c.potCol('A'));
  /* wbreak-draad wordt door de engine getekend (met afbraakmarkering); alleen de labels hier */
  const brk=c.st.open.wbreak;
  s+=S.wire('M440 60V183',c.potCol('B2'));s+=S.wire('M440 217V360',c.potCol('X2'));
  s+=S.lamp(440,200,c.lampOn('E1'),'E1');
  [['1',150],['2',240],['3',360],['4',440]].forEach(([t,x])=>s+=S.klem(x,60,t));
  s+=S.klem(440,160,'X1')+S.klem(440,240,'X2')+S.klem(60,360,'0V');
  s+=T(60,44,'+24V',C.txt,11,'start')+T(60,376,'0V',C.txt,11,'start')+T(195,72,'2 A',C.mut,9);
  s+=T(360,40,brk?'kring onderbroken — klik om te sluiten':'kring gesloten',brk?C.mid:C.mut,11,'middle',700);
  s+=T(300,400,brk?'kring onderbroken — kies A⎓ met rood in de 20A-bus en plaats de pennen over klem 3–4, dan schakel de voeding in':'kring gesloten — open eerst de onderbreekdraad (klik op de draad tussen klem 3 en 4)',C.mut,10.5,'middle',600);
  return s}});

/* 06 · weerstand meten: een losse, koude lamp op de meettafel, altijd spanningsvrij. */
MM.ohmScene=()=>scene({vb:'0 0 640 360',label:'Losse halogeenlamp — meet de koude weerstand spanningsvrij',
 els:[{id:'E1',t:'lamp',a:'X1',b:'X2',rCold:80,rHot:80}],
 terms:[{n:'X1',x:300,y:250,l:'E1:X1'},{n:'X2',x:380,y:250,l:'E1:X2'}],
 draw(c){const br=c.st.faults.E1==='open';let s=`<rect x="120" y="50" width="400" height="190" rx="14" fill="url(#mm2Bg)" stroke="${C.txt}" stroke-width="1.5" stroke-opacity="0.3"/>`;
  s+=`<path d="M250 80 Q250 50 320 50 Q390 50 390 80 V180 H250 Z" fill="#e8f1f4" fill-opacity="0.85" stroke="#9fb4bb" stroke-width="2"/>`;
  s+=`<path d="M300 180 V120 M380 180 V120" stroke="#8b949a" stroke-width="3"/>`;
  if(!br)s+=`<path d="M300 120 Q306 90 314 100 T324 90 T334 100 T344 90 T354 100 T364 90 T374 100 T380 120" fill="none" stroke="#6b5330" stroke-width="2.5"/>`;
  s+=`<rect x="240" y="180" width="160" height="34" rx="6" fill="#d8dcd5" stroke="#88908a" stroke-width="2"/>`;
  s+=`<path d="M300 214 V250 M380 214 V250" stroke="#c9ced0" stroke-width="6"/>`;
  s+=T(320,285,'halogeenlamp · koud en los',C.txt,13,'middle',800);
  s+=T(320,310,br?'gloeidraad onderbroken → OL':'koude weerstand ca. 80 Ω',br?'#ff9b8c':'#ffe27a',12,'middle',700);
  s+=T(320,335,'Plaats de pennen op X1 en X2 · stand Ω · kring spanningsvrij',C.mut,11,'middle',600);
  return s}});

/* 07 · doorgang & kortsluiting: twee meetpunten, het pad wordt via scenario's ingesteld. */
MM.beepScene=()=>scene({vb:'0 0 640 320',label:'Twee meetpunten — onderzoek het pad spanningsvrij met Ω of doorgang',
 els:[],terms:[{n:'A',x:160,y:160,l:'meetpunt A'},{n:'B',x:480,y:160,l:'meetpunt B'}],
 draw(c){const er=c.st.extraRes;const R=er.length?1/er[0][2]:Infinity;
  const col=R===Infinity?'#5d7066':R<1?'#7ff0b0':R<2?'#ffb347':'#ff7a66';
  let s=`<rect x="80" y="110" width="480" height="100" rx="14" fill="url(#mm2Bg)" stroke="${C.txt}" stroke-width="1.5" stroke-opacity="0.3"/>`;
  s+=S.wire(`M160 160 H480`,col,4);
  s+=`<circle cx="160" cy="160" r="10" fill="#fff" stroke="${C.txt}" stroke-width="2"/><circle cx="480" cy="160" r="10" fill="#fff" stroke="${C.txt}" stroke-width="2"/>`;
  s+=T(160,105,'A',C.txt,15,'middle',900)+T(480,105,'B',C.txt,15,'middle',900);
  const txt=R===Infinity?'Onderbreking: geen gesloten pad (OL)':R<1?'Goede draad: laagohmig, meter piept':R<2?'Ongewenste verbinding: laagohmig, meter piept':'Lamp in pad: meet via de belasting (geen kortsluiting)';
  s+=T(320,210,txt,col,13,'middle',800);
  s+=T(320,250,'Plaats de pennen op A en B (klik de witte bolletjes) en kies een scenario onder de tekening.',C.mut,11,'middle',600);
  return s}});

/* 08 · de stroomtang (ampèretang): meet stroom ZONDER de kring te onderbreken,
   door het magnetische veld rond een stroomvoerende geleider te meten (verbinding met M13). */
MM.clampSvg=(st)=>{const power=st.power,onCable=st.onCable,tx=st.tx,ty=st.ty;
 const C=MM.C,S=MM.S,T=MM.T; const I=power?0.12:0;
 let s=`<rect x="0" y="0" width="660" height="410" fill="url(#mm2Bg)"/>`;
 /* circuit: rechthoekige lus met bron, lamp — schema hoger geplaatst (meter meet met de TOP) */
 const cur=power?C.cur:C.wire;
 const TY=60,BY=260;                               /* bovendraad / onderdraad (schema hoger) */
 /* alle vier draadsegmenten zijn stroomvoerend wanneer de voeding aan is */
 s+=S.wire('M70 '+BY+'H560',cur,3);               /* onderste draad */
 s+=S.wire('M560 '+TY+'V'+BY,cur,3);              /* rechts (door lamp) */
 s+=S.wire('M70 '+TY+'V'+BY,cur,3);               /* links (bron) */
 s+=S.wire('M70 '+TY+'H560',cur,3);               /* bovenste draad: stroomvoerend */
 s+=S.lamp(560,160,power,'E1');
 /* bron-symbol */
 s+=`<rect x="56" y="146" width="28" height="48" rx="5" fill="${power?C.cur:'#0f1d17'}" stroke="${C.txt}" stroke-width="2.5"/>`;
 s+=T(70,134,'+24 V',C.txt,11,'middle')+T(70,208,'0 V',C.txt,11,'middle');
 /* stroom I-label (pijlen verwijderd op verzoek — stroom loopt door de hele kring) */
 if(power){ s+=T(318,46,'stroom I',C.cur,10,'middle',800); }
 /* meetpunt: op welke draad staat de lus? (boven, onder, links, rechts) — tang meet op ELKE lijn */
 const LX=70,RX=560;
 const onTop=(Math.abs(ty-TY)<=22)&&tx>=LX&&tx<=RX;
 const onBot=(Math.abs(ty-BY)<=22)&&tx>=LX&&tx<=RX;
 const onLeft=(Math.abs(tx-LX)<=30)&&ty>=TY&&ty<=BY;
 const onRight=(Math.abs(tx-RX)<=30)&&ty>=TY&&ty<=BY;
 const meas=onTop||onBot||onLeft||onRight;
 const cpt=meas?(onTop?[tx,TY]:onBot?[tx,BY]:onLeft?[LX,ty]:[RX,ty]):null;
 /* magnetisch veld: bolletjes + veldcirkels langs DE HELE kring (stroom loopt door de hele lus → tang kan overal) */
 if(power){
  const FP=p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="none" stroke="${C.cur}" stroke-width="1.3" stroke-opacity="0.55" stroke-dasharray="3 2"/><circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="${C.cur}" stroke="none"/>`;
  [130,230,370,490].forEach(x=>s+=FP([x,TY]));   /* bovenste draad */
  [130,230,370,490].forEach(x=>s+=FP([x,BY]));   /* onderste draad */
  [140,220].forEach(y=>s+=FP([70,y]));           /* links (bron) */
  [140,220].forEach(y=>s+=FP([560,y]));          /* rechts (lamp) */
  /* prominent veld bij de lus (meetpunt — op de draad waar de tang staat) */
  if(cpt){
   [14,28,42].forEach(r=>{s+=`<circle cx="${cpt[0]}" cy="${cpt[1]}" r="${r}" fill="none" stroke="${C.cur}" stroke-width="1.8" stroke-opacity="0.8" stroke-dasharray="4 3"/>`});
   s+=`<text x="${cpt[0]+54}" y="${cpt[1]-6}" fill="${C.cur}" font-size="13" font-weight="800" text-anchor="middle" stroke="none">B</text>`;
  }
 }
 /* ===== Draggbare stroomtang (Fluke 302+-stijl: langwerpig geel + driehoek-knop + scherm + rode lus boven) ===== */
 const YEL='#ffc107',YELd='#b8860b',YELl='#ffe082';
 const JAW=C.live,JAWd='#8a2f24',JAWl='#ff9d88';
 /* RODE LUs bovenaan: een ring die vanuit de meter om de draad sluit (zoals op de foto) */
 const lw=25,lh=15;
 s+=`<ellipse cx="${tx}" cy="${ty}" rx="${lw}" ry="${lh}" fill="none" stroke="${JAW}" stroke-width="10" stroke-linecap="round"/>`;
 s+=`<ellipse cx="${tx}" cy="${ty}" rx="${lw}" ry="${lh}" fill="none" stroke="${JAWd}" stroke-width="1.5"/>`;
 /* highlight op de lus */
 s+=`<path d="M${tx-lw+5} ${ty-3} Q${tx} ${ty-lh-1} ${tx+lw-5} ${ty-3}" stroke="${JAWl}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>`;
 /* verbinding: lus vertrekt uit de meter */
 s+=`<rect x="${tx-7}" y="${ty+lh-4}" width="14" height="10" rx="2" fill="${JAW}" stroke="${JAWd}" stroke-width="1.2"/>`;
 /* bij meetpunt: draad door de lus */
 if(cpt){
  s+=`<circle cx="${cpt[0]}" cy="${cpt[1]}" r="5" fill="${C.cur}" stroke="${C.cur}" stroke-width="1" opacity="0.9"/>`;
 }
 /* behuizing: Fluke 302+-vorm — hoog & smal (208 x 58,5 mm), GEL */
 const bw=44,bh=120,bx=tx-bw/2,by=ty+22;
 s+=`<path d="M${bx} ${by} L${bx} ${by+bh-12} Q${bx} ${by+bh} ${bx+12} ${by+bh} L${bx+bw-12} ${by+bh} Q${bx+bw} ${by+bh} ${bx+bw} ${by+bh-12} L${bx+bw} ${by} Z" fill="${YEL}" stroke="${YELd}" stroke-width="2.5"/>`;
 /* schaduw onder behuizing */
 s+=`<path d="M${bx+5} ${by+bh-2} L${bx+bw-5} ${by+bh-2}" stroke="#00000044" stroke-width="4" stroke-linecap="round" fill="none"/>`;
 /* VERLICHT display (backlight) + scherm */
 s+=`<rect x="${bx+4}" y="${by+8}" width="${bw-8}" height="22" rx="4" fill="#0a1a12" stroke="none" opacity="0.9"/>`;
 s+=`<rect x="${bx+6}" y="${by+9}" width="${bw-12}" height="20" rx="3" fill="#06100c" stroke="#0c1813" stroke-width="1.4"/>`;
 const disp=onCable&&power?(I.toFixed(2)+' A'):'— A';
 s+=T(tx,by+22,disp,(onCable&&power)?'#7fff9a':'#4a6b58',12,'middle',900,'font-family="Courier New,monospace"');
 /* label */
 s+=T(tx,by+40,'STROMTANG',C.mut,8,'middle',700);
 /* A⎓-markering */
 s+=`<rect x="${bx+bw-18}" y="${by+bh-16}" width="13" height="10" rx="2" fill="#1c2721" stroke="${C.txt}" stroke-width="1"/>`;
 s+=T(bx+bw-11.5,by+bh-9,'A⎓',C.cur,7,'middle',800);
 /* DRAAIKNOP: DRIJHOEK op de LINKERZIJDE (zoals op de foto) */
 const kx1=bx+15,kx2=bx+31,ky1=by+bh-10,ky2=by+bh-32;
 s+=`<polygon points="${kx1},${ky1} ${kx2},${ky1} ${(kx1+kx2)/2},${ky2}" fill="#1c2721" stroke="${YELd}" stroke-width="1.5"/>`;
 s+=`<line x1="${(kx1+kx2)/2}" y1="${ky2+2}" x2="${(kx1+kx2)/2}" y2="${ky1-1}" stroke="${YELl}" stroke-width="1.4" stroke-linecap="round"/>`;
 /* handgreep onderaan */
 s+=`<rect x="${tx-8}" y="${by+bh-2}" width="16" height="16" rx="6" fill="${YELd}" stroke="${C.txt}" stroke-width="1.4"/>`;
 /* sleepgebied rond de hele (lange) tang */
 s+=`<g data-clamp-drag class="mm2-btn"><rect x="${tx-42}" y="${ty-18}" width="84" height="140" fill="#fff" fill-opacity="0"/></g>`;
 /* labels */
 s+=T(330,400,onCable?(power?'Stroomtang op de kabel · magnetisch veld opgepakt → meetwaarde op scherm':'Tank op de kabel, maar geen stroom: schakel de voeding in.'):(power?'De draad voer stroom — sleep de rode lus over de kabel.':'Sleep de stroomtang met de rode lus over de stroomvoerende kabel.'),(onCable&&power)?C.green:C.mut,11.5,'middle',700);
 return s};

MM.BENCH=BENCH;
})();
