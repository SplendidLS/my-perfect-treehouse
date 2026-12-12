// My Perfect Treehouse · forest.js
// ======================================================= Wilder Wald (Abenteuer)
const forest={ents:[],picks:[],paid:0,atk:0,meatT:45,spawnT:2,dw:null,dwEl:null,openT:0,tollT:0,troll:null,boss:null,guard:null,camp:[],timers:{},runeSeq:[],runeT:0,potT:0,caveIn:false};
P.hp=100;P.boostT=0;P.invT=0;P.thrust=0;
const pDmg=()=>S.shop.spear3?3:S.shop.spear2?2:1;
const armMult=()=>S.shop.armor3?.3:S.shop.armor2?.45:S.shop.armor?.7:1;

// ---------- Trollarten
const TROLLS={
 bridge:{name:'Brückentroll',hp:10,dmg:22,sp:2.7,wind:.65,cd:1.5,scale:2.1,skin:0x7d9a5c,shirt:0x5a4a2a,aggro:7.5,armor:0,reward:1500},
 wald:{name:'Waldtroll',hp:10,dmg:16,sp:2.6,wind:.7,cd:1.5,scale:1.9,skin:0x6f9a4a,shirt:0x4a3a22,aggro:9,armor:0,reward:[150,400]},
 sumpf:{name:'Sumpftroll',hp:8,dmg:13,sp:3.6,wind:.55,cd:1.1,scale:1.75,skin:0x4f6e5a,shirt:0x2f4a3a,aggro:11,armor:0,reward:[200,450]},
 stein:{name:'Steintroll',hp:20,dmg:28,sp:1.9,wind:.9,cd:1.8,scale:2.4,skin:0x8d8d88,shirt:0x5a5a58,aggro:8,armor:.5,reward:[500,900]},
 boss:{name:'Ober-Troll',hp:80,dmg:30,sp:2.3,wind:.85,cd:1.6,scale:3.6,skin:0x5f7f3c,shirt:0x3a2414,aggro:13,armor:.5,reward:20000}};
const reachOf=e=>.9+e.def.scale*.6;
const ringGeo=new T.RingGeometry(.85,1,40);
function trollMesh(def,type){const m=person(def.shirt,def.skin,type==='stein'?0x555550:0x2a2a1a,{scale:def.scale,model:'goblin',tint:{Pants:def.shirt,Face:null}});const u=m.userData;
 const club=mesh(cyl(.07,.14,.95,8),type==='stein'?MC(0x777772):mat.stem,0,-.55,.12,u.hand);club.rotation.x=Math.PI/2.4;
 if(type==='stein')for(let i=0;i<5;i++)mesh(G.ico(.12,0),MC(0x9a9a94),(i-2)*.09,1.05+(i%2)*.12,-.2,u.b);
 if(type==='sumpf')for(let i=0;i<6;i++)mesh(G.sph(.07,6,4),MC(0x3d5a2a),(i-2.5)*.08,.85+(i%3)*.1,.22,u.b);
 if(type==='boss'){for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(G.cone(.05,.16,4),mat.gold,Math.cos(a)*.16,1.72,Math.sin(a)*.16,u.b);}mesh(cyl(.18,.18,.08,12),mat.gold,0,1.66,0,u.b);
  for(const x of [-.32,.32])mesh(G.cone(.09,.3,6),MC(0xe8e0c8),x,1.3,0,u.b).rotation.z=x>0?-1.2:1.2;}
 return m;}
function spawnTroll(type,pos,home,extra){const def=TROLLS[type];const m=trollMesh(def,type);m.position.copy(pos);
 const ring=flat(new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.65,depthWrite:false})));ring.visible=false;scene.add(ring);
 const bar=mkEl('<i></i>','hpbar');bar.style.display='none';
 const e=Object.assign({k:'troll',type,def,mesh:m,pos:pos.clone(),home:(home||pos).clone(),hp:def.hp,cd:1,flash:0,say:null,ph:Math.random()*6,dead:false,state:'idle',t:0,ring,bar,leash:def.aggro*2},extra||{});
 forest.ents.push(e);return e;}
function despawnTroll(e){scene.remove(e.mesh);scene.remove(e.ring);e.bar.remove();e.dead=true;if(e.say){e.say.e.remove();e.say=null;}}

