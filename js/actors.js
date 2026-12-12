// My Perfect Treehouse · actors.js
// ======================================================= Figuren
const SKIN=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac],SHIRT=[0xe63946,0x457b9d,0x2a9d8f,0xe9c46a,0x9b5de5,0xf15bb5,0x00a6d6,0xfb8500,0x6a994e],HAIR=[0x2b1d14,0x5a3a20,0xd9b25a,0x1a1a1a,0x8a4b2a,0xb5b5b5];
function person(shirt,skin,hair,x){x=x||{};
 const g=new T.Group(),b=new T.Group();g.add(b);
 const leg=px=>{const p=new T.Group();p.position.set(px,.62,0);b.add(p);mesh(bx(.17,.56,.19),MC(x.pants||0x34364f),0,-.28,0,p);mesh(bx(.19,.1,.28),MC(0x3a2a1e),0,-.58,.04,p);return p;};
 const arm=px=>{const p=new T.Group();p.position.set(px,1.18,0);b.add(p);mesh(bx(.13,.46,.15),MC(shirt),0,-.21,0,p);mesh(G.sph(.07,8,6),MC(skin),0,-.47,0,p);return p;};
 const lL=leg(-.1),lR=leg(.1),aL=arm(-.3),aR=arm(.3);
 const hand=new T.Group();aR.add(hand);const hat=new T.Group();b.add(hat);// Halter für Werkzeug und Krone, wandern später an das Modell
 mesh(cyl(.21,.25,.62,12),MC(shirt),0,.95,0,b);mesh(cyl(.07,.08,.1,8),MC(skin),0,1.3,0,b);
 mesh(G.sph(.2,16,12),MC(skin),0,1.47,0,b);
 for(const ex of [-.07,.07])mesh(G.sph(.025,6,4),MC(0x222222),ex,1.5,.18,b);
 const hr=mesh(G.sph(.215,14,8,0,Math.PI*2,0,Math.PI/2),MC(hair),0,1.5,-.02,b);hr.rotation.x=-.3;
 if(x.hat){mesh(cyl(.3,.3,.04,16),MC(x.hat),0,1.62,0,b);mesh(cyl(.17,.2,.18,14),MC(x.hat),0,1.72,0,b);}
 if(x.chef){mesh(cyl(.17,.15,.32,12),mat.white,0,1.78,0,b);mesh(G.sph(.2,10,6),mat.white,0,1.95,0,b);}
 if(x.crown){mesh(cyl(.17,.17,.12,12,1),mat.gold,0,1.72,0,hat);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(G.cone(.04,.12,4),mat.gold,Math.cos(a)*.15,1.83,Math.sin(a)*.15,hat);}mesh(bx(.5,.7,.08),MC(0x7a1f6a),0,.95,-.24,b);}
 if(x.apron)mesh(bx(.34,.42,.03),MC(0xffffff),0,.9,.24,b);
 if(x.cap)mesh(G.sph(.22,12,6,0,Math.PI*2,0,Math.PI/2),MC(x.cap),0,1.55,0,b);
 g.userData={b,lL,lR,aL,aR,hand,hat,ph:0};if(x.scale)g.scale.setScalar(x.scale);scene.add(g);
 if(x.model)rigAttach(g,x.model,Object.assign({Skin:skin},x.keepHair?{}:{Hair:hair},x.shirt?{[x.shirt]:shirt}:{},x.tint||{}),x);
 return g;}
function animPerson(a,dt){const u=a.mesh.userData;if(u.rig){rigHuman(u,dt,{moving:a.moving,speed:a.speed*(a===P&&P.boostT>0?1.5:1),carry:a.items&&a.items.length,pose:a.pose});return;}
 if(a.pose)return;const c=a.items&&a.items.length;
 if(a.moving){u.ph+=dt*a.speed*3.2;const s=Math.sin(u.ph)*.6;u.lL.rotation.x=s;u.lR.rotation.x=-s;u.aL.rotation.x=c?-1.2:-s;u.aR.rotation.x=c?-1.2:s;u.b.position.y=Math.abs(Math.cos(u.ph))*.05;}
 else{u.lL.rotation.x*=.8;u.lR.rotation.x*=.8;u.aL.rotation.x=c?-1.2:u.aL.rotation.x*.8;u.aR.rotation.x=c?-1.2:u.aR.rotation.x*.8;u.b.position.y=0;}}
