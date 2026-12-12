// My Perfect Treehouse · forest.js
// ======================================================= Wilder Wald (Abenteuer)
const forest={ents:[],picks:[],paid:0,atk:0,meatT:45,spawnT:2,dw:null,dwEl:null,openT:0,tollT:0,trollT:0};
P.hp=100;P.boostT=0;P.invT=0;P.thrust=0;
function buildGate(){const g=sceneGroup();for(const x of [-3,3])mesh(cyl(.25,.3,4.2,10),mat.stem,x,2.1,-29.5,g);mesh(bx(7,.45,.45),mat.stem,0,4.2,-29.5,g);
 mesh(new T.PlaneGeometry(3.2,.6),new T.MeshStandardMaterial({map:signTex('WILDER WALD',30)}),0,3.6,-29.2,g).castShadow=false;
 for(const s of [-1,1])for(let i=0;i<5;i++){mesh(cyl(.08,.09,1.2,6),mat.wood,s*(4+i*1.6),.6,-29.5,g);mesh(bx(1.6,.08,.08),mat.light,s*(4.8+i*1.6),.9,-29.5,g);}
 const d=person(0x8a2a2a,0xf1c27d,0xb5b5b5,{scale:.62});mesh(G.cone(.17,.45,8),MC(0xc0392b),0,1.9,0,d.userData.b);mesh(G.sph(.16,10,8),mat.white,0,1.32,.14,d.userData.b);
 d.position.set(23.8,0,-45.3);forest.dw={mesh:d,pos:V(23.8,0,-45.3),say:null,t:6};forest.dwEl=mkEl('🍄×3 → 💰','bub');
 const tr=person(0x5a4a2a,0x7d9a5c,0x2a2a1a,{scale:2.1});const club=mesh(cyl(.07,.13,.9,8),mat.stem,0,-.55,.12,tr.userData.aR);club.rotation.x=Math.PI/2.4;
 forest.troll={k:'troll',mesh:tr,pos:V(2.4,0,-57.3),home:V(2.4,0,-57.3),hp:10,cd:0,flash:0,say:null,ph:0,dead:false};forest.ents.push(forest.troll);pop(g);}
function beastMesh(k){const g=new T.Group();const C={deer:0x9a6b3e,boar:0x4a3526,wolf:0x8a8d92}[k],LC={deer:0x6e4a2a,boar:0x2e2218,wolf:0x6a6d72}[k];const leg=(x,z,h)=>mesh(cyl(.05,.05,h,6),MC(LC),x,h/2,z,g);
 if(k==='deer'){mesh(bx(.4,.45,1.0),MC(C),0,.95,0,g);const n=mesh(bx(.18,.5,.2),MC(C),0,1.3,.45,g);n.rotation.x=-.4;mesh(bx(.22,.22,.38),MC(C),0,1.55,.62,g);if(Math.random()<.5)for(const x of [-.1,.1]){const a=mesh(cyl(.02,.03,.45,5),MC(0xd9c79a),x,1.85,.52,g);a.rotation.z=x*4;}mesh(G.sph(.07,6,4),mat.white,0,1.02,-.52,g);for(const [x,z] of [[-.14,-.35],[.14,-.35],[-.14,.35],[.14,.35]])leg(x,z,.75);}
 else if(k==='boar'){mesh(bx(.55,.5,1.0),MC(C),0,.6,0,g);mesh(bx(.38,.36,.42),MC(C),0,.6,.66,g);mesh(cyl(.1,.1,.12,8),MC(0x6b4a3a),0,.55,.92,g).rotation.x=Math.PI/2;for(const x of [-.12,.12]){const t=mesh(G.cone(.03,.16,5),mat.white,x,.48,.9,g);t.rotation.x=-.8;}for(const [x,z] of [[-.18,-.32],[.18,-.32],[-.18,.32],[.18,.32]])leg(x,z,.38);}
 else{mesh(bx(.34,.38,.95),MC(C),0,.68,0,g);mesh(bx(.28,.28,.34),MC(C),0,.9,.58,g);mesh(bx(.14,.12,.22),MC(0x6a6d72),0,.84,.82,g);for(const x of [-.08,.08])mesh(G.cone(.05,.14,4),MC(C),x,1.1,.55,g);const t=mesh(cyl(.05,.03,.5,6),MC(C),0,.72,-.62,g);t.rotation.x=-.9;for(const [x,z] of [[-.12,-.3],[.12,-.3],[-.12,.3],[.12,.3]])leg(x,z,.5);}
 g.traverse(o=>o.castShadow=true);scene.add(g);return g;}