// ---------- Bauwerke im Wald
const runeStones=[];let gateLeaves=null,gateBlock=null,trailMesh=null,tabletPos=V(FPL.camp.x+4,0,FPL.camp.z+3.5);
const RUNES=[{s:'☾',n:'Mond'},{s:'☀',n:'Sonne'},{s:'★',n:'Sterne'}];const RUNE_ORDER=['☀','★','☾'];
function runeTex(sym){return ctex(128,128,(g,w,h)=>{g.fillStyle='#6d6a62';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<60;i++)g.fillRect(Math.random()*w,Math.random()*h,3,3);g.fillStyle='#d8f4ff';g.font='900 80px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(sym,w/2,h/2+4);});}
function buildAdventure(){
 const stoneM=MC(0x8d877b),moss=MC(0x4f6b34);
 // Steinmauer mit Tor
 const gz=FPL.gateZ;for(const s of [-1,1])mesh(bx(2.7,1.7,1.1),stoneM,s*4.75,.85,gz);
 for(let x=FR[0];x<FR[1];x+=4){if(Math.abs(x+2)<5)continue;const w=mesh(bx(4.05,1.7,1.1),stoneM,x+2,.85,gz,null);if(Math.random()<.5)mesh(bx(4.1,.12,1.15),moss,x+2,1.72,gz);}
 addBlock(FR[0],-2.6,gz-.6,gz+.6,0);addBlock(2.6,FR[1],gz-.6,gz+.6,0);
 for(const x of [-2.9,2.9]){mesh(bx(1,3.2,1.3),stoneM,x,1.6,gz);mesh(G.cone(.7,.8,4),stoneM,x,3.6,gz).rotation.y=Math.PI/4;}
 gateLeaves=new T.Group();scene.add(gateLeaves);for(const x of [-1.2,1.2]){mesh(bx(2.3,2.6,.25),MC(0x5a3a1e),x,1.3,gz,gateLeaves);for(const y of [.6,2])mesh(bx(2.3,.12,.3),mat.metal,x,y,gz,gateLeaves);}
 gateBlock={x0:-2.6,x1:2.6,z0:gz-.6,z1:gz+.6,y:0};blockers.push(gateBlock);
 // Runensteine
 const pos=[V(-7,0,gz+4.2),V(0,0,gz+6),V(7,0,gz+4.2)];const order=[0,1,2].sort(()=>R()-.5);
 pos.forEach((p,i)=>{const r=RUNES[order[i]];const g=new T.Group();g.position.copy(p);scene.add(g);mesh(bx(1.1,1.5,.6),stoneM,0,.75,0,g);
  const face=new T.MeshStandardMaterial({map:runeTex(r.s),emissive:0x000000});const f=new T.Mesh(new T.PlaneGeometry(.8,.8),face);f.position.set(0,.85,.31);g.add(f);
  const base=flat(mesh(new T.CircleGeometry(1.1,24),MC(0x6d6a62),0,.03,1.3,g));runeStones.push({sym:r.s,pos:V(p.x,0,p.z+1.3),face,on:false});});
 const sign=mesh(new T.PlaneGeometry(2.6,.55),new T.MeshStandardMaterial({map:signTex('RUNENTOR',30)}),0,3.4,gz+.7);sign.castShadow=false;
 // Trolllager
 const c=FPL.camp;for(const [dx,dz,r] of [[-4,-3,.3],[3.5,-3.5,-.4],[0,-5,0]]){const t=mesh(G.cone(1.8,2.6,7),MC(0x7a5a3a),c.x+dx,1.3,c.z+dz);t.rotation.y=r;mesh(bx(.7,1.2,.05),MC(0x2a1a10),c.x+dx,.6,c.z+dz+1.55);}
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;mesh(G.ico(.3,0),mat.stone,c.x+Math.cos(a)*1.1,.15,c.z+Math.sin(a)*1.1);}mesh(G.cone(.5,1,6),mat.glow,c.x,.5,c.z);
 for(let i=0;i<5;i++){const b=mesh(cyl(.05,.05,.6,6),MC(0xece4d0),c.x+3+rnd(-1,1),.05,c.z+2+rnd(-1,1));b.rotation.z=Math.PI/2;b.rotation.y=Math.random()*3;}
 mesh(bx(1,1.3,.3),MC(0x77736a),tabletPos.x,.65,tabletPos.z-.6);
 // Sumpf
 const sw=FPL.swamp;flat(mesh(new T.CircleGeometry(6.5,24),M(0x3b4a2a,{roughness:.2,metalness:.1,transparent:true,opacity:.9}),sw.x,.05,sw.z));
 for(let i=0;i<40;i++){const a=Math.random()*6.28,r=4+Math.random()*3.5;mesh(cyl(.02,.03,1.1,4),MC(0x6b7a3a),sw.x+Math.cos(a)*r,.55,sw.z+Math.sin(a)*r).castShadow=false;}
 // Höhle
 const cv=FPL.cave,R0=FPL.caveR,rockM=M(0x6f6a60);retex(rockM,'rock',[1,1],{color:0x9a958a});flat(mesh(new T.CircleGeometry(R0+1,40),MC(0x2e2a24),cv.x,.02,cv.z)).receiveShadow=true;
 for(let a=0;a<Math.PI*2;a+=.17){if(Math.abs(a-Math.PI/2)<.26)continue;const x=cv.x+Math.cos(a)*R0,z=cv.z+Math.sin(a)*R0,s=1.3+Math.random()*.6,south=Math.sin(a)>.3;const r=mesh(new T.DodecahedronGeometry(s,0),rockM,x,s*.6,z);r.scale.y=south?.75:1.3+Math.random()*.4;r.rotation.y=Math.random()*3;addBlock(x-1.4,x+1.4,z-1.4,z+1.4,0);}
 for(const a of [Math.PI/2-.4,Math.PI/2+.4,Math.PI*.1,Math.PI*.9,Math.PI*1.3,Math.PI*1.7]){const x=cv.x+Math.cos(a)*(R0-2),z=cv.z+Math.sin(a)*(R0-2);mesh(cyl(.06,.08,1.6,6),mat.dark,x,.8,z);mesh(G.cone(.14,.35,6),mat.glow,x,1.75,z);}
 for(let i=0;i<14;i++){const b=mesh(cyl(.06,.06,.7,6),MC(0xe4dcc6),cv.x+rnd(-8,8),.06,cv.z+rnd(-8,8));b.rotation.z=Math.PI/2;b.rotation.y=Math.random()*3;}
 // Trollspuren
 const way=[V(0,0,-66),V(-10,0,-78),V(-26,0,-92),FPL.camp.clone().add(V(4,0,-6)),V(-18,0,-112),V(-3,0,gz+8),V(0,0,gz-5),V(0,0,cv.z+R0+3)];
 const steps=[];for(let i=0;i<way.length-1;i++){const a=way[i],b=way[i+1],L=hd(a,b);for(let d=0;d<L;d+=1.6)steps.push([a.x+(b.x-a.x)*d/L,a.z+(b.z-a.z)*d/L,Math.atan2(b.x-a.x,b.z-a.z)]);}
 trailMesh=new T.InstancedMesh(new T.CircleGeometry(.22,10),M(0x2a1d12,{transparent:true,opacity:.75,depthWrite:false}),steps.length);const m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();
 steps.forEach((st,i)=>{const side=i%2?.25:-.25;q.setFromEuler(e.set(-Math.PI/2,0,-st[2]));m4.compose(V(st[0]+Math.cos(st[2])*side,.04,st[1]-Math.sin(st[2])*side),q,V(1,1.7,1));trailMesh.setMatrixAt(i,m4);});
 trailMesh.visible=false;scene.add(trailMesh);}
buildAdventure();
function openGate(silent){if(!gateBlock)return;const i=blockers.indexOf(gateBlock);if(i>=0)blockers.splice(i,1);gateLeaves.position.y=-2.7;runeStones.forEach(r=>{r.on=true;r.face.emissive.setHex(0x3aa0ff);});if(!silent){banner('Das Runentor öffnet sich!','Dahinter liegt die Höhle des Ober-Trolls.');sfx('level');}}

function buildGate(){const g=sceneGroup();for(const x of [-3,3])mesh(cyl(.25,.3,4.2,10),mat.stem,x,2.1,-29.5,g);mesh(bx(7,.45,.45),mat.stem,0,4.2,-29.5,g);
 mesh(new T.PlaneGeometry(3.2,.6),new T.MeshStandardMaterial({map:signTex('WILDER WALD',30)}),0,3.6,-29.2,g).castShadow=false;
 for(const s of [-1,1])for(let i=0;i<5;i++){mesh(cyl(.08,.09,1.2,6),mat.wood,s*(4+i*1.6),.6,-29.5,g);mesh(bx(1.6,.08,.08),mat.light,s*(4.8+i*1.6),.9,-29.5,g);}
 const d=person(0x8a2a2a,0xf1c27d,0xb5b5b5,{scale:.62,model:'wizard',keepHair:1,tint:{Hat:0xc0392b,Clothes:0x8a2a2a}});mesh(G.cone(.17,.45,8),MC(0xc0392b),0,1.9,0,d.userData.b);mesh(G.sph(.16,10,8),mat.white,0,1.32,.14,d.userData.b);
 d.position.set(23.8,0,-45.3);forest.dw={mesh:d,pos:V(23.8,0,-45.3),say:null,t:6};forest.dwEl=mkEl('🍄×3 → 💰','bub');
 forest.troll=spawnTroll('bridge',V(2.4,0,-57.3));
 if(S.adv.trail&&trailMesh)trailMesh.visible=true;if(S.adv.gate)openGate(true);pop(g);}

// ---------- Tiere, Feen, Truhen
function beastMesh(k){const g=new T.Group();const C={deer:0x9a6b3e,boar:0x4a3526,wolf:0x8a8d92}[k],LC={deer:0x6e4a2a,boar:0x2e2218,wolf:0x6a6d72}[k];const leg=(x,z,h)=>mesh(cyl(.05,.05,h,6),MC(LC),x,h/2,z,g);
 if(k==='deer'){mesh(bx(.4,.45,1.0),MC(C),0,.95,0,g);const n=mesh(bx(.18,.5,.2),MC(C),0,1.3,.45,g);n.rotation.x=-.4;mesh(bx(.22,.22,.38),MC(C),0,1.55,.62,g);if(Math.random()<.5)for(const x of [-.1,.1]){const a=mesh(cyl(.02,.03,.45,5),MC(0xd9c79a),x,1.85,.52,g);a.rotation.z=x*4;}mesh(G.sph(.07,6,4),mat.white,0,1.02,-.52,g);for(const [x,z] of [[-.14,-.35],[.14,-.35],[-.14,.35],[.14,.35]])leg(x,z,.75);}
 else if(k==='boar'){mesh(bx(.55,.5,1.0),MC(C),0,.6,0,g);mesh(bx(.38,.36,.42),MC(C),0,.6,.66,g);mesh(cyl(.1,.1,.12,8),MC(0x6b4a3a),0,.55,.92,g).rotation.x=Math.PI/2;for(const x of [-.12,.12]){const t=mesh(G.cone(.03,.16,5),mat.white,x,.48,.9,g);t.rotation.x=-.8;}for(const [x,z] of [[-.18,-.32],[.18,-.32],[-.18,.32],[.18,.32]])leg(x,z,.38);}
 else{mesh(bx(.34,.38,.95),MC(C),0,.68,0,g);mesh(bx(.28,.28,.34),MC(C),0,.9,.58,g);mesh(bx(.14,.12,.22),MC(0x6a6d72),0,.84,.82,g);for(const x of [-.08,.08])mesh(G.cone(.05,.14,4),MC(C),x,1.1,.55,g);const t=mesh(cyl(.05,.03,.5,6),MC(C),0,.72,-.62,g);t.rotation.x=-.9;for(const [x,z] of [[-.12,-.3],[.12,-.3],[-.12,.3],[.12,.3]])leg(x,z,.5);}
 g.traverse(o=>o.castShadow=true);scene.add(g);return g;}
const fairyMats={};
function fairyMesh(){const g=new T.Group();const c=pick([0xff9fe0,0x9fe8ff,0xfff29f]);if(!fairyMats[c])fairyMats[c]=[M(c,{emissive:c,emissiveIntensity:1.5}),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.25,depthWrite:false})];
 g.add(new T.Mesh(G.sph(.1,10,8),fairyMats[c][0]));g.add(new T.Mesh(G.sph(.32,12,8),fairyMats[c][1]));
 const wm=gc('fwing',()=>new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false})),wg=gc('fwingg',()=>new T.PlaneGeometry(.28,.18));
 for(const s of [-1,1]){const w=new T.Mesh(wg,wm);w.position.x=s*.16;g.add(w);}scene.add(g);return g;}
