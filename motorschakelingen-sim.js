/* TSmartLabs M16 — Motorschakelingen · simulaties */
'use strict';
window.MS=(()=>{
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C={on:'#d8352a',off:'#b6c0ba',rail:'#c2352a',ink:'#33424e',dim:'#7b8a94',blue:'#1c4f9c',pe:'#2f8a4f',cu:'#c07b2a',xref:'#2f7d4f',grey:'#8b99a3'};

/* ---------- bouwstenen ---------- */
function T(x,y,s,o){o=o||{};return `<text x="${x}" y="${y}" font-size="${o.s||11}" fill="${o.c||C.ink}" text-anchor="${o.a||'start'}" font-weight="${o.w||700}"${o.op?' opacity="'+o.op+'"':''}>${esc(s)}</text>`}
function W(pts,on,o){o=o||{};const d=pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join('');
 return `<path d="${d}" fill="none" stroke="${o.c||(on?C.on:C.off)}" stroke-width="${o.w||2.2}" stroke-linecap="round" stroke-linejoin="round"${on&&!o.still?' class="ms-flow"':''}${o.dash?' stroke-dasharray="'+o.dash+'"':''}/>`}
function DOT(x,y,on,c){return `<circle cx="${x}" cy="${y}" r="4.2" fill="${c||(on?C.on:'#fff')}" stroke="${c||(on?C.on:'#7f8d96')}" stroke-width="1.6"/>`}
function CIR(x,y,r,on,c){return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c||(on?C.on:'#4a5b66')}" stroke-width="2.2"/>`}
function tag(x,y,txt,anchor){return T(x,y,txt,{s:12.5,c:C.blue,a:anchor||'start',w:800})}
function xref(x,y,txt,anchor){return T(x,y,txt,{s:9.5,c:C.xref,a:anchor||'start',w:700})}

/* stuurkring-drukknoppen (11-12 gesloten / 13-14 open) */
function btnNC(x,y,st,lab,num){
 const n=num||[11,12];let s=CIR(x,y,4.5,st)+CIR(x,y+54,4.5,st);
 s+=W([[x,y+4],[x,y+18]],st,{still:true})+W([[x,y+36],[x,y+50]],st,{still:true});
 s+=st?`<line x1="${x}" y1="${y+18}" x2="${x}" y2="${y+36}" stroke="${C.on}" stroke-width="3"/>`
      :`<line x1="${x-9}" y1="${y+36}" x2="${x+9}" y2="${y+18}" stroke="${C.ink}" stroke-width="2.2"/>`;
 s+=T(x-9,y-6,lab,{s:11,c:C.blue,a:'end',w:800})+T(x-9,y+10,n[0]+'',{s:9,c:C.dim,a:'end'})+T(x-9,y+50,n[1]+'',{s:9,c:C.dim,a:'end'});
 return s}
function btnNO(x,y,st,lab,num){
 const n=num||[13,14];let s=CIR(x,y,4.5,st)+CIR(x,y+54,4.5,st);
 s+=W([[x,y+4],[x,y+18]],st,{still:true})+W([[x,y+36],[x,y+50]],st,{still:true});
 s+=st?`<line x1="${x}" y1="${y+18}" x2="${x}" y2="${y+36}" stroke="${C.on}" stroke-width="3"/>`
      :`<line x1="${x-9}" y1="${y+36}" x2="${x+9}" y2="${y+18}" stroke="${C.ink}" stroke-width="2.2"/>`;
 s+=T(x-9,y-6,lab,{s:11,c:C.blue,a:'end',w:800})+T(x-9,y+10,n[0]+'',{s:9,c:C.dim,a:'end'})+T(x-9,y+50,n[1]+'',{s:9,c:C.dim,a:'end'});
 return s}
/* hulpcontact */
function contact(x,y,st,lab,num,kind){
 const n=num||[13,14];let s=CIR(x,y,4,st)+CIR(x,y+46,4,st);
 s+=W([[x,y+3],[x,y+16]],st,{still:true})+W([[x,y+30],[x,y+43]],st,{still:true});
 if(kind==='nc')s+=st?`<line x1="${x-8}" y1="${y+30}" x2="${x+8}" y2="${y+16}" stroke="${C.ink}" stroke-width="2.2"/>`
                     :`<line x1="${x}" y1="${y+16}" x2="${x}" y2="${y+30}" stroke="${C.on}" stroke-width="3"/>`;
 else s+=st?`<line x1="${x}" y1="${y+16}" x2="${x}" y2="${y+30}" stroke="${C.on}" stroke-width="3"/>`
           :`<line x1="${x-8}" y1="${y+30}" x2="${x+8}" y2="${y+16}" stroke="${C.ink}" stroke-width="2.2"/>`;
 if(kind==='nc')s+=`<line x1="${x-7}" y1="${y+13}" x2="${x+7}" y2="${y+13}" stroke="${C.ink}" stroke-width="1.6"/>`;
 s+=T(x-8,y-4,lab,{s:10.5,c:C.blue,a:'end',w:800})+T(x+7,y+16,n[0]+'',{s:9,c:C.dim})+T(x+7,y+34,n[1]+'',{s:9,c:C.dim});
 return s}
/* tijdrelaiscontact met klokje */
function tcontact(x,y,st,lab,num,kind){
 let s=contact(x,y,st,lab,num,kind);
 s+=`<circle cx="${x+17}" cy="${y+23}" r="7.5" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/><path d="M${x+17} ${y+18.5} L${x+17} ${y+23} L${x+20.5} ${y+24.5}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
 return s}
/* spoel */
function coil(x,y,w,h,lab,st,sub){
 let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${st?C.on:'#4a5b66'}" stroke-width="2.2"/>`;
 s+=T(x+w/2,y+h/2+4.5,lab,{s:12,c:st?C.on:C.ink,a:'middle',w:800});
 s+=CIR(x+w/2,y,4,st)+CIR(x+w/2,y+h,4,st);
 s+=T(x-7,y+11,'A1',{s:9,c:C.dim,a:'end'})+T(x-7,y+h-2,'A2',{s:9,c:C.dim,a:'end'});
 if(sub)s+=T(x+w/2,y+h+16,sub,{s:9.5,c:C.dim,a:'middle'});
 return s}
/* motorbeveiliging Q1 — polen op x+18, x+78, x+138 */
function q1(x,y,st){
 const px=[x+18,x+78,x+138];let s='';
 s+=`<rect x="${x}" y="${y+8}" width="156" height="56" fill="#fff" stroke="#4a5b66" stroke-width="2"/>`;
 px.forEach((p,i)=>{
  s+=CIR(p,y,4.5,st)+CIR(p,y+64,4.5,st);
  s+=W([[p,y+4],[p,y+20]],st,{still:true});
  s+=st?`<line x1="${p}" y1="${y+20}" x2="${p}" y2="${y+34}" stroke="${C.on}" stroke-width="3"/>`
       :`<line x1="${p-8}" y1="${y+34}" x2="${p+8}" y2="${y+20}" stroke="${C.ink}" stroke-width="2.2"/>`;
  s+=W([[p,y+34],[p,y+60]],st,{still:true});
  s+=T(p-7,y+50,'I>',{s:10,c:C.blue,a:'end',w:800});
  s+=T(p+6,y+11,(i*2+1)+'',{s:9,c:C.dim})+T(p+6,y+60,(i*2+2)+'',{s:9,c:C.dim});
 });
 s+=`<rect x="${x-16}" y="${y+16}" width="12" height="30" rx="2" fill="#eef2ee" stroke="#4a5b66" stroke-width="1.8"/>`;
 s+=T(x-10,y+6,'Q1',{s:12.5,c:C.blue,a:'end',w:800});
 return s}
/* stuurkringautomaat F1 — polen op x+14, x+50 */
function f1(x,y,st){
 const px=[x+14,x+50];let s='';
 s+=`<rect x="${x}" y="${y-6}" width="80" height="76" fill="#fff" stroke="#4a5b66" stroke-width="2"/>`;
 px.forEach((p,i)=>{
  s+=CIR(p,y,4.5,st)+CIR(p,y+64,4.5,st);
  s+=W([[p,y+4],[p,y+22]],st,{still:true});
  s+=`<rect x="${p-5}" y="${y+22}" width="10" height="14" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>`;
  s+=st?`<line x1="${p}" y1="${y+36}" x2="${p}" y2="${y+60}" stroke="${C.on}" stroke-width="2.6"/>`
       :`<line x1="${p-7}" y1="${y+60}" x2="${p+7}" y2="${y+36}" stroke="${C.ink}" stroke-width="2.2"/>`;
  s+=T(p+5,y+12,(i*2+1)+'',{s:9,c:C.dim})+T(p+5,y+62,(i*2+2)+'',{s:9,c:C.dim});
 });
 s+=T(x-8,y+14,'F1',{s:12.5,c:C.blue,a:'end',w:800});
 return s}
/* contactor vermogenkring — polen op x+16, x+76, x+136 */
function cont(x,y,st,lab,refs){
 const px=[x+16,x+76,x+136];let s='';
 px.forEach(p=>{s+=CIR(p,y,4.5,st)+CIR(p,y+62,4.5,st)});
 px.forEach((p,i)=>{
  s+=W([[p,y+4],[p,y+20]],st,{still:true});
  s+=st?`<line x1="${p}" y1="${y+20}" x2="${p}" y2="${y+40}" stroke="${C.on}" stroke-width="3"/>`
       :`<line x1="${p-8}" y1="${y+40}" x2="${p+8}" y2="${y+20}" stroke="${C.ink}" stroke-width="2.2"/>`;
  s+=W([[p,y+40],[p,y+58]],st,{still:true});
  s+=T(p-6,y-6,['L1','L2','L3'][i],{s:9,c:C.dim,a:'end'})+T(p-6,y+72,['T1','T2','T3'][i],{s:9,c:C.dim,a:'end'});
 });
 s+=`<line x1="${px[0]}" y1="${y+30}" x2="${px[2]}" y2="${y+30}" stroke="${C.ink}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
 if(lab)s+=T(x-8,y+14,lab,{s:12.5,c:C.blue,a:'end',w:800});
 if(refs)s+=xref(x-8,y+32,refs,'end');
 return s}
/* meters */
function meter(x,y,kind,val){
 let s=CIR(x,y,16,false)+T(x,y+5,kind,{s:15,c:C.blue,a:'middle',w:800});
 s+=T(x-22,y-20,kind==='A'?'Ampère meter':'Voltmeter',{s:9.5,c:C.blue,a:'end',w:700});
 if(val)s+=T(x+22,y+5,val,{s:12,c:C.on,w:800});
 return s}
/* motor- of lampenblok: klemmenstaart met 6 klemmen */
function motorBlock(x,y,opt){
 opt=opt||{};
 const cols=[x+40,x+100,x+160];
 const cx=x+100,cy=y+80;
 let s=`<rect x="${x}" y="${y}" width="200" height="160" rx="8" fill="#f8fbf6" stroke="#cfdcd0" stroke-width="1.6"/>`;
 if(opt.lamps){
  const v=opt.volt||0;
  ['E1','E2','E3'].forEach((e,i)=>{
   const cx=cols[i];
   s+=W([[cx,y+22],[cx,y+62]],true,{still:true,c:'#5b6b74'})+W([[cx,y+98],[cx,y+134]],true,{still:true,c:'#5b6b74'});
   const gl=v===400?'#ffd75e':v===230?'#fbf3cf':'#ffffff';
   const stc=v?'#c98a12':'#8b99a3';
   if(v===400)s+=`<circle cx="${cx}" cy="${y+80}" r="27" fill="#ffe9a3" opacity=".6"/>`;
   s+=CIR(cx,y+80,15,true,stc).replace('fill="#fff"','fill="'+gl+'"');
   s+=`<line x1="${cx-8}" y1="${y+72}" x2="${cx+8}" y2="${y+88}" stroke="${stc}" stroke-width="2"/><line x1="${cx+8}" y1="${y+72}" x2="${cx-8}" y2="${y+88}" stroke="${stc}" stroke-width="2"/>`;
   if(v){const r1=v===400?19:17,r2=v===400?26:21;for(let a=0;a<8;a++){const rad=a*Math.PI/4;
    s+=`<line x1="${cx+Math.cos(rad)*r1}" y1="${y+80+Math.sin(rad)*r1}" x2="${cx+Math.cos(rad)*r2}" y2="${y+80+Math.sin(rad)*r2}" stroke="${stc}" stroke-width="${v===400?2.4:1.8}" stroke-linecap="round" opacity=".9"/>`}}
   s+=T(cx+19,y+44,e,{s:9.5,c:C.blue,w:800});
  });
  s+=['U1','V1','W1'].map((t,i)=>T(cols[i]-9,y+24,t,{s:11,c:C.ink,a:'end',w:800})).join('');
  s+=['U2','V2','W2'].map((t,i)=>T(cols[i]-9,y+140,t,{s:11,c:C.ink,a:'end',w:800})).join('');
 }else{
  s+=`<circle cx="${cx}" cy="${cy}" r="34" fill="#fff" stroke="#4a5b66" stroke-width="2.4"/>`;
  s+=T(cx,cy-2,'M',{s:16,c:C.ink,a:'middle',w:800})+T(cx,cy+16,'3~',{s:11,c:C.ink,a:'middle',w:700});
  ['U1','V1','W1'].forEach((t,i)=>{
   s+=W([[cols[i],y+22],[cols[i],y+46]],true,{still:true,c:'#5b6b74'});
   s+=W([[cols[i],y+46],[cx+(i-1)*17,cy-30]],true,{still:true,c:'#5b6b74'});
   s+=T(cols[i]-9,y+24,t,{s:11,c:C.ink,a:'end',w:800});
  });
  ['W2','U2','V2'].forEach((t,i)=>{
   s+=W([[cols[i],y+134],[cols[i],y+112]],true,{still:true,c:'#5b6b74'});
   s+=W([[cols[i],y+112],[cx+(i-1)*17,cy+30]],true,{still:true,c:'#5b6b74'});
   s+=T(cols[i]-9,y+140,t,{s:11,c:C.ink,a:'end',w:800});
  });
 }
 cols.forEach(c=>{s+=CIR(c,y+18,4.5,false)+CIR(c,y+134,4.5,false)});
 s+=T(x+208,y+14,'PE',{s:10,c:C.pe,w:800});
 s+=DOT(x+200,y+22,true,C.pe);
 if(opt.dir)s+=T(cx,cy+5,opt.dir==='links'?'↺':'↻',{s:26,c:C.on,a:'middle',w:800});
 return {svg:s,cols:cols,top:y+18,bot:y+138,pe:[x+200,y+22]}
}
/* ster-netwerk: de drie sterpunten (W2, U2, V2) die bij ÉÉN gemeenschappelijk
   punt (het sterpunt) samenkomen — de uitgewerkte opdracht ster */
function starBar(cols,yst,on){
 const c=on?C.cu:'#c9d3cd';
 const cx=cols[1],ny=yst+38;
 let s='';
 /* drie sterverbindingen: van elke klem schuin/recht naar het gemeenschappelijke punt */
 cols.forEach(k=>{ s+=W([[k,yst],[cx,ny]],on,{c:c,w:5,still:true}) });
 /* sterpunt-knoop */
 s+=CIR(cx,ny,6,true,on?C.on:'#9aa7a0');
 /* labels op de klemmen (cols[0]=W2, cols[1]=U2, cols[2]=V2) */
 [['W2',cols[0]],['U2',cols[1]],['V2',cols[2]]].forEach(([lab,x])=>{
  s+=T(x,yst-8,lab,{s:10,c:on?C.on:'#8a5a12',a:'middle',w:800});
 });
 /* gemeenschappelijk sterpunt label + spanningstoelichting */
 if(on){
  s+=T(cx,ny+18,'gemeenschappelijk sterpunt',{s:9.5,c:'#8a5a12',a:'middle',w:800});
  s+=T(cx,ny+32,'ster: 400 V → 230 V per winding',{s:9.5,c:'#8a5a12',a:'middle',w:800});
 }
 return s}
/* driehoekbruggen (K4) */
function deltaLinks(cols,top,bot,on){
 const a=cols[0],b=cols[1],c=cols[2],t1=top+8,t2=top+20,t3=top+32,by=bot-6;
 const col=on?C.cu:'#c9d3cd';
 let s='';
 s+=W([[a,t1],[a-70,t1],[a-70,by+52],[c+14,by+52],[c+14,by],[c,by]],on,{c:col,w:5,still:true});
 s+=W([[b,t2],[a-88,t2],[a-88,by+68],[a-14,by+68],[a-14,by],[a,by]],on,{c:col,w:5,still:true});
 s+=W([[c,t3],[c+56,t3],[c+56,by+84],[b+14,by+84],[b+14,by],[b,by]],on,{c:col,w:5,still:true});
 if(on){s+=T(a-74,t1-6,'U1–V2',{s:9.5,c:'#8a5a12',a:'end',w:800});
        s+=T(a-92,t2-6,'V1–W2',{s:9.5,c:'#8a5a12',a:'end',w:800});
        s+=T(c+60,t3-6,'W1–U2',{s:9.5,c:'#8a5a12',w:800});}
 return s}

/* ---------- sim-frame ---------- */
function mount(root,spec){
 root.innerHTML=`<div class="ms-simcap"><h4>${spec.title}</h4><span>${spec.kicker}</span></div>
 <svg class="ms-svg" viewBox="0 0 ${spec.w} ${spec.h}" role="img" aria-label="${esc(spec.title)}"></svg>
 <div class="ms-ctrl"></div><div class="ms-status"></div>
 <div class="ms-legend">${spec.legend||''}</div>`;
 const svg=root.querySelector('svg'),ctrl=root.querySelector('.ms-ctrl'),status=root.querySelector('.ms-status');
 const st=spec.fresh();let tm=null;
 function refresh(){
  svg.innerHTML=spec.draw(st);
  ctrl.innerHTML=spec.ctrl(st);
  status.innerHTML=spec.status(st);
 }
 /* Knoppen: geDelegateerd pointerdown op het stabiele ctrl-container, zodat
    het herbouwen van ctrl.innerHTML (door refresh) de knoppen niet kapotmaakt. */
 ctrl.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');if(!b)return;
  e.preventDefault();
  if(b.dataset.moment!==undefined){spec.set(st,b.dataset.moment,true);refresh()}
  else if(b.dataset.toggle!==undefined){const k=b.dataset.toggle;const v=b.dataset.val!==undefined?+b.dataset.val:!st[k];spec.set(st,k,v);refresh()}
  else if(b.dataset.cmd!==undefined){spec.cmd(st,b.dataset.cmd);refresh()}
 });
 /* Schema-knoppen (data-press): geDelegateerd pointerdown, zodat de DOM-herbouw
    tussen pointerdown en click geen schade doet. */
 svg.addEventListener('pointerdown',e=>{
  const t=e.target.closest('[data-press]');if(!t)return;
  e.preventDefault();
  const k=t.dataset.press;spec.set(st,k,!st[k]);refresh();
  if(spec.autoRelease&&st[k]){clearTimeout(tm);tm=setTimeout(()=>{spec.set(st,k,false);refresh()},800)}
 });
 const upH=e=>{ if(spec.release&&e.target&&e.target.closest&&e.target.closest('.ms-ctrl')){spec.release(st);refresh()} };
 window.addEventListener('pointerup',upH);
 let iv=null;
 if(spec.tick)iv=setInterval(()=>{
  if(!root.isConnected){clearInterval(iv);iv=null;return}
  if(spec.tick(st,0.1))refresh();
 },100);
 refresh();
 return {st:st,refresh:refresh,destroy:()=>{window.removeEventListener('pointerup',upH);if(iv)clearInterval(iv)}};
}
function rails(y0){
 let s='';
 [['L1',y0],['L2',y0+28],['L3',y0+56],['PE',y0+84]].forEach(([n,y])=>{
  s+=W([[44,y],[960,y]],true,{c:n==='PE'?C.pe:C.rail,w:2.6,still:true});
  s+=`<path d="M960 ${y} l-12 -5 l0 10 z" fill="${n==='PE'?C.pe:C.rail}"/>`;
  s+=T(46,y-7,n,{s:11,c:n==='PE'?C.pe:C.rail,w:800});
 });
 return s}

/* =====================================================================
   OPDRACHT 1 & 2 — start-stop in STER / DRIEHOEK
   ===================================================================== */
const COLS=[600,660,720];
function mkStartStop(cfg){
 function fresh(){return {nood:false,s1:false,s2:false,k1:false,f1:true}}
 function set(st,k,v){if(k in st)st[k]=v}
 function release(st){st.s1=false;st.s2=false}
 function step(st){st.k1=(!st.nood&&st.f1&&!st.s1&&(st.s2||st.k1))}
 function draw(st){
  step(st);
  const run=st.k1,mod=cfg.modus;
  let s=rails(44);
  [[COLS[0],44],[COLS[1],72],[COLS[2],100]].forEach(([x,y])=>{s+=W([[x,y],[x,170]],true,{still:true})});
  s+=q1(COLS[0]-18,170,true);
  s+=W([[COLS[0],256],[COLS[0],284]],true,{still:true});
  s+=meter(COLS[0],300,'A',run?(mod==='ster'?'9,8 A':'16,4 A'):'0,0 A');
  s+=W([[COLS[0],316],[COLS[0],400]],true,{still:true});
  s+=W([[COLS[0],268],[860,268]],true,{still:true})+W([[860,268],[860,314]],true,{still:true})+DOT(COLS[0],268,true);
  s+=meter(860,330,'V','400 V');
  s+=W([[860,346],[860,374]],true,{still:true})+W([[860,374],[COLS[1],374]],true,{still:true})+DOT(COLS[1],374,true);
  s+=W([[COLS[1],256],[COLS[1],400]],true,{still:true})+W([[COLS[2],256],[COLS[2],400]],true,{still:true});
  s+=cont(COLS[0]-16,400,run,'K1','/1.2');
  COLS.forEach(x=>{s+=W([[x,462],[x,538]],run)});
  const mb=motorBlock(560,520,{lamps:cfg.lamps});
  s+=mb.svg;
  if(mod==='ster')s+=starBar(mb.cols,mb.bot+38,run);
  else s+=deltaLinks(mb.cols,mb.top,mb.bot,run);
  s+=W([[960,128],[960,745],[830,745],[830,542],[760,542]],true,{c:C.pe,still:true,dash:'7 5'});
  s+=T(560,784,mod==='ster'?'De drie sterpunten W2 · U2 · V2 komen samen in één gemeenschappelijk punt':'Driehoekbruggen: U1–V2 · V1–W2 · W1–U2',{s:11,c:'#8a5a12',w:800});
  /* stuurkring */
  s+=W([[150,44],[150,170]],true,{still:true})+W([[186,72],[186,170]],true,{still:true});
  s+=f1(136,170,st.f1);
  s+=W([[150,236],[150,270]],st.f1);
  s+=btnNC(150,270,!st.nood,'S0')+'<g data-press="nood" style="cursor:pointer"><rect x="112" y="256" width="130" height="70" fill="transparent"/></g>';
  s+=T(166,264,'NOODSTOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,326],[150,356]],!st.nood);
  s+=btnNC(150,356,!st.s1,'S1')+'<g data-press="s1" style="cursor:pointer"><rect x="112" y="344" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,350,'STOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,412],[150,440]],!st.s1)+W([[150,440],[250,440]],!st.s1)+DOT(150,440,!st.s1);
  s+=btnNO(150,440,st.s2,'S2')+'<g data-press="s2" style="cursor:pointer"><rect x="112" y="428" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,434,'START',{s:9.5,c:C.blue,w:800});
  s+=contact(250,440,st.k1,'K1','13,14','no')+xref(266,494,'zelfh. /1.2');
  s+=W([[150,494],[250,494]],st.k1||st.s2)+DOT(200,494,st.k1||st.s2);
  s+=W([[250,486],[250,494]],st.k1||st.s2,{still:true});
  s+=W([[200,494],[200,540]],st.k1||st.s2);
  s+=coil(176,540,48,46,'K1',st.k1,'vermogen /1.2');
  s+=W([[200,586],[200,616]],st.k1||st.s2,{still:true});
  s+=W([[200,616],[470,616]],st.f1,{still:true})+W([[470,616],[470,250]],st.f1,{still:true})+W([[470,250],[186,250]],st.f1,{still:true});
  s+=W([[186,236],[186,250]],st.f1,{still:true})+DOT(186,250,st.f1);
  s+=T(150,652,'stuurkring tussen L1 en L2, beveiligd door F1',{s:10,c:C.dim,w:700});
  s+=T(560,30,'vermogenkring',{s:11,c:C.dim,w:800})+T(60,140,'stuurkring',{s:11,c:C.dim,w:800});
  if(run)s+=T(COLS[0]+40,304,mod==='ster'?'draait in STER':'draait in DRIEHOEK',{s:11,c:C.on,w:800});
  return s}
 function ctrl(){
  return `<button class="ms-btn emer" data-toggle="nood" aria-pressed="false">Noodstop S0</button>
  <button class="ms-btn" data-moment="s1">Stop S1</button>
  <button class="ms-btn primary" data-moment="s2">Start S2</button>
  <button class="ms-btn" data-cmd="reset">Alles uit</button>
  <span style="font-size:11.5px;color:#5f7864;align-self:center">Klik ook op de knoppen in het schema</span>`}
 function status(st){
  step(st);
  const run=st.k1,mod=cfg.modus;
  return `<span class="ms-pill ${st.nood?'warn':''}">Noodstop: ${st.nood?'ingedrukt':'vrij'}</span>
  <span class="ms-pill">S1: ${st.s1?'ingedrukt':'vrij'}</span>
  <span class="ms-pill ${st.k1?'run':''}">Spoel K1: ${st.k1?'onder stroom':'vrij'}</span>
  <span class="ms-pill ${run?'run':''}">Motor: ${run?(mod==='ster'?'draait in STER':'draait in DRIEHOEK'):'gestopt'}</span>
  <span class="ms-pill ${run?'time':''}">Stroom: ${run?(mod==='ster'?'9,8 A':'16,4 A'):'0,0 A'}</span>`}
 function cmd(st,k){if(k==='reset'){st.nood=false;st.s1=false;st.s2=false;st.k1=false}}
 return {fresh,set,release,draw,ctrl,status,cmd,title:cfg.title,kicker:cfg.kicker,w:1000,h:790,
  legend:`<span><i style="background:${C.on}"></i>onder spanning</span><span><i style="background:${C.off}"></i>spanningsloos · golven = stroom loopt</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span><span><i style="background:${C.pe}"></i>PE</span>`}
}

/* =====================================================================
   GEDEELDE VERMOGENKRING VOOR STER-DRIEHOEK (opdracht 3, 4 en 5)
   K1 = lijn · K3 = ster · K4 = driehoek · K5 = links (enkel opdracht 5)
   ===================================================================== */
function ydPower(st,o){
 o=o||{};
 const run=st.k1,ster=st.k3,dri=st.k4,dir=!!o.dir,links=dir&&st.k5;
 const r2=dir;                       /* bij links/rechts staan K3 en K4 op de tweede rij */
 const k3y=r2?560:400,k4y=r2?560:400;
 const COL=[600,660,720];
 let s=rails(44);
 [[COL[0],44],[COL[1],72],[COL[2],100]].forEach(([x,y])=>{s+=W([[x,y],[x,170]],true,{still:true})});
 s+=q1(COL[0]-18,170,true);
 s+=W([[COL[0],256],[COL[0],284]],true,{still:true});
 s+=meter(COL[0],300,'A',run?(ster?'6,2 A':dri?'11,5 A':'—'):'0,0 A');
 s+=W([[COL[0],316],[COL[0],400]],true,{still:true});
 s+=W([[COL[0],268],[860,268]],true,{still:true})+W([[860,268],[860,314]],true,{still:true})+DOT(COL[0],268,true);
 s+=meter(860,330,'V','400 V');
 s+=W([[860,346],[860,370]],true,{still:true})+W([[860,370],[COL[1],370]],true,{still:true})+DOT(COL[1],370,true);
 s+=W([[COL[1],256],[COL[1],400]],true,{still:true})+W([[COL[2],256],[COL[2],400]],true,{still:true});
 /* K1 lijn */
 s+=cont(COL[0]-16,400,run);
 s+=T(628,384,'K1 lijn /4.1',{s:10.5,c:C.blue,a:'middle',w:800});
 COL.forEach(x=>{s+=W([[x,462],[x,518]],run)});
 /* klemmenstaart */
 const volt=dri?400:ster?230:0;
 const mb=motorBlock(560,500,{lamps:o.lamps,volt:volt,dir:dir?(links?'links':'rechts'):null});
 s+=mb.svg;
 /* K3 ster: ingangen kortgesloten (sternet), uitgangen naar de onderste klemmen */
 s+=cont(760,k3y,ster);
 s+=T(804,k3y-18,'K3 ster',{s:10.5,c:C.blue,a:'middle',w:800});
 s+=W([[776,k3y-8],[856,k3y-8]],true,{c:C.cu,w:5,still:true})+DOT(776,k3y-8,true,C.cu)+DOT(816,k3y-8,true,C.cu)+DOT(856,k3y-8,true,C.cu);
 s+=T(816,k3y-34,'sternet',{s:9.5,c:'#8a5a12',a:'middle',w:800});
 [[776,690,600],[816,706,660],[856,722,720]].forEach(([px,py,tx])=>{
  s+=W([[px,k3y+62],[px,py],[tx,py],[tx,634]],ster,{still:true});
 });
 /* K4 driehoek */
 s+=cont(880,k4y,dri);
 s+=T(924,k4y-18,'K4 driehoek',{s:10.5,c:C.blue,a:'middle',w:800});
 [[600,470,880,372,896],[660,474,920,376,936],[720,478,960,380,976]].forEach(([sx,sy,vx,hy,px])=>{
  s+=W([[sx,sy],[vx,sy],[vx,hy],[px,hy],[px,k4y]],run,{still:true});
  if(run)s+=DOT(sx,sy,true);
 });
 const k4o=o.lamps?[[896,740,660],[936,756,720],[976,772,600]]:[[896,740,720],[936,756,600],[976,772,660]];
 k4o.forEach(([px,py,tx])=>{
  const ap=tx+14;
  s+=W([[px,k4y+62],[px,py],[ap,py],[ap,634],[tx,634]],dri,{still:true});
 });
 /* K5 links (opdracht 5) */
 if(dir){
  s+=cont(760,400,links);
  s+=T(804,384,'K5 links /5.2',{s:10.5,c:C.blue,a:'middle',w:800});
  [[720,340,776],[660,355,816],[600,370,856]].forEach(([sx,sy,px])=>{
   const vx=px-16,hy=384+(px-776)/40*4;
   s+=W([[sx,sy],[vx,sy],[vx,hy],[px,hy],[px,400]],true,{still:true});
   s+=DOT(sx,sy,true);
  });
  [[776,586,600],[816,646,660],[856,706,720]].forEach(([px,ax,tx])=>{
   s+=W([[px,462],[px,478],[ax,478],[ax,518],[tx,518]],links);
  });
 }
 /* PE */
 s+=W([[740,128],[740,490],[760,490],[760,522]],true,{c:C.pe,still:true,dash:'7 5'});
 s+=T(560,30,'vermogenkring',{s:11,c:C.dim,w:800});
 s+=T(560,812,o.note||'',{s:10,c:C.dim,w:700});
 return s}

/* =====================================================================
   OPDRACHT 3 & 4 — automatische ster-driehoek (lampen / motor)
   ===================================================================== */
function mkYD(cfg){
 function fresh(){return {nood:false,s1:false,s2:false,f1:true,k1:false,k3:false,k4:false,t:0,delay:cfg.delay||4}}
 function set(st,k,v){if(k in st)st[k]=v}
 function release(st){st.s1=false;st.s2=false}
 function step(st){
  const on=(!st.nood&&!st.s1&&st.f1&&(st.s2||st.k1));
  st.k1=on;
  if(!on){st.k3=false;st.k4=false;st.t=0;return}
  if(st.s2)st.t=0;
  if(st.k4){st.k3=false;return}
  if(st.t>=st.delay){st.k3=false;st.k4=true;st.t=st.delay}
  else st.k3=true;
 }
 function tick(st,dt){
  if(st.k1&&st.k3&&!st.nood&&!st.s1){st.t=Math.min(st.t+dt,st.delay);return true}
  return false;
 }
 function draw(st){
  step(st);
  let s=ydPower(st,{lamps:cfg.lamps,note:cfg.lamps?
   'lampen vervangen de wikkelingen: E1 U1–U2 · E2 V1–V2 · E3 W1–W2':
   'motor: U1 V1 W1 boven · W2 U2 V2 onder · zes klemmen'});
  /* stuurkring */
  s+=W([[150,44],[150,170]],true,{still:true})+W([[186,72],[186,170]],true,{still:true});
  s+=f1(136,170,st.f1);
  s+=W([[150,236],[150,270]],st.f1);
  s+=btnNC(150,270,!st.nood,'S0')+'<g data-press="nood" style="cursor:pointer"><rect x="112" y="256" width="130" height="70" fill="transparent"/></g>';
  s+=T(166,264,'NOODSTOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,326],[150,356]],!st.nood);
  s+=btnNC(150,356,!st.s1,'S1')+'<g data-press="s1" style="cursor:pointer"><rect x="112" y="344" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,350,'STOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,412],[150,450]],!st.s1);
  s+=CIR(150,430,4.5,false)+T(166,434,'X1:1',{s:9,c:C.dim,w:700});
  s+=W([[150,450],[250,450]],!st.s1);
  s+=btnNO(150,450,st.s2,'S2')+'<g data-press="s2" style="cursor:pointer"><rect x="112" y="438" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,444,'START',{s:9.5,c:C.blue,w:800});
  s+=contact(250,450,st.k1,'K1','13,14','no')+xref(266,498,'zelfh. /4.1');
  s+=W([[150,504],[250,504]],st.k1||st.s2)+DOT(200,504,st.k1||st.s2);
  s+=W([[250,496],[250,504]],st.k1||st.s2);
  s+=W([[200,504],[200,560]],st.k1||st.s2);
  s+=T(214,530,'X1:2',{s:9,c:C.dim,w:700});
  /* bus naar de takken */
  const live=st.k1||st.s2;
  s+=W([[150,560],[470,560]],live,{still:true});
  s+=DOT(200,560,live)+DOT(230,560,live)+DOT(310,560,live)+DOT(400,560,live);
  /* tak 1: K1 */
  s+=W([[150,560],[150,700]],live);
  s+=coil(126,700,48,46,'K1',st.k1,'lijn /4.1');
  /* tak 2: K2 tijdrelais */
  s+=W([[230,560],[230,700]],live);
  s+=coil(206,700,48,46,'K2',live,'tijdrelais /4.2');
  s+=T(244,676,st.k3?('t = '+st.t.toFixed(1).replace('.',',')+' / '+st.delay+' s'):'Δt = '+st.delay+' s',{s:9.5,c:st.k3?C.on:C.dim,w:800});
  /* tak 3: K2 15-16 (NC) → K4 11-12 → K3 */
  s+=W([[310,560],[310,584]],live);
  s+=tcontact(310,584,!st.k4,'K2','15,16','nc');
  s+=W([[310,630],[310,648]],live&&!st.k4);
  s+=contact(310,648,!st.k4,'K4','11,12','nc');
  s+=W([[310,694],[310,700]],live&&!st.k4);
  s+=coil(286,700,48,46,'K3',st.k3,'ster /4.3');
  /* tak 4: K2 17-18 (NO) → K3 11-12 → K4 */
  s+=W([[400,560],[400,584]],live);
  s+=tcontact(400,584,st.k4,'K2','17,18','no');
  s+=W([[400,630],[400,648]],st.k4);
  s+=contact(400,648,!st.k3,'K3','11,12','nc');
  s+=W([[400,694],[400,700]],st.k4&&!st.k3);
  s+=coil(376,700,48,46,'K4',st.k4,'driehoek /4.3');
  /* A2-bus + retour via F1 */
  s+=W([[150,746],[150,776]],true,{still:true});
  s+=W([[230,746],[230,776]],true,{still:true});
  s+=W([[310,746],[310,776]],true,{still:true});
  s+=W([[400,746],[400,776]],true,{still:true});
  s+=W([[150,776],[470,776]],st.f1,{still:true});
  s+=DOT(230,776,st.f1)+DOT(310,776,st.f1)+DOT(400,776,st.f1);
  s+=W([[470,776],[470,250]],st.f1,{still:true})+W([[470,250],[186,250]],st.f1,{still:true});
  s+=W([[186,236],[186,250]],st.f1,{still:true})+DOT(186,250,st.f1);
  s+=T(150,812,'stuurkring L1 – L2 via F1 · X1 = klemmenstrook',{s:10,c:C.dim,w:700});
  return s}
 function ctrl(){
  return `<button class="ms-btn emer" data-toggle="nood">Noodstop S0</button>
  <button class="ms-btn" data-moment="s1">Stop S1</button>
  <button class="ms-btn primary" data-moment="s2">Start S2</button>
  <button class="ms-btn" data-cmd="fast">Timer 1 s</button>
  <button class="ms-btn" data-cmd="slow">Timer 4 s</button>
  <button class="ms-btn" data-cmd="reset">Alles uit</button>`}
 function status(st){
  step(st);
  const waar=st.k4?'DRIEHOEK':st.k3?'STER':'uit';
  const volt=st.k4?'400 V over elke wikkeling (fel)':st.k3?'230 V over elke wikkeling (zacht)':'geen spanning op de wikkelingen';
  return `<span class="ms-pill ${st.nood?'warn':''}">Noodstop: ${st.nood?'ingedrukt':'vrij'}</span>
  <span class="ms-pill ${st.k1?'run':''}">K1 lijn: ${st.k1?'gesloten':'open'}</span>
  <span class="ms-pill ${st.k3?'run':''}">K3 ster: ${st.k3?'gesloten':'open'}</span>
  <span class="ms-pill ${st.k4?'run':''}">K4 driehoek: ${st.k4?'gesloten':'open'}</span>
  <span class="ms-pill ${st.k1?(st.k3?'time':'run'):''}">Schakeling: ${waar} · ${volt}</span>
  <span class="ms-pill ${st.k3?'time':''}">${st.k3?('overstroom na '+(st.delay-st.t).toFixed(1).replace('.',',')+' s'):'—'}</span>`}
 function cmd(st,k){
  if(k==='reset'){st.nood=false;st.s1=false;st.s2=false;st.k1=false;st.k3=false;st.k4=false;st.t=0}
  if(k==='fast')st.delay=1;
  if(k==='slow')st.delay=4;
 }
 return {fresh,set,release,draw,ctrl,status,cmd,tick,title:cfg.title,kicker:cfg.kicker,w:1000,h:840,
  legend:`<span><i style="background:${C.on}"></i>onder spanning · golven = stroom loopt</span><span><i style="background:${C.off}"></i>spanningsloos</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span><span><i style="background:${C.pe}"></i>PE</span>`}
}

/* =====================================================================
   OPDRACHT 5 — volledige ster-driehoek met links of rechts
   ===================================================================== */
function mkLinksRechts(){
 function fresh(){return {nood:false,s1:false,s2:false,s3:false,f1:true,k1:false,k5:false,k3:false,k4:false,t:0,delay:4}}
 function set(st,k,v){if(k in st)st[k]=v}
 function release(st){st.s1=false;st.s2=false;st.s3=false}
 function step(st){
  const on=(!st.nood&&!st.s1&&st.f1);
  const startR=on&&(st.s2||st.k1)&&!st.k5;
  const startL=on&&(st.s3||st.k5)&&!startR&&!st.k1;
  st.k1=startR;st.k5=startL;
  const run=st.k1||st.k5;
  if(!run){st.k3=false;st.k4=false;st.t=0;return}
  if(st.s2||st.s3)st.t=0;
  if(st.k4){st.k3=false;return}
  if(st.t>=st.delay){st.k3=false;st.k4=true;st.t=st.delay}
  else st.k3=true;
 }
 function tick(st,dt){
  if((st.k1||st.k5)&&st.k3&&!st.nood&&!st.s1){st.t=Math.min(st.t+dt,st.delay);return true}
  return false;
 }
 function draw(st){
  step(st);
  let s=ydPower(st,{dir:true,note:'K1 rechts (L1 L2 L3) · K5 links (L3 L2 L1) — twee fasen gewisseld'});
  /* stuurkring */
  s+=W([[150,44],[150,170]],true,{still:true})+W([[186,72],[186,170]],true,{still:true});
  s+=f1(136,170,st.f1);
  s+=W([[150,236],[150,270]],st.f1);
  s+=btnNC(150,270,!st.nood,'S0')+'<g data-press="nood" style="cursor:pointer"><rect x="112" y="256" width="130" height="70" fill="transparent"/></g>';
  s+=T(166,264,'NOODSTOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,326],[150,356]],!st.nood);
  s+=btnNC(150,356,!st.s1,'S1')+'<g data-press="s1" style="cursor:pointer"><rect x="112" y="344" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,350,'STOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,412],[150,430]],!st.s1)+DOT(150,430,!st.s1);
  s+=W([[150,430],[430,430]],!st.s1,{still:true});
  s+=DOT(330,430,!st.s1);
  /* groep rechts: S2 parallel K1 13-14 */
  s+=W([[150,430],[150,450]],!st.s1)+W([[150,450],[250,450]],!st.s1);
  s+=btnNO(150,450,st.s2,'S2')+'<g data-press="s2" style="cursor:pointer"><rect x="112" y="438" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,444,'START',{s:9.5,c:C.blue,w:800});
  s+=contact(250,450,st.k1,'K1','13,14','no')+xref(266,498,'zelfh. /5.1');
  s+=W([[150,504],[250,504]],st.k1||st.s2)+DOT(200,504,st.k1||st.s2);
  s+=W([[250,496],[250,504]],st.k1||st.s2);
  /* groep links: S3 parallel K5 13-14 */
  s+=W([[330,430],[330,450]],!st.s1)+W([[330,450],[430,450]],!st.s1);
  s+=btnNO(330,450,st.s3,'S3')+'<g data-press="s3" style="cursor:pointer"><rect x="292" y="438" width="120" height="66" fill="transparent"/></g>';
  s+=T(346,444,'START',{s:9.5,c:C.blue,w:800});
  s+=contact(430,450,st.k5,'K5','13,14','no')+xref(446,498,'zelfh. /5.2');
  s+=W([[330,504],[430,504]],st.k5||st.s3)+DOT(380,504,st.k5||st.s3);
  s+=W([[430,496],[430,504]],st.k5||st.s3);
  /* gezamenlijke node B (na beide groepen) */
  const run=st.k1||st.k5;
  s+=W([[200,504],[500,504]],run,{still:true});
  s+=DOT(300,run);
  s+=DOT(440,run);
  /* vergrendeling + spoelen */
  s+=W([[200,504],[200,524]],run);
  s+=contact(200,524,!st.k5,'K5','11,12','nc');
  s+=W([[200,570],[200,640]],run&&!st.k5);
  s+=coil(176,640,48,46,'K1',st.k1,'rechts /5.1');
  s+=W([[380,504],[380,524]],run);
  s+=contact(380,524,!st.k1,'K1','11,12','nc');
  s+=W([[380,570],[380,640]],run&&!st.k1);
  s+=coil(356,640,48,46,'K5',st.k5,'links /5.2');
  /* tak K2 tijdrelais */
  s+=W([[300,504],[300,640]],run);
  s+=coil(276,640,48,46,'K2',run,'tijdrelais /5.3');
  s+=T(300,636,st.k3?('t = '+st.t.toFixed(1).replace('.',',')+' / 4 s'):'Δt = 4 s',{s:9.5,c:st.k3?C.on:C.dim,a:'middle',w:800});
  /* tak K3 */
  s+=W([[440,504],[440,510]],run);
  s+=tcontact(440,510,!st.k4,'K2','15,16','nc');
  s+=W([[440,556],[440,574]],run&&!st.k4);
  s+=contact(440,574,!st.k4,'K4','11,12','nc');
  s+=W([[440,620],[440,640]],run&&!st.k4);
  s+=coil(416,640,48,46,'K3',st.k3,'ster /5.3');
  /* tak K4 */
  s+=W([[500,504],[500,510]],run);
  s+=tcontact(500,510,st.k4,'K2','17,18','no');
  s+=W([[500,556],[500,574]],st.k4);
  s+=contact(500,574,!st.k3,'K3','11,12','nc');
  s+=W([[500,620],[500,640]],st.k4&&!st.k3);
  s+=coil(476,640,48,46,'K4',st.k4,'driehoek /5.3');
  /* A2-bus + retour */
  s+=W([[200,686],[200,700]],true,{still:true});
  s+=W([[300,606],[300,700]],true,{still:true});
  s+=W([[380,686],[380,700]],true,{still:true});
  s+=W([[440,686],[440,700]],true,{still:true});
  s+=W([[500,686],[500,700]],true,{still:true});
  s+=W([[200,700],[540,700]],st.f1,{still:true});
  s+=DOT(300,700,st.f1)+DOT(380,700,st.f1)+DOT(440,700,st.f1)+DOT(500,700,st.f1);
  s+=W([[540,700],[540,250]],st.f1,{still:true})+W([[540,250],[186,250]],st.f1,{still:true});
  s+=W([[186,236],[186,250]],st.f1,{still:true})+DOT(186,250,st.f1);
  s+=T(150,832,'stuurkring L1 – L2 via F1 · twee startgroepen met elektrische vergrendeling',{s:10,c:C.dim,w:700});
  return s}
 function ctrl(){
  return `<button class="ms-btn emer" data-toggle="nood">Noodstop S0</button>
  <button class="ms-btn" data-moment="s1">Stop S1</button>
  <button class="ms-btn primary" data-moment="s2">Start rechts S2</button>
  <button class="ms-btn primary" data-moment="s3">Start links S3</button>
  <button class="ms-btn" data-cmd="reset">Alles uit</button>`}
 function status(st){
  step(st);
  const dir=st.k1?'RECHTS':st.k5?'LINKS':'—';
  const fase=st.k4?'DRIEHOEK':st.k3?'STER':'uit';
  return `<span class="ms-pill ${st.nood?'warn':''}">Noodstop: ${st.nood?'ingedrukt':'vrij'}</span>
  <span class="ms-pill ${st.k1?'run':''}">K1 rechts: ${st.k1?'gesloten':'open'}</span>
  <span class="ms-pill ${st.k5?'run':''}">K5 links: ${st.k5?'gesloten':'open'}</span>
  <span class="ms-pill ${st.k3?'run':''}">K3 ster: ${st.k3?'gesloten':'open'}</span>
  <span class="ms-pill ${st.k4?'run':''}">K4 driehoek: ${st.k4?'gesloten':'open'}</span>
  <span class="ms-pill ${(st.k1||st.k5)?'run':''}">Draairichting: ${dir} · ${fase}</span>`}
 function cmd(st,k){if(k==='reset'){st.nood=false;st.s1=false;st.s2=false;st.s3=false;st.k1=false;st.k5=false;st.k3=false;st.k4=false;st.t=0}}
 return {fresh,set,release,draw,ctrl,status,cmd,tick,title:'Opdracht 5 · ster-driehoek met links of rechts',kicker:'K1 rechts · K5 links · K3 ster · K4 driehoek · K2 tijdrelais',w:1000,h:870,
  legend:`<span><i style="background:${C.on}"></i>onder spanning · golven = stroom loopt</span><span><i style="background:${C.off}"></i>spanningsloos</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span><span><i style="background:${C.pe}"></i>PE</span>`}
}

/* =====================================================================
   NOKKENSCHELAKELAAR — 0 / Y / Δ, en rechtstreekse voeding
   ===================================================================== */
function mkNokken(){
 const POS=[['0','uit'],['Y','ster'],['Δ','driehoek']];
 function fresh(){return {pos:0}}
 function set(st,k,v){if(k==='pos')st.pos=+v}
 function draw(st){
  const p=st.pos, inY=p===1, inD=p===2, lijn=p>0;
  let s=ydPower({k1:lijn,k3:inY,k4:inD},{note:'nokkenschakelaar S bedient de stuurkring: geen drukknoppen'});
  /* voeding van F1 naar de contacten */
  s+=W([[150,44],[150,170]],true,{still:true})+W([[186,72],[186,170]],true,{still:true});
  s+=f1(136,170,true);
  s+=W([[150,236],[150,300]],true);
  /* cam-knop */
  const cx=330,cy=210;
  s+=`<circle cx="${cx}" cy="${cy}" r="54" fill="#fff" stroke="#4a5b66" stroke-width="2.4"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="8" fill="#4a5b66"/>`;
  const ang=[-90,30,150][p];
  s+=`<line x1="${cx}" y1="${cy}" x2="${cx+42*Math.cos(ang*Math.PI/180)}" y2="${cy+42*Math.sin(ang*Math.PI/180)}" stroke="${C.on}" stroke-width="5" stroke-linecap="round"/>`;
  [['0',-90],['Y',30],['Δ',150]].forEach(([lab,a])=>{
   s+=T(cx+72*Math.cos(a*Math.PI/180),cy+72*Math.sin(a*Math.PI/180)+4,lab,{s:14,c:C.ink,a:'middle',w:800});
  });
  s+=T(cx,cy+80,'S · nokkenschakelaar',{s:10.5,c:C.blue,a:'middle',w:800});
  /* drie contacten, parallel gevoed */
  s+=W([[150,300],[350,300]],true,{still:true});
  const rows=[[150,'a','sluit in Y én Δ',lijn,'K1','lijn'],[250,'b','sluit alleen in Y',inY,'K3','ster'],[350,'c','sluit alleen in Δ',inD,'K4','driehoek']];
  rows.forEach(([x,cn,desc,on,lab,sub],i)=>{
   if(i)s+=DOT(x,300,true);
   s+=W([[x,300],[x,330]],true,{still:true});
   s+=T(x+14,324,'contact '+cn,{s:9.5,c:C.dim,w:700});
   s+=contact(x,330,on,'','','no');
   s+=T(x+14,386,desc,{s:9,c:C.dim,w:700});
   s+=W([[x,376],[x,430]],on);
   s+=coil(x-24,430,48,46,lab,on,sub);
   s+=W([[x,476],[x,560]],true,{still:true});
  });
  /* A2-bus + retour */
  s+=W([[150,476],[150,560]],true,{still:true});
  s+=W([[250,476],[250,560]],true,{still:true});
  s+=W([[350,476],[350,560]],true,{still:true});
  s+=W([[150,560],[470,560]],true,{still:true})+DOT(250,560,true)+DOT(350,560,true);
  s+=W([[470,560],[470,600]],true,{still:true});
  s+=W([[100,600],[470,600]],true,{still:true});
  s+=W([[100,250],[100,600]],true,{still:true});
  s+=W([[100,250],[186,250]],true,{still:true});
  s+=W([[186,250],[186,236]],true,{still:true})+DOT(186,236,true);
  s+=T(150,812,'F1 beveiligt de stuurkring; de nok sluit contact a, b en c.',{s:10,c:C.dim,w:700});
  s+=T(150,836,'Stand Y start in ster; daarna naar Δ voor het volle vermogen.',{s:10,c:C.dim,w:700});
  return s}
 function ctrl(st){
  return POS.map((p,i)=>`<button class="ms-btn ${i===2?'primary':''}" data-toggle="pos" data-val="${i}" aria-pressed="${st.pos===i}">Stand ${p[0]} · ${p[1]}</button>`).join('')
  +`<button class="ms-btn" data-cmd="reset">Terug naar 0</button>`}
 function status(st){
  const p=st.pos;
  return `<span class="ms-pill ${p?'run':''}">Stand: ${POS[p][0]} · ${POS[p][1]}</span>
  <span class="ms-pill ${p?'run':''}">K1 lijn: ${p?'gesloten':'open'}</span>
  <span class="ms-pill ${st.pos===1?'run':''}">K3 ster: ${st.pos===1?'gesloten':'open'}</span>
  <span class="ms-pill ${st.pos===2?'run':''}">K4 driehoek: ${st.pos===2?'gesloten':'open'}</span>
  <span class="ms-pill ${p?'time':''}">${p===1?'230 V per wikkeling · zacht starten':p===2?'400 V per wikkeling · vol vermogen':'motor staat stil'}</span>`}
 function cmd(st,k){if(k==='reset')st.pos=0}
 return {fresh,set,draw,ctrl,status,cmd,title:'Nokkenschakelaar 0 – Y – Δ',kicker:'de stand van de knop bepaalt welke contacten sluiten',w:1000,h:860,
  legend:`<span><i style="background:${C.on}"></i>onder spanning</span><span><i style="background:${C.off}"></i>spanningsloos</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span>`}
}
function mkDirect(){
 function fresh(){return {s:false}}
 function set(st,k,v){if(k in st)st[k]=v}
 function draw(st){
  const on=st.s;
  let s=rails(44);
  [[600,44],[660,72],[720,100]].forEach(([x,y])=>{s+=W([[x,y],[x,170]],true,{still:true})});
  s+=q1(582,170,on);
  s+=W([[600,256],[600,300]],on,{still:true});
  s+=W([[660,256],[660,300]],true,{still:true})+W([[720,256],[720,300]],true,{still:true});
  s+=T(584,292,'S · schakelaar',{s:12,c:C.blue,w:800});
  [600,660,720].forEach(x=>{
   s+=CIR(x,300,4.5,on)+CIR(x,364,4.5,on);
   s+=W([[x,304],[x,318]],on,{still:true})+W([[x,346],[x,360]],on,{still:true});
   s+=on?`<line x1="${x}" y1="318" x2="${x}" y2="346" stroke="${C.on}" stroke-width="3"/>`
        :`<line x1="${x-9}" y1="346" x2="${x+9}" y2="318" stroke="${C.ink}" stroke-width="2.2"/>`;
  });
  s+=`<line x1="600" y1="332" x2="720" y2="332" stroke="${C.ink}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  [600,660,720].forEach(x=>{s+=W([[x,364],[x,518]],on)});
  const mb=motorBlock(560,500,{lamps:false,volt:on?230:0});
  s+=mb.svg;
  s+=starBar(mb.cols,mb.bot+38,on);
  s+=W([[740,128],[740,490],[760,490],[760,522]],true,{c:C.pe,still:true,dash:'7 5'});
  s+=T(560,30,'vermogenkring',{s:11,c:C.dim,w:800});
  s+=T(560,812,'Rechtstreekse voeding: S schakelt de vermogenkring. Het sternet (W2 · U2 · V2) is permanent gemaakt.',{s:10.5,c:C.dim,w:700});
  s+=T(150,140,'geen stuurkring — de schakelaar staat in de vermogenkring',{s:11,c:C.dim,w:700});
  return s}
 function ctrl(st){
  return `<button class="ms-btn ${st.s?'stop':'primary'}" data-toggle="s" aria-pressed="${st.s}">${st.s?'S uitdraaien':'S indraaien (motor aan)'}</button>`}
 function status(st){
  return `<span class="ms-pill ${st.s?'run':''}">Schakelaar S: ${st.s?'gesloten':'open'}</span>
  <span class="ms-pill ${st.s?'run':''}">Motor: ${st.s?'draait (ster, 230 V per wikkeling)':'gestopt'}</span>
  <span class="ms-pill">Beveiliging: Q1 motorbeveiligingsschakelaar</span>`}
 function cmd(){}
 return {fresh,set,draw,ctrl,status,cmd,title:'Rechtstreekse voeding van de motor',kicker:'geen stuurkring: S schakelt de vermogenkring',w:1000,h:840,
  legend:`<span><i style="background:${C.on}"></i>onder spanning</span><span><i style="background:${C.off}"></i>spanningsloos</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span>`}
}

/* =====================================================================
   OPDRACHT 6 — tijdcontacten: ON-delay (LADT2) en OFF-delay (LADR2)
   Contactor K1 met opzetblok; het tijdcontact schakelt de motor.
   ===================================================================== */
function mkDelay(cfg){
 function fresh(){return {s0:false,s1:false,s2:false,coil:false,contact:false,due:0,now:0,T:cfg.T||3,kind:cfg.kind||'on'}}
 function set(st,k,v){if(k in st)st[k]=v}
 function release(st){st.s1=false;st.s2=false}
 function step(st){
  const want=!st.s0&&(st.s2||st.coil);
  if(want!==st.coil){
   st.coil=want;
   if(st.kind==='on'){
    if(st.coil){st.due=st.now+st.T;st.contact=false}
    else{st.due=0;st.contact=false}
   }else{
    if(st.coil){st.contact=true;st.due=0}
    else if(st.contact){st.due=st.now+st.T}
   }
  }
 }
 function tick(st,dt){
  const before=st.contact;
  step(st);
  st.now+=dt;
  if(st.due>0&&st.now>=st.due){st.due=0;st.contact=st.kind==='on';}
  return st.contact!==before||st.due>0;
 }
 function draw(st){
  step(st);
  const run=st.contact,cl=st.coil,kind=st.kind;
  const cn=kind==='on'?'67,68':'57,58';
  let s=rails(44);
  /* vermogenkring (rechts) */
  [[600,44],[660,72],[720,100]].forEach(([x,y])=>{s+=W([[x,y],[x,170]],true,{still:true})});
  s+=q1(582,170,true);
  s+=W([[600,256],[600,284]],true,{still:true});
  s+=meter(600,300,'A',run?'4,2 A':'0,0 A');
  s+=W([[600,316],[600,348]],true,{still:true});
  /* tijdcontact in L1 */
  const tc=run?C.on:C.off;
  s+=`<circle cx="600" cy="352" r="4" fill="#fff" stroke="${tc}" stroke-width="2"/><circle cx="600" cy="388" r="4" fill="#fff" stroke="${tc}" stroke-width="2"/>`;
  s+=W([[600,355],[600,368]],run,{still:true})+W([[600,374],[600,385]],run,{still:true});
  s+=run?`<line x1="600" y1="368" x2="600" y2="374" stroke="${C.on}" stroke-width="3"/>`:`<line x1="592" y1="374" x2="608" y2="368" stroke="${C.ink}" stroke-width="2.2"/>`;
  s+=`<circle cx="616" cy="370" r="7" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><path d="M616 365 L616 370 L619.5 371.5" stroke="${C.ink}" stroke-width="1.3" fill="none"/>`;
  s+=T(624,362,cn,{s:9,c:C.dim,w:700})+T(624,378,'tijdcontact',{s:9,c:'#8a6a12',w:700});
  s+=W([[600,392],[600,538]],run);
  s+=W([[660,256],[660,538]],true,{still:true})+W([[720,256],[720,538]],true,{still:true});
  const mb=motorBlock(560,520,{lamps:false,volt:run?230:0,dir:run?'rechts':null});
  s+=mb.svg;
  s+=starBar(mb.cols,mb.bot+38,run);
  s+=W([[740,128],[740,490],[760,490],[760,522]],true,{c:C.pe,still:true,dash:'7 5'});
  s+=T(560,30,'vermogenkring',{s:11,c:C.dim,w:800});
  /* stuurkring (links) */
  s+=W([[150,44],[150,170]],true,{still:true})+W([[186,72],[186,170]],true,{still:true});
  s+=f1(136,170,true);
  s+=W([[150,236],[150,270]],true);
  s+=btnNC(150,270,!st.s0,'S0')+'<g data-press="s0" style="cursor:pointer"><rect x="112" y="256" width="130" height="70" fill="transparent"/></g>';
  s+=T(166,264,'NOODSTOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,326],[150,356]],!st.s0);
  s+=btnNC(150,356,!st.s1,'S1')+'<g data-press="s1" style="cursor:pointer"><rect x="112" y="344" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,350,'STOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,412],[150,440]],!st.s0&&!st.s1)+W([[150,440],[250,440]],!st.s0&&!st.s1)+DOT(150,440,!st.s0&&!st.s1);
  s+=btnNO(150,440,st.s2,'S2')+'<g data-press="s2" style="cursor:pointer"><rect x="112" y="428" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,434,'START',{s:9.5,c:C.blue,w:800});
  s+=contact(250,440,cl,'K1','13,14','no')+xref(266,494,'zelfh.');
  s+=W([[150,494],[250,494]],cl||st.s2)+DOT(200,494,cl||st.s2);
  s+=W([[250,486],[250,494]],cl||st.s2,{still:true});
  s+=W([[200,494],[200,540]],cl||st.s2);
  /* spoel K1 + opzetblok */
  s+=coil(176,540,48,46,'K1',cl,'vermogen');
  const blk=kind==='on'?'LADT2':'LADR2';
  const bsub=kind==='on'?'ON-delay':'OFF-delay';
  s+=`<rect x="176" y="506" width="48" height="22" rx="3" fill="#fff" stroke="${cl?C.on:'#4a5b66'}" stroke-width="1.8"/>`;
  s+=`<circle cx="188" cy="517" r="6" fill="none" stroke="${cl?C.on:'#4a5b66'}" stroke-width="1.3"/><path d="M188 513 L188 517 L191 518.5" stroke="${cl?C.on:'#4a5b66'}" stroke-width="1.1" fill="none"/>`;
  s+=T(206,513,blk,{s:9,c:cl?C.on:C.ink,w:800})+T(206,523,bsub,{s:7.5,c:C.dim,w:700});
  s+=W([[200,586],[200,616]],cl||st.s2,{still:true});
  s+=W([[200,616],[470,616]],true,{still:true})+W([[470,616],[470,250]],true,{still:true})+W([[470,250],[186,250]],true,{still:true});
  s+=W([[186,236],[186,250]],true,{still:true})+DOT(186,250,true);
  s+=T(150,652,'stuurkring L1–L2 · opzetblok '+blk+' zit op de contactor K1',{s:10,c:C.dim,w:700});
  s+=T(60,140,'stuurkring',{s:11,c:C.dim,w:800});
  /* countdown + motor */
  const rem=st.due>0?Math.max(0,st.due-st.now):0;
  if(kind==='on'){ if(cl&&!run)s+=T(760,415,'wacht op timer · nog '+rem.toFixed(1).replace('.',',')+' s',{s:10,c:'#8a6a12',w:800}); }
  else{ if(!cl&&run)s+=T(760,415,'naloop · nog '+rem.toFixed(1).replace('.',',')+' s',{s:10,c:'#8a6a12',w:800}); }
  if(run)s+=T(760,433,'motor draait',{s:10,c:C.on,w:800});
  return s}
 function ctrl(st){
  const on=st.kind==='on';
  return `<button class="ms-btn ${on?'':'primary'}" data-cmd="kind" aria-pressed="${on}">${on?'ON-delay (LADT2)':'OFF-delay (LADR2)'}</button>
  <button class="ms-btn emer" data-toggle="s0" aria-pressed="${st.s0}">Noodstop S0</button>
  <button class="ms-btn" data-moment="s1">Stop S1</button>
  <button class="ms-btn primary" data-moment="s2">Start S2</button>
  <button class="ms-btn" data-cmd="fast">Timer 1 s</button>
  <button class="ms-btn" data-cmd="slow">Timer 3 s</button>
  <button class="ms-btn" data-cmd="reset">Alles uit</button>`}
 function status(st){
  step(st);
  const on=st.kind==='on';
  const cn=on?'67-68':'57-58';
  return `<span class="ms-pill ${st.s0?'warn':''}">Noodstop: ${st.s0?'ingedrukt':'vrij'}</span>
  <span class="ms-pill ${st.coil?'run':''}">Spoel K1: ${st.coil?'onder stroom':'vrij'}</span>
  <span class="ms-pill ${st.contact?'run':''}">Tijdcontact ${cn}: ${st.contact?'gesloten':'open'}</span>
  <span class="ms-pill ${st.contact?'run':''}">Motor: ${st.contact?'draait':'gestopt'}</span>
  <span class="ms-pill ${(on&&st.coil&&!st.contact)||(!on&&!st.coil&&st.contact)?'time':''}">${on?'ON-delay · later aan':'OFF-delay · later uit'}</span>`}
 function cmd(st,k){
  if(k==='reset'){st.s0=false;st.s1=false;st.s2=false;st.coil=false;st.contact=false;st.due=0;st.now=0}
  if(k==='fast')st.T=1;
  if(k==='slow')st.T=3;
  if(k==='kind'){st.kind=st.kind==='on'?'off':'on';st.s0=false;st.s1=false;st.s2=false;st.coil=false;st.contact=false;st.due=0;st.now=0}
 }
 return {fresh,set,release,draw,ctrl,status,cmd,tick,title:cfg.title,kicker:cfg.kicker,w:1000,h:840,
  legend:`<span><i style="background:${C.on}"></i>onder spanning · golven = stroom loopt</span><span><i style="background:${C.off}"></i>spanningsloos</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span><span><i style="background:${C.pe}"></i>PE</span>`}
}

