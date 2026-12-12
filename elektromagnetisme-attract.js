/* TSmartLabs · M13 – simulatie: een elektromagneet met weekijzeren kern trekt ijzer aan, links én rechts. */
'use strict';
(()=>{
 const CX=360,CY=250,HC=130,RC=26,X0=CX-HC,X1=CX+HC,TURNS=11,TW0=284,TW1=436;
 const PY=40,LP=221,DX=69,TH_C=Math.asin(DX/LP),BW=44,BH=50,RESTL=X0-9-BW/2-DX,RESTR=X1+9+BW/2+DX;
 const FIELD='#8dffc0',FIELD_A='#b6ffd6',CU='#c97a3f';
 const f=n=>Math.round(n*10)/10;
 const head=(x,y,a,c,s=1)=>`<path d="M-7 -5.5L8 0L-7 5.5L-4 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s} ${f(s*.8)})" fill="${c}" stroke="none"/>`;
 const chev=(x,y,a,o=1)=>`<path d="M-3.4 -5L3.4 0L-3.4 5" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="none" stroke="#fff3df" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
 /* veldlijnen (gestileerd, zoals bij de spoel): binnen door de kern, buitenom terug */
 const bez=(a,b,c,d,n)=>{const o=[];for(let i=1;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}return o};
 function shape(ri,X,H){const xs=HC+16,mid=ri+(H-ri)*.42,half=[[0,ri]];for(let i=1;i<=8;i++)half.push([xs*i/8,ri]);half.push(...bez([xs,ri],[xs+(X-xs)*.62,ri],[X,ri+(mid-ri)*.25],[X,mid],20));half.push(...bez([X,mid],[X,mid+(H-mid)*.6],[X*.55,H],[0,H],24));const pts=[...half];for(let i=half.length-2;i>=1;i--)pts.push([-half[i][0],half[i][1]]);pts.push([0,ri]);const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return {pts,cum,len:cum[cum.length-1]}}
 const SH=[[7,262,168,1.6,.55],[15,214,128,2,.75],[21,172,92,2.4,1]].map(([ri,X,H,w,o])=>({...shape(ri,X,H),w,o}));
 const atLen=(sh,u)=>{const L=((u%1)+1)%1*sh.len;let i=1;while(i<sh.cum.length-1&&sh.cum[i]<L)i++;const t=(L-sh.cum[i-1])/((sh.cum[i]-sh.cum[i-1])||1),a=sh.pts[i-1],b=sh.pts[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
 const fieldPath=(sh,sg)=>sh.pts.map(([x,r],i)=>(i?'L':'M')+f(CX+x)+' '+f(CY-sg*r)).join('');
 /* windingen */
 const tx=i=>TW0+(TW1-TW0)*i/(TURNS-1);
 const backStrands=()=>{let o='';for(let i=0;i<TURNS;i++){const xa=i?tx(i-1)-3:TW0-10,xb=tx(i)+3;o+=`<path d="M${f(xa)} ${CY+RC+5}Q${f((xa+xb)/2-6)} ${CY} ${f(xb)} ${CY-RC-5}" fill="none" stroke="#6f3c1d" stroke-width="5.5" stroke-linecap="round"/>`}return o};
 const frontStrands=()=>{let o='';for(let i=0;i<TURNS;i++){const x=tx(i),d=`M${f(x+3)} ${CY-RC-5}Q${f(x+9)} ${CY} ${f(x-3)} ${CY+RC+5}`;o+=`<path d="${d}" fill="none" stroke="${CU}" stroke-width="6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffd09a" stroke-width="1.9" stroke-linecap="round" opacity=".85" transform="translate(-1 0)"/>`}return o};
 const LL=TW0-10,LR=TW1-3,WY=405;
 function staticSvg(){
  const core=`<defs><linearGradient id="emaCore" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d767c"/><stop offset=".32" stop-color="#d9dee2"/><stop offset=".55" stop-color="#aab2b8"/><stop offset="1" stop-color="#4d555b"/></linearGradient><linearGradient id="emaFe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9cfd4"/><stop offset=".5" stop-color="#8e979e"/><stop offset="1" stop-color="#5d666d"/></linearGradient><radialGradient id="emaBg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1f3a2d"/><stop offset="1" stop-color="#0c1813"/></radialGradient></defs>`;
  return core;
 }
 function coreSvg(){return `<path d="M${X0} ${CY-RC}H${X1}V${CY+RC}H${X0}A9 ${RC} 0 0 1 ${X0} ${CY-RC}Z" fill="url(#emaCore)" stroke="none"/><ellipse cx="${X1}" cy="${CY}" rx="9" ry="${RC}" fill="#b9c0c5" stroke="#7d868c" stroke-width="1"/>`}
 function svg(){
  return `<svg class="em-hero3d-svg ema-svg" id="emaSvg" viewBox="0 0 720 450" role="img" aria-label="Simulatie van een elektromagneet: een koperen spoel rond een weekijzeren kern, aangesloten op een batterij met schakelaar. Links en rechts van de kern hangt een ijzeren blokje aan touwtjes. Bij bekrachtiging worden beide blokjes naar de kern getrokken, ongeacht welke kant N of Z is.">${staticSvg()}<rect width="720" height="450" fill="url(#emaBg)" stroke="none"/>
  <rect x="58" y="${PY-12}" width="604" height="13" rx="4" fill="#6b5a45" stroke="none"/><rect x="58" y="${PY-12}" width="604" height="4" rx="2" fill="#8a7559" stroke="none"/>
  <g id="emaField"></g>
  <rect x="352" y="${CY+RC}" width="16" height="${430-CY-RC}" fill="#3b4a42" stroke="none"/><rect x="334" y="430" width="52" height="12" rx="4" fill="#2f3b35" stroke="none"/>
  <g id="emaBack">${backStrands()}</g>
  <g id="emaCoreG">${coreSvg()}</g>
  <g id="emaFieldIn"></g>
  <g id="emaFront">${frontStrands()}</g>
  <g id="emaCirc"></g>
  <g id="emaAnim"></g>
  <g id="emaBlocks"></g>
  <g id="emaLab"></g></svg>`;
 }
 window.emAttractHtml=()=>`<section class="panel em-hero3d ema-panel"><div class="em-hero3d-head"><span class="em-visual-label">SIMULATIE · AANTREKKEN BIJ BEKRACHTIGING</span><h3>Een elektromagneet trekt ijzer aan: links én rechts</h3><p>Links en rechts van de elektromagneet hangt een <b>ijzeren blokje</b>. Schakel de stroom in en kijk wat er gebeurt. Wissel daarna de <b>+ en − pool</b>: N en Z wisselen van plaats, maar het ijzer wordt <b>aan beide kanten</b> aangetrokken.</p></div>${svg()}<div class="l3d-controls"><div class="l3d-btns"><button type="button" id="emaPower" aria-pressed="false">Schakel de stroom in</button><button type="button" id="emaSwap" aria-pressed="false">⇄ Wissel + en − pool</button><button type="button" id="emaPoles" aria-pressed="true">Toon de polen in het ijzer</button></div><p id="emaInfo" class="l3d-hint" aria-live="polite"></p></div><div class="em-hero3d-legend"><div class="h3d-i"><b>Bekrachtigd</b><span>Er loopt stroom door de spoel. De weekijzeren kern wordt een <b>sterke magneet</b> en trekt het ijzer aan.</span></div><div class="h3d-b"><b>N of Z maakt niet uit</b><span>Het ijzer wordt zelf even een magneet: de kant naar de kern krijgt <b>altijd de tegengestelde pool</b>. Daarom trekt zowel de N-pool als de Z-pool ijzer aan.</span></div><div class="h3d-r"><b>Stroom uit</b><span>De weekijzeren kern verliest zijn magnetisme bijna volledig en de blokjes <b>vallen terug</b>.</span></div></div></section>`;
 let raf=0;
 window.initEMAttract=()=>{
  cancelAnimationFrame(raf);
  const g=id=>document.getElementById(id),svgEl=g('emaSvg');if(!svgEl)return;
  const bPow=g('emaPower'),bSwap=g('emaSwap'),bPol=g('emaPoles'),info=g('emaInfo');
  let on=false,rev=false,showPoles=true,fa=0,t0=null,last=null;
  const P=[{th:0,w:0,side:-1},{th:0,w:0,side:1}];
  function circuit(){
   const plusLeft=!rev,bx=318,sw=on;
   const plate=(x,long)=>`<path d="M${x} ${WY-(long?15:8)}V${WY+(long?15:8)}" stroke="${long?'#ffd6a3':'#ffd6a3'}" stroke-width="${long?2.5:5}" stroke-linecap="butt"/>`;
   const pl=plusLeft?[bx-7,true,bx+7,false]:[bx-7,false,bx+7,true];
   const wire=`<path d="M${LL} ${CY+RC+5}V${WY}H${bx-7}M${bx+7} ${WY}H388M420 ${WY}H${LR}V${CY+RC+5}" fill="none" stroke="${CU}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
   const swg=`<circle cx="388" cy="${WY}" r="3.6" fill="#ffd6a3" stroke="none"/><circle cx="420" cy="${WY}" r="3.6" fill="#ffd6a3" stroke="none"/><path d="M388 ${WY}L${sw?420:414} ${sw?WY:WY-20}" stroke="#ffd6a3" stroke-width="3.2" stroke-linecap="round"/>`;
   const lab=`<text x="${bx-20}" y="${WY-12}" text-anchor="middle" fill="${plusLeft?'#ff9c86':'#9cc8f2'}" font-size="15" font-weight="800" stroke="none">${plusLeft?'+':'−'}</text><text x="${bx+20}" y="${WY-12}" text-anchor="middle" fill="${plusLeft?'#9cc8f2':'#ff9c86'}" font-size="15" font-weight="800" stroke="none">${plusLeft?'−':'+'}</text><text x="${bx-14}" y="${WY+32}" text-anchor="middle" fill="#9fb8a6" font-size="11" stroke="none">batterij</text><text x="414" y="${WY+32}" text-anchor="middle" fill="#9fb8a6" font-size="11" stroke="none">schakelaar</text>`;
   return wire+plate(pl[0],pl[1])+plate(pl[2],pl[3])+swg+lab;
  }
  function ui(){
   bPow.textContent=on?'Schakel de stroom uit':'Schakel de stroom in';bPow.setAttribute('aria-pressed',String(on));bSwap.setAttribute('aria-pressed',String(rev));bPol.setAttribute('aria-pressed',String(showPoles));
   const nRight=!rev;
   info.innerHTML=on?`<b>Stroom aan.</b> De kern is nu een magneet: links een <b>${nRight?'Z':'N'}-pool</b>, rechts een <b>${nRight?'N':'Z'}-pool</b>. Toch worden <b>beide</b> ijzeren blokjes aangetrokken.`+(rev?' Ook na het wisselen van + en −: N en Z zijn van plaats gewisseld, het aantrekken blijft hetzelfde.':''):'<b>Stroom uit.</b> Er loopt geen stroom: de kern is geen magneet en de blokjes hangen gewoon recht naar beneden.';
   g('emaCirc').innerHTML=circuit();
  }
  bPow.onclick=()=>{on=!on;ui()};
  bSwap.onclick=()=>{rev=!rev;ui()};
  bPol.onclick=()=>{showPoles=!showPoles;ui()};
  ui();
  const blockPos=p=>{const s=Math.sin(p.th),c=Math.cos(p.th),px=p.side<0?RESTL:RESTR;return {px,x:px-p.side*LP*s,y:PY+LP*c}};
  const pole=(x,y,lab,o,sz=12)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" fill="${lab==='N'?'#ff8f78':'#8fc4f5'}" font-size="${sz}" font-weight="800" opacity="${f(o)}" stroke="none">${lab}</text>`;
  function frame(now){
   if(!svgEl.isConnected)return;
   if(t0===null){t0=now;last=now}
   const dt=Math.min(.04,(now-last)/1000);last=now;const s=(now-t0)/1000;
   fa+=((on?1:0)-fa)*Math.min(1,dt*6);
   /* slingers */
   P.forEach(p=>{const gap=DX-LP*Math.sin(p.th);let a=-16*Math.sin(p.th)-1.3*p.w;if(fa>.05)a+=fa*42000/((gap+15)*(gap+15));p.w+=a*dt;p.th+=p.w*dt;if(p.th>=TH_C){p.th=TH_C;p.w=on?0:Math.min(0,p.w)}if(p.th<-.5){p.th=-.5;p.w=0}});
   /* veld */
   const dir=rev?-1:1;let F='',FI='';
   if(fa>.02){SH.forEach(sh=>{[1,-1].forEach(sg=>{F+=`<path d="${fieldPath(sh,sg)}" fill="none" stroke="${FIELD}" stroke-width="${sh.w}" opacity="${f(sh.o*fa)}" stroke-linecap="round"/>`;for(let k=0;k<3;k++){const u=k/3+dir*s*.08,[x,r]=atLen(sh,u),[x2,r2]=atLen(sh,u+dir*.004),X=CX+x,Y=CY-sg*r,X2=CX+x2,Y2=CY-sg*r2,inCore=Math.abs(x)<HC&&r<RC,h=`<g opacity="${f(Math.min(1,sh.o+.2)*fa)}">${head(X,Y,Math.atan2(Y2-Y,X2-X)*180/Math.PI,FIELD_A,.8)}</g>`;if(inCore)FI+=h;else F+=h}})});
    FI+=SH.map(sh=>[1,-1].map(sg=>`<path d="M${X0+4} ${CY-sg*sh.pts[0][1]}H${X1-4}" stroke="${FIELD}" stroke-width="${sh.w}" opacity="${f(.55*fa)}" fill="none"/>`).join('')).join('')}
   g('emaField').innerHTML=F;g('emaFieldIn').innerHTML=FI;
   /* stroom-pijltjes */
   let A='';if(on){const ph=(s*1.1)%1;for(let i=0;i<TURNS;i++){const x=tx(i),t=rev?1-ph:ph,y=CY-RC-5+(2*RC+10)*t,xx=x+3-6*t+6*Math.sin(Math.PI*t);A+=chev(xx,y,rev?-90:90,.95)}
    const lo=(s*.6)%(1/3);for(let k=0;k<3;k++){const u=k/3+lo,yl=WY-(WY-CY-RC-5)*u;A+=chev(LL,rev?CY+RC+5+(WY-CY-RC-5)*u:yl,rev?90:-90)+chev(LR,rev?yl:CY+RC+5+(WY-CY-RC-5)*u,rev?-90:90)}}
   g('emaAnim').innerHTML=A;
   /* blokjes */
   let B='',L='';const nRight=!rev;
   P.forEach(p=>{const b=blockPos(p),x0=b.x-BW/2,y0=b.y-BH/2;B+=`<path d="M${b.px-14} ${PY}L${f(b.x-14)} ${f(y0)}M${b.px+14} ${PY}L${f(b.x+14)} ${f(y0)}" stroke="#d6d0c4" stroke-width="1.4" fill="none"/><circle cx="${b.px-14}" cy="${PY+1}" r="2.6" fill="#d6d0c4" stroke="none"/><circle cx="${b.px+14}" cy="${PY+1}" r="2.6" fill="#d6d0c4" stroke="none"/><rect x="${f(x0)}" y="${f(y0)}" width="${BW}" height="${BH}" rx="4" fill="url(#emaFe)" stroke="#3e464c" stroke-width="1.2"/><rect x="${f(x0+3)}" y="${f(y0+3)}" width="${BW-6}" height="5" rx="2" fill="#fff" opacity=".22" stroke="none"/><text x="${f(b.x)}" y="${f(b.y+BH/2+16)}" text-anchor="middle" fill="#c9d3cc" font-size="11" font-weight="700" stroke="none">ijzer</text>`;
    if(showPoles&&fa>.05){const coreN=(p.side>0)===nRight,inner=coreN?'Z':'N',outer=coreN?'N':'Z';B+=pole(b.x+p.side*(BW/2-9),b.y+5,outer,fa)+pole(b.x-p.side*(BW/2-9),b.y+5,inner,fa)}});
   /* N/Z op de kern */
   if(fa>.05){const badge=(x,lab)=>`<g opacity="${f(fa)}"><circle cx="${x}" cy="${CY+RC+34}" r="14" fill="${lab==='N'?'#d8573f':'#3f73a8'}" stroke="${lab==='N'?'#ffc2b5':'#b9d8f5'}" stroke-width="1.6"/><text x="${x}" y="${CY+RC+39.5}" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" stroke="none">${lab}</text></g>`;L+=badge(X0+2,nRight?'Z':'N')+badge(X1+2,nRight?'N':'Z');
    const stuck=P.every(p=>p.th>=TH_C-.001);if(stuck)L+=`<g opacity="${f(fa)}"><rect x="248" y="66" width="224" height="28" rx="14" fill="#173d2a" stroke="#7fe0a8" stroke-width="1.2"/><text x="360" y="84.5" text-anchor="middle" fill="#c9ffe0" font-size="12.5" font-weight="700" stroke="none">beide blokjes aangetrokken ✓</text></g>`}
   g('emaBlocks').innerHTML=B;g('emaLab').innerHTML=L;
   raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
 };
})();