function chestMesh(){const g=new T.Group();withModel('chest',g,fb=>{mesh(bx(.8,.5,.55),MC(0x7a4a22),0,.25,0,fb);mesh(bx(.82,.18,.57),MC(0x5a3416),0,.59,0,fb);mesh(bx(.84,.08,.59),mat.gold,0,.38,0,fb);mesh(bx(.12,.16,.05),mat.gold,0,.42,.3,fb);},g=>placeModel('chest',g,0,0,0,.6));mesh(G.sph(.08,8,6),mat.glow,0,.85,0,g);scene.add(g);return g;}
const ENT={deer:{hp:2,sp:1.6,run:5.6,meat:2},boar:{hp:4,sp:1.3,run:6.5,meat:3},wolf:{hp:3,sp:1.6,run:4.15,meat:1},fairy:{hp:1}};
const inCave=(x,z)=>Math.hypot(x-FPL.cave.x,z-FPL.cave.z)<FPL.caveR+2;
const groundBlock=(x,z)=>{for(const b of blockers)if(b.y===0&&x>b.x0-.35&&x<b.x1+.35&&z>b.z0-.35&&z<b.z1+.35)return true;return false;};
const fOK=(x,z)=>inRect(FR,x,z,-2)&&z<-31&&!(z>-65.2&&z<-58.8)&&!treeHit(x,z,.35)&&!groundBlock(x,z);
function fpos(zmin,zmax,xmin,xmax){for(let i=0;i<80;i++){const x=rnd(xmin==null?FR[0]+3:xmin,xmax==null?FR[1]-3:xmax),z=rnd(zmin,zmax);if(fOK(x,z)&&!inCave(x,z)&&hd(V(x,0,z),P.pos)>16)return V(x,0,z);}return null;}
function spawnEnt(k,zmin,zmax){const p=fpos(zmin,zmax);if(!p)return;const m=k==='fairy'?fairyMesh():beastMesh(k);
 if(k==='deer'||k==='wolf'){const fb=new T.Group();while(m.children.length)fb.add(m.children[0]);m.add(fb);const st=k==='deer'&&Math.random()<.35;animalAttach(m,k==='wolf'?'wolf':st?'stag':'deer',k==='wolf'?1.05:st?1.85:1.6,fb);}const e={k,mesh:m,pos:p,home:p.clone(),hp:ENT[k].hp,tgt:null,t:0,cd:1,state:'wander',flash:0,ph:Math.random()*6,say:null};m.position.copy(p);forest.ents.push(e);}