/* =====================================================================
   OPDRACHT 7 — beveiligingen: Q1 (thermisch + magnetisch) en F1
   Interactieve demonstratie van wat er gebeurt bij overbelasting en kortsluiting.
   ===================================================================== */
function mkBeveiliging(cfg){
 function ind(x,y,lab,on){return `<rect x="${x}" y="${y}" width="84" height="20" rx="4" fill="${on?'#eef6ea':'#fdeeea'}" stroke="${on?'#bfe0c8':'#eccabf'}" stroke-width="1.5"/><text x="${x+42}" y="${y+13.5}" text-anchor="middle" font-size="10" font-weight="700" fill="${on?'#1f7a3f':'#a4462f'}">${lab}</text>`}
 function fresh(){return {f1:true,q1t:true,q1m:true,s0:false,s1:false,s2:false,coil:false,overload:false,shortP:false,shortC:false,t:0}}
 function set(st,k,v){if(k in st)st[k]=v}
 function release(st){st.s1=false;st.s2=false}
 function step(st){st.coil=!st.s0&&!st.s1&&st.f1&&(st.s2||st.coil)}
 function tick(st,dt){
  let changed=false;
  if(st.overload){st.t+=dt;if(st.t>=3){st.q1t=false;st.overload=false;st.t=0;changed=true}else changed=true}
  return changed;
 }
 function draw(st){
  step(st);
  const powered=st.coil&&st.q1t&&st.q1m;
  const q1ok=st.q1t&&st.q1m;
  let s=rails(44);
  /* vermogenkring */
  [[600,44],[660,72],[720,100]].forEach(([x,y])=>{s+=W([[x,y],[x,170]],true,{still:true})});
  s+=ind(590,150,'thermisch',st.q1t)+ind(678,150,'magnetisch',st.q1m);
  s+=q1(582,170,q1ok);
  s+=W([[600,256],[600,300]],powered,{still:true});
  s+=meter(600,316,'A',powered?'4,2 A':'0,0 A');
  s+=W([[600,332],[600,538]],powered)+W([[660,256],[660,538]],powered)+W([[720,256],[720,538]],powered);
  const mb=motorBlock(560,520,{lamps:false,volt:powered?230:0,dir:powered?'rechts':null});
  s+=mb.svg;
  s+=starBar(mb.cols,mb.bot+38,powered);
  s+=W([[740,128],[740,490],[760,490],[760,522]],true,{c:C.pe,still:true,dash:'7 5'});
  s+=T(560,30,'vermogenkring',{s:11,c:C.dim,w:800});
  s+=T(560,812,'Q1 beveiligt de motor: thermisch tegen overbelasting, magnetisch tegen kortsluiting.',{s:10,c:C.dim,w:700});
  if(st.overload)s+=T(760,415,'overbelasting · nog '+(3-st.t).toFixed(1).replace('.',',')+' s tot uitslag',{s:10,c:'#a4462f',w:800});
  /* stuurkring */
  s+=W([[150,44],[150,170]],true,{still:true})+W([[186,72],[186,170]],true,{still:true});
  s+=f1(136,170,st.f1);
  s+=W([[150,236],[150,270]],st.f1);
  s+=btnNC(150,270,!st.s0,'S0')+'<g data-press="s0" style="cursor:pointer"><rect x="112" y="256" width="130" height="70" fill="transparent"/></g>';
  s+=T(166,264,'NOODSTOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,326],[150,356]],st.f1&&!st.s0);
  s+=btnNC(150,356,!st.s1,'S1')+'<g data-press="s1" style="cursor:pointer"><rect x="112" y="344" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,350,'STOP',{s:9.5,c:C.blue,w:800});
  s+=W([[150,412],[150,440]],st.f1&&!st.s0&&!st.s1)+W([[150,440],[250,440]],st.f1&&!st.s0&&!st.s1)+DOT(150,440,st.f1&&!st.s0&&!st.s1);
  s+=btnNO(150,440,st.s2,'S2')+'<g data-press="s2" style="cursor:pointer"><rect x="112" y="428" width="120" height="66" fill="transparent"/></g>';
  s+=T(166,434,'START',{s:9.5,c:C.blue,w:800});
  s+=contact(250,440,st.coil,'K1','13,14','no')+xref(266,494,'zelfh.');
  s+=W([[150,494],[250,494]],st.coil||st.s2)+DOT(200,494,st.coil||st.s2);
  s+=W([[250,486],[250,494]],st.coil||st.s2,{still:true});
  s+=W([[200,494],[200,540]],st.coil||st.s2);
  s+=coil(176,540,48,46,'K1',st.coil,'stuurkring');
  s+=W([[200,586],[200,616]],st.coil||st.s2,{still:true});
  s+=W([[200,616],[470,616]],st.f1,{still:true})+W([[470,616],[470,250]],st.f1,{still:true})+W([[470,250],[186,250]],st.f1,{still:true});
  s+=W([[186,236],[186,250]],st.f1,{still:true})+DOT(186,250,st.f1);
  s+=T(150,652,'F1 beveiligt de stuurkring tegen kortsluiting',{s:10,c:C.dim,w:700});
  s+=T(60,140,'stuurkring',{s:11,c:C.dim,w:800});
  if(!st.f1)s+=T(150,678,'F1 uitgeslagen (kortsluiting stuurkring)',{s:10.5,c:'#a4462f',w:800});
  return s}
 function ctrl(st){
  return `<button class="ms-btn emer" data-toggle="s0" aria-pressed="${st.s0}">Noodstop S0</button>
  <button class="ms-btn" data-moment="s1">Stop S1</button>
  <button class="ms-btn primary" data-moment="s2">Start S2</button>
  <button class="ms-btn" data-cmd="overload">Overbelasting activeren</button>
  <button class="ms-btn" data-cmd="shortP">Kortsluiting vermogenkring</button>
  <button class="ms-btn" data-cmd="shortC">Kortsluiting stuurkring</button>
  <button class="ms-btn" data-cmd="reset">Beveiligingen resetten</button>`}
 function status(st){
  step(st);
  const p=st.coil&&st.q1t&&st.q1m;
  return `<span class="ms-pill ${st.f1?'run':'warn'}">F1 stuurkring: ${st.f1?'gesloten':'uitgeslagen'}</span>
  <span class="ms-pill ${st.q1t?'run':'warn'}">Q1 thermisch: ${st.q1t?'gesloten':'uitgeslagen'}</span>
  <span class="ms-pill ${st.q1m?'run':'warn'}">Q1 magnetisch: ${st.q1m?'gesloten':'uitgeslagen'}</span>
  <span class="ms-pill ${st.coil?'run':''}">Spoel K1: ${st.coil?'onder stroom':'vrij'}</span>
  <span class="ms-pill ${p?'run':''}">Motor: ${p?'draait':'gestopt'}</span>`}
 function cmd(st,k){
  if(k==='reset'){st.q1t=true;st.q1m=true;st.f1=true;st.overload=false;st.shortP=false;st.shortC=false;st.t=0}
  if(k==='overload'){if(st.q1t&&st.q1m){st.overload=true;st.t=0}}
  if(k==='shortP'){if(st.q1m){st.q1m=false;st.shortP=true}}
  if(k==='shortC'){if(st.f1){st.f1=false;st.shortC=true}}
 }
 return {fresh,set,release,draw,ctrl,status,cmd,tick,title:cfg.title,kicker:cfg.kicker,w:1000,h:840,
  legend:`<span><i style="background:${C.on}"></i>onder spanning</span><span><i style="background:${C.off}"></i>spanningsloos</span><span><i style="background:${C.cu}"></i>verbindingsdelen</span><span><i style="background:${C.pe}"></i>PE</span>`}
}

return {mount,T,W,DOT,CIR,esc,C,rails,motorBlock,starBar,deltaLinks,cont,coil,q1,f1,btnNC,btnNO,contact,tcontact,meter,tag,xref,mkStartStop,ydPower,mkYD,mkLinksRechts,mkNokken,mkDirect,mkDelay,mkBeveiliging};
})();