function setPose(a,pose){const u=a.mesh.userData;a.pose=pose;u.b.rotation.set(0,0,0);u.b.position.set(0,0,0);u.lL.rotation.x=u.lR.rotation.x=0;u.aL.rotation.x=u.aR.rotation.x=0;
 if(pose==='lie'){u.b.rotation.x=-Math.PI/2;u.b.position.set(0,.72,.83);}
 if(pose==='sit'){u.lL.rotation.x=u.lR.rotation.x=-1.4;u.b.position.y=-.15;}
 if(pose==='pet'){u.aL.rotation.x=u.aR.rotation.x=-1.1;}}
function agent(m0,pos,speed){return{mesh:m0,pos:pos.clone(),route:[],cb:null,speed:speed||2.2,moving:false,yaw:0,node:null,pose:null,bub:null,say:null,items:[]};}
function go(a,pts,cb){a.route=pts;a.cb=cb||null;if(!pts.length){a.cb=null;if(cb)cb();}}
const tv=V();let upperHidden=false;
function moveAgent(a,dt){
 if(a.route.length&&!a.complain){const t=a.route[0];tv.subVectors(t,a.pos);const L=tv.length(),m=a.speed*dt;
  if(Math.abs(tv.x)+Math.abs(tv.z)>.01)a.yaw=Math.atan2(tv.x,tv.z);
  if(L<=m){a.pos.copy(t);a.route.shift();if(!a.route.length){a.moving=false;const cb=a.cb;a.cb=null;if(cb)cb();}}
  else{a.pos.addScaledVector(tv,m/L);a.moving=true;}}
 else a.moving=false;
 a.mesh.position.copy(a.pos);if(a.swim)a.mesh.position.y+=Math.sin(TIME*3+a.pos.x)*.06;
 if(!a.pose){let d=a.yaw-a.mesh.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));a.mesh.rotation.y+=d*Math.min(1,dt*12);}
 animPerson(a,dt);
 const hide=upperHidden&&a.pos.y>U-1;a.mesh.visible=!hide;
 const sc=a.mesh.scale.x;
 if(a.bub){if(hide)a.bub.style.display='none';else place(a.bub,a.pos,a.pose==='lie'?1.4:2.25*sc);}
 if(a.say){a.say.t-=dt;if(a.say.t<=0){a.say.e.remove();a.say=null;}else if(hide)a.say.e.style.display='none';else place(a.say.e,a.pos,(a.pose==='lie'?1.6:2.35*sc)+(a.bub?.45:0));}}
function bubble(a,t){if(!t){if(a.bub){a.bub.remove();a.bub=null;}return;}if(!a.bub)a.bub=mkEl('','bub');a.bub.textContent=t;}
function say(a,t,bad,dur){if(a.say)a.say.e.remove();a.say={e:mkEl('','say'+(bad?' bad':'')),t:dur||4};a.say.e.textContent=t;}

// ======================================================= Gegenstände
const plateGeo=cyl(.2,.2,.03,16),bowlGeo=cyl(.17,.11,.12,14);
const DISHES={burger:{n:'Burger',i:'🍔',p:15},salad:{n:'Salat',i:'🥗',p:18,veg:1},soup:{n:'Gemüsesuppe',i:'🍲',p:21,veg:1},pizza:{n:'Pizza',i:'🍕',p:25,veg:1},goulash:{n:'Wildgulasch',i:'🍖',p:32,meat:1},
 lachs:{n:'Lachsfilet mit Champagnerschaum',i:'🐟',p:58,rt:2},tartar:{n:'Trüffel-Tartar',i:'🍄',p:64,rt:2},wagyu:{n:'Wagyu-Filet mit Trüffelsauce',i:'🥩',p:110,rt:3},
 hummer:{n:'Hummer in Safransauce',i:'🦞',p:125,rt:3},kaviar:{n:'Kaviar auf Kartoffelterrine',i:'🥄',p:160,rt:4}};