function spawnPick(k,pos,val){const m=k==='chest'?chestMesh():itemMesh(k);m.position.set(pos.x,k==='chest'?0:.05,pos.z);if(k==='chest')m.rotation.y=Math.random()*6;if(k!=='chest')scene.add(m);forest.picks.push({k,mesh:m,pos:V(pos.x,0,pos.z),val:val||0});}

// ---------- Spieler: Schaden, Ohnmacht, Ausrüstung
function hurt(n){if(P.invT>0||P.lift)return;const d=Math.max(1,Math.round(n*armMult()));P.hp-=d;P.invT=.45;float(P.pos.clone().setY(P.pos.y+2.4),'−'+d+' ❤️','#ff6a5a');sfx('hurt');const h=$('hurt');h.style.opacity=1;clearTimeout(hurt.t);hurt.t=setTimeout(()=>h.style.opacity=0,250);if(P.hp<=0)faint();}
function faint(){const loss=Math.floor(S.money*.1);S.money-=loss;P.items=[];drawItems(P);P.pos.set(0,0,14);P.hp=100;
 let extra='';if(forest.boss&&!forest.boss.dead&&forest.boss.hp<forest.boss.def.hp){forest.boss.hp=forest.boss.def.hp;extra=' Der Ober-Troll hat sich erholt.';}
 for(const e of forest.ents)if(e.k==='troll'&&!e.dead){e.state='idle';e.pos.copy(e.home);}
 banner('Du hast den Kampf verloren!','Ein Förster hat dich ins Hotel gebracht. Verlust: '+fmt(loss)+' € und alles, was du getragen hast.'+extra);sfx('fail');}