function fairyMesh(){const g=new T.Group();const c=pick([0xff9fe0,0x9fe8ff,0xfff29f]);g.add(new T.Mesh(G.sph(.1,10,8),M(c,{emissive:c,emissiveIntensity:1.5})));const h=new T.Mesh(G.sph(.32,12,8),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.25,depthWrite:false}));g.add(h);
 for(const s of [-1,1]){const w=new T.Mesh(new T.PlaneGeometry(.28,.18),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}));w.position.x=s*.16;g.add(w);}scene.add(g);return g;}
function chestMesh(){const g=new T.Group();mesh(bx(.8,.5,.55),MC(0x7a4a22),0,.25,0,g);mesh(bx(.82,.18,.57),MC(0x5a3416),0,.59,0,g);mesh(bx(.84,.08,.59),mat.gold,0,.38,0,g);mesh(bx(.12,.16,.05),mat.gold,0,.42,.3,g);mesh(G.sph(.08,8,6),mat.glow,0,.85,0,g);scene.add(g);return g;}
const ENT={deer:{hp:2,sp:1.6,run:5.6,meat:2},boar:{hp:4,sp:1.3,run:6.5,meat:3},wolf:{hp:3,sp:1.6,run:4.15,meat:1},fairy:{hp:1}};
const fOK=(x,z)=>inRect(FR,x,z,-2)&&z<-31&&!(z>-65.2&&z<-58.8)&&!FT.some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+.35)**2)&&!(x>20&&x<30&&z>-55.5&&z<-47);
function fpos(zmin,zmax){for(let i=0;i<80;i++){const x=rnd(FR[0]+3,FR[1]-3),z=rnd(zmin,zmax);if(fOK(x,z)&&hd(V(x,0,z),P.pos)>14)return V(x,0,z);}return null;}
function spawnEnt(k,zmin,zmax){const p=fpos(zmin,zmax);if(!p)return;const m=k==='fairy'?fairyMesh():beastMesh(k);const e={k,mesh:m,pos:p,home:p.clone(),hp:ENT[k].hp,tgt:null,t:0,cd:1,state:'wander',flash:0,ph:Math.random()*6,say:null};m.position.copy(p);forest.ents.push(e);}
function spawnPick(k,pos,val){const m=k==='chest'?chestMesh():itemMesh(k);m.position.set(pos.x,k==='chest'?0:.05,pos.z);if(k==='chest')m.rotation.y=Math.random()*6;if(k!=='chest')scene.add(m);forest.picks.push({k,mesh:m,pos:V(pos.x,0,pos.z),val:val||0});}
function hurt(n){if(P.invT>0||P.lift)return;const m=S.shop.armor2?.45:S.shop.armor?.7:1;const d=Math.round(n*m);P.hp-=d;P.invT=.45;float(P.pos.clone().setY(P.pos.y+2.4),'−'+d+' ❤️','#ff6a5a');sfx('hurt');const h=$('hurt');h.style.opacity=1;clearTimeout(hurt.t);hurt.t=setTimeout(()=>h.style.opacity=0,250);if(P.hp<=0)faint();}
function faint(){const loss=Math.floor(S.money*.1);S.money-=loss;P.items=[];drawItems(P);P.pos.set(0,0,14);P.hp=100;banner('Du bist ohnmächtig geworden!','Ein Förster hat dich ins Hotel gebracht. Verlust: '+fmt(loss)+' €');sfx('fail');}
function equipSpear(){const u=P.mesh.userData;if(P.spear)u.aR.remove(P.spear);P.spear=mesh(cyl(.025,.025,1.8,6),mat.stem,0,-.45,.35,u.aR);P.spear.rotation.x=Math.PI/2;mesh(G.cone(.06,.25,6),S.shop.spear2?MC(0xe8eef4):mat.metal,0,1,0,P.spear);}
function entSay(e,t,bad,dur){if(e.say)e.say.e.remove();e.say={e:mkEl('','say'+(bad?' bad':'')),t:dur||2.5};e.say.e.textContent=t;}
function killEnt(e){scene.remove(e.mesh);e.dead=true;if(e.say){e.say.e.remove();e.say=null;}}
const ftv=V();
function updForest(dt){
 P.invT-=dt;if(P.boostT>0)P.boostT-=dt;
 if(P.pos.z>-29)P.hp=Math.min(100,P.hp+7*dt);
 if(!B('forest'))return;
 if(forest.paid>0)forest.paid-=dt;
 const inF=P.pos.z<-29.5&&P.pos.y<.5;
 // Nachschub
 forest.spawnT-=dt;if(forest.spawnT<=0){forest.spawnT=5;const cnt=k=>forest.ents.filter(e=>e.k===k&&!e.dead).length;
  if(cnt('deer')<5)spawnEnt('deer',-95,-36);if(cnt('boar')<3)spawnEnt('boar',-95,-38);if(cnt('wolf')<4)spawnEnt('wolf',Math.random()<.5?-58:-95,Math.random()<.5?-40:-67);if(cnt('fairy')<3)spawnEnt('fairy',-95,-40);
  const pc=k=>forest.picks.filter(p=>p.k===k).length;
  if(pc('chest')<4){const p=fpos(-95,-38);if(p)spawnPick('chest',p,p.z<-62?300+Math.floor(rnd(0,7))*100:80+Math.floor(rnd(0,9))*25);}
  if(pc('mush')<12){const p=fpos(-95,-34);if(p)spawnPick('mush',p);}
  if(!forest.troll||forest.troll.dead){forest.trollT-=5;if(forest.trollT<=0&&forest.troll&&forest.troll.dead){const tr=forest.troll;tr.dead=false;tr.hp=10;tr.pos.copy(tr.home);scene.add(tr.mesh);}}}
 // Kreaturen
 for(const e of forest.ents){if(e.dead)continue;const d=hd(e.pos,P.pos);e.cd-=dt;e.t-=dt;let dir=null,sp=0;
  if(e.k==='fairy'){e.ph+=dt;const fx=e.pos.x+Math.sin(e.ph*.7)*1.5,fz=e.pos.z+Math.cos(e.ph*.5)*1.5;e.mesh.position.set(fx,1.2+Math.sin(e.ph*2)*.25,fz);e.mesh.children[2].rotation.y=Math.sin(TIME*30)*.8;e.mesh.children[3].rotation.y=-Math.sin(TIME*30)*.8;
   if(inF&&Math.hypot(fx-P.pos.x,fz-P.pos.z)<1.3){const r=Math.random();let txt;if(r<.4){P.hp=100;txt='Feensegen: volle Gesundheit!';}else if(r<.75){P.boostT=45;txt='Feenstaub: Du bist schneller!';}else{const v=100+Math.floor(rnd(0,7))*25;S.money+=v;S.stats.earned+=v;txt='Feengold: +'+v+' €';}float(P.pos.clone().setY(2.6),'✨ '+txt,'#ffd6f5');sfx('fairy');killEnt(e);}continue;}
  if(e.k==='troll'){const peace=forest.paid>0,dh=hd(P.pos,e.home);
   if(!peace&&inF&&dh<7.5&&P.pos.z>-60){dir=ftv.subVectors(P.pos,e.pos);sp=d<1.9?0:2.7;if(d<2.1&&e.cd<=0){e.cd=1.6;hurt(22);entSay(e,pick(SAY.troll),true);const u=e.mesh.userData;u.aR.rotation.x=-2.2;}}
   else{dir=ftv.subVectors(e.home,e.pos);sp=hd(e.pos,e.home)>.3?1.6:0;if(peace&&d<5&&!e.say&&Math.random()<dt*.3)entSay(e,'Hmpf. Gute Reise.');}
   const u=e.mesh.userData;u.aR.rotation.x+=(0-u.aR.rotation.x)*Math.min(1,dt*4);
  }else{
   if(e.k==='deer'){if(d<7&&inF){dir=ftv.subVectors(e.pos,P.pos);sp=ENT.deer.run;}}
   else if(e.k==='wolf'){if(d<10&&inF){if(e.state!=='hunt'){e.state='hunt';if(Math.random()<.6)sfx('growl');}dir=ftv.subVectors(P.pos,e.pos);sp=d<1.15?0:ENT.wolf.run;if(d<1.45&&e.cd<=0){e.cd=1;hurt(8);}}else e.state='wander';}
   else if(e.k==='boar'){if(e.state==='charge'){e.t2-=dt;dir=e.cdir;sp=ENT.boar.run;if(d<1.3&&e.cd<=0){e.cd=2.5;hurt(15);e.state='rest';e.t2=1.6;}if(e.t2<=0){e.state='rest';e.t2=1.6;}}
    else if(e.state==='rest'){e.t2-=dt;if(e.t2<=0)e.state='wander';}
    else if(d<6&&inF&&e.cd<=0){e.state='charge';e.t2=1.3;e.cdir=V().subVectors(P.pos,e.pos).setY(0).normalize();entSay(e,'😤',true,1.2);}}
   if(!dir&&e.state!=='rest'&&e.state!=='charge'){if(!e.tgt||e.t<=0||hd(e.pos,e.tgt)<.5){e.tgt=V(e.home.x+rnd(-10,10),0,e.home.z+rnd(-10,10));e.t=rnd(3,7);}dir=ftv.subVectors(e.tgt,e.pos);sp=ENT[e.k].sp;}}
  if(dir&&sp>0){dir.y=0;const L=dir.length();if(L>.01){const nx=e.pos.x+dir.x/L*sp*dt,nz=e.pos.z+dir.z/L*sp*dt;if(e.k==='troll'?(nz>-59.3&&nz<-50):fOK(nx,nz)){e.pos.x=nx;e.pos.z=nz;}else{e.tgt=null;e.t=0;if(e.state==='charge'){e.state='rest';e.t2=1.2;}}e.mesh.rotation.y=Math.atan2(dir.x,dir.z);}}
  e.mesh.position.set(e.pos.x,e.k==='troll'?0:Math.abs(Math.sin(TIME*10+e.ph))*(sp>2?.12:.03),e.pos.z);
  if(e.flash>0){e.flash-=dt;e.mesh.scale.setScalar((e.k==='troll'?2.1:1)*(1+e.flash*.5));}else e.mesh.scale.setScalar(e.k==='troll'?2.1:1);
  if(e.say){e.say.t-=dt;if(e.say.t<=0){e.say.e.remove();e.say=null;}else place(e.say.e,e.pos,e.k==='troll'?4.2:1.9);}}
 // Angriff mit dem Speer
 if(P.thrust>0){P.thrust-=dt;P.mesh.userData.aR.rotation.x=-1.6;}
 if(S.shop.spear&&inF){forest.atk+=dt;let tg=null,bd=9;for(const e of forest.ents)if(!e.dead&&e.k!=='fairy'){const d=hd(e.pos,P.pos);if(d<(e.k==='troll'?2.7:1.9)&&d<bd){bd=d;tg=e;}}
  if(tg&&forest.atk>.55){forest.atk=0;tg.hp-=S.shop.spear2?2:1;tg.flash=.25;P.thrust=.18;P.yaw=Math.atan2(tg.pos.x-P.pos.x,tg.pos.z-P.pos.z);sfx('hit');
   const pv2=V().subVectors(tg.pos,P.pos).setY(0).normalize().multiplyScalar(tg.k==='troll'?.2:.7);if(tg.k==='troll'||fOK(tg.pos.x+pv2.x,tg.pos.z+pv2.z))tg.pos.add(pv2);
   if(tg.hp<=0){killEnt(tg);S.stats.hunted++;if(tg.k==='troll'){spawnPick('chest',tg.pos,1500);banner('Du hast den Troll besiegt!','Er hinterlässt eine große Schatztruhe. Er kommt aber wieder …');forest.trollT=200;sfx('level');}
    else{for(let i=0;i<ENT[tg.k].meat;i++)spawnPick('meat',V(tg.pos.x+rnd(-.6,.6),0,tg.pos.z+rnd(-.6,.6)));float(tg.pos.clone().setY(1.8),'🏹 erlegt');}}}}
 // Aufsammeln
 let nearChest=false;
 for(const p of forest.picks){if(p.dead)continue;if(hd(p.pos,P.pos)<1.15&&P.pos.y<.5){if(p.k==='chest'){nearChest=true;forest.openT+=dt;ringVal=forest.openT/.8;if(forest.openT>=.8){forest.openT=0;S.money+=p.val;S.stats.earned+=p.val;S.stats.treasures++;float(P.pos.clone().setY(2.6),'💰 Schatz! +'+fmt(p.val)+' €');sfx('chest');scene.remove(p.mesh);p.dead=true;}}
   else if(P.items.length<cap()){P.items.push(p.k);drawItems(P);scene.remove(p.mesh);p.dead=true;sfx('pop');}}}
 if(!nearChest)forest.openT=0;forest.picks=forest.picks.filter(p=>!p.dead);
 for(let i=forest.ents.length-1;i>=0;i--){const e=forest.ents[i];if(e.dead&&e.k!=='troll')forest.ents.splice(i,1);}
 // Zwerg
 const dw=forest.dw;if(dw){dw.mesh.rotation.y=Math.atan2(P.pos.x-dw.pos.x,P.pos.z-dw.pos.z);place(forest.dwEl,dw.pos,1.55);
  if(hd(P.pos,dw.pos)<1.8&&countItem(P,'mush')>=3){for(let i=0;i<3;i++)takeItem(P,'mush');const v=450;S.money+=v;S.stats.earned+=v;float(dw.pos.clone().setY(1.8),'+'+v+' € Zwergengold');sfx('chest');entSay(dw,'Hervorragende Pilze! Hier, dein Gold.',false,3);}
  dw.t-=dt;if(dw.t<=0){dw.t=rnd(14,24);if(hd(P.pos,dw.pos)<15)entSay(dw,pick(SAY.dwarf));}
  if(dw.say){dw.say.t-=dt;if(dw.say.t<=0){dw.say.e.remove();dw.say=null;}else place(dw.say.e,dw.pos,1.9);}}
 // Brückenzoll
 if(forest.paid<=0&&hd(P.pos,V(-3,0,-56.8))<1.4&&S.money>=150){forest.tollT+=dt;ringVal=forest.tollT;if(forest.tollT>=1){forest.tollT=0;S.money-=150;forest.paid=120;float(P.pos.clone().setY(2.4),'Zoll bezahlt: 2 Minuten freie Fahrt');if(forest.troll&&!forest.troll.dead)entSay(forest.troll,'Hmpf. Du darfst rüber.',false,3);sfx('coin');}}else forest.tollT=0;
 // Jäger
 if(S.shop.hunter&&B('kitchen')){forest.meatT-=dt;if(forest.meatT<=0){forest.meatT=45;S.meat++;}}
 updForestCut();}
