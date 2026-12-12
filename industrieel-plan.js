/* Module 08 — Industrieel plan lezen.
   Oefent met de plannen uit de praktijkbundels: voorrang stop, quizschakeling,
   on-delay en off-delay. De leerling voorspelt eerst, het plan toont daarna de werking. */
const chapters=['Welkom & leeswijzer','Het plan in rust','START: stap voor stap','STOP: stap voor stap','Quizschakeling','On-delay','Off-delay','Zelf plannen lezen','De bedradingslijst','De kruisverwijzing','Kennischeck'];
const KEY='tsm-plan-lezen-progress-v1', MAIN='tsm-voltlab-v2-modules';
let stored={};try{stored=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){stored={}}
if(!stored._v2){if(stored[8]){stored[10]=stored[8];delete stored[8]}stored._v2=true}
let progress=stored, selected=0;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- tekstblokken ---------- */
const intro=(n,title,text)=>'<div class="panel"><div class="chapter-line"><span>ONDERDEEL '+String(n+1).padStart(2,'0')+' / '+String(chapters.length).padStart(2,'0')+'</span><span class="label">PLANLEZEN</span></div><h2>'+title+'</h2><p class="lead">'+text+'</p></div>';
const finish=()=>'<label class="finish"><input type="checkbox" id="finishChapter" '+(progress[selected]?'checked':'')+'> <span>Ik heb dit onderdeel doorgenomen</span></label>';
const note=(title,text,warning)=>'<div class="notice '+(warning?'warning':'')+'"><strong>'+title+'</strong>'+text+'</div>';

/* ---------- tekenhulpjes (alle stijlen inline, zodat het plan overal gelijk tekent) ---------- */
const C={dead:'#c9d4c7',live:'#93b13e',flow:'#7fa32b',rail:'#46594b',hl:'#d68f2c',ink:'#3c5142',sub:'#98a798',num:'#8b9a8b',accent:'#c9962c',paper:'#fbfdf8'};
const FONT="'DM Sans',Arial,sans-serif",TFONT="'Space Grotesk','DM Sans',Arial,sans-serif";
const wire=(d,cls,hl)=>{
  const color=hl?C.hl:(cls==='rail'?C.rail:cls==='live'?C.live:cls==='flow'?C.flow:C.dead);
  const w=cls==='flow'?3.6:cls==='rail'?2.6:3;
  return '<path fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(cls==='flow'?' stroke-dasharray="9 7"':'')+' d="'+d+'"/>';
};
const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="'+C.rail+'"/>';
const blade=(x,y,closed,color)=>'<path fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round" d="M'+x+' '+(y+18)+'L'+(closed?(x+' '+(y-18)):((x-15)+' '+(y-12)))+'"/>';
const labTxt=(x,y,t,anchor,color,size,weight,extra)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="'+FONT+'" font-size="'+(size||12.5)+'" font-weight="'+(weight||700)+'" fill="'+color+'"'+(extra||'')+'>'+t+'</text>';
const contact=o=>{
  const x=o.x,y=o.y,hl=o.hl,bc=hl?C.hl:C.rail;
  const lx=x-(o.push?40:30),tx=o.aboveName?x:lx,anchor=o.aboveName?'middle':'end';
  return '<g>'+
    wire('M'+x+' '+(y-30)+'V'+(y-18),o.on?'live':'',hl)+
    wire('M'+x+' '+(y+18)+'V'+(y+30),o.on?'live':'',hl)+
    blade(x,y,!!o.closed,bc)+
    (o.n1?labTxt(x+9,y-6,o.n1,'start',C.num,10.5,600)+labTxt(x+9,y+24,o.n2,'start',C.num,10.5,600):'')+
    (o.push?'<path fill="none" stroke="'+C.sub+'" stroke-width="1.6" stroke-dasharray="3 3" d="M'+(x-38)+' '+y+'H'+(x-5)+'"/>':'')+
    (o.above?labTxt(x,y-38,o.above,'middle',C.sub,8.5,700,' letter-spacing=".6"'):'')+
    (o.name?labTxt(o.nameRight?x+44:tx,o.nameRight||o.aboveName?y+2:(o.aboveName?y-46:y+4),o.name,o.nameRight?'start':anchor,hl?C.hl:C.ink,11.5,700):'')+
    (o.sub?labTxt(o.nameRight?x+44:tx,o.nameRight||o.aboveName?y+15:(o.aboveName?y-34:y+17),o.sub,o.nameRight?'start':anchor,hl?C.hl:C.sub,8,700,' letter-spacing=".4"'):'')+
  '</g>';
};
const coil=(x,y,o)=>{
  o=o||{};
  const st=o.hl?C.hl:(o.on?C.flow:C.rail),fill=o.on?'#eaf3ce':C.paper;
  return '<g>'+
    wire('M'+x+' '+(y-40)+'V'+(y-15),o.on?'live':'',o.hl)+
    '<rect fill="'+fill+'" stroke="'+st+'" stroke-width="2.6" x="'+(x-22)+'" y="'+(y-15)+'" width="44" height="30" rx="2"/>'+
    (o.timer?'<circle fill="none" stroke="'+C.accent+'" stroke-width="1.8" cx="'+(x+37)+'" cy="'+(y-8)+'" r="8"/><path fill="none" stroke="'+C.accent+'" stroke-width="1.8" stroke-linecap="round" d="M'+(x+37)+' '+(y-13)+'V'+(y-8)+'h4"/>'+labTxt(x+37,y+11,o.timer,'middle',C.accent,8,800,' letter-spacing=".5"'):'')+
    wire('M'+x+' '+(y+15)+'V'+(y+40),o.on?'live':'',o.hl)+
    labTxt(x-30,y+4,o.name,'end',o.hl?C.hl:C.ink,12.5,700)+
    (o.sub?labTxt(x-30,y+17,o.sub,'end',o.hl?C.hl:C.sub,8.5,700,' letter-spacing=".5"'):'')+
  '</g>';
};
const lamp=(x,y,o)=>{
  o=o||{};
  const st=o.hl?C.hl:(o.on?C.accent:C.rail),fill=o.on?'#ffe9a6':C.paper;
  return '<g>'+
    wire('M'+x+' '+(y-30)+'V'+(y-11),o.on?'live':'',o.hl)+
    '<circle fill="'+fill+'" stroke="'+st+'" stroke-width="2.6" cx="'+x+'" cy="'+y+'" r="11"/>'+
    '<path fill="none" stroke="'+(o.on?C.accent:C.rail)+'" stroke-width="1.8" d="M'+(x-7)+' '+(y-7)+'L'+(x+7)+' '+(y+7)+'M'+(x+7)+' '+(y-7)+'L'+(x-7)+' '+(y+7)+'"/>'+
    wire('M'+x+' '+(y+11)+'V'+(y+30),o.on?'live':'',o.hl)+
    (o.belowName
      ?labTxt(x,y+48,o.name,'middle',o.hl?C.hl:C.ink,11.5,700)+(o.sub?labTxt(x,y+60,o.sub,'middle',o.hl?C.hl:C.sub,8,700,' letter-spacing=".4"'):'')
      :'<text x="'+(x+18)+'" y="'+(y+4)+'" font-family="'+FONT+'" font-size="12.5" font-weight="700" fill="'+(o.hl?C.hl:C.ink)+'">'+o.name+'</text>'+(o.sub?labTxt(x+18,y+16,o.sub,'start',o.hl?C.hl:C.sub,8.5,700,' letter-spacing=".5"'):''))+
  '</g>';
};
const fuse=(x,y,name)=>'<g><rect fill="'+C.paper+'" stroke="'+C.rail+'" stroke-width="2.4" x="'+(x-14)+'" y="'+y+'" width="28" height="22" rx="2"/><path fill="none" stroke="'+C.rail+'" stroke-width="2" d="M'+(x-14)+' '+(y+22)+'L'+(x+14)+' '+y+'"/>'+labTxt(x-19,y+15,name,'end',C.sub,8.5,700,' letter-spacing=".5"')+'</g>';
const rails=(top,bottom,x1,x2,left,right)=>wire('M'+x1+' '+top+'H'+x2,'rail')+wire('M'+x1+' '+bottom+'H'+x2,'rail')+labTxt(x1,top-9,left||'+24 V','start',C.rail,9.5,700,' letter-spacing="1"')+labTxt(x1,bottom+17,right||'0 V','start',C.rail,9.5,700,' letter-spacing="1"');
const cap=(x,y,t)=>labTxt(x,y,t,'start',C.sub,9.5,800,' letter-spacing="1.6"');

/* De achtergrond is een uitsnede uit het echte blad. Alleen de fluo en
   de kleine bewegende contactbladen liggen erboven; het bronbestand blijft intact. */