function equipSpear(){const u=P.mesh.userData;if(P.spear&&P.spear.parent)P.spear.parent.remove(P.spear);P.spear=mesh(cyl(.025,.025,1.8,6),mat.stem,0,-.45,.35,u.hand);P.spear.rotation.x=Math.PI/2;mesh(G.cone(.06,.25,6),S.shop.spear3?mat.gold:S.shop.spear2?MC(0xe8eef4):mat.metal,0,1,0,P.spear);}
function entSay(e,t,bad,dur){if(e.say)e.say.e.remove();e.say={e:mkEl('','say'+(bad?' bad':'')),t:dur||2.5};e.say.e.textContent=t;}
function killEnt(e){if(e.k==='troll'){despawnTroll(e);return;}scene.remove(e.mesh);e.dead=true;if(e.say){e.say.e.remove();e.say=null;}}

// ---------- Trollverhalten
const ftv=V();
function trollDefeated(e){S.stats.hunted++;S.stats.trolls=(S.stats.trolls||0)+1;const def=e.def;
 if(e.type==='boss'){const first=!S.adv.boss;const v=first?20000:5000;S.money+=v;S.stats.earned+=v;S.adv.boss=1;S.adv.bossWins=(S.adv.bossWins||0)+1;S.adv.bossBack=Date.now()+20*60*1000;
  banner(first?'Der Ober-Troll ist besiegt!':'Ober-Troll erneut besiegt!','+'+fmt(v)+' €'+(first?'. Die Waldbewohner feiern dich. Er wird zurückkehren, stärker denn je …':''));sfx('level');for(let i=0;i<4;i++)spawnPick('chest',V(e.pos.x+rnd(-2,2),0,e.pos.z+rnd(-2,2)),300+Math.floor(rnd(0,5))*100);forest.boss=null;save();return;}
 if(e.type==='bridge'){spawnPick('chest',e.pos,1500);banner('Du hast den Brückentroll besiegt!','Er hinterlässt eine große Schatztruhe.');forest.timers.bridge=200;sfx('level');}
 else{const r=def.reward;spawnPick('chest',e.pos,Math.round(rnd(r[0],r[1])/25)*25);float(e.pos.clone().setY(3),def.name+' besiegt!');sfx('chest');
  if(e===forest.guard){S.adv.guard=1;forest.guard=null;banner('Der Höhlenwächter ist besiegt!','Der Weg in die Höhle ist frei.');}
  if(forest.camp.includes(e)){forest.camp=forest.camp.filter(x=>x!==e);if(!forest.camp.length)forest.timers.camp=300;}}
 if(!S.adv.trail){S.adv.trail=1;if(trailMesh)trailMesh.visible=true;later(2.5,()=>banner('Trollspuren!','Der besiegte Troll hat Spuren hinterlassen. Folge ihnen nach Norden, tief in den Wald.'));}
 save();}
function updTroll(e,dt,inF){const def=e.def,d=hd(e.pos,P.pos),reach=reachOf(e)*(e.type==='boss'?1:1),enr=e.type==='boss'&&e.hp<def.hp*.5;
 const peace=e.type==='bridge'&&forest.paid>0;let dir=null,sp=0;e.cd-=dt;
 const homeD=hd(e.pos,e.home),pHome=hd(P.pos,e.home);
 const engage=!peace&&inF&&P.pos.y<.5&&pHome<e.leash&&(d<def.aggro||e.state!=='idle')&&(e.type!=='boss'||inCave(P.pos.x,P.pos.z));
 if(e.state==='wind'||e.state==='slam'){e.t-=dt;const k=1-Math.max(0,e.t)/e.tw;e.ring.visible=true;e.ring.position.set(e.pos.x,.05,e.pos.z);const rr=e.state==='slam'?5:reach;e.ring.scale.setScalar(rr*(.3+.7*k));e.ring.material.opacity=.35+.5*k;
  const u=e.mesh.userData;u.aR.rotation.x=-2.4*k;if(e.state==='slam')u.aL.rotation.x=-2.4*k;if(u.rig){rigHold(u.rig,'SwordSlash',.5*k);u.rig.mixer.update(0);}
  if(e.t<=0){e.ring.visible=false;u.aR.rotation.x=.4;u.aL.rotation.x=0;if(u.rig)rigOnce(u.rig,'SwordSlash',{at:.5,fade:0});if(e.state==='slam'){sfx('growl');noise(.5,.5,120);if(hd(P.pos,e.pos)<5&&P.pos.y<.5)hurt(40);e.slamT=enr?5:7;}else if(hd(P.pos,e.pos)<reach+.35&&P.pos.y<.5)hurt(def.dmg);
   e.state='chase';e.cd=def.cd*(enr?.75:1);}}
 else if(engage){e.state='chase';if(Math.random()<dt*.15)entSay(e,pick(SAY.troll),true,1.8);
  if(e.type==='boss'){e.slamT=(e.slamT==null?4:e.slamT)-dt;if(e.slamT<=0&&d<7){e.state='slam';e.tw=e.t=enr?1:1.3;entSay(e,'BODENSTAMPFER!',true,1.4);return finishTroll(e,dt,null,0);}}
  if(d<reach&&e.cd<=0){e.state='wind';e.tw=e.t=def.wind*(enr?.75:1);entSay(e,'❗',true,e.tw);}
  else if(d>reach*.8){dir=ftv.subVectors(P.pos,e.pos);sp=def.sp*(enr?1.2:1);}}
 else{e.state='idle';if(homeD>.4){dir=ftv.subVectors(e.home,e.pos);sp=def.sp*.6;}}
 if(enr&&!e.enraged){e.enraged=true;entSay(e,'GRRAAAH! Jetzt wird es ernst!',true,2.5);sfx('growl');}
 finishTroll(e,dt,dir,sp);}
