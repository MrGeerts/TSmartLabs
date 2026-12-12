/* TSmartLabs: ruimtelijk model rechterhandregel. Three.js lokaal, MIT-licentie. */
'use strict';
window.initEMHand3D=function(){
 const host=document.getElementById('handStage'), slider=document.getElementById('handAngle'), note=document.getElementById('handInfo');
 if(!host||!slider||!note) return ()=>{};
 let renderer;
 try{if(!window.THREE)throw Error('Three.js ontbreekt');renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});}
 catch(e){host.innerHTML='<div class="em-3d-fallback">Het ruimtelijk model kan op dit toestel niet worden weergegeven. Gebruik het vaste voorbeeld hierboven en de rechterhandregel uit de cursus.</div>';document.querySelectorAll('[data-hand-control]').forEach(el=>el.disabled=true);note.textContent='Vingers volgen de stroom; de duim wijst naar de N-zijde.';return ()=>{};}
 const T=THREE, scene=new T.Scene();scene.background=new T.Color('#f5f8f2');
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=T.SRGBColorSpace;host.appendChild(renderer.domElement);
 const camera=new T.PerspectiveCamera(36,1,.1,100);
 scene.add(new T.HemisphereLight(0xffffff,0xa0ab9a,2));
 let light=new T.DirectionalLight(0xffffff,2.2);light.position.set(-4,8,10);scene.add(light);
 light=new T.DirectionalLight(0xffd1ab,.8);light.position.set(4,2,-8);scene.add(light);
 const copper=new T.MeshStandardMaterial({color:0xb76938,metalness:.77,roughness:.28});
 const skin=new T.MeshStandardMaterial({color:0xdca789,roughness:.85,metalness:0});
 const nail=new T.MeshStandardMaterial({color:0xeec4b3,roughness:.68});
 const gold=new T.MeshStandardMaterial({color:0xe87319,roughness:.43,emissive:0x6b2900,emissiveIntensity:.15,depthTest:false});
 const red=new T.MeshStandardMaterial({color:0xb52e2e,roughness:.5});
 function line(points,rad,mat,segments){let curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));let mesh=new T.Mesh(new T.TubeGeometry(curve,segments||Math.max(24,points.length*4),rad,10,false),mat);return mesh;}
 function oval(x,y,z,sx,sy,sz,mat,par){const m=new T.Mesh(new T.SphereGeometry(1,32,22),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);par.add(m);return m;}
 // Dicht gewikkelde, doorlopende geïsoleerde koperdraad zonder kern.
 // De windingen liggen dicht bij elkaar zoals bij een spoel, niet zoals bij een veer.
 const coilGroup=new T.Group();scene.add(coilGroup);let helix=[],n=42.5,steps=4250;
 // De eerste winding begint vooraan, de laatste eindigt een halve slag verder achteraan.
 for(let i=0;i<=steps;i++){let t=Math.PI/2-i/steps*2*Math.PI*n;helix.push(new T.Vector3(-2.36+4.72*i/steps,.75*Math.cos(t),.75*Math.sin(t)));}
 const helixCurve=new T.CatmullRomCurve3(helix,false,'centripetal');
 const coilMesh=new T.Mesh(new T.TubeGeometry(helixCurve,4250,.052,10,false),copper);coilGroup.add(coilMesh);
 // Links vooraan en rechts achteraan: telkens een rechte koperen aansluitdraad naar beneden.
 coilGroup.add(line([[-2.36,0,.75],[-2.36,-1.70,.75]],.052,copper,30));
 coilGroup.add(line([[2.36,0,-.75],[2.36,-1.70,-.75]],.052,copper,30));
 // De hand is een nieuw ruimtelijk model, gebaseerd op de foto, geen fototextuur.
 const spin=new T.Group(), flip=new T.Group();scene.add(spin);spin.add(flip);
 // De onderarm is weggelaten, zodat alleen de hand en duim zichtbaar blijven.
 oval(-.38,1.02,.02,1.02,.24,.43,skin,flip); // handrug
 // Rechtervingers: elk volgt de plaatselijke stroomzin (van boven over de voorkant naar beneden).
 const sizes=[.175,.195,.19,.16], ends=[2.01,2.3,2.26,2.03];
 for(let i=0;i<4;i++){
  const x=-.88+i*.43, points=[];let end=ends[i];
  for(let j=0;j<=14;j++){const t=j/14*end;points.push([x,.89*Math.cos(t),.89*Math.sin(t)]);}
  let finger=line(points,sizes[i],skin,60);flip.add(finger);
  let t=end,p=points[points.length-1];oval(p[0],p[1],p[2],sizes[i],sizes[i],sizes[i],skin,flip);
  // Een ingetogen nagelvlak helpt de afzonderlijke vingers herkennen.
  let nailMesh=new T.Mesh(new T.SphereGeometry(1,20,12),nail);nailMesh.position.set(x,p[1]+.045,p[2]+.12);nailMesh.scale.set(sizes[i]*.65,.07,.035);nailMesh.rotation.x=-t;flip.add(nailMesh);
 }
 // Duim volgt de spoelas naar de noordzijde, zoals in het vaste voorbeeld.
 flip.add(line([[-.18,1.00,-.22],[.12,1.00,-.32],[.5,1.00,-.38],[.95,1.00,-.40],[1.35,1.00,-.40]],.175,skin,60));
 oval(1.35,1.00,-.40,.18,.17,.17,skin,flip);
 // Rood = duim naar N, boven de hand en duidelijk los van de koperdraad.
 const thumbArrow=new T.Group();let stem=new T.Mesh(new T.CylinderGeometry(.05,.05,1.15,16),red);stem.rotation.z=-Math.PI/2;stem.position.set(.61,1.34,-.40);thumbArrow.add(stem);let tip=new T.Mesh(new T.ConeGeometry(.15,.32,20),red);tip.rotation.z=-Math.PI/2;tip.position.set(1.35,1.34,-.40);thumbArrow.add(tip);flip.add(thumbArrow);
 // Oranje = stroom in een winding. Bij omkeren keert de pijl mee om.
 let flow=null;
 function updateFlow(reverse){if(flow){scene.remove(flow);flow.traverse(o=>{if(o.geometry)o.geometry.dispose()})}flow=new T.Group();const points=[],r=1.08,x=2.43,sign=reverse?-1:1,start=-.56,end=1.7;
  for(let i=0;i<=45;i++){let a=(start+(end-start)*i/45)*sign;points.push([x,r*Math.cos(a),r*Math.sin(a)]);}const trace=line(points,.065,gold,100);trace.renderOrder=20;flow.add(trace);
  let a=end*sign, tangent=new T.Vector3(0,-Math.sin(a)*sign,Math.cos(a)*sign).normalize();let cone=new T.Mesh(new T.ConeGeometry(.15,.37,24),gold);cone.position.set(x,r*Math.cos(a),r*Math.sin(a));cone.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tangent);cone.renderOrder=21;flow.add(cone);scene.add(flow);
 }
 function label(text,color){let c=document.createElement('canvas');c.width=128;c.height=128;let x=c.getContext('2d');x.fillStyle=color;x.beginPath();x.arc(64,64,48,0,Math.PI*2);x.fill();x.fillStyle='white';x.font='bold 66px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(text,64,68);let m=new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false});let sprite=new T.Sprite(m);sprite.scale.set(.55,.55,1);return sprite;}
 const poleLeft=label('Z','#4977a4'),poleRight=label('N','#b84536');poleLeft.position.set(-3.25,0,0);poleRight.position.set(3.25,0,0);scene.add(poleLeft,poleRight);
 let az=-.55,el=.25,dist=9.2,phi=0,reverse=false,playing=false,raf=0,last=null,drag=false,px=0,py=0,disposed=false;
 function setCamera(){camera.position.set(dist*Math.sin(az)*Math.cos(el),dist*Math.sin(el),dist*Math.cos(az)*Math.cos(el));camera.lookAt(0,-.22,0)}
 function render(){if(disposed)return;setCamera();renderer.render(scene,camera)}
 function resize(){if(disposed||!host.clientWidth)return;let w=host.clientWidth,h=Math.max(250,Math.min(470,w*.58));renderer.setSize(w,h,false);renderer.domElement.style.width=w+'px';renderer.domElement.style.height=h+'px';camera.aspect=w/h;dist=Math.max(9.2,12.5/camera.aspect);camera.updateProjectionMatrix();render()}
 const ro=new ResizeObserver(resize);ro.observe(host);
 function update(){spin.rotation.x=phi;flip.rotation.y=reverse?Math.PI:0;slider.value=String(Math.round((phi*180/Math.PI%360+360)%360));document.getElementById('handAngleLabel').textContent=slider.value+'°';poleLeft.visible=!reverse;poleRight.visible=!reverse;
  document.getElementById('handInfo').textContent=reverse?'Stroomzin omgekeerd: de vingers volgen de oranje pijl; de duim wijst naar N.':'Vingers volgen de oranje stroompijl; de duim wijst naar N.';
  document.getElementById('poleReadout').textContent='N = duimzijde · Z = andere zijde';render();}
 // Poolmarkeringen wisselen van plaats, zonder het model te spiegelen.
 const poleLeftN=label('N','#b84536'),poleRightZ=label('Z','#4977a4');poleLeftN.position.copy(poleLeft.position);poleRightZ.position.copy(poleRight.position);scene.add(poleLeftN,poleRightZ);
 function refresh(){poleLeftN.visible=reverse;poleRightZ.visible=reverse;update()}
 function tick(t){if(disposed||!host.isConnected||!playing)return;if(last!==null)phi+=(reverse?-1:1)*Math.min((t-last)/1000,.05)*.8;last=t;refresh();raf=requestAnimationFrame(tick)}
 document.getElementById('handAnimate').onclick=()=>{playing=!playing;last=null;document.getElementById('handAnimate').textContent=playing?'Pauzeer de hand':'Laat de hand de stroomzin volgen';document.getElementById('handAnimate').setAttribute('aria-pressed',String(playing));if(playing)raf=requestAnimationFrame(tick);else cancelAnimationFrame(raf)};
 document.getElementById('handReverse').onclick=()=>{reverse=!reverse;updateFlow(reverse);refresh()};
 document.getElementById('handReset').onclick=()=>{az=-.55;el=.25;phi=0;refresh()};
 slider.oninput=e=>{phi=Number(e.target.value)*Math.PI/180;refresh()};
 const canvas=renderer.domElement;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Draaibaar 3D-model van een rechterhand om een luchtspoel. Oranje pijl is stroomzin; rode pijl en duim wijzen naar de noordzijde. Sleep om het kijkpunt te veranderen.');
 canvas.addEventListener('pointerdown',e=>{drag=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drag)return;az-=(e.clientX-px)*.012;el=Math.max(-1.15,Math.min(1.15,el+(e.clientY-py)*.012));px=e.clientX;py=e.clientY;render()});canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('pointercancel',()=>drag=false);
 updateFlow(false);refresh();resize();
 return ()=>{disposed=true;playing=false;cancelAnimationFrame(raf);ro.disconnect();scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material.map)o.material.map.dispose()});[copper,skin,nail,gold,red].forEach(m=>m.dispose());renderer.dispose()};
};