const rtier=()=>S.shop.rt4?4:S.shop.rt3?3:S.shop.rt2?2:1;
const RT_MULT=[1,1.15,1.35,1.6];
const dishList=()=>Object.keys(DISHES).filter(d=>d==='burger'?B('kitchen'):S.shop[d]);
function itemMesh(t){const g=new T.Group();const add=(geo,m,y)=>{const o=new T.Mesh(geo,m);o.position.y=y;o.castShadow=true;g.add(o);return o;};
 if(t==='log'){const o=add(cyl(.12,.12,.7,8),mat.stem,.1);o.rotation.z=Math.PI/2;}
 else if(t==='veg'){for(let i=0;i<3;i++){const c=add(G.cone(.05,.3,6),MC(0xf28c28),.08);c.rotation.z=Math.PI/2;c.position.z=(i-1)*.08;}const l=add(G.ico(.11,0),MC(0x6ab04c),.12);l.position.x=.17;}
 else if(t==='burger'){add(plateGeo,mat.white,0);add(cyl(.13,.14,.07,12),MC(0xd98c3f),.05);add(cyl(.14,.14,.04,12),MC(0x6b3a1f),.1);add(G.sph(.14,12,6,0,Math.PI*2,0,Math.PI/2),MC(0xe6a24f),.12);}
 else if(t==='salad'){add(bowlGeo,mat.white,.06);for(let i=0;i<4;i++){const l=add(G.ico(.07,0),MC(i%2?0x7cc24a:0xe04a3a),.14);l.position.x=(i-1.5)*.05;}}
 else if(t==='soup'){add(bowlGeo,mat.white,.06);add(cyl(.15,.15,.02,14),MC(0xe8862f),.12);}
 else if(t==='meat'){const o=add(G.sph(.16,10,8),MC(0x9b3b2a),.12);o.scale.set(1.3,.8,1);const b=add(cyl(.03,.03,.3,6),mat.white,.12);b.rotation.z=Math.PI/2;b.position.x=.22;}
 else if(t==='mush'){add(cyl(.05,.06,.16,8),mat.white,.08);add(G.sph(.13,10,6,0,Math.PI*2,0,Math.PI/2),MC(0xd8362a),.15);for(let i=0;i<3;i++){const d=add(G.sph(.025,6,4),mat.white,.24);d.position.x=(i-1)*.06;}}
 else if(t==='goulash'){add(bowlGeo,mat.white,.06);add(cyl(.15,.15,.02,14),MC(0x7a2e1a),.12);}
 else if(t==='lachs'){add(plateGeo,mat.white,0);const f=add(bx(.22,.06,.12),MC(0xf08a5d),.05);f.rotation.y=.4;add(G.sph(.05,8,6),MC(0xfff6e0),.1).position.x=.08;add(cyl(.06,.06,.01,10),MC(0x7cc24a),.02).position.set(-.1,.02,.06);}
 else if(t==='tartar'){add(plateGeo,mat.white,0);add(cyl(.08,.08,.06,14),MC(0x8f1f24),.04);for(let i=0;i<3;i++){const b=add(G.sph(.022,6,4),MC(0x1d1a17),.08);b.position.x=(i-1)*.04;}}
 else if(t==='wagyu'){add(plateGeo,mat.white,0);add(cyl(.13,.13,.01,14),MC(0x4a2716),.02);add(bx(.16,.06,.1),MC(0x6b3a22),.06);add(G.sph(.02,6,4),MC(0x1d1a17),.11);}
 else if(t==='hummer'){add(plateGeo,mat.white,0);add(cyl(.14,.14,.01,14),MC(0xf2b632),.02);const h=add(new T.TorusGeometry(.08,.03,6,10,Math.PI),MC(0xd8361f),.06);h.rotation.x=-Math.PI/2;}
 else if(t==='kaviar'){add(plateGeo,mat.gold,0);add(cyl(.08,.08,.06,12),MC(0xe8d6a8),.04);const k=add(G.sph(.06,10,6),MC(0x141414),.09);k.scale.y=.4;add(cyl(.02,.02,.001,6),mat.gold,.12);}
 else if(t==='pizza'){add(plateGeo,mat.white,0);add(cyl(.19,.19,.03,16),MC(0xe9c46a),.03);add(cyl(.16,.16,.01,16),MC(0xc8412f),.05);for(let i=0;i<4;i++){const s=add(G.sph(.025,6,4),MC(0x3d7a2e),.06);s.position.set(Math.cos(i*1.6)*.08,0.06,Math.sin(i*1.6)*.08);}}
 return g;}
function drawItems(a){if(!a.carryG){a.carryG=new T.Group();a.mesh.add(a.carryG);}const g=a.carryG;while(g.children.length)g.remove(g.children[0]);let y=a.mesh.userData.rig?.78:1.05;for(const t of a.items){const m=itemMesh(t);m.position.set(0,y,.45);g.add(m);y+=t==='log'?.22:.18;}}
const countItem=(a,t)=>a.items.filter(x=>x===t).length;
function takeItem(a,t){const i=a.items.indexOf(t);if(i<0)return false;a.items.splice(i,1);drawItems(a);return true;}