function finishTroll(e,dt,dir,sp){
 if(dir&&sp>0){dir.y=0;const L=dir.length();if(L>.05){const nx=e.pos.x+dir.x/L*sp*dt,nz=e.pos.z+dir.z/L*sp*dt;
   const ok=e.type==='bridge'?(nz>-59.3&&nz<-50&&Math.abs(nx)<12):(inRect(FR,nx,nz,-1)&&nz<-31&&!(nz>-65.2&&nz<-58.8)&&!treeHit(nx,nz,.5)&&!groundBlock(nx,nz)&&(e.type==='boss'?inCave(nx,nz):true));
   if(ok){e.pos.x=nx;e.pos.z=nz;}e.mesh.rotation.y=Math.atan2(dir.x,dir.z);
   const u=e.mesh.userData;u.ph+=dt*sp*2.2;const s=Math.sin(u.ph)*.5;u.lL.rotation.x=s;u.lR.rotation.x=-s;}}
 else if(e.state!=='wind'&&e.state!=='slam'){const u=e.mesh.userData;u.lL.rotation.x*=.85;u.lR.rotation.x*=.85;if(hd(e.pos,P.pos)<12)e.mesh.rotation.y+=(Math.atan2(P.pos.x-e.pos.x,P.pos.z-e.pos.z)-e.mesh.rotation.y)*0;}
 {const u=e.mesh.userData;if(u.rig&&e.state!=='wind'&&e.state!=='slam')rigHuman(u,dt,{moving:!!(dir&&sp>0),speed:(sp||0)*1.3/e.def.scale+.8});}
 e.mesh.position.set(e.pos.x,0,e.pos.z);const sc=e.def.scale;e.mesh.scale.setScalar(e.flash>0?sc*(1+e.flash*.3):sc);if(e.flash>0)e.flash-=dt;
 const d=hd(e.pos,P.pos);if(d<16&&(e.hp<e.def.hp||e.state!=='idle')){e.bar.style.display='';e.bar.firstChild.style.width=Math.max(0,e.hp/e.def.hp*100)+'%';e.bar.dataset.n=e.def.name;place(e.bar,e.pos,sc*1.05+.6);}else e.bar.style.display='none';
 if(e.say){e.say.t-=dt;if(e.say.t<=0){e.say.e.remove();e.say=null;}else place(e.say.e,e.pos,sc*1.05+1.1);}}

// ---------- Hinweise für das Abenteuer
function forestHint(){const a=S.adv;
 if(!a.trail)return S.shop.spear?{t:'Besiege einen Troll, zum Beispiel den Brückentroll. Achte auf den roten Kreis: Wenn er erscheint, schlägt der Troll zu. Tritt dann kurz zurück.',p:null}:null;
 if(!a.camp)return{t:'Folge den Trollspuren nach Norden.',p:FPL.camp};
 if(!a.gate){if(!a.riddle)return{t:'Im Trolllager liegt eine Steintafel. Lies sie, sie verrät das Rätsel des Runentors.',p:tabletPos};return{t:'Aktiviere die Runensteine am Tor in der richtigen Reihenfolge: zuerst die Sonne, dann die Sterne, zuletzt der Mond.',p:V(0,0,FPL.gateZ+5)};}
 if(!S.adv.guard&&forest.guard)return{t:'Ein Steintroll bewacht die Höhle. Er hält viel aus, nimm den besten Speer mit, den du hast.',p:forest.guard.pos};
 if(forest.boss)return{t:'Die Höhle des Ober-Trolls. Weiche seinem Bodenstampfer aus (großer roter Kreis). Heiltränke helfen.',p:forest.boss.pos};
 return null;}