function overlayPlan(file,w,h,contacts,marks,focus,label){
  const halo=marks.filter(m=>m[2]||focus.includes(m[3])).map(([x,y,on,key])=>
    '<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+(focus.includes(key)?'#ffe500':'#a6fa3d')+'" opacity=".43"/>').join('');
  const blades=contacts.filter(c=>c[2]!==c[3]).map(([x,y,closed,normal,timed])=>
    '<g><rect x="'+(x-11)+'" y="'+(y-7)+'" width="19" height="14" fill="white" opacity=".97"/>'+
    (timed?'<path d="M'+(x-16)+' '+(y-2)+'h'+(closed?16:10)+' M'+(x-16)+' '+(y+2)+'h'+(closed?16:12)+'" fill="none" stroke="#1515ff" stroke-width="1.3"/>':'')+
    '<path d="M'+x+' '+(y+7)+' L'+(closed?x:x-9)+' '+(y-7)+'" fill="none" stroke="#1010ff" stroke-width="1.6" stroke-linecap="round"/></g>').join('');
  return '<div class="eplan-scroll"><svg viewBox="0 0 '+w+' '+h+'" class="plan eplan-plan" role="img" aria-label="'+label+'"><image href="assets/industrieel-plan/'+file+'" width="'+w+'" height="'+h+'"/>'+blades+halo+'</svg></div><p class="plan-caption">EPLAN-uitsnede · fluo duidt actieve onderdelen aan; geel markeert de actie of de stap. Contactstanden zijn als animatie boven het plan getekend. Verschuif het plan horizontaal om alles te bekijken.</p>';
}
function drawA(s){return overlayPlan('eplan-pr21-trainer.png',770,635,
 [[123,252,!s.s0p,true],[123,342,!!s.s1p,false],[242,342,!!s.k1,false],[511,342,!!s.k1,false]],
 [[123,252,s.s0p,'S0'],[123,342,s.s1p,'S1'],[242,342,s.k1,'K1hold'],[123,506,s.k1,'K1coil'],[511,342,s.k1,'K1lamp'],[511,506,s.k1,'E1']],s.hl||[],'EPLAN voorrang stop met bewegende contacten');}
function drawB(s){return overlayPlan('eplan-pr23-trainer.png',870,655,
 [[108,191,!s.s0p,true],[108,281,!s.s1p,true],[108,387,!!s.s2p,false],[198,387,!!s.k1,false],[317,387,!!s.s3p,false],[407,387,!!s.k2,false],[108,520,!s.k2,true],[317,520,!s.k1,true],[615,461,!!s.k1,false],[690,461,!!s.k2,false]],
 [[108,191,s.s0p,'S0'],[108,281,s.s1p,'S1'],[108,387,s.s2p,'S2'],[198,387,s.k1,'K1hold'],[317,387,s.s3p,'S3'],[407,387,s.k2,'K2hold'],[108,520,s.k2,'K1blk'],[317,520,s.k1,'K2blk'],[108,595,s.k1,'K1coil'],[317,595,s.k2,'K2coil'],[615,595,s.k1,'E1'],[690,595,s.k2,'E2']],s.hl||[],'Origineel EPLAN PR23 met bewegende contacten en vergrendeling');}
function drawTime(s){return overlayPlan('eplan-oef4-trainer.png',1170,605,
 [[183,191,!s.s0p,true],[183,252,!s.s1p,true],[183,327,!!s.s2p,false],[243,327,!!s.k1,false],[287,430,!!s.k2,false,true],[377,430,!!s.k2c,false,true],[556,327,!!s.k1,false],[631,327,!!s.k2,false],[720,327,!!s.k3,false],[900,327,!!s.k2,false]],
 [[183,191,s.s0p,'S0'],[183,252,s.s1p,'S1'],[183,327,s.s2p,'S2'],[243,327,s.k1,'K1hold'],[183,506,s.k1,'K1coil'],[287,430,s.k2,'K1contact'],[287,506,s.k2,'K2coil'],[377,430,s.k2c,'K2contact'],[377,506,s.k3,'K3coil'],[556,327,s.k1,'GROEN'],[631,327,s.k2,'WIT'],[720,327,s.k3,'ORANJE'],[900,327,s.k2,'MACHINE'],[556,506,s.k1,'GROEN'],[631,506,s.k2,'WIT'],[720,506,s.k3,'ORANJE'],[900,506,s.k2,'MACHINE']],s.hl||[],'EPLAN oefening vier: K1 on-delay twee seconden en K2 off-delay tien seconden');}
const drawC=drawTime, drawD=drawTime;

/* ================= Stappenspel ================= */
class Trainer{
  constructor(root,cfg){
    this.root=root; this.cfg=cfg;
    this.i=0; this.state={...cfg.start}; this.picked=null;
    this.gate=!!cfg.steps[0].act;
    this.answered=false; this.wrong=new Set(); this.hint=''; this.busy=false; this.demo=false; this.pulseTimers={}; this.delayTimers={};
    this.root.addEventListener('click',e=>{
      const a=e.target.closest('[data-act]');
      if(a){this.press(a.dataset.act);return}
      const o=e.target.closest('[data-opt]');
      if(o){this.answer(+o.dataset.opt);return}
      if(e.target.closest('[data-next]')){this.next();return}
      if(e.target.closest('[data-reset]')){this.reset();return}
      if(e.target.closest('[data-demo]')){this.demoStart();return}
      if(e.target.closest('[data-demo-stop]')){this.stopDemo();this.reset();return}
    });
    this.render();
  }
  get step(){return this.cfg.steps[this.i]}
  badges(){
    return this.cfg.status(this.state).map(b=>'<span class="tr-badge '+(b[0]||'')+'">'+b[1]+'</span>').join('');
  }
  render(){
    const previousScroll=this.root.querySelector('.eplan-scroll')?.scrollLeft||0;
    const focusAct=this.cfg.livePulse&&this.root.contains(document.activeElement)?document.activeElement?.dataset?.act:null;
    const n=this.cfg.steps.length, done=this.i>=n, st=done?null:this.step;
    const hl=this.cfg.livePulse?['S0','S1','S2','S3'].filter((_,i)=>[this.state.s0p,this.state.s1p,this.state.s2p,this.state.s3p][i]):(this.demo?this.demoHL:(this.answered&&st?(st.focus||[]):[]));
    const plan=this.cfg.draw({...this.state,hl:hl});
    const acts=this.cfg.actions.map(a=>{
      const armed=!this.demo&&!done&&!this.answered&&st&&st.act===a.id;
      const map=this.cfg.liveMode==='A'?{start:'s1p',stop:'s0p'}:this.cfg.liveMode==='B'?{s0:'s0p',s1:'s1p',s2:'s2p',s3:'s3p'}:{start:'s2p',stop:'s1p',noodstop:'s0p'};
      const pressed=this.cfg.livePulse&&!!this.state[map[a.id]];
      return '<button type="button" class="tr-btn '+(a.cls||'')+(armed?' armed':'')+(pressed?' pulsing':'')+'" data-act="'+a.id+'"'+(this.cfg.livePulse?' aria-pressed="'+!!pressed+'"':'')+'>'+a.label+'</button>';
    }).join('');
    const controls='<div class="tr-controls'+(this.cfg.livePulse?' is-live':'')+'">'+acts+(this.cfg.livePulse?'':'<button type="button" class="tr-btn ghost" data-demo="1">Toon de werking ▶</button>')+(this.cfg.livePulse?'<p class="tr-hint" aria-live="polite">'+this.hint+'</p>':'')+'</div>';
    this.root.innerHTML=
      '<div class="plan-frame">'+
        '<div class="plan-frame-head"><span>'+this.cfg.kicker+'</span><b>'+this.cfg.name+'</b></div>'+
        '<div class="tr-top"><div class="tr-badges">'+this.badges()+'</div><span class="tr-kicker">STAP '+Math.min(this.i+1,n)+' / '+n+'</span></div>'+
        (this.cfg.livePulse?controls:'')+plan+
        (this.cfg.livePulse?'':controls+'<p class="tr-hint">'+this.hint+'</p>')+
      '</div>'+
      this.panel(done,st);
    const scroller=this.root.querySelector('.eplan-scroll');if(scroller)scroller.scrollLeft=previousScroll;
    if(focusAct)this.root.querySelector('[data-act="'+focusAct+'"]')?.focus({preventScroll:true});
  }
  panel(done,st){
    const n=this.cfg.steps.length;
    if(this.demo){
      return '<div class="tr-q"><div class="tr-q-top"><span>DEMO · DE WERKING SPEELT AF</span><span class="tr-dots">'+this.dots()+'</span></div>'+
      '<h4>Volg op het plan wat er achtereenvolgens verandert.</h4>'+
      '<p class="tr-fb">Geel markeert de stap; groen toont actieve onderdelen. Na elke stap gaat het plan verder.</p>'+
      '<button type="button" class="tr-next again" data-demo-stop="1">Stop de demo</button></div>';
    }
    if(done){
      return '<div class="tr-q"><div class="tr-q-top"><span>REEKS AFGEROND</span><span class="tr-dots">'+this.dots()+'</span></div>'+
        '<div class="tr-done"><b>Goed gewerkt</b><p>'+this.cfg.end+'</p></div>'+
        '<div class="tr-actions-end"><button type="button" class="tr-next again" data-reset="1">↺ Opnieuw oefenen</button>'+
        (this.cfg.next?('<button type="button" class="tr-next" data-go="'+this.cfg.next+'">'+this.cfg.nextLabel+' →</button>'):'')+
        '</div></div>';
    }
    if(this.gate){
      const a=this.cfg.actions.find(x=>x.id===st.act);
      return '<div class="tr-q"><div class="tr-q-top"><span>DOE EERST DE ACTIE · STAP '+(this.i+1)+' / '+n+'</span><span class="tr-dots">'+this.dots()+'</span></div>'+
        '<h4>'+st.q.replace(/^Doe dit: /,'')+'</h4>'+
        '<div class="tr-do">Druk op <b>'+(a?a.label:st.act)+'</b> in het bedieningspaneel hierboven. '+(this.cfg.livePulse?'Bekijk de reactie op het plan en beantwoord daarna de vraag.':'Daarna voorspel je wat er op het plan gebeurt.')+'</div>'+
        '<p class="tr-fb">Tip: kijk eerst naar de contacten die in serie of parallel staan.</p></div>';
    }
    const opts=st.opts.map((o,j)=>{
      let cls='';
      if((this.answered||this.busy)&&j===st.ok)cls='ok';
      else if(this.wrong.has(j))cls='no';
      return '<button type="button" class="tr-opt '+cls+'" data-opt="'+j+'" '+(this.answered||this.busy?'disabled':'')+'>'+o+'</button>';
    }).join('');
    let fb='';
    if(this.busy){fb='<div class="tr-fb"><b>De klok loopt</b>Kijk naar de tijdrelais: het contact verandert pas na de ingestelde tijd. De klok wordt versneld weergegeven.</div>'}
    else if(this.answered){fb='<div class="tr-fb"><b>Zo werkt het</b>'+st.note+'</div>'}
    else if(this.wrong.size){fb='<div class="tr-fb bad"><b>Nog niet</b>'+(st.hint||'Kijk opnieuw naar het plan: welk contact staat in serie en welk contact staat parallel?')+'</div>'}
    const nextBtn=this.answered?'<button type="button" class="tr-next" data-next="1">'+(this.i===n-1?'Bekijk de samenvatting':'Volgende stap')+' →</button>':'';
    return '<div class="tr-q"><div class="tr-q-top"><span>'+(this.cfg.livePulse?'CONTROLEER':'VOORSPEL')+' · STAP '+(this.i+1)+' / '+n+'</span><span class="tr-dots">'+this.dots()+'</span></div>'+
      '<h4>'+st.q+'</h4><div class="tr-opts">'+opts+'</div>'+fb+nextBtn+
      (this.answered||this.cfg.livePulse?'':'<button type="button" class="tr-next again" data-demo="1" style="margin-left:8px">Toon de werking</button>')+
      '</div>';
  }
  dots(){
    let s='';for(let k=0;k<this.cfg.steps.length;k++)s+='<i class="'+(k<this.i?'on':'')+'"></i>';
    return s;
  }
  clearDelay(which){
    const t=this.delayTimers[which];
    if(t){clearTimeout(t.end);clearInterval(t.tick);delete this.delayTimers[which]}
    this.state[which+'Left']=null;
  }
  beginDelay(which,seconds){
    this.clearDelay(which);
    const end=performance.now()+seconds*1000;
    this.state[which+'Left']=seconds;
    const tick=setInterval(()=>{
      this.state[which+'Left']=Math.max(0,Math.ceil((end-performance.now())/1000));
      const el=this.root.querySelector('[data-timer="'+which+'"]');
      if(el)el.textContent=this.state[which+'Left']+' s';
    },200);
    const timer=setTimeout(()=>{
      clearInterval(tick);delete this.delayTimers[which];this.state[which+'Left']=null;
      if(which==='on'&&this.state.k1){
        this.state.k2=true;this.state.k2c=true;this.clearDelay('off');
        this.hint='Na 2 s sluit K1 67–68. K2 en daarna K3 trekken aan.';
      }else if(which==='off'&&!this.state.k2){
        this.state.k2c=false;this.hint='Na 10 s opent K2 57–58. K3 valt af en ORANJE dooft.';
      }
      this.state.k3=!this.state.s0p&&this.state.k2c;
      this.render();
    },seconds*1000);
    this.delayTimers[which]={end:timer,tick:tick};
  }
  updateLive(){
    const s=this.state;
    if(this.cfg.liveMode==='A'){
      s.k1=!s.s0p&&(s.k1||s.s1p);return;
    }
    if(this.cfg.liveMode==='B'){
      if(s.s0p||s.s1p){s.k1=false;s.k2=false;return}
      s.k1=(s.k1||s.s2p)&&!s.k2;
      s.k2=(s.k2||s.s3p)&&!s.k1;
      return;
    }
    const wasK1=s.k1;
    s.k1=!s.s0p&&!s.s1p&&(s.k1||s.s2p);
    if(!wasK1&&s.k1)this.beginDelay('on',2);
    if(wasK1&&!s.k1){
      this.clearDelay('on');
      if(s.k2){s.k2=false;this.beginDelay('off',10)}
    }
    s.k3=!s.s0p&&s.k2c;
  }
  pulse(id){
    const mode=this.cfg.liveMode;
    const keys=mode==='A'?{start:'s1p',stop:'s0p'}:mode==='B'?{s1:'s1p',s2:'s2p',s3:'s3p'}:{start:'s2p',stop:'s1p'};
    const emergency=(mode==='B'&&id==='s0')||(mode==='time'&&id==='noodstop');
    if(emergency||id==='resetnood'){
      this.state.s0p=emergency;this.updateLive();
      this.hint=emergency?'S0 is ingedrukt en blijft open. Gebruik S0 reset om hem vrij te geven.':'S0 is vrijgegeven. Kijk of een start of een tijdcontact nog invloed heeft op de kring.';
      if(this.step&&this.step.act===id&&!this.answered)this.gate=false;
      this.render();return;
    }
    const key=keys[id];if(!key)return;
    clearTimeout(this.pulseTimers[key]);this.state[key]=true;this.updateLive();
    if(this.step&&this.step.act===id&&!this.answered)this.gate=false;
    this.hint='De drukknop is ingedrukt. Bekijk welke contacten en spoelen op het plan veranderen.';
    this.render();
    const plan=this.root.querySelector('.eplan-scroll');
    if(plan&&plan.getBoundingClientRect().top>innerHeight*.6)window.scrollBy({top:plan.getBoundingClientRect().top-180,behavior:'smooth'});
    this.pulseTimers[key]=setTimeout(()=>{
      this.state[key]=false;this.updateLive();
      this.hint='De drukknop is losgelaten. Bekijk welke contacten gesloten blijven en welke opnieuw openen.';
      this.render();
    },1600);
  }
  press(id){
    if(this.cfg.livePulse){this.pulse(id);return}
    if(this.answered||this.demo||this.i>=this.cfg.steps.length)return;
    const st=this.step;
    if(st.act===id){this.gate=false;this.hint='';this.render();return}
    const ex=this.cfg.explain&&this.cfg.explain(id,this.state);
    this.hint=ex||'Deze knop is nu niet gevraagd. Lees eerst de opdracht.';
    this.render();
  }
  answer(j){
    if(this.busy||this.answered)return;
    const st=this.step;
    if(j!==st.ok){this.wrong.add(j);this.render();return}
    this.wrong.clear();
    if(st.clock&&!this.cfg.livePulse){
      const from=st.clock[0],to=st.clock[1];
      this.busy=true;this.render();
      this.runClock(from,to,()=>{this.busy=false;this.state={...st.after};this.answered=true;this.render()});
      return;
    }
    if(!this.cfg.livePulse)this.state={...st.after};this.answered=true;this.render();
  }
  runClock(from,to,done){
    const dur=1200,t0=performance.now();
    const tick=now=>{
      const p=Math.min(1,(now-t0)/dur), val=Math.round(from+(to-from)*p);
      const el=this.root.querySelector('[data-clock]');
      if(el)el.textContent='t = '+val+' s';
      if(p<1)requestAnimationFrame(tick);else done();
    };
    requestAnimationFrame(tick);
  }
  next(){
    this.i++;this.answered=false;this.busy=false;this.picked=null;this.wrong.clear();
    this.gate=this.i<this.cfg.steps.length&&!!this.step.act;
    this.render();
  }
  reset(soft){
    Object.values(this.pulseTimers).forEach(clearTimeout);this.pulseTimers={};
    Object.keys(this.delayTimers).forEach(k=>this.clearDelay(k));
    clearTimeout(this.demoTimer);this.demo=false;
    this.i=0;this.state={...this.cfg.start};this.answered=false;this.busy=false;this.picked=null;this.wrong.clear();this.hint='';
    this.gate=!!this.cfg.steps[0].act;
    if(!soft)this.render();
  }
  demoStart(){
    clearTimeout(this.demoTimer);this.demoTimer=null;
    this.demo=true;this.answered=false;this.busy=false;this.wrong.clear();this.gate=false;this.hint='';
    this.i=0;this.state={...this.cfg.start};this.demoHL=[];this.render();
    const run=()=>{
      if(!this.demo)return;
      if(this.i>=this.cfg.steps.length){
        this.demo=false;this.i=this.cfg.steps.length;
        this.state={...this.cfg.steps[this.cfg.steps.length-1].after};
        this.render();return;
      }
      const st=this.cfg.steps[this.i];
      this.state={...st.after};this.demoHL=st.focus||[];this.i++;this.render();
      this.demoTimer=setTimeout(run,1500);
    };
    this.demoTimer=setTimeout(run,500);
  }
  stopDemo(){
    Object.values(this.pulseTimers).forEach(clearTimeout);this.pulseTimers={};
    Object.keys(this.delayTimers).forEach(k=>this.clearDelay(k));
    clearTimeout(this.demoTimer);this.demoTimer=null;this.demo=false;this.demoHL=[];
  }
}

/* ---------- toestanden ---------- */
const A_REST={s0p:false,s1p:false,k1:false};
const A_RUN={s0p:false,s1p:false,k1:true};
const B0={s0p:false,s1p:false,s2p:false,s3p:false,k1:false,k2:false};
const C0={s0p:false,s1:false,s2p:false,k1:false,k2:false,k3:false,machine:false,clock:0};
const D0={s0p:false,s1p:false,k1:false,k2:false,k2c:false,clock:0};

/* ---------- configuratie stappenspellen ---------- */
const TRAINERS={};

TRAINERS.Astart={
  kicker:'STAPPENSPEL · VOORRANG STOP', name:'EPLAN-blad PR21 · K1 en E1',
  draw:drawA, livePulse:true, liveMode:'A', start:{...A_REST}, next:'3', nextLabel:'Naar STOP',
  actions:[{id:'start',label:'START · puls',cls:'start'},{id:'stop',label:'STOP · puls',cls:'stop'}],
  status:s=>[['','S0 '+(s.s0p?'open':'gesloten')],['','S1 '+(s.s1p?'gesloten':'open')],[s.k1?'on':'','K1 '+(s.k1?'bekrachtigd':'af')],[s.k1?'on':'','E1 '+(s.k1?'brandt':'uit')]],
  explain:(id,s)=>{
    if(id==='stop'&&!s.k1)return 'S0 is al gesloten en er loopt nog geen stroom. STOP induwen verandert niets aan het plan: K1 blijft af.';
    if(id==='start'&&s.k1)return 'K1 is al bekrachtigd. Een nieuwe START-puls verandert niets: de zelfhouding is al gesloten.';
    return null;
  },
  end:'Een puls op START is genoeg: K1 houdt zichzelf vast via 13–14 en E1 blijft branden. Zonder STOP blijft de schakeling draaien.',
  steps:[
    {act:'start',q:'Je geeft een puls op START (S1). Wat gebeurt er het eerst?',
     opts:['S1 13–14 sluit: het maakcontact van de startdrukknop wordt gesloten.','S1 11–12 opent: het verbreekcontact van de startdrukknop gaat open.','K1 valt meteen af en lamp E1 dooft.'],
     ok:0,after:{...A_REST,s1p:true},focus:['S1'],
     note:'S1 is een maakcontact (NO). Door S1 te sluiten wordt de kring volledig: K1 trekt meteen aan.',
     hint:'Kijk naar het symbool van S1: is het in rust open of gesloten?'},
    {q:'S1 is gesloten. Wat gebeurt er met de spoel K1?',
     opts:['De spoel K1 krijgt 24 V en trekt aan. Daardoor sluiten K1 13–14 en K1 23–24.','De spoel K1 blijft af, want S0 is nog open.','Alleen lamp E1 gaat branden; K1 blijft af.'],
     ok:0,after:{...A_REST,s1p:true,k1:true},focus:['K1coil','K1hold','K1lamp','E1'],
     note:'Zodra de spoel bekrachtigd is, veranderen alle contacten met de naam K1 op hetzelfde moment: 13–14 en 23–24 sluiten. E1 brandt via K1 23–24.',
     hint:'S0 is een NC-contact en staat in rust gesloten. De kring is dus volledig.'},
    {q:'Je laat START terug los. Wat gebeurt er?',
     opts:['S1 13–14 opent, maar K1 blijft bekrachtigd via zijn eigen contact K1 13–14.','K1 valt af zodra je START loslaat, want S1 opent.','K1 blijft aan, maar lamp E1 dooft.'],
     ok:0,after:{...A_RUN},focus:['K1hold'],
     note:'Dit is de zelfhouding. K1 13–14 staat parallel over S1 en houdt de stuurkring gesloten. Daarom blijft E1 branden.',
     hint:'Kijk naar het contact K1 13–14: het staat parallel over S1.'},
    {q:'De schakeling draait. Wat gebeurt er als je opnieuw op START drukt?',
     opts:['Er verandert niets: K1 is al bekrachtigd en E1 blijft branden.','K1 valt af en E1 dooft.','De schakeling start opnieuw en de lamp knippert.'],
     ok:0,after:{...A_RUN},focus:[],
     note:'START kan enkel starten zolang K1 af is. Eens de zelfhouding gesloten is, doet een nieuwe START-puls niets.',
     hint:'S1 staat parallel over een contact dat al gesloten is.'}
  ]
};

TRAINERS.Astop={
  kicker:'STAPPENSPEL · VOORRANG STOP', name:'Dezelfde kring · nu met STOP',
  draw:drawA, livePulse:true, liveMode:'A', start:{...A_RUN}, next:'4', nextLabel:'Naar de quizschakeling',
  actions:[{id:'start',label:'START · puls',cls:'start'},{id:'stop',label:'STOP · puls',cls:'stop'}],
  status:s=>[['','S0 '+(s.s0p?'open':'gesloten')],['','S1 '+(s.s1p?'gesloten':'open')],[s.k1?'on':'','K1 '+(s.k1?'bekrachtigd':'af')],[s.k1?'on':'','E1 '+(s.k1?'brandt':'uit')]],
  explain:(id,s)=>{
    if(id==='start'&&s.k1)return 'De schakeling draait al. Gebruik STOP om ze te stoppen.';
    return null;
  },
  end:'STOP onderbreekt de kring voor de vertakking. K1 valt af, de zelfhouding opent en de schakeling blijft uit — ook wanneer je STOP terug loslaat.',
  steps:[
    {act:'stop',q:'Je drukt op STOP (S0). Waar onderbreekt het plan de stroom?',
     opts:['S0 11–12 opent voor de vertakking: de hele stuurkring valt weg.','Alleen de lampkring opent; de stuurkring blijft gesloten.','K1 13–14 opent eerst en daarna pas S0.'],
     ok:0,after:{...A_REST,s0p:true},focus:['S0','K1coil','E1'],
     note:'S0 staat in serie en voor de splitsing naar S1 en K1. De spanning voor de hele stuurkring valt weg: K1 valt af, beide K1-contacten openen en E1 dooft onmiddellijk.',
     hint:'Volg de draad vanaf +24 V: welk contact komt eerst?'},
    {q:'Je laat STOP terug los. Wat gebeurt er?',
     opts:['S0 sluit terug, maar K1 blijft af: de zelfhouding is verbroken.','K1 trekt opnieuw aan en E1 brandt weer.','E1 blijft nog enkele seconden branden.'],
     ok:0,after:{...A_REST},focus:['S0'],
     note:'Bij het loslaten is er geen gesloten kring meer: S1 is open en K1 13–14 is open. Je moet opnieuw op START drukken.',
     hint:'Denk aan de zelfhouding: welk contact is na STOP nog gesloten?'},
    {q:'Waarom zegt men dat deze schakeling “voorrang stop” heeft?',
     opts:['Omdat S0 voor de vertakking staat: zodra S0 open is, geraakt geen enkele stroom bij de spoel.','Omdat S1 een maakcontact is en S0 een verbreekcontact.','Omdat K1 23–24 eerder opent dan K1 13–14.'],
     ok:0,after:{...A_REST},focus:['S0'],
     note:'Zelfs wanneer je START en STOP samen indrukt, blijft de stuurkring onderbroken door S0. STOP wint dus altijd.',
     hint:'Vergelijk de plaats van S0 en S1 in de kring.'}
  ]
};

TRAINERS.B={
 kicker:'STAPPENSPEL · QUIZSCHAKELING',name:'Origineel EPLAN-blad PR23 · K1 en K2',draw:drawB,livePulse:true,liveMode:'B',start:{...B0},next:'5',nextLabel:'Naar on-delay',
 actions:[{id:'s2',label:'S2 · start K1',cls:'start'},{id:'s3',label:'S3 · start K2',cls:'start'},{id:'s1',label:'S1 · stop',cls:'stop'},{id:'s0',label:'S0 · noodstop',cls:'stop'},{id:'resetnood',label:'S0 · reset',cls:'ghost'}],
 status:s=>[['','S0 '+(s.s0p?'open':'gesloten')],['','S1 '+(s.s1p?'open':'gesloten')],['','S2 '+(s.s2p?'gesloten':'open')],['','S3 '+(s.s3p?'gesloten':'open')],[s.k1?'on':'','K1 '+(s.k1?'aan':'af')],[s.k2?'on':'','K2 '+(s.k2?'aan':'af')],[s.k1?'on':'','E1 '+(s.k1?'brandt':'uit')],[s.k2?'on':'','E2 '+(s.k2?'brandt':'uit')]],
 end:'K1 en K2 vergrendelen elkaar. S1 en S0 staan allebei in serie voor de vertakking en onderbreken de stuurkring.',
 steps:[
  {act:'s2',q:'Je drukt op S2. Wat gebeurt er?',opts:['K1 trekt aan en E1 brandt.','K2 trekt aan.','Beide relais trekken aan.'],ok:0,after:{...B0,s2p:true,k1:true},focus:['S2','K1coil','E1'],note:'S0 en S1 zijn in rust gesloten. Via S2 en het gesloten K2 11–12 trekt K1 aan.',hint:'Kijk naar het contact K2 11–12 in de tak van S2: staat dat contact in rust gesloten?'},
  {q:'Je laat S2 los. Wat gebeurt er?',opts:['K1 blijft aan via K1 13–14.','K1 valt af.','K2 trekt aan.'],ok:0,after:{...B0,k1:true},focus:['K1hold'],note:'K1 13–14 sluit parallel over S2: de zelfhouding.',hint:'K1 13–14 sluit parallel over S2. Wat gebeurt er met een parallelcontact zodra K1 aantrekt?'},
  {act:'s3',q:'K1 is aan. Je drukt op S3. Wat gebeurt er?',opts:['K2 blijft af: K1 11–12 is open.','K2 trekt aan.','K1 en K2 trekken samen aan.'],ok:0,after:{...B0,k1:true,s3p:true},focus:['K2blk'],note:'Het verbreekcontact K1 11–12 in de K2-tak opent zodra K1 aantrekt.',hint:'Kijk naar het verbreekcontact K1 11–12 in de K2-tak: wat gebeurt er met dat contact zodra K1 draait?'},
  {act:'s1',q:'Je drukt S1 in. Wat gebeurt er?',opts:['S1 opent en K1 valt af; E1 dooft.','K2 trekt aan.','Alleen E1 dooft, K1 blijft aan.'],ok:0,after:{...B0,s1p:true},focus:['S1','K1coil','E1'],note:'S1 is een verbreekcontact 11–12 en onderbreekt de stuurkring voor beide takken.',hint:'S1 is een verbreekcontact 11–12. Waar in de kring staat S1 te vinden, vóór of na de vertakking?'},
  {q:'Je laat S1 los. Start K1 opnieuw?',opts:['Nee, de zelfhouding is open; je moet opnieuw starten.','Ja, K1 start automatisch.','K2 start vanzelf.'],ok:0,after:{...B0},focus:['S1'],note:'S1 sluit opnieuw, maar beide startcontacten en beide zelfhoudcontacten zijn open.',hint:'Na S1 zijn beide startcontacten en beide zelfhoudcontacten open. Wat is nodig om K1 opnieuw te laten trekken?'},
  {act:'s3',q:'Je drukt nu S3 in. Wat gebeurt er?',opts:['K2 trekt aan en E2 brandt; K1 wordt geblokkeerd.','K1 trekt aan.','Beide relais trekken aan.'],ok:0,after:{...B0,s3p:true,k2:true},focus:['S3','K2coil','E2','K1blk'],note:'K2 trekt aan en opent zijn verbreekcontact 11–12 in de K1-tak.',hint:'Kijk naar het verbreekcontact K2 11–12 in de K1-tak: wat gebeurt er met dat contact zodra K2 draait?'},
  {act:'s0',q:'Je drukt de noodstop S0 in. Wat gebeurt er?',opts:['De stuurkring wordt onderbroken en K2 valt af.','Alleen K1 valt af.','Er verandert niets.'],ok:0,after:{...B0,s0p:true},focus:['S0','K2coil','E2'],note:'S0 opent voor beide takken. Beoordeel veiligheid nooit uitsluitend op basis van dit vereenvoudigde oefenplan.',hint:'S0 staat voor beide takken in serie. Wat gebeurt er met de stuurkring zodra S0 opent?'}
 ]
};
const T0={s0p:false,s1p:false,s2p:false,k1:false,k2:false,k2c:false,k3:false,clock:0};
const T_ON={...T0,k1:true,k2:true,k2c:true,k3:true,clock:2};
const timeStatus=s=>[
 ['','S0 '+(s.s0p?'open':'gesloten')],['','S1 '+(s.s1p?'open':'gesloten')],['','S2 '+(s.s2p?'gesloten':'open')],
 [s.k1?'on':'','K1 '+(s.k1?'aan':'af')],[s.k2?'on':'','K2 '+(s.k2?'aan':'af')],[s.k3?'on':'','K3 '+(s.k3?'aan':'af')],
 [s.k2c?'on':'','K2 57–58 '+(s.k2c?'gesloten':'open')],
 ...(s.onLeft!=null?[['clock','K1 67–68 sluit na <span data-timer="on">'+s.onLeft+' s</span>']]:[]),
 ...(s.offLeft!=null?[['clock','K2 57–58 opent na <span data-timer="off">'+s.offLeft+' s</span>']]:[])
];
TRAINERS.C={kicker:'STAPPENSPEL · ON-DELAY',name:'EPLAN oefening 4 · verbeterd blad · K1 2 s',draw:drawC,livePulse:true,liveMode:'time',start:{...T0},next:'6',nextLabel:'Naar off-delay',status:timeStatus,
 actions:[{id:'start',label:'S2 · START',cls:'start'},{id:'stop',label:'S1 · STOP',cls:'stop'},{id:'noodstop',label:'S0 · noodstop',cls:'stop'},{id:'resetnood',label:'S0 · reset',cls:'ghost'}],
 end:'K1 67–68 sluit na 2 seconden. K2 trekt aan en K2 57–58 sluit direct: K3 en ORANJE volgen.',
 steps:[
 {act:'start',q:'Je drukt op START S2. Wat gebeurt er onmiddellijk?',opts:['K1 trekt aan, GROEN brandt en de vertraging van 2 s begint.','K2 en K3 trekken meteen aan.','Alle lampen gaan onmiddellijk branden.'],ok:0,after:{...T0,s2p:true,k1:true},focus:['S2','K1coil','GROEN'],note:'K1 wordt onmiddellijk bekrachtigd. Zijn vertraagd sluitende contact 67–68 blijft eerst open.',hint:'K1 wordt onmiddellijk bekrachtigd. Zijn vertraagd sluitende contact 67–68 sluit pas later.'},
 {q:'Je laat S2 los. Wat houdt K1 aan?',opts:['Het contact K1 13–14 sluit parallel over S2.','K2 57–58 houdt K1 vast.','S1 is een maakcontact.'],ok:0,after:{...T0,k1:true},focus:['K1hold'],note:'Het zelfhoudcontact K1 13–14 is gesloten. K1 blijft bekrachtigd; zodra de 2 seconden verstreken zijn, sluit K1 67–68.',hint:'Het zelfhoudcontact K1 13–14 sluit parallel over S2. Wat houdt de spoel bekrachtigd?'},
 {q:'Wat gebeurt er na 2 seconden?',opts:['K1 67–68 sluit: K2 en daarna K3 trekken aan; WIT, ORANJE en MACHINE DRAAIT gaan branden.','K1 valt af.','Alleen K3 trekt aan, zonder K2.'],ok:0,after:{...T_ON},focus:['K1contact','K2coil','K2contact','K3coil','WIT','ORANJE','MACHINE'],clock:[0,2],note:'Na 2 s bekrachtigt K1 67–68 spoel K2. K2 57–58 sluit direct en bekrachtigt K3. De gewone K2-contacten schakelen WIT en MACHINE DRAAIT.',hint:'Na 2 s sluit het vertraagd contact K1 67–68. Welke spoel bekrachtigt dat contact?'}
 ]};
TRAINERS.D={kicker:'STAPPENSPEL · OFF-DELAY',name:'Hetzelfde verbeterde EPLAN-blad · K2 10 s',draw:drawD,livePulse:true,liveMode:'time',start:{...T_ON,clock:0},next:'7',nextLabel:'Zelf plannen lezen',status:timeStatus,
 actions:[{id:'start',label:'S2 · START',cls:'start'},{id:'stop',label:'S1 · STOP',cls:'stop'},{id:'noodstop',label:'S0 · noodstop',cls:'stop'},{id:'resetnood',label:'S0 · reset',cls:'ghost'}],
 end:'Na S1 blijft K3 nog 10 seconden aan via K2 57–58. S0 of het wegvallen van de voeding onderbreekt K3 onmiddellijk.',
 steps:[
 {act:'stop',q:'De schakeling draait. Je drukt op S1. Wat gebeurt er direct?',opts:['K1 en K2 vallen af. K2 57–58 blijft gesloten: K3 en ORANJE blijven nog aan.','Alle spoelen vallen onmiddellijk af.','K1 blijft zichzelf vasthouden.'],ok:0,after:{...T0,s1p:true,k2c:true,k3:true},focus:['S1','K2contact','K3coil','ORANJE'],note:'S1 onderbreekt K1 en K2. De K3-tak vertrekt echter na S0 en voor S1; K2 57–58 blijft nog 10 s gesloten.',hint:'S1 onderbreekt K1 en K2. K2 57–58 is een off-delay-contact: wat gebeurt er met dat contact?'},
 {q:'Je laat S1 los. Wat gebeurt er tijdens de wachttijd?',opts:['K1 en K2 blijven af; K3 en ORANJE blijven tijdelijk aan.','K1 start automatisch opnieuw.','K3 valt direct af.'],ok:0,after:{...T0,k2c:true,k3:true},focus:['K2contact','K3coil','ORANJE'],note:'De zelfhouding is verbroken. Zolang S0 en de voeding aanwezig zijn, blijft K3 via het tijdcontact bekrachtigd.',hint:'De zelfhouding is verbroken, maar K2 57–58 is nog gesloten. Kan K3 dan nog bekrachtigd blijven?'},
 {q:'Wat gebeurt er na 10 seconden?',opts:['K2 57–58 opent: K3 valt af en ORANJE dooft.','K2 trekt opnieuw aan.','K1 trekt opnieuw aan.'],ok:0,after:{...T0,clock:10},focus:['K2contact','K3coil','ORANJE'],clock:[0,10],note:'Na 10 seconden opent het off-delaycontact K2 57–58 en verliest K3 zijn voeding.',hint:'Na 10 s opent het off-delaycontact K2 57–58. Wat gebeurt er met K3 zodra dat contact opent?'},
 {q:'Stel dat S0 tijdens de wachttijd opent of de voeding wegvalt. Wat gebeurt er dan?',opts:['K3 valt onmiddellijk af, ook als K2 57–58 nog gesloten is.','K3 blijft altijd nog 10 seconden aan.','K1 start opnieuw.'],ok:0,after:{...T0,s0p:true,clock:10},focus:['S0','K3coil'],note:'S0 en de voeding liggen ook in de K3-tak. Zonder voeding kan K3 niet bekrachtigd blijven.',hint:'S0 en de voeding liggen in de K3-tak. Kan K3 zonder voeding nog bekrachtigd blijven?'}
 ]};

/* ================= originele bladen ================= */
const SHEETS={
  stop:['plan-voorrang-stop.png','Start-stop · voorrang stop (PR21)'],
  dubbel:['plan-voorrang-stop-dubbel.png','Start-stop · dubbele bediening (PR20)'],
  quiz:['plan-quiz-24v.png','Quizschakeling 24 V (PR23)'],
  quiz220:['plan-quiz-220v.png','Quizschakeling 220 V (PR24)'],
  oo1:['plan-onoff-01.png','On/off · motoren omhoog en omlaag'],
  oo2:['plan-onoff-02.png','On/off · machine met oranje en groen'],
  oo3:['plan-onoff-03.png','On/off · ventilator met tijdrelais'],
  oo4:['plan-onoff-04.png','On/off · machine met 4K1, 4K2 en 4K3'],
  oo5:['plan-onoff-05.png','On/off · machine en stofafzuiging'],
  oo6:['plan-onoff-06.png','On/off · verlichting met 2 min en 1 min'],
  oo7:['plan-onoff-07.png','On/off · transportband en cilinder'],
  oo8:['plan-onoff-08.png','On/off · waterpomp, borstels en drogen']
};
const viewer=document.createElement('dialog');
viewer.className='sheet-viewer';
viewer.innerHTML='<header><div><span>ORIGINEEL EPLAN-BLAD</span><h2 id="sheetTitle">Plan</h2></div><button type="button" id="closeSheet" aria-label="Sluit het blad">×</button></header><div class="sheet-viewport"><img id="sheetImg" alt="Volledig EPLAN-blad"></div><div class="sheet-footer"><span>Dit is het volledige blad uit de bundel. Zoom met je browser voor details.</span><a id="sheetDl" href="assets/industrieel-plan/start-stop-quiz-bundel.pdf" download>Originele pdf downloaden ↓</a></div>';
document.body.appendChild(viewer);
function openSheet(key){
  const s=SHEETS[key];if(!s)return;
  const isOnOff=key.indexOf('oo')===0;
  $('#sheetTitle').textContent=s[1];
  const img=$('#sheetImg');img.src='assets/industrieel-plan/'+s[0];img.alt=s[1]+' — volledig EPLAN-blad';
  const dl=$('#sheetDl');dl.href='assets/industrieel-plan/'+(isOnOff?'on-off-bundel.pdf':'start-stop-quiz-bundel.pdf');
  if(typeof viewer.showModal==='function')viewer.showModal();else viewer.setAttribute('open','');
}
$('#closeSheet').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
const srcCard=(key,title,text)=>'<div class="src-card"><button type="button" data-sheet="'+key+'" aria-label="Bekijk het volledige blad van '+title+'"><img loading="lazy" src="assets/industrieel-plan/'+SHEETS[key][0]+'" alt="'+title+'"></button><div><b>'+title+'</b><p>'+text+'</p><div class="src-links"><a href="#" data-sheet="'+key+'">Volledig blad bekijken ↗</a><a href="assets/industrieel-plan/'+(key.indexOf('oo')===0?'on-off-bundel.pdf':'start-stop-quiz-bundel.pdf')+'" download>Pdf downloaden ↓</a></div></div></div>';

/* ================= volgorde-oefeningen ================= */
const ORDER={
  start:{title:'Het plan in de juiste volgorde · START',items:[
    'S0 is gesloten; de spanning staat tot aan S1',
    'S1 13–14 sluit door het indrukken',
    'Spoel K1 krijgt 24 V en trekt aan',
    'K1 13–14 sluit: de zelfhouding staat klaar',
    'K1 23–24 sluit: lamp E1 brandt',
    'START los: K1 blijft via 13–14'
  ]},
  stop:{title:'Het plan in de juiste volgorde · STOP',items:[
    'S0 11–12 opent voor de vertakking',
    'De spoel K1 krijgt geen spanning meer',
    'K1 valt af',
    'K1 13–14 en 23–24 openen',
    'E1 dooft en de zelfhouding is verbroken'
  ]}
};
class OrderGame{
  constructor(root,data){
    this.root=root;this.data=data;this.items=data.items;this.placed=0;
    this.order=this.shuffle(this.items.map((_,i)=>i));
    root.addEventListener('click',e=>{
      const b=e.target.closest('[data-order-item]');
      if(b){this.pick(+b.dataset.orderItem);return}
      if(e.target.closest('[data-order-reset]')){this.placed=0;this.order=this.shuffle(this.items.map((_,i)=>i));this.render()}
    });
    this.render();
  }
  shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  pick(i){
    const fb=this.root.querySelector('.order-fb');
    if(i===this.placed){
      this.placed++;this.render();
      const f=this.root.querySelector('.order-fb');
      if(f){if(this.placed===this.items.length){f.className='order-fb ok';f.textContent='Juist! Dit is de volledige volgorde op het plan.'}else{f.className='order-fb ok';f.textContent='Juist. Zoek nu de volgende stap.'}}
    }else{
      const btn=this.root.querySelector('[data-order-item="'+i+'"]');
      if(btn){btn.classList.add('shake');setTimeout(()=>btn.classList.remove('shake'),450)}
      if(fb){fb.className='order-fb bad';fb.textContent='Nog niet: welke gebeurtenis moet hiervoor gebeuren? Kijk naar het schema naast de stappen.'}
    }
  }
  render(){
    const pool=this.order.map(i=>'<button type="button" data-order-item="'+i+'" class="'+(i<this.placed?'used':'')+'">'+this.items[i]+'</button>').join('');
    let line='';
    for(let k=0;k<this.items.length;k++){
      line+=this.placed>k
        ? '<div><b>'+(k+1)+'</b>'+this.items[k]+'</div>'
        : '<div class="empty"><b>'+(k+1)+'</b>Nog een stap…</div>';
    }
    this.root.innerHTML='<div class="order-head"><b>'+this.data.title+'</b><span>Klik de stappen in de juiste volgorde</span></div>'+
      '<div class="order-layout"><div class="order-steps">'+
        '<div class="order-pool">'+pool+'</div>'+
        '<div class="order-line">'+line+'</div>'+
        '<p class="order-fb">Klik eerst wat er volgens jou het eerst gebeurt.</p>'+
        '<button type="button" class="tr-btn ghost" data-order-reset="1">↺ Opnieuw</button>'+
      '</div><aside class="order-plan"><b>Origineel EPLAN · ruststand</b>'+
        '<button type="button" data-sheet="stop" aria-label="Vergroot het originele EPLAN-blad voorrang stop">'+
        '<img src="assets/industrieel-plan/eplan-pr21-volgorde.png" alt="EPLAN-uitsnede voorrang stop met S0, S1, K1 en E1 in ruststand">'+
        '<span>Vergroot het plan ↗</span></button>'+
        '<p>De tekening toont de contacten in rust. Volg wat verandert bij START of STOP.</p></aside></div>';
  }
}

/* ================= kennischeck ================= */
const QUIZ=[
 {q:'Waarom valt K1 af zodra je op STOP drukt?',o:['Omdat S1 op dat moment opent.','Omdat de lamp E1 te veel stroom trekt.','S0 staat voor de vertakking en onderbreekt de hele stuurkring.'],a:2,why:'S0 (NC) staat in serie en voor de splitsing. Zodra STOP opent, valt alle spanning voor de spoel weg.',hint:'S0 staat in serie vóór de vertakking. Druk op STOP: welke stroomweg naar de spoel wordt dan onderbroken?'},
 {q:'Wat is de functie van het contact K1 13–14?',o:['Het schakelt lamp E1.','De zelfhouding: het houdt de stuurkring gesloten na START.','Het beveiligt de kring tegen kortsluiting.'],a:1,why:'K1 13–14 staat parallel over S1. Zodra K1 bekrachtigd is, blijft de kring gesloten zonder dat je START vasthoudt.',hint:'13–14 staat parallel over S1. Wat doet een parallelcontact zodra de spoel K1 aantrekt?'},
 {q:'Je laat STOP terug los. Waarom start de schakeling niet opnieuw?',o:['Omdat S0 daarna terug opent.','Omdat de spoel K1 stuk is.','S1 is open en K1 13–14 is open: er is geen gesloten kring meer.'],a:2,why:'Na STOP zijn beide parallelle contacten open. Je moet opnieuw bewust op START drukken.',hint:'Na STOP zijn beide parallelcontacten open. Wat is nodig om de spoel bekrachtigd te houden?'},
 {q:'In de quizschakeling draait K1. Je drukt op S3. Wat gebeurt er?',o:['K2 trekt aan en K1 valt af.','Niets: het verbreekcontact K1 11–12 staat open in de tak van K2.','K1 en K2 draaien samen verder.'],a:1,why:'De verbreekcontacten K1 11–12 en K2 11–12 vergrendelen de twee takken: slechts een relais kan draaien.',hint:'Kijk naar het verbreekcontact K1 11–12 in de tak van K2: wat gebeurt er met dat contact zodra K1 draait?'},
 {q:'Wat doet contact K1 67–68 in de verbeterde on-delay-oefening?',o:['Het opent 2 seconden nadat de spoel afvalt.','Het is de voeding van de lampenkring.','Het sluit 2 seconden nadat spoel K1 bekrachtigd werd.'],a:2,why:'67–68 is het vertraagd sluitende contact van het tijdrelais. De spoel werkt direct, het contact wacht de ingestelde tijd.',hint:'67–68 is een vertraagd sluitend contact. Het sluit niet meteen, maar na de ingestelde tijd.'},
 {q:'Wat gebeurt er met het contact 57–58 van een off-delay als de spoel afvalt?',o:['Het opent onmiddellijk.','Het blijft nog de ingestelde tijd gesloten en opent daarna.','Het sluit opnieuw na de ingestelde tijd.'],a:1,why:'Off-delay betekent vertraagd openen: het contact volgt de spoel niet onmiddellijk.',hint:'Off-delay betekent vertraagd openen: het contact reageert niet direct op het wegvallen van de spoel.'},
 {q:'Waarom blijft ORANJE na STOP S1 nog 10 seconden branden?',o:['ORANJE heeft een batterij.','S0 is geopend.','K3 blijft via K2 57–58 bekrachtigd, zolang S0 en voeding aanwezig zijn.'],a:2,why:'K2 57–58 opent vertraagd. K3 krijgt tijdens de wachttijd voeding via S0.',hint:'K3 wordt via K2 57–58 bekrachtigd. Wat gebeurt er met een vertraagd openend contact tijdens de wachttijd?'},
 {q:'Wat is het verschil tussen de stuurkring en de lampkring?',o:['De lampkring is altijd 24 V en de stuurkring 230 V.','De stuurkring werkt met kleine stromen naar de spoelen; de lampkring schakelt de verbruikers via contacten.','Er is geen verschil: het is een kring.'],a:1,why:'Daarom staan F1 en F2 apart: elke kring heeft zijn eigen beveiliging en leidingen.',hint:'De stuurkring voert kleine stromen naar de spoelen; de lampkring schakelt de verbruikers via contacten. Bij welke kring staan F1 en F2?'}
];
function initQuiz(){
  const host=$('#quizList');if(!host)return;
  host.innerHTML=QUIZ.map((q,i)=>'<article class="quiz-item" data-q="'+i+'"><h4>'+String(i+1).padStart(2,'0')+' / '+q.q+'</h4><div class="quiz-opts">'+q.o.map((o,j)=>'<button type="button" data-qa="'+i+'-'+j+'">'+o+'</button>').join('')+'</div><p aria-live="polite"></p></article>').join('');
  const answered={};
  host.onclick=e=>{
    const b=e.target.closest('[data-qa]');if(!b||b.disabled)return;
    const [i,j]=b.dataset.qa.split('-').map(Number),card=b.closest('.quiz-item'),msg=card.querySelector('p');
    if(j===QUIZ[i].a){
      b.classList.add('ok');answered[i]=true;
      card.querySelectorAll('button').forEach(x=>x.disabled=true);
      msg.className='ok';msg.textContent='Juist. '+QUIZ[i].why;
      const score=Object.keys(answered).length;
      const el=$('#quizScore');if(el)el.innerHTML='<b>'+score+' / '+QUIZ.length+'</b> juist beantwoord';
    }else{
      b.classList.add('no');b.disabled=true;
      msg.className='';msg.textContent='Nog niet. '+QUIZ[i].hint;
    }
  };
}

/* ================= bedradingslijst + kruisverwijzing ================= */
const EP={w:'#d4372b',s:'#1f3fc4',r:'#3f8f2f',g:'#7d877f',fr:'#86b06a'};
const epX=i=>4+99.2*i;
const et=(x,y,t,o)=>{o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'start')+'" font-family="'+FONT+'" font-size="'+(o.fs||11)+'" font-weight="'+(o.w||500)+'" fill="'+(o.c||EP.s)+'" stroke="none"'+(o.x||'')+'>'+t+'</text>'};
const ew=(d,c,sw)=>'<path d="'+d+'" fill="none" stroke="'+(c||EP.w)+'" stroke-width="'+(sw||1.6)+'" stroke-linejoin="round" stroke-linecap="round"/>';
const edot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+EP.w+'" stroke="none"/>';
const eknum=(x,y,t)=>et(x,y,t,{fs:11,c:'#222',w:500});
function epFrame(blad,title,sub,band){
  let s='<rect x="4" y="4" width="992" height="592" fill="#fff" stroke="'+EP.fr+'" stroke-width="1.4"/>';
  if(band!=null&&band>=0)s+='<rect class="ep-band" x="'+epX(band)+'" y="26" width="99.2" height="534" fill="#ffb347" opacity=".22" stroke="none"/>';
  for(let i=0;i<10;i++){const x=epX(i);s+='<rect x="'+x+'" y="4" width="99.2" height="22" fill="'+(band===i?'#ffd9a8':'#fff')+'" stroke="'+EP.fr+'" stroke-width="1"/>'+et(x+49.6,19,i,{a:'middle',fs:10,c:band===i?'#b35a00':'#6c7d6e',w:band===i?800:500})}
  s+=et(40,50,title,{fs:16,w:600});
  s+='<path d="M4 560H996M640 560V596M860 560V596" fill="none" stroke="'+EP.fr+'" stroke-width="1"/>'+et(16,583,sub,{fs:11,c:'#46594b'})+et(652,583,'Pagina : schema meerlijnig',{fs:10,c:'#46594b'})+et(872,583,'Blad '+blad,{fs:13,w:800,c:'#2c3d30'});
  return s;
}
function epRail(y,name,x1,x2,leftRef,rightRef){
  let s=ew('M'+x1+' '+y+'H'+x2);
  s+='<path d="M'+(x1-12)+' '+(y-4)+'L'+x1+' '+y+'L'+(x1-12)+' '+(y+4)+'Z" fill="'+EP.w+'" stroke="none"/>'+et(x1-16,y+4,name,{a:'end',fs:12.5});
  if(leftRef)s+='<g class="kv-ref" data-xref="'+leftRef+'" tabindex="0" role="button" aria-label="Spring naar '+leftRef+'">'+et(x1-16-name.length*8-4,y+4,'/'+leftRef,{a:'end',fs:12.5,c:EP.r,w:700})+'</g>';
  if(rightRef!==undefined){s+='<path d="M'+x2+' '+(y-4)+'L'+(x2+12)+' '+y+'L'+x2+' '+(y+4)+'Z" fill="'+EP.w+'" stroke="none"/>'+et(x2+16,y+4,name,{fs:12.5});
    if(rightRef)s+='<g class="kv-ref" data-xref="'+rightRef+'" tabindex="0" role="button" aria-label="Spring naar '+rightRef+'">'+et(x2+18+name.length*8,y+4,'/'+rightRef,{fs:12.5,c:EP.r,w:700})+'</g>';}
  return s;
}
function epBreaker(x,nt,nb){return ew('M'+x+' 165V171')+'<path d="M'+(x-4)+' 167L'+(x+4)+' 175M'+(x+4)+' 167L'+(x-4)+' 175" fill="none" stroke="'+EP.s+'" stroke-width="1.6"/>'+'<path d="M'+x+' 202L'+(x-10)+' 176" fill="none" stroke="'+EP.s+'" stroke-width="1.8"/>'+ew('M'+x+' 202V210')+eknum(x+6,174,nt)+eknum(x+6,212,nb)}
function epNO(x,y,n1,n2,push){return ew('M'+x+' '+y+'V'+(y+7))+'<path d="M'+x+' '+(y+33)+'L'+(x-11)+' '+(y+9)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.8"/>'+ew('M'+x+' '+(y+33)+'V'+(y+40))+(push?'<path d="M'+(x-8)+' '+(y+20)+'H'+(x-26)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.3" stroke-dasharray="3 3"/><path d="M'+(x-24)+' '+(y+14)+'H'+(x-30)+'V'+(y+26)+'H'+(x-24)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.4"/>':'')+eknum(x+6,y+8,n1)+eknum(x+6,y+42,n2)}
function epNC(x,y,n1,n2,push){return ew('M'+x+' '+y+'V'+(y+7))+'<path d="M'+x+' '+(y+7)+'H'+(x+9)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.6"/><path d="M'+x+' '+(y+33)+'L'+(x+11)+' '+(y+5)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.8"/>'+ew('M'+x+' '+(y+33)+'V'+(y+40))+(push?'<path d="M'+(x+3)+' '+(y+20)+'H'+(x-26)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.3" stroke-dasharray="3 3"/><path d="M'+(x-24)+' '+(y+14)+'H'+(x-30)+'V'+(y+26)+'H'+(x-24)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.4"/>':'')+eknum(x+14,y+8,n1)+eknum(x+6,y+42,n2)}
function epCoil(x,y){return '<rect x="'+(x-14)+'" y="'+y+'" width="28" height="20" fill="#fff" stroke="'+EP.s+'" stroke-width="1.8"/>'+eknum(x+6,y-3,'A1')+eknum(x+6,y+31,'A2')}
function epLamp(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="10" fill="#fff" stroke="'+EP.s+'" stroke-width="1.8"/><path d="M'+(x-7)+' '+(y-7)+'L'+(x+7)+' '+(y+7)+'M'+(x+7)+' '+(y-7)+'L'+(x-7)+' '+(y+7)+'" fill="none" stroke="'+EP.s+'" stroke-width="1.6"/>'+eknum(x+6,y-13,'X1')+eknum(x+6,y+22,'X2')}
const elab=(x,y,t)=>et(x,y,t,{a:'end',fs:14,w:600});

/* ---------- bedradingslijst ---------- */
const BL_VOET={'13':1,'14':3,'A1':2,'A2':10,'23':6,'24':7,'31':11,'32':8};
const BL_W=[
 [1,'+24V','F1:1','M252 118V165',[236,153],'BU'],
 [2,'F1:2','S0:11','M252 210V245',[236,228],'BU'],
 [3,'S0:12','S1:13','M252 285V325',[236,297],'BU'],
 [4,'S1:14','K1:A1','M252 365V425',[236,410],'BU'],
 [5,'K1:A2','F1:4','M252 445V485H430V222H282V210',[446,330],'BU'],
 [6,'F1:3','-24V','M282 140V165',[298,153],'BU'],
 [7,'S1:13','K1:13','M252 307H351V325',[301,298],'BU'],
 [8,'K1:14','S1:14','M351 365V390H252V365',[301,402],'BU'],
 [9,'L1','F2:1','M550 70V165',[534,153],'BK'],
 [10,'F2:2','K1:23','M550 210V325',[534,268],'BK'],
 [11,'K1:24','E1:X1','M550 365V420',[534,393],'BK'],
 [12,'E1:X2','F2:4','M550 440V485H580V210',[596,350],'BK'],
 [13,'F2:3','L2','M580 92V165',[596,153],'BK']
];
const BL_KOL=[[252,'kolom 1','draad 1–6'],[351,'kolom 2','draad 7–8'],[565,'kolom 3','draad 9–13']];
const BL_COL={BU:['donkerblauw','#1d4fb8','DC-stuurkring 24 V'],BK:['zwart','#222','lampkring 230 V']};
let blSel=-1, blDone={};
const blSplit=k=>k.indexOf(':')>0?k.split(':'):['Voeding',k.replace('-24V','−24V')];
const blKlem=k=>{const [t,c]=blSplit(k);return '<td class="bl-dev"><b>'+t+'</b></td><td class="bl-klem"><b>'+c+'</b>'+(t==='K1'&&BL_VOET[c]?' <small class="bl-voet">voet '+BL_VOET[c]+'</small>':'')+'</td>'};
const blWords=k=>{const [t,c]=blSplit(k);return t==='Voeding'?'de voeding '+c:'toestel '+t+', klem '+c};
const blHead2=extra=>'<thead><tr><th rowspan="2">Nr</th><th colspan="2" class="bl-grp">Van</th><th colspan="2" class="bl-grp">Naar</th>'+extra+'</tr><tr><th class="bl-sub">Toestel</th><th class="bl-sub">Klem</th><th class="bl-sub">Toestel</th><th class="bl-sub">Klem</th></tr></thead>';
function blSvg(){
  let s='<svg class="ep-sheet" viewBox="0 0 1000 600" role="img" aria-label="EPLAN-blad start-stop voorrang stop met genummerde draden">';
  s+=epFrame('PR21','Start-stop voorrang stop · stuurkring 24 V · lampkring 230 V','Bedradingslijst · draadnummers op het schema',null);
  // markeerlaag onder de draden
  BL_W.forEach((w,i)=>{const on=i===blSel,done=blDone[i];if(on||done)s+='<path d="'+w[3]+'" fill="none" stroke="'+(on?'#ff9d1c':'#9fd36a')+'" stroke-width="'+(on?10:8)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+(on?.75:.6)+'"/>'});
  s+=epRail(70,'L1',80,930)+epRail(92,'L2',80,930)+epRail(118,'+24V',80,930)+epRail(140,'-24V',80,930);
  BL_W.forEach(w=>{s+=ew(w[3])});
  s+=edot(252,118)+edot(282,140)+edot(550,70)+edot(580,92)+edot(252,307)+edot(252,390);
  s+=epBreaker(252,'1','2')+epBreaker(282,'3','4')+'<path d="M245 189H275" fill="none" stroke="'+EP.s+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+elab(232,193,'F1');
  s+=epBreaker(550,'1','2')+epBreaker(580,'3','4')+'<path d="M543 189H573" fill="none" stroke="'+EP.s+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+elab(530,193,'F2');
  s+=epNC(252,245,'11','12',true)+elab(214,270,'S0');
  s+=epNO(252,325,'13','14',true)+elab(214,350,'S1');
  s+=epNO(351,325,'13','14',false)+elab(334,350,'K1');
  s+=epCoil(252,425)+elab(232,440,'K1');
  s+=epNO(550,325,'23','24',false)+elab(532,350,'K1');
  s+=epLamp(550,430)+elab(532,434,'E1');
  BL_KOL.forEach(k=>{s+=et(k[0],515,'↓ '+k[1],{a:'middle',fs:12,w:800,c:'#8a6a1c'})+et(k[0],531,k[2],{a:'middle',fs:10.5,c:'#8a6a1c'})});
  BL_W.forEach((w,i)=>{const [x,y]=w[4],on=i===blSel,done=blDone[i];s+='<g class="bl-num" data-bl="'+i+'" tabindex="0" role="button" aria-label="Draad '+w[0]+': van '+w[1]+' naar '+w[2]+'"><rect x="'+(x-12)+'" y="'+(y-9)+'" width="24" height="17" rx="8.5" fill="'+(on?'#ff9d1c':done?'#5c9e2e':'#fff')+'" stroke="'+(on?'#c86d00':done?'#3f7a1d':'#1d4fb8')+'" stroke-width="1.4"/>'+et(x,y+4,w[0],{a:'middle',fs:10.5,w:800,c:on||done?'#fff':'#1d4fb8'})+'</g>'});
  return s+'</svg>';
}
function blInfo(){
  if(blSel<0)return '<b>Klik op een draadnummer of een rij.</b><span>Je ziet dan de draad in het oranje op het schema, zoals je hem met fluo zou aanduiden.</span>';
  const w=BL_W[blSel],c=BL_COL[w[5]];
  const tips={0:'Kolom 1: begin linksboven bij de voeding. De eerste draad gaat van +24V naar klem 1 van F1.',1:'Blijf in dezelfde kolom en ga recht naar beneden: van F1 klem 2 naar S0 klem 11.',2:'Nog altijd kolom 1: van S0 klem 12 naar S1 klem 13. Op dit knooppunt komt later nog een tweede draad (draad 7).',3:'Verder naar beneden: van S1 klem 14 naar de spoel K1 klem A1. Op de 11-polige voet is A1 pin 2.',4:'Onderaan de kolom zit de terugweg van de spoel: K1 klem A2 (pin 10) gaat naar F1 klem 4.',5:'Kolom 1 is af met de −24V op de oneven klem 3 van F1. Nu schuif je één kolom op naar rechts.',6:'Kolom 2 is de parallelle tak met het zelfhoudcontact K1 13–14. Bovenaan lus je door van S1 klem 13 naar K1 klem 13 (pin 1).',7:'Onderaan kolom 2: K1 klem 14 (pin 3) terug naar S1 klem 14. Zo staan S1 en K1 13–14 parallel en komen er op S1 klem 14 twee draden (4 en 8).',8:'Schuif op naar kolom 3, de lampkring. Begin opnieuw bovenaan bij de voeding L1.',9:'Recht naar beneden naar het tweede contact van K1: klem 23 (pin 6).',10:'Verder naar beneden: van K1 klem 24 (pin 7) naar de lamp E1.',11:'De terugweg van E1 gaat naar klem 4 van F2.',12:'De laatste draad: L2 komt toe op de oneven klem 3 van F2.'};
  return '<b>Draad '+w[0]+' · van '+blWords(w[1])+' naar '+blWords(w[2])+'</b><span>Kleur: '+c[0]+' ('+w[5]+') · '+c[2]+'. '+(tips[blSel]||'Volg de lijn op het schema van de ene klem naar de andere.')+'</span>';
}
function blTable(){
  return '<table class="klem-table bl-table">'+blHead2('<th rowspan="2">Kleur</th><th rowspan="2">Doorsnede</th><th rowspan="2">Bedraad</th>')+'<tbody>'+BL_W.map((w,i)=>'<tr data-bl="'+i+'" class="'+(i===blSel?'is-sel ':'')+(blDone[i]?'is-done':'')+'"><td><b>'+w[0]+'</b></td>'+blKlem(w[1])+blKlem(w[2])+'<td><i class="bl-color" style="background:'+BL_COL[w[5]][1]+'"></i>'+w[5]+'</td><td>'+(w[5]==='BU'?'1 mm²':'1,5 mm²')+'</td><td><label class="bl-check"><input type="checkbox" data-bl-done="'+i+'" '+(blDone[i]?'checked':'')+' aria-label="Draad '+w[0]+' afgevinkt"><span>✓</span></label></td></tr>').join('')+'</tbody></table>';
}
function blRender(root){
  const n=Object.keys(blDone).filter(k=>blDone[k]).length;
  root.innerHTML='<div class="bl-head"><div><b>Van schema naar bedradingslijst</b><span>De draden zijn genummerd per kolom: verticaal van boven naar onder, daarna een kolom opschuiven. Klik op een draadnummer of een rij, of volg de volgorde met “Volgende draad”. Vink een draad af als hij “bedraad” is.</span></div><div class="bl-btns"><button type="button" class="tr-btn start" data-bl-next>Volgende draad ▶</button><button type="button" class="tr-btn ghost" data-bl-reset>↺ Opnieuw</button></div></div>'+
  '<div class="eplan-scroll">'+blSvg()+'</div><div class="bl-info" role="status">'+blInfo()+'</div><div class="bl-count"><b>'+n+' / '+BL_W.length+'</b> draden afgevinkt'+(n===BL_W.length?' · <strong>alles bedraad. Controleer nu: staan er nergens meer dan 2 draden op een klem?</strong>':'')+'</div><div class="bl-table-wrap">'+blTable()+'</div>';
}
function initBl(root){
  blRender(root);
  root.onclick=e=>{
    if(e.target.closest('[data-bl-done]'))return;
    if(e.target.closest('[data-bl-next]')){blSel=(blSel+1)%BL_W.length;blRender(root);return}
    if(e.target.closest('[data-bl-reset]')){blSel=-1;blDone={};blRender(root);return}
    const t=e.target.closest('[data-bl]');if(t){const i=+t.dataset.bl;blSel=blSel===i?-1:i;blRender(root)}
  };
  root.onchange=e=>{const c=e.target.closest('[data-bl-done]');if(c){blDone[+c.dataset.blDone]=c.checked;blSel=+c.dataset.blDone;blRender(root)}};
  root.onkeydown=e=>{const t=e.target.closest('g[data-bl]');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();blSel=+t.dataset.bl;blRender(root)}};
}

/* oefening: bedradingslijst van blad 2 (lampkring met E1 en E2) */
const BX_DEV=['F2','K1','E1','E2','Voeding'],BX_KLEM=['1','2','3','4','23','24','31','32','X1','X2','L1','L2'];
const bxSel=(i,kind,list,lab)=>'<select data-bx-'+kind+'="'+i+'" aria-label="Draad '+(i+1)+' naar: '+lab+'"><option value="">—</option>'+list.map(o=>'<option>'+o+'</option>').join('')+'</select>';
const BX_ROWS=[
 [1,'L1',['F2:1'],'Voorbeeld: begin linksboven bij de voeding. L1 gaat naar klem 1 van F2.'],
 [2,'F2:2',['K1:23'],'Volg de kolom van E1: van F2 klem 2 naar het eerste contact, K1 klem 23.'],
 [3,'K1:24',['E1:X1'],'Recht naar beneden: het maakcontact 23–24 schakelt E1.'],
 [4,'E1:X2',['F2:4','E2:X2'],'Onderaan de kolom: de terugweg van E1 gaat naar klem 4 van F2.'],
 [5,'F2:3',['L2'],'Maak de kring af: L2 komt toe op de oneven klem 3 van F2. Daarna schuif je op naar de kolom van E2.'],
 [6,'K1:23',['K1:31'],'Nieuwe kolom: het knooppunt bovenaan maak je door door te lussen, van K1 klem 23 naar K1 klem 31.'],
 [7,'K1:32',['E2:X1'],'Recht naar beneden: het verbreekcontact 31–32 schakelt E2 (RUST).'],
 [8,'E2:X2',['E1:X2','F2:4'],'Onderaan: lus door van E2 klem X2 naar E1 klem X2, waar de terugweg al vertrekt.']
];
function bxHtml(){
  return '<div class="bx-layout"><div class="eplan-scroll">'+kvSvg(2,null,null).replace(/ class="kv-ref"[^>]*>/g,'>')+'</div><div class="bx-form"><table class="klem-table bx-table">'+blHead2('<th rowspan="2"></th>')+'<tbody>'+BX_ROWS.map((r,i)=>'<tr data-bx="'+i+'"><td><b>'+r[0]+'</b></td>'+blKlem(r[1])+(i===0?blKlem(r[2][0]):'<td>'+bxSel(i,'dev',BX_DEV,'toestel')+'</td><td>'+bxSel(i,'klem',BX_KLEM,'klem')+'</td>')+'<td class="bx-mark" aria-live="polite">'+(i===0?'✓':'')+'</td></tr>').join('')+'</tbody></table><div class="bl-btns"><button type="button" class="tr-btn start" data-bx-check>Controleer mijn lijst</button><button type="button" class="tr-btn ghost" data-bx-solve>Toon de oplossing</button></div><p class="bx-fb" aria-live="polite">Kies bij elke draad het toestel en de klem waar hij naartoe gaat. Kijk op blad 2.</p></div></div>';
}
function initBx(root){
  root.innerHTML=bxHtml();
  root.onclick=e=>{
    const chk=e.target.closest('[data-bx-check]'),sol=e.target.closest('[data-bx-solve]');if(!chk&&!sol)return;
    let ok=1,tips=[];
    BX_ROWS.forEach((r,i)=>{if(!i)return;const d=root.querySelector('[data-bx-dev="'+i+'"]'),k=root.querySelector('[data-bx-klem="'+i+'"]'),mark=root.querySelector('[data-bx="'+i+'"] .bx-mark');
      if(sol){const [t,c]=blSplit(r[2][0]);d.value=t;k.value=c}
      const val=(d.value==='Voeding'?k.value:d.value+':'+k.value),filled=d.value||k.value,good=r[2].includes(val);if(good)ok++;else if(filled)tips.push('Draad '+r[0]+': '+r[3]);
      mark.textContent=good?'✓':filled?'✗':'';mark.className='bx-mark '+(good?'ok':filled?'no':'')});
    const fb=root.querySelector('.bx-fb');
    if(sol){fb.className='bx-fb ok';fb.innerHTML='<b>Oplossing.</b> Je werkte verticaal: eerst de kolom van E1 (draad 2–5), daarna de kolom van E2 (draad 6–8). Bij draad 6 en 8 lus je door op een knooppunt.';return}
    fb.className='bx-fb '+(ok===BX_ROWS.length?'ok':'bad');
    fb.innerHTML=ok===BX_ROWS.length?'<b>Helemaal juist!</b> Je lijst is volledig. Tel nog eens na: op K1 klem 23 en E1 klem X2 komen telkens 2 draden.':'<b>'+ok+' / '+BX_ROWS.length+' juist.</b> '+(tips[0]||'Vul de lege rijen nog in.');
  };
}

/* ---------- kruisverwijzing ---------- */
const KV_TG={'1.2':[1,2,212,402,82,72,'de spoel van K1 (A1–A2). Hier vertrekt de contactspiegel.'],'1.3':[1,3,306,318,62,58,'het maakcontact 13–14 van K1: de zelfhouding.'],'2.5':[2,5,506,318,62,58,'het maakcontact 23–24 van K1: het schakelt E1 (MACHINE AAN).'],'2.7':[2,7,700,318,84,58,'het verbreekcontact 31–32 van K1: het schakelt E2 (RUST).'],'2.0':[2,0,8,58,90,46,'het begin van L1 en L2 op blad 2. De geleiders lopen gewoon door.'],'1.9':[1,9,872,58,120,46,'het einde van L1 en L2 op blad 1: hier vertrekken ze naar blad 2.']};
let kvBlad=1,kvHit=null;
function kvSvg(blad,band,ring){
  let s='<svg class="ep-sheet" viewBox="0 0 1000 600" role="img" aria-label="'+(blad===1?'Blad 1: stuurkring met spoel K1 en contactspiegel':'Blad 2: lampkring met de contacten van K1')+'">';
  s+=epFrame(blad,blad===1?'Start-stop · stuurkring 24 V':'Start-stop · lampkring 230 V',blad===1?'Blad 1 · stuurkring':'Blad 2 · lampkring met E1 en E2',band);
  if(blad===1){
    s+=epRail(70,'L1',80,880,null,'2.0')+epRail(92,'L2',80,880,null,'2.0')+epRail(118,'+24V',80,930)+epRail(140,'-24V',80,930);
    s+=ew('M252 118V165')+ew('M282 140V165')+ew('M252 210V245')+ew('M252 285V325')+ew('M252 307H351V325')+ew('M252 365V425')+ew('M252 390H351V365')+ew('M252 445V485H430V222H282V210');
    s+=edot(252,118)+edot(282,140)+edot(252,307)+edot(252,390);
    s+=epBreaker(252,'1','2')+epBreaker(282,'3','4')+'<path d="M245 189H275" fill="none" stroke="'+EP.s+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+elab(232,193,'F1');
    s+=epNC(252,245,'11','12',true)+elab(214,270,'S0')+epNO(252,325,'13','14',true)+elab(214,350,'S1');
    s+=epNO(351,325,'13','14',false)+elab(334,348,'K1')+'<g class="kv-ref" data-xref="1.2" tabindex="0" role="button" aria-label="Spring naar de spoel op blad 1, pad 2">'+et(334,362,'/1.2',{a:'end',fs:12.5,c:EP.r,w:700})+'</g>';
    s+=epCoil(252,425)+elab(232,440,'K1');
    // contactspiegel
    const rows=[['13','14','NO','1.3'],['23','24','NO','2.5'],['31','32','NC','2.7']];
    s+='<g class="kv-mirror">'+et(214,505,'contactspiegel',{a:'end',fs:9,c:'#9a7a2d',w:700});
    rows.forEach((r,i)=>{const y=504+i*18;s+=et(234,y+4,r[0],{a:'end',fs:12,c:'#222'})+(r[2]==='NO'?'<path d="M238 '+y+'H244L254 '+(y-5)+'M256 '+y+'H262" fill="none" stroke="'+EP.s+'" stroke-width="1.2"/>':'<path d="M238 '+y+'H244L256 '+(y-5)+'M254 '+(y-5)+'V'+y+'H262" fill="none" stroke="'+EP.s+'" stroke-width="1.2"/>')+et(266,y+4,r[1],{fs:12,c:'#222'})+'<g class="kv-ref" data-xref="'+r[3]+'" tabindex="0" role="button" aria-label="Spring naar blad '+r[3].replace('.',', pad ')+'">'+et(292,y+4,'/'+r[3],{fs:12.5,c:EP.r,w:700})+'</g>'});
    s+='</g>';
  }else{
    s+=epRail(70,'L1',80,930,'1.9')+epRail(92,'L2',80,930,'1.9');
    s+=ew('M252 70V165')+ew('M282 92V165')+ew('M252 210V240H748V325')+ew('M550 240V325')+ew('M550 365V420')+ew('M748 365V420')+ew('M550 440V485H860V222H282V210')+ew('M748 440V485');
    s+=edot(252,70)+edot(282,92)+edot(550,240)+edot(748,485);
    s+=epBreaker(252,'1','2')+epBreaker(282,'3','4')+'<path d="M245 189H275" fill="none" stroke="'+EP.s+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+elab(232,193,'F2');
    s+=epNO(550,325,'23','24',false)+elab(532,348,'K1')+'<g class="kv-ref" data-xref="1.2" tabindex="0" role="button" aria-label="Spring naar de spoel op blad 1, pad 2">'+et(532,362,'/1.2',{a:'end',fs:12.5,c:EP.r,w:700})+'</g>';
    s+=epNC(748,325,'31','32',false)+elab(730,348,'K1')+'<g class="kv-ref" data-xref="1.2" tabindex="0" role="button" aria-label="Spring naar de spoel op blad 1, pad 2">'+et(730,362,'/1.2',{a:'end',fs:12.5,c:EP.r,w:700})+'</g>';
    s+=epLamp(550,430)+elab(532,434,'E1')+et(532,449,'MACHINE AAN',{a:'end',fs:8.5,c:'#46594b',w:700});
    s+=epLamp(748,430)+elab(730,434,'E2')+et(730,449,'RUST',{a:'end',fs:8.5,c:'#46594b',w:700});
  }
  if(ring)s+='<rect class="kv-ring" x="'+ring[0]+'" y="'+ring[1]+'" width="'+ring[2]+'" height="'+ring[3]+'" rx="10" fill="none" stroke="#f07c00" stroke-width="3" stroke-dasharray="8 5"/>';
  return s+'</svg>';
}
function kvRender(root){
  const t=kvHit&&KV_TG[kvHit],band=t&&t[0]===kvBlad?t[1]:null,ring=t&&t[0]===kvBlad?t.slice(2,6):null;
  root.innerHTML='<div class="kv-tabs" role="tablist"><button type="button" role="tab" data-kv-blad="1" aria-selected="'+(kvBlad===1)+'">Blad 1 · stuurkring</button><button type="button" role="tab" data-kv-blad="2" aria-selected="'+(kvBlad===2)+'">Blad 2 · lampkring</button></div>'+
  '<div class="eplan-scroll">'+kvSvg(kvBlad,band,ring)+'</div>'+
  '<div class="kv-info" role="status">'+(t?'<b>/'+kvHit+' → blad '+t[0]+', pad '+t[1]+'</b><span>Je kwam terecht bij '+t[6]+'</span>':'<b>Klik op een groene verwijzing, bijvoorbeeld /2.5 in de contactspiegel onder K1.</b><span>Het plan springt naar het juiste blad en kleurt het pad oranje.</span>')+'</div>';
}
function initKv(root){
  kvRender(root);
  const jump=r=>{const t=KV_TG[r];if(!t)return;kvHit=r;kvBlad=t[0];kvRender(root)};
  root.onclick=e=>{const b=e.target.closest('[data-kv-blad]');if(b){kvBlad=+b.dataset.kvBlad;kvHit=null;kvRender(root);return}const r=e.target.closest('[data-xref]');if(r)jump(r.dataset.xref)};
  root.onkeydown=e=>{const r=e.target.closest('[data-xref]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();jump(r.dataset.xref)}};
}

/* ---------- korte vragen ---------- */
const MQ={
 bl:[
  {q:'In een rij staat bij Van: toestel S1, klem 14. Wat betekent dat?',o:['De draad begint op klem 14 van drukknop S1.','Het is draad 14 van schakelaar 1.','Drukknop S1 staat op blad 14.'],a:0,why:'In de kolom Toestel staat de naam van het toestel, in de kolom Klem het klemnummer op dat toestel.',hint:'Lees de twee kolommen apart: de naam van het toestel en het klemnummer op dat toestel.'},
  {q:'Op het schema staat een knooppunt (punt) waar drie lijnen samenkomen. Hoe bedraad je dat?',o:['Je draait drie draden samen in een lasdop in de kast.','Je lust door: op één klem komen twee draden, de derde draad vertrekt van de volgende klem.','Je laat het knooppunt weg.'],a:1,why:'Op een klem komen maximaal twee draden. Het knooppunt maak je door van klem naar klem door te lussen.',hint:'Op één klem komen maximaal twee draden. Hoe maak je een vertakking dan op het schema?'},
  {q:'Welke kleur krijgt een draad van een DC-stuurkring van 24 V volgens EN 60204-1?',o:['Rood','Donkerblauw','Zwart'],a:1,why:'DC-stuurstroom is donkerblauw (BU). AC-stuurstroom is rood, hoofdstroom zwart en PE groengeel. Volg altijd ook de afspraken van je opdracht.',hint:'DC-stuurstroom is donkerblauw (BU). AC-stuurstroom is rood en hoofdstroom zwart.'},
  {q:'Waarom vink je elke draad af tijdens het bedraden?',o:['Zo zie je meteen welke draad nog ontbreekt en vergeet je niets.','Omdat de draad anders geen stroom geleidt.','Dat is alleen nodig voor de leerkracht.'],a:0,why:'Afvinken op het schema (fluo) en in de lijst voorkomt vergeten of dubbele draden en helpt bij het controleren en storingzoeken.',hint:'Afvinken voorkomt vergeten of dubbele draden en helpt bij het controleren en storingzoeken.'}
 ],
 kv:[
  {q:'Onder spoel K1 staat in de contactspiegel “23 – 24 /2.5”. Wat betekent dat?',o:['Het maakcontact 23–24 van K1 staat op blad 2, in pad 5.','De spoel K1 heeft 23 tot 24 V nodig.','Spoel K1 staat op blad 2, in pad 5.'],a:0,why:'De contactspiegel toont alle contacten van K1. /2.5 = blad 2, pad 5.',hint:'De code /2.5 betekent blad 2, pad 5. De contactspiegel toont alle contacten van K1.'},
  {q:'Naast het contact K1 31–32 op blad 2 staat /1.2. Wat vind je op blad 1, pad 2?',o:['Lamp E2.','De spoel van K1.','Een ander relais met de naam K1.'],a:1,why:'Bij elk contact staat een verwijzing naar de spoel. Spoel en contacten met dezelfde naam horen bij hetzelfde relais.',hint:'Bij elk contact staat een verwijzing naar de spoel. Spoel en contacten met dezelfde naam horen bij hetzelfde relais.'},
  {q:'Lamp E2 (RUST) brandt niet meer. Hoe zoek je de storing met de kruisverwijzing?',o:['Je vervangt meteen alle relais.','Zoek E2 → contact K1 31–32 → /1.2 → spoel K1 op blad 1 → volg de stuurkring.','Je kijkt alleen naar de beveiliging F1.'],a:1,why:'Met de verwijzingen spring je van verbruiker naar contact, naar spoel en zo naar de stuurkring.',hint:'Met de verwijzingen spring je van verbruiker naar contact, naar spoel en zo naar de stuurkring.'},
  {q:'Je geeft in EPLAN het contact op blad 2 per ongeluk de naam K2 in plaats van K1. Wat gebeurt er?',o:['Niets, EPLAN ziet dat het toch K1 is.','Het contact verdwijnt uit de contactspiegel van K1 en hoort nu bij K2.','De lamp brandt dubbel zo fel.'],a:1,why:'EPLAN koppelt spoel en contacten via de naam. Een andere naam betekent een ander toestel.',hint:'EPLAN koppelt spoel en contacten via de naam. Een andere naam betekent een ander toestel.'}
 ]
};
const miniQuiz=k=>'<div class="quiz-list" data-mq="'+k+'"></div><div class="quiz-score" data-mq-score="'+k+'"><b>0 / '+MQ[k].length+'</b> juist beantwoord</div>';
function initMini(host){
  const k=host.dataset.mq,list=MQ[k];if(!list)return;
  host.innerHTML=list.map((q,i)=>'<article class="quiz-item"><h4>'+String(i+1).padStart(2,'0')+' / '+q.q+'</h4><div class="quiz-opts">'+q.o.map((o,j)=>'<button type="button" data-ma="'+i+'-'+j+'">'+o+'</button>').join('')+'</div><p aria-live="polite"></p></article>').join('');
  const done={};
  host.onclick=e=>{const b=e.target.closest('[data-ma]');if(!b||b.disabled)return;const [i,j]=b.dataset.ma.split('-').map(Number),card=b.closest('.quiz-item'),msg=card.querySelector('p');
    if(j===list[i].a){b.classList.add('ok');done[i]=1;card.querySelectorAll('button').forEach(x=>x.disabled=true);msg.className='ok';msg.textContent='Juist. '+list[i].why;const sc=$('[data-mq-score="'+k+'"]');if(sc)sc.innerHTML='<b>'+Object.keys(done).length+' / '+list.length+'</b> juist beantwoord'}
    else{b.classList.add('no');b.disabled=true;msg.className='';msg.textContent='Nog niet. '+list[i].hint}};
}
function mountExtra(){
  $$('[data-bl-tool]').forEach(initBl);
  $$('[data-bx-tool]').forEach(initBx);
  $$('[data-kv-tool]').forEach(initKv);
  $$('[data-mq]').forEach(initMini);
}

const pageBedrading=()=>intro(8,'De bedradingslijst: elke draad op papier','Voor je begint te bedraden, schrijf je elke draad uit: van welke klem naar welke klem, met welke kleur en doorsnede. Zo bedraad je zonder fouten en kan je achteraf alles controleren.')+
`<section class="panel"><h3 class="kn-subtitle">Wat is een bedradingslijst?</h3><p class="text">Een <strong>bedradingslijst</strong> is een tabel waarin elke draad van je schakeling één rij krijgt. Het stroomkringschema toont <em>hoe</em> de schakeling werkt; de bedradingslijst vertelt <em>welke draad je moet leggen</em>. In het bord werk je rij per rij af.</p>
<div class="key-grid"><div class="key"><div class="symbol">Nr</div><h4>Draadnummer</h4><p>Elke draad krijgt een eigen nummer. Je schrijft het ook op het schema, in een andere kleur dan de klemnummers.</p></div><div class="key"><div class="symbol">Van</div><h4>Begin van de draad</h4><p>Twee kolommen: het <b>toestel</b> (bv. <b>F1</b>) en de <b>klem</b> op dat toestel (bv. <b>2</b>).</p></div><div class="key"><div class="symbol">Naar</div><h4>Einde van de draad</h4><p>Ook hier toestel en klem: de draad komt aan op toestel <b>S0</b>, klem <b>11</b>.</p></div><div class="key"><div class="symbol">BU</div><h4>Kleur</h4><p>Volgens de kleurcode: bijvoorbeeld donkerblauw voor een DC-stuurkring.</p></div><div class="key"><div class="symbol">mm²</div><h4>Doorsnede</h4><p>De dikte van de draad, zoals je opdracht het vraagt.</p></div><div class="key"><div class="symbol">✓</div><h4>Afvinken</h4><p>Is de draad gelegd? Vink hem af in de lijst en duid hem aan met fluo op het schema.</p></div></div>
${note('Waarom een lijst?','Met een lijst vergeet je geen draad, leg je er geen twee keer een en kan iemand anders je bord achteraf controleren. Bij storingzoeken weet je meteen welke draad van waar naar waar loopt.')}</section>
<section class="panel"><h3 class="kn-subtitle">Probeer het: de bedradingslijst van PR21</h3><p class="text">Dit is het schema van <strong>start-stop voorrang stop</strong> (blad PR21), met een draadnummer op elke draad. Klik een nummer of een rij aan: de draad licht op. Vink de draden af alsof je ze echt legt.</p><div class="bl-tool" data-bl-tool></div><div class="src-links" style="margin-top:10px"><a href="#" data-sheet="stop">Origineel EPLAN-blad PR21 bekijken ↗</a></div></section>
<section class="panel"><h3 class="kn-subtitle">Zo stel je een bedradingslijst op</h3><div class="timeline bl-steps">
<article><b>1</b><strong>Neem het stroomkringschema</strong><p>Het schema is getekend in rust: geen knop ingedrukt, geen spoel bekrachtigd. Zoek de voeding (+24V / −24V of L1 / L2) en de beveiligingen.</p></article>
<article><b>2</b><strong>Nummer elke draad</strong><p>Een draad loopt altijd van één klem naar één andere klem. Geef elke draad een nummer en gebruik elk nummer maar één keer. Schrijf de nummers in een andere kleur dan de klemnummers.</p></article>
<article><b>3</b><strong>Werk verticaal, schuif dan op</strong><p>Begin linksboven bij de voeding en volg de eerste kolom recht naar beneden, tot en met de terugweg. Is die kolom af, schuif dan één kolom op naar rechts (bv. de parallelle tak van K1 13–14) en werk die opnieuw van boven naar onder. Zo ga je verder tot de laatste kolom.</p></article>
<article><b>4</b><strong>Schrijf van → naar</strong><p>Noteer per draad bij Van en bij Naar telkens het <b>toestel</b> en de <b>klem</b>: van S0 klem 12 naar S1 klem 13. Gebruik de namen en klemnummers die op het schema staan. Voor de voeding schrijf je bij toestel “Voeding” en bij klem +24V, −24V, L1 of L2.</p></article>
<article><b>5</b><strong>Knooppunt = doorlussen</strong><p>Een punt op het schema is een vertakking. Die maak je door van klem naar klem door te lussen. Er komen <strong>maximaal 2 draden op een klem</strong>.</p></article>
<article><b>6</b><strong>Vul kleur en doorsnede in</strong><p>Volg de kleurcode hieronder en de doorsnede uit je opdracht.</p></article>
<article><b>7</b><strong>Controleer je lijst</strong><p>Staat elke klem van het schema in je lijst? Komen er nergens meer dan 2 draden op een klem? Komt de voeding op de oneven klem (1, 3, 11, 13…) toe?</p></article>
<article><b>8</b><strong>Bedraad en vink af</strong><p>Leg de draden rij per rij. Vink af in de lijst én duid aan met fluo op het schema. Controleer op het einde met het schema of alles klopt.</p></article></div></section>
<section class="panel"><h3 class="kn-subtitle">Kleurcode van de draden (EN 60204-1)</h3><table class="klem-table"><thead><tr><th>Kring</th><th>Kleur</th><th>Code</th></tr></thead><tbody><tr><td>Hoofdstroom of vermogen (L1, L2, L3)</td><td><i class="bl-color" style="background:#222"></i>zwart</td><td><b>BK</b></td></tr><tr><td>Nulgeleider N</td><td><i class="bl-color" style="background:#62b5e5"></i>lichtblauw</td><td><b>BU</b> (licht)</td></tr><tr><td>Stuurstroom wisselspanning (AC)</td><td><i class="bl-color" style="background:#d4372b"></i>rood</td><td><b>RD</b></td></tr><tr><td>Stuurstroom gelijkspanning (DC), + en −</td><td><i class="bl-color" style="background:#1d4fb8"></i>donkerblauw</td><td><b>BU</b></td></tr><tr><td>Externe spanning, blijft onder spanning na de hoofdschakelaar</td><td><i class="bl-color" style="background:#f08a00"></i>oranje</td><td><b>OG</b></td></tr><tr><td>Beschermingsgeleider PE</td><td><i class="bl-color" style="background:linear-gradient(90deg,#3c9a3c 50%,#f2d21b 50%)"></i>groengeel</td><td><b>GNYE</b></td></tr></tbody></table>${note('Afspraken van je school','Je opdracht of je leerkracht kan een eigen kleur of doorsnede opleggen. Die afspraak volg je altijd. Schrijf ze daarom bovenaan je bedradingslijst.')}</section>
<section class="panel"><h3 class="kn-subtitle">Klemnummers op een relaisvoet</h3><p class="text">Op het schema staat <b>K1 13–14</b>: het eerste contact, een maakcontact. Het relais van PR21 steekt in een <strong>11-polige voet</strong>. Op die voet hebben de klemmen een pinnummer. In je bedradingslijst noteer je dus ook de pin, zodat je de draad op de juiste plaats aansluit. De gegevens komen uit het aansluitschema op blad PR21.</p><table class="klem-table"><thead><tr><th>Op het schema</th><th>Betekenis</th><th>Pin op de voet</th></tr></thead><tbody><tr><td><b>A1 · A2</b></td><td>de spoel</td><td><b>2 · 10</b></td></tr><tr><td><b>13 – 14</b></td><td>1e contact: gemeenschappelijk (11) en maakcontact (14)</td><td><b>1 · 3</b></td></tr><tr><td><b>23 – 24</b></td><td>2e contact: gemeenschappelijk (21) en maakcontact (24)</td><td><b>6 · 7</b></td></tr><tr><td><b>31 – 32</b></td><td>3e contact: gemeenschappelijk (31) en verbreekcontact (32)</td><td><b>11 · 8</b></td></tr></tbody></table>${note('Elk wisselcontact één keer','Dit relais heeft drie wisselcontacten. Gebruik je het 1e contact als maakcontact 13–14, dan kan je hetzelfde contact niet nog eens voor iets anders gebruiken. Tel dus hoeveel contacten je schema nodig heeft.',true)}</section>
<section class="panel"><h3 class="kn-subtitle">Oefening: maak zelf de lijst van blad 2</h3><p class="text">Hieronder staat de lampkring met E1 (MACHINE AAN) en E2 (RUST). Draad 1 is al ingevuld. Kies bij elke draad bij Naar het toestel én de klem. Werk verticaal: eerst de kolom van E1 tot de kring rond is, dan schuif je op naar de kolom van E2. Let op de twee knooppunten.</p><div class="bx-tool" data-bx-tool></div></section>
<section class="panel"><h3 class="kn-subtitle">Test jezelf</h3>${miniQuiz('bl')}</section>`+finish();

const pageKruis=()=>intro(9,'De kruisverwijzing: waar staat het andere deel?','Een relais staat niet op één plaats in het schema. De spoel staat in de stuurkring, de contacten staan soms in een ander pad of op een ander blad. Met kruisverwijzingen vind je ze meteen terug.')+
`<section class="panel"><h3 class="kn-subtitle">Wat is een kruisverwijzing?</h3><p class="text">Een <strong>kruisverwijzing</strong> is een korte code die zegt <em>waar</em> in het plan je het bijhorende deel vindt. De code bestaat uit een <strong>blad</strong> en een <strong>pad</strong>.</p>
<div class="kv-code" aria-label="Uitleg van de code /2.5"><span class="kv-part slash"><b>/</b><small>verwijzing</small></span><span class="kv-part"><b>2</b><small>blad 2</small></span><span class="kv-part dot"><b>.</b><small>&nbsp;</small></span><span class="kv-part"><b>5</b><small>pad 5</small></span></div>
<div class="key-grid"><div class="key"><div class="symbol">0–9</div><h4>Pad</h4><p>Elk blad is bovenaan verdeeld in verticale stroken, genummerd van 0 tot 9. Zo’n strook heet een pad.</p></div><div class="key"><div class="symbol">Blad</div><h4>Bladnummer</h4><p>Staat onderaan rechts. Op jullie EPLAN-bladen is dat bijvoorbeeld <b>PR21</b>; de verwijzing wordt dan <b>/PR21.3</b>.</p></div><div class="key"><div class="symbol">K1</div><h4>Spoel = basis</h4><p>De spoel is het basiselement. Alle contacten van dat relais krijgen exact dezelfde naam: <b>K1</b>.</p></div><div class="key"><div class="symbol">⊣⊢</div><h4>Contactspiegel</h4><p>Onder de spoel: een lijstje van alle contacten van dat relais, met hun klemnummers en <b>waar</b> ze staan.</p></div><div class="key"><div class="symbol">/1.2</div><h4>Bij elk contact</h4><p>Naast elk contact staat waar de spoel zit. Zo spring je van contact naar spoel.</p></div><div class="key"><div class="symbol">▶</div><h4>Onderbrekingspunt</h4><p>Loopt een geleider (L1, +24V…) door naar een ander blad, dan staat er een pijl met de verwijzing naar dat blad.</p></div></div></section>
<section class="panel"><h3 class="kn-subtitle">Probeer het: spring door het plan</h3><p class="text">Dit plan heeft twee bladen. Blad 1 is de stuurkring met de spoel K1. Blad 2 is de lampkring met de contacten van K1. Klik op een <span class="kv-green">groene verwijzing</span>: het plan springt naar het juiste blad en kleurt het pad oranje.</p><div class="kv-tool" data-kv-tool></div></section>
<section class="panel"><h3 class="kn-subtitle">Zo lees je een kruisverwijzing</h3><div class="timeline bl-steps">
<article><b>1</b><strong>Zoek het relais</strong><p>Je ziet een contact <b>K1</b> bij een lamp. Lees de verwijzing ernaast, bijvoorbeeld <b>/1.2</b>.</p></article>
<article><b>2</b><strong>Ga naar het blad</strong><p>Het cijfer voor het punt is het blad: blad 1. Kijk onderaan rechts op elk blad.</p></article>
<article><b>3</b><strong>Ga naar het pad</strong><p>Het cijfer na het punt is het pad: pad 2. Kijk bovenaan in de strook met 0 tot 9 en ga recht naar beneden.</p></article>
<article><b>4</b><strong>Lees de contactspiegel</strong><p>Onder de spoel zie je alle contacten van K1. Zo weet je wat er overal verandert als K1 aantrekt.</p></article></div>
${note('Handig bij storingzoeken','Lamp E2 brandt niet? Zoek E2 → contact K1 31–32 → verwijzing /1.2 → spoel K1 op blad 1 → volg de stuurkring. Zonder kruisverwijzing zoek je in een groot plan blad per blad.')}</section>
<section class="panel"><h3 class="kn-subtitle">Zo maak je een kruisverwijzing</h3><div class="timeline bl-steps">
<article><b>1</b><strong>Teken de spoel en geef ze een naam</strong><p>Bijvoorbeeld <b>-K1</b>. De spoel staat in de stuurkring.</p></article>
<article><b>2</b><strong>Teken de contacten met dezelfde naam</strong><p>Elk contact krijgt exact dezelfde naam (<b>-K1</b>) en de juiste klemnummers: 13–14 en 23–24 zijn maakcontacten, 31–32 is een verbreekcontact.</p></article>
<article><b>3</b><strong>Zet de contactspiegel onder de spoel</strong><p>Per contact: de klemnummers, het symbool (maak of verbreek) en waar het staat (<b>/blad.pad</b>). In EPLAN verschijnt die spiegel automatisch; op papier schrijf je hem zelf.</p></article>
<article><b>4</b><strong>Noteer bij elk contact waar de spoel staat</strong><p>Onder de naam van het contact: <b>/1.2</b>.</p></article>
<article><b>5</b><strong>Geef doorlopende geleiders een onderbrekingspunt</strong><p>L1, L2, +24V… die naar een ander blad gaan, krijgen een pijl met dezelfde naam. EPLAN vult de verwijzing in.</p></article>
<article><b>6</b><strong>Controleer</strong><p>Staat elk gebruikt contact in de contactspiegel? Gebruik je niet meer contacten dan het relais heeft? Is de naam overal exact gelijk (K1 is niet K11)?</p></article></div>
${note('Kijk kritisch naar het originele blad PR21','Onder K1 op blad PR21 staat een contactspiegel met verwijzingen naar PR24.3 en PR24bis.3. In dit oefenproject hebben verschillende bladen een relais met de naam K1. EPLAN koppelt spoel en contacten via de naam en ziet ze daardoor als één relais. Geef elk relais in een project dus een unieke naam.',true)}<div class="src-links"><a href="#" data-sheet="stop">Origineel EPLAN-blad PR21 bekijken ↗</a></div></section>
<section class="panel"><h3 class="kn-subtitle">Test jezelf</h3>${miniQuiz('kv')}</section>`+finish();

/* ================= inhoud per onderdeel ================= */
const legend='<div class="badge-row"><span>1 · Kies de actie</span><span>2 · Bekijk de contacten</span><span>3 · Beantwoord de vraag</span><span>4 · Volgende stap</span></div>';

const pages=[
()=>intro(0,'Wat gebeurt er als iemand op START drukt?','Je leest industriële plannen en voorspelt telkens wat er in welke volgorde verandert — eerst bij START, daarna bij STOP.')+
`<section class="panel hero-panel"><div class="chapter-line"><span>MODULE 08 / PLANLEZEN</span><span class="label">STAP VOOR STAP</span></div><h2>Lees het plan.<br><span>Voorspel de machine.</span></h2><p class="lead">Een plan lezen is meer dan symbolen herkennen. Je moet ook weten wat er gebeurt zodra iemand op een knop drukt.</p><div class="hero-tag">Drie EPLAN-plannen · vijf stappenspellen</div></section>
<section class="panel"><h3 class="kn-subtitle">Wat je in deze module leert</h3><div class="goals"><div class="goal"><b>01</b><span>De weg volgen van +24 V door de contacten naar de spoel en terug naar 0 V.</span></div><div class="goal"><b>02</b><span>Zien welke contacten samen horen bij een relais of tijdrelais.</span></div><div class="goal"><b>03</b><span>Stap voor stap voorspellen wat START en STOP doen op het plan.</span></div><div class="goal"><b>04</b><span>On-delay en off-delay herkennen en verklaren.</span></div><div class="goal"><b>05</b><span>Een bedradingslijst opstellen en draad per draad afvinken.</span></div><div class="goal"><b>06</b><span>Kruisverwijzingen lezen en zelf maken.</span></div></div>${note('Zo werkt elk stappenspel','Bedien de knoppen zelf en volg de contacten op het plan. Bij de tijdrelais zie je ook de echte wachttijden. Beantwoord daarna de vragen onder het plan.')}${legend}</section>
<section class="panel"><h3 class="kn-subtitle">Zo lees je een plan in zes stappen</h3><div class="key-grid"><div class="key"><div class="symbol">1</div><h4>Zoek de voeding</h4><p>Bovenaan staat +24 V (of L1). Volg ook de retourgeleider naar 0 V of de andere voedingsgeleider: die loopt op EPLAN niet noodzakelijk onderaan. Alles wat ertussen ligt, is de kring.</p></div><div class="key"><div class="symbol">2</div><h4>Volg de stuurkring</h4><p>Ga van de voeding naar de eerste bediening en verder naar de spoel. Noteer elk contact dat je tegenkomt.</p></div><div class="key"><div class="symbol">3</div><h4>Kijk serie of parallel</h4><p>Serie betekent “moet allebei gesloten zijn”. Parallel betekent “een van beide volstaat”.</p></div><div class="key"><div class="symbol">4</div><h4>Zoek de spoel of het tijdrelais</h4><p>De spoel is de bestemming van de stuurkring. Een tijdsaanduiding bij de spoel kan wijzen op een tijdrelais; controleer het symbool en de contacten.</p></div><div class="key"><div class="symbol">5</div><h4>Volg de contacten van dat relais</h4><p>Gewone contacten met dezelfde relaisnaam veranderen samen; tijdcontacten kunnen vertraagd reageren. Kijk daarna welke lamp, motor of klep eraan hangt.</p></div><div class="key"><div class="symbol">6</div><h4>Herhaal bij STOP</h4><p>Draai de redenering om: welk contact opent, welke spoel valt af en wat blijft eventueel nog even werken?</p></div></div>
${note('De plannen komen uit jouw eigen praktijkbundels','Voorrang stop en de quizschakeling komen uit “Praktijk eerste start stop schakelingen + Quiz”. De on-delay en off-delay gebruiken de verbeterde EPLAN-oefening 4; de oorspronkelijke bundel blijft ook beschikbaar. De originele bladen blijven altijd beschikbaar in onderdeel 08.',false)}</section>`+finish(),

()=>intro(1,'Het plan in rust','Voor er iemand op een knop drukt, staat alles in een vaste toestand. Die rusttoestand moet je kunnen benoemen.')+
`<section class="panel"><h3 class="kn-subtitle">Voorrang stop · de kring in rust</h3><div class="plan-frame"><div class="plan-frame-head"><span>PR21 · STUUR- EN LAMPKRING</span><b>S0 gesloten · S1 open · K1 af · E1 uit</b></div>${drawA({s0p:false,s1p:false,k1:false})}<p class="plan-caption">S0 (NC) is gesloten, S1 (NO) is open. De spoel K1 krijgt geen stroom en dus blijven beide K1-contacten open. Lamp E1 is uit.</p></div>
<div class="key-grid"><div class="key"><div class="symbol">S0</div><h4>STOP · NC 11–12</h4><p>Een verbreekcontact: in rust gesloten. Door erop te drukken, open je de kring.</p></div><div class="key"><div class="symbol">S1</div><h4>START · NO 13–14</h4><p>Een maakcontact: in rust open. Door erop te drukken, sluit je de kring.</p></div><div class="key"><div class="symbol">K1</div><h4>Twee contacten, een spoel</h4><p>13–14 houdt de kring vast, 23–24 schakelt de lamp. Beide sluiten zodra de spoel bekrachtigd is.</p></div></div>
${srcCard('stop','Origineel EPLAN-blad · voorrang stop','Zo staat de schakeling in jouw bundel: stuurkring 24 V en vermogenkring 230 V, met S0, S1, K1 en E1. Klik op het blad om het volledig te bekijken.')}
${note('Waarom hangt de lamp aan een aparte kring?','De stuurkring werkt met 24 V en kleine stromen: die gaan door S0, S1 en de spoel. De lampenkring heeft zijn eigen beveiliging F2 en wordt geschakeld door een contact van K1. Zo zijn de twee kringen overzichtelijk gescheiden; veilig werken vereist altijd de juiste maatregelen.')}</section>`+finish(),

()=>intro(2,'START: stap voor stap','Je geeft een puls op START. Op het plan zie je welke contacten sluiten, welke spoel aantrekt en wanneer de lamp brandt.')+
`<section class="panel"><h3 class="kn-subtitle">Doe mee op het plan</h3><p class="text">Hieronder staat een uitsnede van het originele blad met een interactieve laag. Druk op START of STOP en kijk hoe de contacten en de lamp onmiddellijk reageren. De drukknop laat automatisch los na een korte puls. Beantwoord daarna de vragen onder het plan.</p><div class="tr" data-trainer="Astart"></div>
${note('Een puls volstaat','START sluit S1 tijdelijk. K1 trekt aan en sluit zijn zelfhoudcontact. Na het automatisch loslaten van START opent S1 weer, maar K1 blijft bekrachtigd.')}</section>`+finish(),

()=>intro(3,'STOP: stap voor stap','Nu draait de schakeling. Je drukt op STOP en volgt wat er gebeurt — en vooral wat er daarna niet gebeurt.')+
`<section class="panel"><h3 class="kn-subtitle">Van draaiend terug naar rust</h3><p class="text">De kring begint met S0 gesloten, K1 bekrachtigd en E1 brandend. Druk op STOP en kijk hoe S0 opent, K1 afvalt en zijn contacten openen. Na de korte puls sluit S0 opnieuw. De knoppen blijven ook daarna bedienbaar.</p><div class="tr" data-trainer="Astop"></div></section>
<section class="panel"><h3 class="kn-subtitle">START en STOP naast elkaar</h3><table class="comparison"><thead><tr><th>Component</th><th>Bij START</th><th>Bij STOP</th></tr></thead><tbody><tr><td>S0 · NC</td><td>blijft gesloten</td><td>opent door indrukken</td></tr><tr><td>S1 · NO</td><td>sluit door indrukken</td><td>blijft open</td></tr><tr><td>K1 13–14</td><td>sluit (zelfhouding)</td><td>opent samen met de spoel</td></tr><tr><td>K1 23–24</td><td>sluit</td><td>opent</td></tr><tr><td>E1</td><td>gaat branden</td><td>dooft onmiddellijk</td></tr></tbody></table>
${note('Stop blijft stop','Ook wanneer je STOP terug loslaat, blijft de schakeling uit: S1 is open en de zelfhouding is verbroken. Dat is precies de bedoeling van een stopcircuit.')}</section>`+finish(),

()=>intro(4,'Quizschakeling: twee relais die elkaar blokkeren','Op blad PR23 staan K1 en K2 naast elkaar. Wie eerst start, houdt de andere tegen. Jij voorspelt wie er wint.')+
`<section class="panel">${srcCard('quiz','Origineel EPLAN-blad · quizschakeling 24 V','S0 is de noodstop, S1 is een verbreekcontact en met S2 of S3 start je K1 of K2. In beide takken staat een verbreekcontact van het andere relais.')}<p class="text">Bedien de knoppen rechtstreeks: S2 en S3 geven een startpuls, S1 een stoppuls. S0 blijft ingedrukt tot je S0 reset gebruikt.</p>
<div class="key-grid"><div class="key"><div class="symbol">S0</div><h4>NOODSTOP · NC 11–12</h4><p>Staat helemaal vooraan. Indrukken onderbreekt alles in een keer.</p></div><div class="key"><div class="symbol">S1</div><h4>STOP · NC 11–12</h4><p>In rust gesloten. Bij indrukken onderbreekt S1 de stuurkring van beide takken.</p></div><div class="key"><div class="symbol">K1/K2</div><h4>Vergrendeling</h4><p>K1 11–12 staat in de tak van K2 en K2 11–12 in de tak van K1. Nooit beide samen.</p></div></div>
<div class="tr" data-trainer="B"></div>
${note('Vergrendeling is geen veiligheid','De verbreekcontacten beletten dat twee verbruikers samen draaien. Dat is een bedrijfszekerheid, geen veiligheidsfunctie. Een noodstopfunctie moet afzonderlijk ontworpen en beoordeeld worden; dit oefenplan alleen toont geen volledige veiligheidsfunctie.','warning')}
${note('Ook als 220 V-contactor','Blad PR24 toont dezelfde logica met contactoren op 220 V in plaats van relais op 24 V. De stuurkring verandert, de vergrendeling blijft identiek.')}</section>`+finish(),

()=>intro(5,'On-delay: wachten met een tijdrelais','Volg K1 op het verbeterde EPLAN-blad: zijn contact 67–68 sluit na 2 seconden.')+
`<section class="panel"><p class="text">De interactieve uitsnede hieronder komt uit de verbeterde oefening 4 die ook in module 06 gebruikt wordt. De benaming van het zelfhoudcontact is daar gecorrigeerd naar K1. Het oorspronkelijke oudere blad uit de bundel heeft andere tijden en benamingen; het is niet hetzelfde plan. Bedien S2 en S1 rechtstreeks: de timer loopt in echte seconden. S0 blijft open tot je hem reset.</p><div class="src-links"><a href="assets/tijdrelais/eplan-oefening-4-verbeterd.pdf" target="_blank">Verbeterde EPLAN-oefening openen ↗</a></div><div class="key-grid"><div class="key"><div class="symbol">K1</div><h4>On-delay · 2 s</h4><p>K1 trekt direct aan. Contact 67–68 sluit pas na 2 seconden.</p></div><div class="key"><div class="symbol">K2</div><h4>K2 volgt</h4><p>Na 2 seconden trekt K2 aan; WIT en MACHINE DRAAIT branden.</p></div><div class="key"><div class="symbol">K3</div><h4>Via K2 57–58</h4><p>K2 57–58 sluit direct bij bekrachtiging van K2. Daardoor trekt K3 aan en brandt ORANJE.</p></div></div><h3 class="werking-heading">Werking na bediening START knop!!!</h3><div class="tr" data-trainer="C"></div></section>`+finish(),

()=>intro(6,'Off-delay: nog even blijven werken','Volg op hetzelfde verbeterde EPLAN-blad hoe K2 contact 57–58 nog 10 seconden gesloten houdt.')+
`<section class="panel"><p class="text">We vertrekken van de draaiende schakeling. Bij STOP S1 vallen K1 en K2 af. K3 blijft via het vertraagd openende K2-contact nog even aan, zolang S0 gesloten blijft en de voeding aanwezig is. Bedien de knoppen rechtstreeks; de vertraging van 10 seconden loopt in werkelijke tijd. S0 blijft open tot je hem reset.</p><h3 class="werking-heading">Werking na bediening STOP knop</h3><div class="tr" data-trainer="D"></div><div class="key-grid"><div class="key"><div class="symbol">0 s</div><h4>S1 opent</h4><p>GROEN, WIT en MACHINE DRAAIT doven. ORANJE blijft branden via K3.</p></div><div class="key"><div class="symbol">10 s</div><h4>K2 57–58 opent</h4><p>K3 valt af en ORANJE dooft.</p></div><div class="key"><div class="symbol">S0</div><h4>Voeding onderbroken</h4><p>Bij een geopende S0 of verlies van voeding valt K3 onmiddellijk af, ook tijdens de vertraging. Als S0 daarna wordt gereset terwijl K2 57–58 nog gesloten is, kan K3 op dit oefenplan opnieuw aantrekken. Dit is geen veiligheidsontwerp.</p></div></div></section>`+finish(),

()=>intro(7,'Zelf plannen lezen','Zet de gebeurtenissen in de juiste volgorde en bekijk daarna alle originele bladen uit de bundels.')+
`<section class="panel"><h3 class="kn-subtitle">Volgorde-oefening</h3><p class="text">Klik de gebeurtenissen aan in de volgorde waarin ze op het plan gebeuren. Het originele schema staat naast elke oefening; klik erop om het groter te bekijken.</p><div class="order-box" data-order="start"></div><div class="order-box" data-order="stop" style="margin-top:14px"></div></section>
<section class="panel"><h3 class="kn-subtitle">Klemnummers die je terugvindt</h3><table class="klem-table"><thead><tr><th>Klemmen</th><th>Wat het is</th><th>Waar je het ziet</th></tr></thead><tbody><tr><td><b>11–12</b></td><td>verbreekcontact (NC): gesloten in rust</td><td>S0, K1 11–12, K2 11–12</td></tr><tr><td><b>13–14 · 23–24</b></td><td>maakcontact (NO): open in rust</td><td>S1, S2, K1 13–14, K1 23–24</td></tr><tr><td><b>67–68</b></td><td>vertraagd sluitend contact van een on-delay</td><td>K1 67–68</td></tr><tr><td><b>57–58</b></td><td>maakcontact dat hier vertraagd opent bij off-delay</td><td>K2 57–58</td></tr><tr><td><b>A1–A2</b></td><td>de spoel van een relais of tijdrelais</td><td>K1, K2, K3</td></tr></tbody></table>
${note('Onthoud de eerste twee cijfers','11–12 is altijd een verbreekcontact, 13–14 en 23–24 zijn maakcontacten. Controleer bij tijdcontacten ook het symbool en de werking; leid de tijdsfunctie niet alleen uit de nummers af.')}</section>
<section class="panel"><h3 class="kn-subtitle">Alle originele bladen</h3><p class="text">Klik op een blad om het groot te bekijken. De eerste vier komen uit de start-stopbundel, de andere acht uit de on/off-bundel.</p><div class="gallery">`+Object.keys(SHEETS).map(k=>'<button type="button" data-sheet="'+k+'"><img loading="lazy" src="assets/industrieel-plan/'+SHEETS[k][0]+'" alt="'+SHEETS[k][1]+'"><span>'+SHEETS[k][1]+'</span></button>').join('')+`</div><div class="src-links" style="margin-top:12px"><a href="assets/industrieel-plan/start-stop-quiz-bundel.pdf" download>Start-stop + quiz · pdf ↓</a><a href="assets/industrieel-plan/on-off-bundel.pdf" download>On/off · pdf ↓</a></div></section>`+finish(),

pageBedrading,
pageKruis,
()=>intro(10,'Kennischeck en samenvatting','Test of je de vier schakelingen echt begrijpt. Je krijgt onmiddellijk uitleg bij elk antwoord.')+
`<section class="panel"><h3 class="kn-subtitle">Kennischeck</h3><div class="quiz-list" id="quizList"></div><div class="quiz-score" id="quizScore"><b>0 / 8</b> juist beantwoord</div></section>
<section class="panel"><h3 class="kn-subtitle">De vier schakelingen in een oogopslag</h3><table class="comparison"><thead><tr><th>Schakeling</th><th>Wat gebeurt er bij START?</th><th>Wat gebeurt er bij STOP?</th></tr></thead><tbody><tr><td>Voorrang stop</td><td>S1 sluit, K1 trekt aan, K1 13–14 houdt vast, E1 brandt</td><td>S0 opent voor de vertakking: K1 valt af, E1 dooft</td></tr><tr><td>Quizschakeling</td><td>S2 of S3 start K1 of K2; de andere is geblokkeerd</td><td>S1 of noodstop S0 onderbreekt de stuurkring</td></tr><tr><td>On-delay</td><td>K1 direct; K2 en K3 na 2 s</td><td>Bij S1 vallen K1 en K2 af; K3 blijft nog 10 s aan</td></tr><tr><td>Off-delay</td><td>K2 57–58 sluit direct bij bekrachtiging van K2</td><td>K3 en ORANJE blijven na S1 nog 10 s aan, mits voeding en S0 gesloten</td></tr></tbody></table>
${note('Klaar om te oefenen','Je kan deze stappenspellen altijd opnieuw doorlopen: de plannen blijven in onderdeel 08 staan. Wil je de basis opnieuw bekijken? Ga terug naar de start-stopmodule.')}
<div class="badge-row"><span>✓ Je kan een stuurkring volgen</span><span>✓ Je herkent zelfhouding</span><span>✓ Je ziet vergrendeling</span><span>✓ Je herkent on- en off-delay</span></div></section>`+finish()
];

/* ================= weergave ================= */
const liveTrainers=[];
function mountTrainers(){
  liveTrainers.length=0;
  $$('[data-trainer]').forEach(el=>{
    const cfg=TRAINERS[el.dataset.trainer];
    if(cfg)liveTrainers.push(new Trainer(el,cfg));
  });
  $$('[data-order]').forEach(el=>{
    const d=ORDER[el.dataset.order];if(d)new OrderGame(el,d);
  });
  initQuiz();
  mountExtra();
}
function notify(msg){
  let el=$('#lessonNotify');
  if(!el){
    el=document.createElement('div');
    el.id='lessonNotify';
    el.className='lesson-notify';
    const wrap=$('.lesson-wrap');
    (wrap||document.body).appendChild(el);
  }
  el.textContent=msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t=setTimeout(()=>el.classList.remove('show'),4000);
}
function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify(progress));
    let main=JSON.parse(localStorage.getItem(MAIN)||'{}');
    main.done=main.done||{};
    main.done.M08=chapters.every((_,i)=>!!progress[i]);
    localStorage.setItem(MAIN,JSON.stringify(main));
    return true;
  }catch(e){notify('Je voortgang kon niet bewaard worden. Controleer je browserinstellingen.');return false}
}
function render(){
  liveTrainers.forEach(t=>t.stopDemo());
  const count=chapters.filter((_,i)=>!!progress[i]).length,pct=Math.round(count/chapters.length*100);
  document.title=chapters[selected]+' · Industrieel plan lezen | TSmartLabs';
  $('#sideCount').textContent=count+' / '+chapters.length;
  $('#rightCount').textContent=pct+'%';
  $('#sideBar').style.width=pct+'%';
  $('#rightBar').style.width=pct+'%';
  $('#lessonNav').innerHTML=chapters.map((c,i)=>'<button type="button" class="'+(selected===i?'active':'')+'" data-chapter="'+i+'" '+(selected===i?'aria-current="step"':'')+'><span class="number">'+String(i+1).padStart(2,'0')+'</span><span>'+c+'</span><span class="navcheck">'+(progress[i]?'✓':'')+'</span></button>').join('');
  $('#lessonContent').innerHTML=pages[selected]();
  const fc=$('#finishChapter');
  if(fc)fc.onchange=e=>{const old=progress[selected];progress[selected]=e.target.checked;if(!save())progress[selected]=old;render()};
  $('#prev').disabled=selected===0;
  $('#next').textContent=selected===chapters.length-1?'Terug naar dashboard →':'Volgend onderdeel →';
  mountTrainers();
  window.scrollTo({top:0,behavior:'smooth'});
}
function go(i){
  liveTrainers.forEach(t=>t.stopDemo());
  selected=Math.max(0,Math.min(chapters.length-1,i));
  render();
  $('#sidebar').classList.remove('open');
}
$('#lessonNav').onclick=e=>{const b=e.target.closest('[data-chapter]');if(b)go(+b.dataset.chapter)};
$('#lessonContent').addEventListener('click',e=>{
  const s=e.target.closest('[data-sheet]');
  if(s){e.preventDefault();openSheet(s.dataset.sheet);return}
  const g=e.target.closest('[data-go]');
  if(g){go(+g.dataset.go);return}
});
$('#prev').onclick=()=>go(selected-1);
$('#next').onclick=()=>{if(selected===chapters.length-1)location.href='index.html';else go(selected+1)};
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
document.addEventListener('click',e=>{if(innerWidth<=800&&!e.target.closest('#sidebar')&&!e.target.closest('#menuBtn'))$('#sidebar').classList.remove('open')});
render();