// ---------- Hauptschleife Wald
function updForest(dt){
 P.invT-=dt;if(P.boostT>0)P.boostT-=dt;
 if(P.pos.z>-29)P.hp=Math.min(100,P.hp+7*dt);
 if(!B('forest'))return;
 if(forest.paid>0)forest.paid-=dt;
 const inF=P.pos.z<-29.5&&P.pos.y<.5;
 for(const k in forest.timers)if(forest.timers[k]>0)forest.timers[k]-=dt;
 // Nachschub
 forest.spawnT-=dt;if(forest.spawnT<=0){forest.spawnT=4;const cnt=k=>forest.ents.filter(e=>e.k===k&&!e.dead).length,tc=t=>forest.ents.filter(e=>e.k==='troll'&&e.type===t&&!e.dead&&!e.special).length;
  if(cnt('deer')<8)spawnEnt('deer',-160,-36);if(cnt('boar')<5)spawnEnt('boar',-160,-38);if(cnt('wolf')<6)spawnEnt('wolf',Math.random()<.4?-58:-170,Math.random()<.4?-40:-67);if(cnt('fairy')<4)spawnEnt('fairy',-165,-40);
  if(tc('wald')<4){const p=fpos(-122,-68);if(p)spawnTroll('wald',p);}
  if(tc('sumpf')<2){const p=fpos(FPL.swamp.z-9,FPL.swamp.z+9,FPL.swamp.x-12,FPL.swamp.x+12);if(p)spawnTroll('sumpf',p);}
  if(tc('stein')<2){const p=fpos(-172,-130);if(p)spawnTroll('stein',p);}
  if(!forest.camp.length&&!(forest.timers.camp>0)){for(const dx of [-3,3]){const p=V(FPL.camp.x+dx,0,FPL.camp.z+2);forest.camp.push(spawnTroll('wald',p,p,{special:true,leash:16}));}}
  if(!S.adv.guard&&!forest.guard){const p=V(0,0,FPL.cave.z+FPL.caveR+3);forest.guard=spawnTroll('stein',p,p,{special:true,leash:12});}
  if(!forest.boss&&S.adv.gate&&(!S.adv.bossBack||Date.now()>S.adv.bossBack)){forest.boss=spawnTroll('boss',FPL.cave.clone(),FPL.cave.clone(),{special:true,leash:30});}
  if(forest.troll&&forest.troll.dead&&!(forest.timers.bridge>0)){forest.troll=spawnTroll('bridge',V(2.4,0,-57.3));}
  const pc=k=>forest.picks.filter(p=>p.k===k).length;
  if(pc('chest')<7){const p=fpos(-170,-38);if(p)spawnPick('chest',p,p.z<FPL.gateZ?600+Math.floor(rnd(0,10))*100:p.z<-62?300+Math.floor(rnd(0,7))*100:80+Math.floor(rnd(0,9))*25);}
  if(pc('mush')<20){const p=fpos(-170,-34);if(p)spawnPick('mush',p);}}
 // Kreaturen
 for(const e of forest.ents){if(e.dead)continue;if(e.k==='troll'){updTroll(e,dt,inF);continue;}
  const d=hd(e.pos,P.pos);e.cd-=dt;e.t-=dt;let dir=null,sp=0;
  if(e.k==='fairy'){e.ph+=dt;const fx=e.pos.x+Math.sin(e.ph*.7)*1.5,fz=e.pos.z+Math.cos(e.ph*.5)*1.5;e.mesh.position.set(fx,1.2+Math.sin(e.ph*2)*.25,fz);e.mesh.children[2].rotation.y=Math.sin(TIME*30)*.8;e.mesh.children[3].rotation.y=-Math.sin(TIME*30)*.8;
   if(inF&&Math.hypot(fx-P.pos.x,fz-P.pos.z)<1.3){const r=Math.random();let txt;if(r<.4){P.hp=100;txt='Feensegen: volle Gesundheit!';}else if(r<.75){P.boostT=45;txt='Feenstaub: Du bist schneller!';}else{const v=100+Math.floor(rnd(0,7))*25;S.money+=v;S.stats.earned+=v;txt='Feengold: +'+v+' €';}float(P.pos.clone().setY(2.6),'✨ '+txt,'#ffd6f5');sfx('fairy');killEnt(e);}continue;}
  if(e.k==='deer'){if(d<7&&inF){dir=ftv.subVectors(e.pos,P.pos);sp=ENT.deer.run;}}
  else if(e.k==='wolf'){if(d<10&&inF){if(e.state!=='hunt'){e.state='hunt';if(Math.random()<.6)sfx('growl');}dir=ftv.subVectors(P.pos,e.pos);sp=d<1.15?0:ENT.wolf.run;if(d<1.45&&e.cd<=0){e.cd=1;hurt(8);}}else e.state='wander';}
  else if(e.k==='boar'){if(e.state==='charge'){e.t2-=dt;dir=e.cdir;sp=ENT.boar.run;if(d<1.3&&e.cd<=0){e.cd=2.5;hurt(15);e.state='rest';e.t2=1.6;}if(e.t2<=0){e.state='rest';e.t2=1.6;}}
   else if(e.state==='rest'){e.t2-=dt;if(e.t2<=0)e.state='wander';}
   else if(d<6&&inF&&e.cd<=0){e.state='charge';e.t2=1.3;e.cdir=V().subVectors(P.pos,e.pos).setY(0).normalize();entSay(e,'😤',true,1.2);}}
  if(!dir&&e.state!=='rest'&&e.state!=='charge'){if(!e.tgt||e.t<=0||hd(e.pos,e.tgt)<.5){e.tgt=V(e.home.x+rnd(-10,10),0,e.home.z+rnd(-10,10));e.t=rnd(3,7);}dir=ftv.subVectors(e.tgt,e.pos);sp=ENT[e.k].sp;}
  if(dir&&sp>0){dir.y=0;const L=dir.length();if(L>.01){const nx=e.pos.x+dir.x/L*sp*dt,nz=e.pos.z+dir.z/L*sp*dt;if(fOK(nx,nz)&&!inCave(nx,nz)){e.pos.x=nx;e.pos.z=nz;}else{e.tgt=null;e.t=0;if(e.state==='charge'){e.state='rest';e.t2=1.2;}}e.mesh.rotation.y=Math.atan2(dir.x,dir.z);}}
  e.mesh.position.set(e.pos.x,animalTick(e.mesh,dt,dir&&sp>0?sp:0,{gallop:2.4,gallopRef:e.k==='wolf'?4.2:5.6,walkRef:e.k==='wolf'?1.4:1.3})?0:Math.abs(Math.sin(TIME*10+e.ph))*(sp>2?.12:.03),e.pos.z);
  if(e.flash>0){e.flash-=dt;e.mesh.scale.setScalar(1+e.flash*.5);}else e.mesh.scale.setScalar(1);
  if(e.say){e.say.t-=dt;if(e.say.t<=0){e.say.e.remove();e.say=null;}else place(e.say.e,e.pos,1.9);}}
 // Angriff mit dem Speer
 if(P.thrust>0){P.thrust-=dt;P.mesh.userData.aR.rotation.x=-1.6;}
 if(S.shop.spear&&inF){forest.atk+=dt;let tg=null,bd=99;for(const e of forest.ents)if(!e.dead&&e.k!=='fairy'){const d=hd(e.pos,P.pos),r=e.k==='troll'?1.9+e.def.scale*.35:1.9;if(d<r&&d<bd){bd=d;tg=e;}}
  if(tg&&forest.atk>.55){forest.atk=0;const dm=pDmg()*(tg.k==='troll'?1-tg.def.armor:1);tg.hp-=dm;tg.flash=.25;P.thrust=.18;if(P.mesh.userData.rig)rigOnce(P.mesh.userData.rig,'Punch',{ts:1.6,at:.15});P.yaw=Math.atan2(tg.pos.x-P.pos.x,tg.pos.z-P.pos.z);sfx('hit');
   if(tg.k!=='troll'){const pv2=V().subVectors(tg.pos,P.pos).setY(0).normalize().multiplyScalar(.7);if(fOK(tg.pos.x+pv2.x,tg.pos.z+pv2.z))tg.pos.add(pv2);}
   if(tg.k==='troll'&&tg.state==='idle')tg.state='chase';
   if(tg.hp<=0){if(tg.k==='troll'){despawnTroll(tg);trollDefeated(tg);}else{killEnt(tg);S.stats.hunted++;for(let i=0;i<ENT[tg.k].meat;i++)spawnPick('meat',V(tg.pos.x+rnd(-.6,.6),0,tg.pos.z+rnd(-.6,.6)));float(tg.pos.clone().setY(1.8),'🏹 erlegt');}}}}
 // Heiltrank
 if((S.shop.potion||0)>0&&P.hp<30&&P.hp>0){S.shop.potion--;P.hp=Math.min(100,P.hp+60);float(P.pos.clone().setY(2.6),'🧪 Heiltrank +60 ❤️','#b8ffb0');sfx('fairy');}
 // Aufsammeln
 let nearChest=false;
 for(const p of forest.picks){if(p.dead)continue;if(hd(p.pos,P.pos)<1.15&&P.pos.y<.5){if(p.k==='chest'){nearChest=true;forest.openT+=dt;ringVal=forest.openT/.8;if(forest.openT>=.8){forest.openT=0;S.money+=p.val;S.stats.earned+=p.val;S.stats.treasures++;float(P.pos.clone().setY(2.6),'💰 Schatz! +'+fmt(p.val)+' €');sfx('chest');scene.remove(p.mesh);p.dead=true;}}
   else if(P.items.length<cap()){P.items.push(p.k);drawItems(P);scene.remove(p.mesh);p.dead=true;sfx('pop');}}}
 if(!nearChest)forest.openT=0;forest.picks=forest.picks.filter(p=>!p.dead);
 for(let i=forest.ents.length-1;i>=0;i--){const e=forest.ents[i];if(e.dead&&e!==forest.troll)forest.ents.splice(i,1);}
 // Entdeckungen
 if(inF){
  if(S.adv.trail&&!S.adv.camp&&hd(P.pos,FPL.camp)<12){S.adv.camp=1;banner('Ein Trolllager!','Hier hausen Trolle. Irgendwo liegt eine alte Steintafel.');sfx('chal');save();}
  if(!S.adv.riddle&&hd(P.pos,tabletPos)<1.8){S.adv.riddle=1;banner('Die Steintafel','„Erst geht die Sonne auf, dann leuchten die Sterne, zuletzt wacht der Mond.“');sfx('chal');save();}
  if(!S.adv.gate){let on=null;for(const r of runeStones)if(!r.on&&hd(P.pos,r.pos)<1)on=r;
   if(on){forest.runeT+=dt;ringVal=forest.runeT/.8;if(forest.runeT>=.8){forest.runeT=0;const need=RUNE_ORDER[forest.runeSeq.length];
     if(on.sym===need){on.on=true;on.face.emissive.setHex(0x3aa0ff);forest.runeSeq.push(on.sym);sfx('fairy');if(forest.runeSeq.length===3){S.adv.gate=1;openGate();save();}}
     else{forest.runeSeq=[];runeStones.forEach(r=>{r.on=false;r.face.emissive.setHex(0);});hurt(6);float(P.pos.clone().setY(2.6),'Die Runen verlöschen …','#b8d8ff');}}}else forest.runeT=0;}
  const ic=inCave(P.pos.x,P.pos.z);if(ic&&!forest.caveIn&&forest.boss){banner('Die Höhle des Ober-Trolls','Er ist riesig. Weiche seinen Angriffen aus!');sfx('growl');}forest.caveIn=ic;}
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
