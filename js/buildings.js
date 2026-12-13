// My Perfect Treehouse · buildings.js
// ======================================================= Bauwerke
const pops=[],upperG=[],spinners=[],bobbers=[];
// Ersatzgrafik baut withModel in eine Untergruppe; pop skaliert die ganze Gruppe
function pop(g){g.scale.setScalar(.01);pops.push({g,t:0});}
function sceneGroup(up){const g=new T.Group();scene.add(g);if(up)upperG.push(g);return g;}
const deckMat=mat.plank;
function buildDeck(id){const [x0,x1,z0,z1,Y]=DECK[id],w=x1-x0,d=z1-z0,g=sceneGroup(Y===U);
 mesh(bx(w,.3,d,w/3,d/3),deckMat,(x0+x1)/2,Y-.15,(z0+z1)/2,g);
 mesh(bx(w,.35,.25),mat.dark,(x0+x1)/2,Y-.45,z0+.15,g);mesh(bx(w,.35,.25),mat.dark,(x0+x1)/2,Y-.45,z1-.15,g);
 if(Y===H){const n=Math.ceil((w-.8)/4),stp=(w-.8)/n;for(let i=0;i<=n;i++)for(const z of [z0+.4,z1-.4])mesh(cyl(.2,.24,H-.3,8),mat.wood,x0+.4+i*stp,(H-.3)/2,z,g);}
 else{for(const [px,pz] of [[x0+.3,z0+.3],[x1-.3,z0+.3],[x0+.3,z1-.3],[x1-.3,z1-.3]])mesh(cyl(.18,.22,U-H,8),mat.wood,px,(U+H)/2,pz,g);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,ex=Math.cos(a)*6,ez=Math.sin(a)*5-2,len=Math.hypot(ex,ez,3),s=mesh(cyl(.12,.15,len,6),mat.dark,ex/2,U-1.8,ez/2,g);s.lookAt(ex,U-.3,ez);s.rotateX(Math.PI/2);}
  buildLift();}
 pop(g);buildRails();}
function buildLift(){const g=sceneGroup(),x=-4.2,z=-4.2;
 for(const [dx,dz] of [[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]])mesh(bx(.12,U-H+2.6,.12),mat.dark,x+dx,(H+U+2.6)/2,z+dz,g);
 mesh(bx(1.7,.15,1.7),mat.dark,x,U+2.6,z,g);const wh=mesh(cyl(.35,.35,.1,16),mat.metal,x,U+2.85,z,g);wh.rotation.x=Math.PI/2;
 for(const Y of [H,U]){const p=mesh(bx(1.3,.08,1.3),MC(0xb9824a),x,Y+.04,z,g);p.castShadow=false;}
 const rope=mesh(cyl(.02,.02,U-H+2.6,4),MC(0xd9c79a),x,(H+U+2.6)/2,z,g);rope.castShadow=false;
 const sg=mesh(new T.PlaneGeometry(1.4,.35),new T.MeshStandardMaterial({map:signTex('AUFZUG',30)}),x,H+2.3,z+.8,g);sg.castShadow=false;}
let railGs={};
const postI=new T.InstancedMesh(cyl(.06,.07,1,6),mat.dark,1200);postI.castShadow=true;postI.count=0;scene.add(postI);
const upPostI=new T.InstancedMesh(cyl(.06,.07,1,6),mat.dark,400);upPostI.castShadow=true;upPostI.count=0;scene.add(upPostI);upperG.push(upPostI);
function buildRails(){for(const Y of [H,U]){if(railGs[Y]){scene.remove(railGs[Y]);const i=upperG.indexOf(railGs[Y]);if(i>=0)upperG.splice(i,1);}railGs[Y]=sceneGroup(Y===U);}
 const cnt={};cnt[H]=0;cnt[U]=0;const m4=new T.Matrix4();
 const built=Object.keys(DECK).filter(B);
 for(const k of built){const [x0,x1,z0,z1,Y]=DECK[k];const pi=Y===U?upPostI:postI,g=railGs[Y];
  const open=(x,z)=>built.some(j=>DECK[j][4]===Y&&inRect(DECK[j],x,z))||(Y===H&&x>-1.2&&x<1.2&&z>4.9&&z<5.8);
  const post=(x,z)=>{if(cnt[Y]<pi.instanceMatrix.count){m4.makeTranslation(x,Y+.5,z);pi.setMatrixAt(cnt[Y]++,m4);}};
  for(const [ax,az,bx2,bz,nx,nz] of [[x0,z0,x1,z0,0,-1],[x0,z1,x1,z1,0,1],[x0,z0,x0,z1,-1,0],[x1,z0,x1,z1,1,0]]){
   const L=Math.hypot(bx2-ax,bz-az),seg=Math.round(L);let rs=-1;
   const flush=i=>{if(rs<0)return;const t0=rs/seg,t1=i/seg,cx=ax+(bx2-ax)*(t0+t1)/2,cz=az+(bz-az)*(t0+t1)/2,len=L*(t1-t0);
    for(const y of [Y+.95,Y+.5])mesh(bx(nx?.08:len,.08,nx?len:.08),mat.wood,cx,y,cz,g);post(ax+(bx2-ax)*t1,az+(bz-az)*t1);rs=-1;};
   for(let i=0;i<seg;i++){const mx=ax+(bx2-ax)*(i+.5)/seg,mz=az+(bz-az)*(i+.5)/seg;
    if(open(mx+nx*.4,mz+nz*.4))flush(i);else{if(rs<0)rs=i;post(ax+(bx2-ax)*i/seg,az+(bz-az)*i/seg);}}
   flush(seg);}}
 postI.count=cnt[H];postI.instanceMatrix.needsUpdate=true;upPostI.count=cnt[U];upPostI.instanceMatrix.needsUpdate=true;}
function buildRamp(){const g=sceneGroup(),L=Math.hypot(RZ1-RZ0,H),ang=Math.atan2(H,RZ1-RZ0),cz=(RZ0+RZ1)/2;
 const sl=mesh(bx(2.2,.22,L,1,L/3),deckMat,0,H/2-.1,cz,g);sl.rotation.x=ang;
 for(let i=1;i<14;i++){const z=RZ0+i*(RZ1-RZ0)/14;mesh(bx(2.2,.06,.08),mat.dark,0,rampY(z)+.03,z,g);}
 for(const x of [-1.15,1.15]){const r=mesh(bx(.08,.08,L),mat.wood,x,H/2+.9,cz,g);r.rotation.x=ang;for(let i=0;i<=4;i++){const z=RZ0+i*(RZ1-RZ0)/4;mesh(cyl(.06,.07,.95,6),mat.dark,x,rampY(z)+.45,z,g);}}
 for(const x of [-1,1])mesh(cyl(.2,.24,H,8),mat.wood,x,H/2,RZ0+.3,g);pop(g);}
function buildWood(){const g=sceneGroup(),p=spotById.wood.pos;for(let i=0;i<9;i++){const r=i<4?0:i<7?1:2,k=i<4?i:i<7?i-4:i-7,l=mesh(cyl(.28,.28,2.6,10),mat.stem,p.x-1+k*.6+r*.3,.28+r*.5,p.z-2,g);l.rotation.z=Math.PI/2;}pop(g);}
function buildSaw(){const g=sceneGroup(),p=spotById.saw.pos;mesh(bx(2.2,.15,.9),mat.wood,p.x,.9,p.z-2,g);for(const dx of [-.9,.9])for(const dz of [-.3,.3])mesh(bx(.12,.9,.12),mat.dark,p.x+dx,.45,p.z-2+dz,g);
 const bl=mesh(cyl(.45,.45,.04,24),mat.metal,p.x,1.15,p.z-2,g);bl.rotation.x=Math.PI/2;for(let i=0;i<6;i++)mesh(bx(1.6,.08,.3),mat.light,p.x+.2,.12+i*.09,p.z-.9,g);pop(g);}
const piles=[];
function mkPile(x,y,z){const g=new T.Group();g.position.set(x,y,z);scene.add(g);const p={pos:V(x,y,z),v:0,g,shown:-1};piles.push(p);return p;}
const coinGeo=cyl(.16,.16,.05,14);
function drawPile(p){const n=p.v>0?Math.min(14,1+Math.floor(p.v/8)):0;if(n===p.shown)return;p.shown=n;while(p.g.children.length)p.g.remove(p.g.children[0]);for(let i=0;i<n;i++){const c=new T.Mesh(coinGeo,mat.gold);c.castShadow=true;c.position.set((i%3-1)*.12,.03+Math.floor(i/3)*.055,(i%2)*.1);p.g.add(c);}}
let deskPile,wcPile,parkPile,kioskPile,fashionPile,poolPile,zooPile;
function buildRec(){const g=sceneGroup(),z=3.15;
 mesh(bx(4,1,.6,2,1),deckMat,0,H+.5,z,g);mesh(bx(4.2,.08,.75),mat.dark,0,H+1.02,z,g);
 for(const x of [-1.9,1.9])mesh(cyl(.07,.07,2.6,6),mat.dark,x,H+1.3,z+.2,g);
 mesh(new T.PlaneGeometry(2.6,.65),new T.MeshStandardMaterial({map:signTex('REZEPTION')}),0,H+2.35,z+.22,g).castShadow=false;
 mesh(new T.SphereGeometry(.12,12,8,0,Math.PI*2,0,Math.PI/2),mat.gold,-1.2,H+1.06,z,g);
 mesh(cyl(.18,.14,.3,10),mat.red,-1.7,H+1.2,z,g);mesh(new T.IcosahedronGeometry(.22,0),mat.green,-1.7,H+1.45,z,g);
 addBlock(-2,2,2.85,3.45,H);deskPile=mkPile(1.4,H+1.06,3.1);pop(g);}
const roomG={};
function wall(g,x0,x1,z0,z1,Y){const w=x1-x0,d=z1-z0;mesh(bx(w,1.6,d,Math.max(w,d)/3,.6),deckMat,(x0+x1)/2,Y+.8,(z0+z1)/2,g);addBlock(x0,x1,z0,z1,Y);}
function buildRoom(r){const Y=r.y,g=sceneGroup(Y===U),th=.14,front=r.s?r.z0:r.z1-th,back=r.s?r.z1-th:r.z0;
 wall(g,r.x0,r.x0+th,r.z0,r.z1,Y);wall(g,r.x1-th,r.x1,r.z0,r.z1,Y);wall(g,r.x0,r.x1,back,back+th,Y);
 wall(g,r.x0,r.cx-.7,front,front+th,Y);wall(g,r.cx+.7,r.x1,front,front+th,Y);
 mesh(bx(1.6,.12,.2),mat.dark,r.cx,Y+1.6,front+th/2,g);
 const f=mesh(bx(r.x1-r.x0-.3,.02,r.z1-r.z0-.3),r.suite?MC(0xe8d7b0):mat.cream,r.cx,Y+.01,(r.z0+r.z1)/2,g);f.castShadow=false;
 const dg=new T.Group();g.add(dg);r.dirtyG=dg;
 const bl=mesh(bx(1.3,.12,1.1),MC(0xb3aa98),r.cx+.1,Y+.68,r.bed.z,dg);bl.rotation.y=.6;bl.rotation.z=.1;
 for(let i=0;i<4;i++)mesh(bx(.25,.15,.2),MC(0x8a6a44),r.cx-1.3+i*.8,Y+.08,(r.z0+r.z1)/2+(i%2?.6:-.4),dg);
 const st=flat(mesh(new T.CircleGeometry(.5,16),M(0x6b5030,{transparent:true,opacity:.6}),r.cx+1,Y+.03,(r.z0+r.z1)/2,dg));
 dg.visible=false;roomG[r.id]=g;r.state='free';furnish(r);if(S.shop.flowerbox)flowerBox(r);pop(g);}
function furnish(r){const old=roomG[r.id].getObjectByName('furn');if(old)roomG[r.id].remove(old);const g=new T.Group();g.name='furn';roomG[r.id].add(g);
 const Y=r.y,t=S.tier[r.id]||1,dir=r.s?1:-1,bz=r.bed.z,bw=r.suite?2.3:t===1?1.05:t===2?1.65:1.85,cx=r.cx;
 if(furnReady()){realFurnish(r,g,Y,t,dir,bz,bw,cx);return;}
 mesh(bx(bw+.12,.35,2.1),r.suite?MC(0x7a4a2a):mat.wood,cx,Y+.25,bz,g);mesh(bx(bw,.18,1.95),mat.white,cx,Y+.5,bz,g);
 mesh(bx(bw,.06,1.3),MC(r.suite?0x7a1f6a:[0x5b8c5a,0x3f6f9a,0x9b3d4a,0x2f5e7a,0xb08a2a][t-1]),cx,Y+.6,bz-dir*.3,g);
 for(let i=0;i<(t===1&&!r.suite?1:2);i++)mesh(bx(t===1&&!r.suite?.7:.65,.14,.35),mat.cream,cx+(t===1&&!r.suite?0:(i?.42:-.42)),Y+.66,bz+dir*.75,g);
 mesh(bx(bw+.12,.8,.12),mat.dark,cx,Y+.6,bz+dir*1.05,g);
 mesh(bx(t===1?1.4:2.2,.015,1.1),MC([0xc9a36a,0xb85c38,0x6a4a8a,0x2f5e7a,0xb08a2a][t-1]),cx,Y+.03,bz-dir*1.6,g).castShadow=false;
 const ns=x=>{mesh(bx(.45,.5,.45),mat.wood,x,Y+.25,bz+dir*.75,g);mesh(cyl(.05,.07,.3,8),mat.dark,x,Y+.65,bz+dir*.75,g);mesh(cyl(.12,.17,.18,10),mat.glow,x,Y+.85,bz+dir*.75,g);};
 ns(cx+bw/2+.4);if(t>=2||r.suite)ns(cx-bw/2-.4);
 if(t>=2){mesh(cyl(.2,.15,.35,10),mat.red,r.x0+.45,Y+.18,(r.z0+r.z1)/2-dir*.6,g);mesh(new T.IcosahedronGeometry(.32,0),mat.green,r.x0+.45,Y+.55,(r.z0+r.z1)/2-dir*.6,g);
  mesh(bx(.04,.6,.9),MC(0x3a6fb0),r.x1-.17,Y+1.05,bz,g).castShadow=false;}
 if(t>=3){for(const dx of [-1,1])for(const dz of [-1,1])mesh(cyl(.05,.05,2,6),r.suite?mat.gold:mat.dark,cx+dx*(bw/2+.03),Y+1,bz+dz*1.0,g);
  mesh(bx(bw+.2,.05,2.15),MC(r.suite?0xb02a5a:0xf4e7d0),cx,Y+2,bz,g);
  mesh(bx(.7,.45,.7),MC(0x8a3b4a),r.x1-.6,Y+.25,bz-dir*1.9,g);mesh(bx(.7,.5,.15),MC(0x8a3b4a),r.x1-.6,Y+.6,bz-dir*1.6,g);
  mesh(bx(.6,1.5,.9),mat.wood,r.x0+.45,Y+.75,bz,g);}
 if(r.suite){mesh(bx(1.2,.03,3.2),MC(0xb3202a),cx,Y+.03,bz-dir*2.2,g).castShadow=false;const cr=new T.Group();cr.position.set(cx,Y+1.25,bz+dir*1.1);g.add(cr);mesh(cyl(.25,.25,.15,12,1),mat.gold,0,0,0,cr);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(new T.ConeGeometry(.06,.18,4),mat.gold,Math.cos(a)*.22,.15,Math.sin(a)*.22,cr);}
  if(t>=3){mesh(bx(.9,1.3,.7),MC(0xc9a227),r.x0+1,Y+.65,bz-dir*1.5,g);mesh(cyl(.4,.1,.5,8),mat.glow,cx,Y+2.6,bz-dir*1.6,g);}}}
// Zimmer mit echten Möbeln (Poly Haven). Kopfteile der Modelle zeigen nach -z, Vorderseiten nach +z.
const FURN=['bed1','bed3','nstand2','oillamp','plant','armchair','cabinet','mirror','gcab','chand'];
const furnReady=()=>FURN.every(k=>AS.models[k]);
whenModels(FURN,()=>{for(const r of ROOMS)if(roomG[r.id])furnish(r);});
function realFurnish(r,g,Y,t,dir,bz,bw,cx){const PI=Math.PI,head=dir>0?PI:0,lux=t>=3||r.suite;
 if(t===1&&!r.suite)placeFit('bed1',g,cx,Y,bz,{w:1.2,d:2.15,ry:PI/2});else placeFit('bed3',g,cx,Y,bz,{w:bw+.15,d:2.3,ry:head});
 const ns=x=>{placeFit('nstand2',g,x,Y,bz+dir*.75,{h:.55,ry:head});placeFit('oillamp',g,x,Y+.55,bz+dir*.75,{h:.42});mesh(G.sph(.05,8,6),mat.glow,x,Y+.78,bz+dir*.75,g).castShadow=false;};
 ns(cx+bw/2+.4);if(t>=2||r.suite)ns(cx-bw/2-.4);
 mesh(bx(t===1?1.4:2.2,.015,1.1),MC([0xc9a36a,0xb85c38,0x6a4a8a,0x2f5e7a,0xb08a2a][t-1]),cx,Y+.03,bz-dir*1.6,g).castShadow=false;
 if(t>=2){placeFit('plant',g,r.x0+.45,Y,(r.z0+r.z1)/2-dir*.6,{h:.55});placeFit('mirror',g,r.x1-.12,Y+.7,bz,{h:.85,ry:-PI/2});}
 if(lux){if(t>=4)placeFit('sofa',g,r.x1-.42,Y,bz-dir*1.9,{d:1.6,w:.7,ry:-PI/2});else placeFit('armchair',g,r.x1-.6,Y,bz-dir*1.9,{h:.95,ry:-PI/2});
  placeFit(r.suite||t>=5?'gcab':'cabinet',g,r.x0+.4,Y,r.suite?bz-dir*1.5:bz,{h:r.suite||t>=5?1.7:1.15,d:1.1,ry:PI/2});}
 // Panorama: Kronleuchter und zweite Pflanze. Baumkronen-Traum: Lichterkette rundum
 if(t>=4&&!r.suite){placeFit('chand',g,cx,Y+2.05,bz-dir*1.5,{h:.7});mesh(G.sph(.1,8,6),mat.glow,cx,Y+2.28,bz-dir*1.5,g).castShadow=false;placeFit('plant',g,r.x1-.4,Y,bz+dir*.2,{h:.55});}
 if(t>=5)for(let i=0;i<=10;i++){const x=r.x0+.15+(r.x1-r.x0-.3)*i/10;for(const z of [r.z0+.12,r.z1-.12])mesh(G.sph(.045,6,4),mat.glow,x,Y+2.15+Math.sin(i*.9)*.06,z,g).castShadow=false;}
 if(r.suite){mesh(bx(1.2,.03,3.2),MC(0xb3202a),cx,Y+.03,bz-dir*2.2,g).castShadow=false;const cr=new T.Group();cr.position.set(cx,Y+1.55,bz+dir*1.15);g.add(cr);mesh(cyl(.25,.25,.15,12,1),mat.gold,0,0,0,cr);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(new T.ConeGeometry(.06,.18,4),mat.gold,Math.cos(a)*.22,.15,Math.sin(a)*.22,cr);}
  if(t>=3){const c=placeFit('chand',g,cx,Y+2.05,bz-dir*1.6,{h:.75});mesh(G.sph(.12,8,6),mat.glow,cx,Y+2.3,bz-dir*1.6,g).castShadow=false;}}}
function setDirty(r,d){r.state=d?'dirty':'free';r.cp=0;if(r.dirtyG)r.dirtyG.visible=d;}
const rateMult=()=>.7+.1*S.rating;
// Zimmerstufen: Preisfaktor je Stufe. Stufe 4 ab Level 8, Stufe 5 ab Level 10
const TIER_NAME=['Einfach','Komfort','Luxus','Panorama','Baumkronen-Traum'],TIER_MULT=[1,1.75,3,4.5,6.5];
const tierMax=()=>S.lv>=10?5:S.lv>=8?4:3;
const roomPrice=r=>Math.round(r.base*TIER_MULT[(S.tier[r.id]||1)-1]*amb()*rateMult());
const wc={dirty:false,uses:0,cp:0,dg:null,hk:null};
function buildWC(){const g=sceneGroup(),x=-8,z=8;
 mesh(bx(2.8,.12,2.8),mat.plank,x,.06,z,g);
 const w=(x0,x1,z0,z1)=>{mesh(bx(x1-x0,2.3,z1-z0,1,1),deckMat,(x0+x1)/2,1.15,(z0+z1)/2,g);addBlock(x0,x1,z0,z1,0);};
 w(x-1.4,x-1.25,z-1.4,z+1.4);w(x+1.25,x+1.4,z-1.4,z+1.4);w(x-1.4,x+1.4,z-1.4,z-1.25);w(x-1.4,x-.55,z+1.25,z+1.4);w(x+.55,x+1.4,z+1.25,z+1.4);
 const rf=mesh(new T.ConeGeometry(2.4,1.4,4),MC(0x7a3b2a),x,3,z,g);rf.rotation.y=Math.PI/4;
 mesh(cyl(.25,.22,.45,14),mat.white,x,.35,z-.6,g);mesh(bx(.5,.6,.25),mat.white,x,.6,z-1.0,g);
 const dg=new T.Group();g.add(dg);wc.dg=dg;flat(mesh(new T.CircleGeometry(.55,16),M(0x7a6030,{transparent:true,opacity:.7}),x+.3,.14,z-.1,dg));
 for(let i=0;i<3;i++)mesh(bx(.18,.12,.14),MC(0xe8e8e8),x-.6+i*.5,.18,z+.5,dg);dg.visible=false;
 mesh(cyl(.18,.16,.35,10),M(0x8ab0c8,{transparent:true,opacity:.7}),x+1.6,.5,z+2.2,g);mesh(bx(.5,.35,.5),mat.wood,x+1.6,.17,z+2.2,g);
 wcPile=mkPile(x+1.6,.7,z+2.2);pop(g);}
const slots=[9.2,11.2,13.2,15.2,17.2,19.2,21.2,23.2,25.2].map(x=>({x,car:null}));
const sandMat=M(0xffffff,{map:sandTex}),gravelMat=M(0xffffff,{map:gravelTex});retex(sandMat,'sand',[3,2],{color:0xf0e6d2});retex(gravelMat,'gravel',[14,1]);
function buildPark(){const g=sceneGroup();flat(mesh(new T.PlaneGeometry(20,6.2),sandMat,17.2,.025,10.8,g)).receiveShadow=true;
 flat(mesh(new T.PlaneGeometry(56,4),gravelMat,34,.02,15.6,g)).receiveShadow=true;
 for(let i=0;i<10;i++){const x=8.2+i*2;mesh(cyl(.07,.08,.6,8),mat.stem,x,.3,8.1,g);if(i<9){const l=mesh(cyl(.09,.09,1.1,8),mat.stem,x+1,.09,8.6,g);l.rotation.z=Math.PI/2;}}
 for(let i=0;i<9;i++){const r=mesh(bx(1.95,.03,.03),MC(0xcbb48a),8.2+i*2+1,.55,8.1,g);r.castShadow=false;}
 for(const [x,z] of [[7.6,8.4],[7.6,12.6],[26.8,8.4],[26.8,12.6]]){const b=mesh(G.ico(.6,1),mat.bush,x,.45,z,g);b.scale.y=.8;}
 for(const x of [12.2,18.2,24.2]){mesh(cyl(.06,.06,2.4,6),mat.dark,x,1.2,13.4,g);mesh(bx(.25,.35,.25),mat.glow,x,2.4,13.4,g);}
 mesh(bx(.6,1.2,.5),MC(0x7a5230),7.4,.6,13.6,g);mesh(bx(.7,.08,.6),mat.dark,7.4,1.24,13.6,g);mesh(bx(.36,.25,.05),mat.glow,7.4,.95,13.86,g);
 parkPile=mkPile(7.4,1.32,13.6);pop(g);}
const kitchen={stock:Object.fromEntries(Object.keys(DISHES).map(k=>[k,0])),t:Object.fromEntries(Object.keys(DISHES).map(k=>[k,0])),g:null,sh:'',pantryG:null,psh:-1};
function buildKitchen(){const g=sceneGroup();mesh(bx(4.6,.95,.8,2,1),deckMat,2,H+.47,-13.4,g);mesh(bx(4.8,.08,.95),MC(0xcfc8bd),2,H+.98,-13.4,g);
 mesh(bx(1.3,.12,.7),mat.black,3.2,H+1.06,-13.4,g);mesh(bx(1.5,.9,.9),mat.metal,3.2,H+2.4,-13.5,g);
 for(let i=0;i<4;i++)mesh(cyl(.04,.04,1.6,6),mat.dark,.2+i*1.2,H+1.8,-13.8,g);
 for(const [dx,c] of [[-.9,0x8a5a2f],[-.9,0x8a5a2f]])mesh(bx(1.2,.7,.7),MC(c),-3.9+0*dx,H+.35,-13.4,g);
 mesh(new T.PlaneGeometry(1.4,.35),new T.MeshStandardMaterial({map:signTex('VORRAT',30)}),-3.9,H+1.2,-13.05,g).castShadow=false;
 addBlock(-.3,4.3,-13.8,-13,H);addBlock(-4.5,-3.3,-13.8,-13,H);kitchen.g=new T.Group();g.add(kitchen.g);kitchen.pantryG=new T.Group();g.add(kitchen.pantryG);
 kitchen.extra=new T.Group();g.add(kitchen.extra);kitchenExtras();pop(g);}
function kitchenExtras(){const g=kitchen.extra;if(!g)return;while(g.children.length)g.remove(g.children[0]);
 if(S.shop.salad){mesh(bx(.9,.15,.5),MC(0x9fd17a),.3,H+1.08,-13.4,g);}
 if(S.shop.soup){mesh(cyl(.28,.25,.4,14),mat.metal,1.6,H+1.22,-13.45,g);}
 if(S.shop.goulash){mesh(cyl(.3,.27,.45,14),MC(0x3a3a3a),2.4,H+1.24,-13.45,g);}
 if(S.shop.pizza){const o=mesh(new T.SphereGeometry(.7,14,8,0,Math.PI*2,0,Math.PI/2),MC(0xb0573a),4.85,H,-12.9,g);mesh(cyl(.25,.25,.05,10),mat.black,4.85,H+.35,-12.3,g);addBlock(4.2,5,-13.6,-12.2,H);}}
function drawKitchen(){const sh=JSON.stringify(kitchen.stock);if(sh!==kitchen.sh){kitchen.sh=sh;const g=kitchen.g;while(g.children.length)g.remove(g.children[0]);let i=0;
  for(const d of dishList())for(let k=0;k<Math.min(2,kitchen.stock[d]);k++){const f=itemMesh(d);f.position.set(-.1+(i%8)*.5,H+1.05+Math.floor(i/8)*.2,-13.2);g.add(f);i++;}}
 const pk=S.pantry*1000+S.meat;if(pk!==kitchen.psh){kitchen.psh=pk;const g=kitchen.pantryG;while(g.children.length)g.remove(g.children[0]);for(let i=0;i<Math.min(8,S.pantry);i++){const v=itemMesh('veg');v.position.set(-4.3+(i%4)*.27,H+.72+Math.floor(i/4)*.12,-13.55);g.add(v);}for(let i=0;i<Math.min(8,S.meat);i++){const v=itemMesh('meat');v.position.set(-4.3+(i%4)*.27,H+.72+Math.floor(i/4)*.14,-13.2);g.add(v);}}}
function buildTable(t){const g=sceneGroup();
 withModel('rtable',g,fb=>{mesh(cyl(.75,.75,.08,20),mat.wood,t.x,H+.78,t.z,fb);mesh(cyl(.08,.12,.75,8),mat.dark,t.x,H+.38,t.z,fb);
 for(const dz of [.95,-.95]){mesh(cyl(.25,.25,.08,12),mat.red,t.x,H+.48,t.z+dz,fb);mesh(cyl(.05,.05,.45,6),mat.dark,t.x,H+.22,t.z+dz,fb);}},
 g=>whenModel('chair',()=>{placeFit('rtable',g,t.x,H,t.z,{w:1.5,h:.82});for(const dz of [.95,-.95])placeFit('chair',g,t.x,H,t.z+dz*1.05,{h:.95,ry:dz>0?Math.PI:0});restaurantDeco();}));
 t.pile=mkPile(t.x+.35,H+.85,t.z-.2);t.foodG=new T.Group();t.foodG.position.set(t.x,H+.85,t.z+.25);g.add(t.foodG);t.built=true;pop(g);restaurantDeco();}
let restG=null;
function restaurantDeco(){if(!B('north'))return;if(restG)scene.remove(restG);restG=sceneGroup();const g=restG,t=rtier();
 for(const tb of TABLES){if(!tb.built)continue;
  if(t>=2){mesh(cyl(.8,.8,.3,24,1),MC(t>=4?0xfbf7ee:0xf4efe4),tb.x,H+.69,tb.z,g);/* Oberkante H+.84, Tischplatte H+.82 */if(!AS.models.chair)for(const dz of [.95,-.95]){const b=mesh(bx(.5,.55,.07),MC(t>=4?0x5a2236:0x6b4a2c),tb.x,H+.8,tb.z+dz+Math.sign(dz)*.24,g);}}
  if(t>=3){mesh(cyl(.03,.03,.16,8),mat.white,tb.x-.25,H+.9,tb.z-.15,g);mesh(G.sph(.035,6,4),mat.glow,tb.x-.25,H+1,tb.z-.15,g);mesh(cyl(.05,.04,.14,8),M(0xbfe3f0,{transparent:true,opacity:.6}),tb.x+.25,H+.89,tb.z-.25,g);for(let i=0;i<3;i++)mesh(G.sph(.04,6,4),MC([0xe63946,0xf7d1dc,0xffffff][i]),tb.x+.25+(i-1)*.03,H+1.01,tb.z-.25,g);}
  if(t>=4){for(const dz of [.45,-.45]){mesh(cyl(.17,.17,.012,16),mat.gold,tb.x,H+.852,tb.z+dz,g);mesh(cyl(.025,.03,.14,8),M(0xe8f4f8,{transparent:true,opacity:.55,roughness:.1}),tb.x+.22,H+.915,tb.z+dz,g);}}}
 if(t>=2){for(const [x,z] of [[-4.6,-5.4],[4.6,-5.4],[-4.6,-13.6],[4.6,-13.6]]){mesh(cyl(.05,.06,2.2,8),mat.dark,x,H+1.1,z,g);mesh(bx(.28,.38,.28),mat.glow,x,H+2.3,z,g);}}
 if(t>=3){for(let i=0;i<5;i++)for(const x of [-4.55,4.55]){mesh(cyl(.22,.17,.4,10),MC(0x8a8478),x,H+.2,-6.3-i*1.75,g);mesh(G.ico(.32,1),mat.leaf2,x,H+.62,-6.3-i*1.75,g);}
  const sm=G.sph(.06,6,4);for(let k=0;k<3;k++)for(let i=0;i<=12;i++){const x=-4.5+i*.75,z=-7-k*2.7,y=H+2.6-Math.sin(i/12*Math.PI)*.4;const b=new T.Mesh(sm,mat.glow);b.position.set(x,y,z);g.add(b);}}
 if(t>=4){const fl=flat(mesh(new T.PlaneGeometry(9.6,8.4),MC(0x4a2c1c),0,H+.012,-9.6,g));fl.receiveShadow=true;
  for(const [x,z] of [[-2.6,-9.5],[2.6,-9.5]]){mesh(cyl(.06,.06,2.8,8),mat.gold,x,H+1.4,z,g);const c=mesh(cyl(.45,.15,.3,10),mat.gold,x,H+2.9,z,g);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(G.sph(.06,6,4),mat.glow,x+Math.cos(a)*.42,H+2.75,z+Math.sin(a)*.42,g);}}
  mesh(bx(1.1,.02,3.6),MC(0x9c1c2c),0,H+.02,-4.2,g).castShadow=false;}
 const signTxt=['','','BISTRO','GOURMET','★★★★★ RESTAURANT'][t];
 if(signTxt){mesh(new T.PlaneGeometry(2.8,.6),new T.MeshStandardMaterial({map:signTex(signTxt,t===4?24:32)}),0,H+2.2,-5.05,g).castShadow=false;for(const x of [-1.5,1.5])mesh(cyl(.05,.05,2.4,6),mat.dark,x,H+1.2,-5.05,g);}}
const poolFee=()=>8+3*['deck','kidpool','slide','waterfall'].filter(k=>S.shop[k]).length;
const SLIDE_PATH=[[-26,0,15.3],[-26,4.7,15.3],[-25.2,4.5,13.6],[-25.6,3.6,11.8],[-24.6,2.6,10.4],[-23.3,1.6,10.6],[-21.8,.6,9.8]];
function buildPoolExtra(id){const g=sceneGroup();
 if(id==='deck'){flat(mesh(new T.PlaneGeometry(10.2,3.2),mat.plank,-19,.06,14.8,g)).receiveShadow=true;
  for(const lx of [-23,-13.8]){mesh(bx(.7,.15,1.8),mat.white,lx,.35,14.6,g);mesh(bx(.7,.6,.12),mat.white,lx,.62,15.45,g).rotation.x=-.4;}
  for(const x of [-16.8,-21.2]){mesh(cyl(.05,.05,2.4,6),mat.white,x,1.2,15.9,g);mesh(G.cone(1.5,.55,10),MC(0xf2ede0),x,2.4,15.9,g);}
  for(const x of [-24.2,-13.9])mesh(cyl(.25,.2,.5,10),MC(0x8a8478),x,.25,16.1,g),mesh(G.ico(.35,1),mat.leaf2,x,.75,16.1,g);}
 if(id==='kidpool'){const x=-27.6,z=6.2;mesh(new T.CylinderGeometry(2.1,2.2,.5,28,1,true),mat.stone,x,.25,z,g);mesh(new T.TorusGeometry(2.15,.12,8,28),mat.stone,x,.5,z,g).rotation.x=Math.PI/2;flat(mesh(new T.CircleGeometry(2.1,28),mat.tile,x,.03,z,g));flat(mesh(new T.CircleGeometry(2.05,28),mat.water,x,.35,z,g));
  const d=new T.Group();d.position.set(x+.6,.4,z-.4);g.add(d);mesh(G.sph(.16,10,8),MC(0xffd23f),0,0,0,d).scale.set(1.3,.8,1);mesh(G.sph(.1,8,6),MC(0xffd23f),.16,.14,0,d);mesh(G.cone(.04,.08,6),MC(0xf28c28),.28,.14,0,d).rotation.z=-Math.PI/2;bobbers.push({o:d,y:.4});
  addBlock(x-2.3,x+2.3,z-2.3,z+2.3,0);}
 if(id==='slide'){const p0=SLIDE_PATH[1];for(const [dx,dz] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])mesh(cyl(.08,.08,4.7,8),MC(0xe8e8e8),p0[0]+dx,2.35,p0[2]+dz,g);mesh(bx(1.3,.12,1.3),MC(0x2a9d8f),p0[0],4.7,p0[2],g);
  for(let i=0;i<9;i++)mesh(bx(.6,.06,.06),MC(0xe8e8e8),p0[0],.4+i*.5,p0[2]+.55,g);
  const curve=new T.CatmullRomCurve3(SLIDE_PATH.slice(1).map(p=>V(p[0],p[1]+.15,p[2])));const tube=mesh(new T.TubeGeometry(curve,60,.38,12,false),M(0x2a9dd8,{roughness:.3,side:T.DoubleSide}),0,0,0,g);
  addBlock(p0[0]-.8,p0[0]+.8,p0[2]-.8,p0[2]+.8,0);}
 if(id==='waterfall'){const rk=MC(0x8d877b);for(let i=0;i<14;i++){const a=i/14;mesh(new T.DodecahedronGeometry(.6+R()*.5,0),rk,-21+a*5,.4+Math.sin(a*Math.PI)*1.6*R(),4.4+R()*.5,g);}
  for(let i=0;i<5;i++)mesh(new T.DodecahedronGeometry(.7,0),rk,-20.2+i*.8,2+Math.sin(i/4*Math.PI)*.6,4.3,g);
  const w=mesh(new T.PlaneGeometry(1.4,2),M(0x9fd8f0,{transparent:true,opacity:.6,emissive:0x4aa8d8,emissiveIntensity:.25}),-18.5,1.3,5.15,g);w.castShadow=false;
  for(let i=0;i<6;i++)mesh(G.sph(.18,8,6),M(0xffffff,{transparent:true,opacity:.7}),-19.1+i*.25,.55,5.6,g);addBlock(-21.5,-15.5,3.6,5.2,0);
  mesh(new T.IcosahedronGeometry(.5,1),mat.leaf2,-21.4,2.4,4.5,g);mesh(new T.IcosahedronGeometry(.45,1),mat.leaf,-15.8,1.8,4.5,g);}
 pop(g);}
function showTableFood(t,d){while(t.foodG.children.length)t.foodG.remove(t.foodG.children[0]);if(d)t.foodG.add(itemMesh(d));}
// Garten
const beds=[[-20,20],[-15,20],[-20,24.5],[-15,24.5]].map(([x,z],i)=>({x,z,grow:Math.random(),built:false,node:'GB'+(i+1),plants:null,hk:null}));
function buildBed(b){const g=sceneGroup();mesh(bx(3.6,.3,1.6),mat.wood,b.x,.15,b.z,g);mesh(bx(3.4,.05,1.4),mat.soil,b.x,.31,b.z,g).castShadow=false;
 b.plants=new T.Group();g.add(b.plants);for(let i=0;i<8;i++){const p=new T.Group();p.position.set(b.x-1.35+(i%4)*.9,.33,b.z+(i<4?-.35:.35));const l=new T.Mesh(new T.IcosahedronGeometry(.22,0),MC(i%2?0x5aa63a:0x7cc24a));l.castShadow=true;p.add(l);const f=new T.Mesh(new T.SphereGeometry(.08,8,6),MC(i%3?0xe04a3a:0xf28c28));f.position.set(.12,.15,.05);p.add(f);p.userData.f=f;b.plants.add(p);}
 b.built=true;pop(g);}
function drawBed(b){if(!b.plants)return;const s=.15+.85*Math.min(1,b.grow);b.plants.children.forEach(p=>{p.scale.setScalar(s);p.userData.f.visible=b.grow>=1;});}
function buildGarden(n){const g=sceneGroup();if(n===1){buildBed(beds[0]);buildBed(beds[1]);mesh(bx(1,1,1),MC(0x6b4a2c),-23,.5,20,g);for(let i=0;i<10;i++)mesh(cyl(.04,.04,.9,4),mat.dark,-22.5+i*1.1,.45,18.6,g);}
 else{buildBed(beds[2]);buildBed(beds[3]);for(let i=0;i<5;i++){mesh(cyl(.04,.05,1.8,6),MC(0x4f7a2e),-12.8,.9,18.8+i*1.6,g);mesh(cyl(.22,.22,.06,12),MC(0xffc933),-12.8,1.85,19+i*1.6,g).rotation.x=1.2;}
  for(let i=0;i<14;i++){const a=i*.6,r=.2+i*.07;mesh(new T.DodecahedronGeometry(.16,0),mat.stone,-23.2+Math.cos(a)*r,.1+i*.035,24.5+Math.sin(a)*r,g);}}
 pop(g);}
// Pool
const pool={dirty:false,uses:0,cp:0,leaves:null,hk:null};
function buildPool(){const g=sceneGroup(),x0=-22.5,x1=-14.5,z0=5.5,z1=12.5,cx=(x0+x1)/2,cz=(z0+z1)/2;
 for(const [x,z,w,d] of [[cx,z0-.25,x1-x0+1,.5],[cx,z1+.25,x1-x0+1,.5],[x0-.25,cz,.5,z1-z0],[x1+.25,cz,.5,z1-z0]])mesh(bx(w,.7,d),mat.stone,x,.35,z,g);
 flat(mesh(new T.PlaneGeometry(x1-x0,z1-z0),mat.tile,cx,.03,cz,g));
 for(const [x,z,w,d,ry] of [[cx,z0,x1-x0,.6,0],[cx,z1,x1-x0,.6,0],[x0,cz,z1-z0,.6,Math.PI/2],[x1,cz,z1-z0,.6,Math.PI/2]]){const p=mesh(new T.PlaneGeometry(w,d),mat.tile,x,.3,z,g);p.rotation.y=ry+(z===z0||x===x0?0:Math.PI);p.material=mat.tile;p.material.side=T.DoubleSide;}
 const w=flat(mesh(new T.PlaneGeometry(x1-x0,z1-z0),mat.water,cx,.5,cz,g));pool.water=w;
 pool.leaves=new T.Group();g.add(pool.leaves);for(let i=0;i<14;i++){const l=flat(mesh(new T.CircleGeometry(.12,5),MC(i%2?0x8a6a2c:0x6a8a2c),rnd(x0+.4,x1-.4),.52,rnd(z0+.4,z1-.4),pool.leaves));}pool.leaves.visible=false;
 for(const lx of [-20.5,-18,-15.5]){mesh(bx(.7,.15,1.8),mat.white,lx,.35,14.4,g);mesh(bx(.7,.6,.12),mat.white,lx,.62,15.25,g).rotation.x=-.4;for(const dx of [-.3,.3])mesh(bx(.06,.3,1.6),mat.metal,lx+dx,.15,14.4,g);}
 mesh(cyl(.05,.05,2.5,6),mat.white,-23.5,1.25,14.5,g);mesh(new T.ConeGeometry(1.6,.6,10),MC(0xe8553f),-23.5,2.5,14.5,g);
 for(const dx of [-.3,.3])mesh(bx(.05,1.3,.05),mat.metal,x1-.4+dx,.2,z1-.1,g);
 addBlock(x0-.5,x1+.5,z0-.5,z1+.5,0);poolPile=mkPile(-13.8,.35,12.9);pop(g);}
// Streichelzoo
const zoo={feed:1,animals:[],cp:0,hk:null,petT:0};
function animalMesh(k){const g=new T.Group();const leg=(x,z,h,c)=>mesh(cyl(.05,.05,h,6),MC(c),x,h/2,z,g);
 if(k==='sheep'){const b=mesh(G.ico(.42,1),MC(0xf2efe6),0,.62,0,g);b.scale.set(1,.85,1.35);mesh(bx(.24,.26,.3),MC(0x2a2a2a),0,.75,.55,g);for(const [x,z] of [[-.2,-.3],[.2,-.3],[-.2,.3],[.2,.3]])leg(x,z,.4,0x2a2a2a);}
 else if(k==='goat'){mesh(bx(.42,.42,.85),MC(0xd8c3a0),0,.65,0,g);mesh(bx(.24,.28,.36),MC(0xd8c3a0),0,.95,.5,g);for(const x of [-.08,.08]){const h=mesh(G.cone(.04,.2,5),MC(0x6b5a40),x,1.18,.45,g);h.rotation.x=-.4;}mesh(bx(.06,.14,.06),MC(0xf4f1ea),0,.8,.66,g);for(const [x,z] of [[-.16,-.3],[.16,-.3],[-.16,.3],[.16,.3]])leg(x,z,.45,0x6b5a40);}
 else if(k==='pig'){mesh(bx(.48,.42,.8),MC(0xf2a7b5),0,.5,0,g);mesh(cyl(.09,.09,.08,10),MC(0xe8899a),0,.52,.44,g).rotation.x=Math.PI/2;for(const [x,z] of [[-.16,-.28],[.16,-.28],[-.16,.28],[.16,.28]])leg(x,z,.3,0xe8899a);}
 else{mesh(G.sph(.17,10,8),MC(0xb08a62),0,.17,0,g);mesh(G.sph(.11,10,8),MC(0xb08a62),0,.3,.14,g);for(const x of [-.05,.05])mesh(bx(.04,.18,.03),MC(0xb08a62),x,.46,.12,g);mesh(G.sph(.05,6,4),mat.white,0,.2,-.17,g);}
 g.traverse(o=>{o.castShadow=true;});scene.add(g);return g;}
const PEN=[16,27,-7,3];
function buildZoo(){const g=sceneGroup();const [x0,x1,z0,z1]=PEN;flat(mesh(new T.PlaneGeometry(x1-x0,z1-z0),MC(0x8f7a4a),(x0+x1)/2,.015,(z0+z1)/2,g));
 for(const [ax,az,bx2,bz] of [[x0,z0,x1,z0],[x0,z1,x1,z1],[x0,z0,x0,z1],[x1,z0,x1,z1]]){const L=Math.hypot(bx2-ax,bz-az);for(let i=0;i<=L;i++){const t=i/L;mesh(cyl(.07,.08,1.1,6),mat.wood,ax+(bx2-ax)*t,.55,az+(bz-az)*t,g);}
  for(const y of [.45,.9]){const r=mesh(bx(Math.abs(bx2-ax)||.06,.08,Math.abs(bz-az)||.06),mat.light,(ax+bx2)/2,y,(az+bz)/2,g);}}
 addBlock(x0-.05,x1+.05,z0-.05,z0+.05,0);addBlock(x0-.05,x1+.05,z1-.05,z1+.05,0);addBlock(x0-.05,x0+.05,z0,z1,0);addBlock(x1-.05,x1+.05,z0,z1,0);
 mesh(bx(1.4,.35,.6),mat.wood,26.3,.3,3.6,g);zoo.hay=mesh(bx(1.2,.1,.4),MC(0xe2c35a),26.3,.5,3.6,g);
 mesh(cyl(.6,.6,1,10),MC(0xe2c35a),17.5,.5,-5.5,g).rotation.z=Math.PI/2;mesh(bx(2.5,1.8,2),mat.wood,25,.9,-5.6,g);mesh(new T.ConeGeometry(2,1,4),MC(0x7a3b2a),25,2.3,-5.6,g).rotation.y=Math.PI/4;
 mesh(new T.PlaneGeometry(2.2,.5),new T.MeshStandardMaterial({map:signTex('STREICHELZOO',26)}),21.5,1.3,3.08,g).castShadow=false;
 for(const k of ['alpaca','alpaca','donkey','donkey','pony']){const m=new T.Group(),fb=animalMesh(k==='alpaca'?'goat':k==='donkey'?'sheep':'pig');scene.remove(fb);m.add(fb);scene.add(m);animalAttach(m,k,{alpaca:1.75,donkey:1.35,pony:1.45}[k],fb);const a={k,mesh:m,pos:V(rnd(17,26),0,rnd(-6,2)),tgt:null,t:0,sp:.8};m.position.copy(a.pos);zoo.animals.push(a);}
 zooPile=mkPile(21.5,.75,3.4);pop(g);}
function updZoo(dt){if(!B('zoo'))return;zoo.feed=Math.max(0,zoo.feed-dt*.0025);zoo.hay.scale.y=.2+zoo.feed*3;zoo.hay.visible=zoo.feed>.05;
 const lure=[];if(P.pos.y<.5&&P.pos.z>3.2&&P.pos.z<5.5&&P.pos.x>PEN[0]&&P.pos.x<PEN[1])lure.push(P.pos);for(const g of guests)if(g.zoo)lure.push(g.pos);
 for(const a of zoo.animals){a.t-=dt;if(!a.tgt||a.t<=0){if(lure.length&&Math.random()<.6){const l=pick(lure);a.tgt=V(Math.min(PEN[1]-.6,Math.max(PEN[0]+.6,l.x+rnd(-1.2,1.2))),0,PEN[3]-.6-rnd(0,.5));}else a.tgt=V(rnd(PEN[0]+.8,PEN[1]-.8),0,rnd(PEN[2]+.8,PEN[3]-.8));a.t=rnd(3,7);}
  tv.subVectors(a.tgt,a.pos);const L=tv.length();if(L>.1){a.pos.addScaledVector(tv,Math.min(1,a.sp*dt/L));a.mesh.rotation.y=Math.atan2(tv.x,tv.z);animalTick(a.mesh,dt,a.sp,{walkRef:.9,graze:.6});}else animalTick(a.mesh,dt,0,{graze:.6});
  a.mesh.position.x=a.pos.x;a.mesh.position.z=a.pos.z;}}
// Kiosk, Modegeschäft
const sellers=[];
function buildKiosk(){const g=sceneGroup(),x=6.5,z=25.5;mesh(bx(2.2,2,3),MC(0xd9a066),x,1,z,g);mesh(bx(.3,.12,3.2),mat.wood,x-1.2,1.1,z,g);
 for(let i=0;i<6;i++)mesh(bx(.9,.06,.55),MC(i%2?0xffffff:0xe05a3a),x-1.4,2.25-.02*i,z-1.37+i*.55,g).rotation.z=-.35;
 mesh(bx(2.4,.15,3.4),MC(0x7a3b2a),x,2.1,z,g);for(let i=0;i<4;i++)mesh(cyl(.08,.08,.2,8),MC([0xf2a900,0xf15bb5,0x7cc24a,0xffffff][i]),x-1.25,1.27,z-.9+i*.6,g);
 mesh(new T.PlaneGeometry(1.8,.45),new T.MeshStandardMaterial({map:signTex('KIOSK')}),x-1.12,2.55,z,g).rotation.y=-Math.PI/2;
 kioskPile=mkPile(x-1.25,1.2,z+1.2);addBlock(x-1.1,x+1.1,z-1.5,z+1.5,0);
 const s=agent(person(0xe05a3a,pick(SKIN),pick(HAIR),{cap:0xe05a3a,model:'casualM',shirt:'Shirt'}),V(x-.4,0,z),1);s.role='kiosk';s.nameEl=mkEl('','nm');s.yaw=-Math.PI/2;s.mesh.rotation.y=-Math.PI/2;sellers.push(s);pop(g);}
function buildFashion(){const g=sceneGroup(),x0=12.5,x1=17.5,z0=19.5,z1=24.5;
 mesh(bx(x1-x0,.12,z1-z0),MC(0xeee4d3),(x0+x1)/2,.06,(z0+z1)/2,g);
 const w=(a,b,c,d)=>{mesh(bx(b-a,2.4,d-c,1,1),MC(0xf1e3cf),(a+b)/2,1.2,(c+d)/2,g);addBlock(a,b,c,d,0);};
 w(x0,x1,z0,z0+.15);w(x0,x1,z1-.15,z1);w(x1-.15,x1,z0,z1);w(x0,x0+.15,z0,21.3);w(x0,x0+.15,22.7,z1);
 for(let i=0;i<3;i++){mesh(cyl(.03,.03,1.5,6),mat.metal,14+i*1.3,.75,20.3,g);for(let k=0;k<4;k++)mesh(bx(.4,.55,.06),MC(pick([0x3f6f9a,0xc0463a,0x6a994e,0xe9c46a,0x9b5de5])),14+i*1.3-.3+k*.2,1.1,20.4,g);}
 for(const [x,z] of [[16.6,23.5],[14.2,23.6]]){mesh(cyl(.18,.2,1.1,10),MC(0xe8e0d0),x,.55,z,g);mesh(new T.SphereGeometry(.18,10,8),MC(0xe8e0d0),x,1.3,z,g);mesh(cyl(.26,.3,.7,10),MC(pick([0xb02a5a,0x2a9d8f])),x,.95,z,g);}
 mesh(bx(1.2,.9,.6),mat.wood,16.3,.45,21.5,g);
 mesh(new T.PlaneGeometry(2.6,.55),new T.MeshStandardMaterial({map:signTex('MODE',34)}),x0-.02,2.7,22,g).rotation.y=-Math.PI/2;mesh(bx(.1,.6,2.8),MC(0x7a4e26),x0-.1,2.7,22,g);
 fashionPile=mkPile(16.3,.95,21.5);
 const s=agent(person(0x2a2a2a,pick(SKIN),pick(HAIR),{model:'suitM'}),V(16.3,0,22.3),1);s.role='fashion';s.nameEl=mkEl('','nm');s.yaw=Math.PI;s.mesh.rotation.y=Math.PI;sellers.push(s);pop(g);}
function flowerBox(r){if(!roomG[r.id]||roomG[r.id].getObjectByName('fb'))return;const g=new T.Group();g.name='fb';roomG[r.id].add(g);const z=r.s?r.z1+.15:r.z0-.15;
 mesh(bx(1.6,.25,.25),mat.wood,r.cx,r.y+1.1,z,g);for(let i=0;i<6;i++)mesh(new T.SphereGeometry(.09,6,4),MC([0xe63946,0xffd23f,0xf15bb5][i%3]),r.cx-.6+i*.24,r.y+1.3,z,g);}

// Deko
const DECO={
 sign:()=>{const g=sceneGroup();mesh(cyl(.08,.08,2,6),mat.dark,2.4,1,22,g);const t=ctex(256,96,(c,w,h)=>{c.fillStyle='#e8c88f';c.fillRect(0,0,w,h);c.strokeStyle='#6b4020';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#3b2a14';c.font='900 30px Nunito,system-ui';c.textAlign='center';c.fillText('Baumhaus',w/2,42);c.fillText('Hotel',w/2,78);});mesh(bx(1.6,.6,.08),new T.MeshStandardMaterial({map:t}),2.4,1.9,22,g);pop(g);},
 plants:()=>{const g=sceneGroup();for(const [x,z] of [[-4.4,4.4],[4.4,4.4],[-1.6,4.6],[1.6,4.6]]){mesh(cyl(.3,.22,.5,10),MC(0xb5653a),x,H+.25,z,g);mesh(new T.IcosahedronGeometry(.42,1),mat.leaf2,x,H+.8,z,g);}pop(g);},
 lanterns:()=>{const g=sceneGroup();const L=(x,y,z)=>{mesh(cyl(.03,.03,.6,4),mat.dark,x,y+.3,z,g);const lg=new T.Group();g.add(lg);withModel('lantern',lg,fb=>mesh(bx(.22,.3,.22),mat.glow,x,y-.1,z,fb),lg=>{placeModel('lantern',lg,x,y-.3,z,.42);mesh(G.sph(.06,8,6),mat.glow,x,y-.12,z,lg).castShadow=false;});};for(const z of [6.5,8.5,10.5])for(const x of [-1.2,1.2])L(x,rampY(z)+1.3,z);for(const [x,z] of [[-5,5],[5,5],[-5,-5],[5,-5]])L(x,H+1.3,z);pop(g);},
 flowers:()=>{const g=sceneGroup();const cs=[0xe63946,0xffd23f,0xf15bb5,0xffffff,0x9b5de5],F=[];for(let i=0;i<80;i++){const side=i%2?1:-1;F.push([side*(2.1+Math.random()*1.4),19+Math.random()*16]);}
  withModel('sorrel',g,fb=>F.forEach(([x,z],i)=>mesh(new T.SphereGeometry(.12,6,4),MC(cs[i%5]),x,.15,z,fb)),g=>instModel('sorrel',F.map(([x,z],i)=>({x,z,w:.5+Math.random()*.3,hmax:.4,ry:i,v:i})),{parent:g,shadow:false}));pop(g);},
 lights:()=>{const g=sceneGroup();const sm=new T.SphereGeometry(.07,6,4);for(const [ex,ez] of [[-5,5],[5,5],[-14,0],[14,0],[0,-14]]){for(let i=1;i<14;i++){const t=i/14,y=H+4.5*(1-t)+2*t-Math.sin(t*Math.PI)*.9;const b=new T.Mesh(sm,mat.glow);b.position.set(ex*t,y,ez*t);g.add(b);}}pop(g);},
 hammock:()=>{const g=sceneGroup();for(const z of [28,32])mesh(cyl(.18,.22,3,8),mat.stem,-9,1.5,z,g);mesh(bx(.9,.08,3.6),MC(0xd9534f),-9,.9,30,g);for(let i=0;i<5;i++)mesh(bx(.92,.02,.1),mat.white,-9,.95,28.6+i*.7,g);pop(g);},
 fire:()=>{const g=sceneGroup();const x=-5,z=22;withModel('firepit',g,fb=>{for(let i=0;i<8;i++){const a=i/8*Math.PI*2;mesh(new T.IcosahedronGeometry(.22,0),MC(0x888888),x+Math.cos(a)*.7,.12,z+Math.sin(a)*.7,fb);}},g=>{const m=placeModel('firepit',g,x,0,z,.45);const k=1.7/Math.max(AS.size.firepit.x,AS.size.firepit.z)/m.scale.x;if(k<1)m.scale.multiplyScalar(k);});mesh(new T.ConeGeometry(.35,.8,6),mat.glow,x,.4,z,g);for(const [dx,dz,r] of [[0,-2.2,0],[2.2,0,Math.PI/2],[-2.2,0,Math.PI/2]]){const b=mesh(cyl(.25,.25,2,8),mat.stem,x+dx,.25,z+dz,g);b.rotation.z=Math.PI/2;b.rotation.y=r;}pop(g);},
 birdhouse:()=>{const g=sceneGroup();mesh(cyl(.05,.05,2,6),mat.dark,3.2,1,28,g);mesh(bx(.4,.4,.4),MC(0xc98d4f),3.2,2.1,28,g);mesh(new T.ConeGeometry(.35,.3,4),MC(0x7a3b2a),3.2,2.45,28,g).rotation.y=Math.PI/4;pop(g);},
 gnomes:()=>{const g=sceneGroup(),P5=[[6,31],[7.5,33.5],[10,31.5],[-13,19],[-11.5,27]];withModel('gnome',g,fb=>{for(const [x,z] of P5){const g=fb;mesh(cyl(.12,.15,.3,8),MC(0x3f6f9a),x,.15,z,g);mesh(new T.SphereGeometry(.1,8,6),MC(0xffdbac),x,.38,z,g);mesh(new T.ConeGeometry(.12,.3,8),MC(0xc0392b),x,.6,z,g);mesh(new T.SphereGeometry(.09,8,6),mat.white,x,.32,z+.08,g);}},g=>{for(const [x,z] of P5)placeModel('gnome',g,x,0,z,.75,Math.atan2(-x,40-z));});pop(g);},
 pond:()=>{const g=sceneGroup();const w=flat(mesh(new T.CircleGeometry(2.6,24),mat.water,8.5,.04,32.5,g));for(let i=0;i<10;i++){const a=i/10*Math.PI*2;mesh(new T.DodecahedronGeometry(.3,0),mat.stone,8.5+Math.cos(a)*2.7,.1,32.5+Math.sin(a)*2.7,g);}for(let i=0;i<5;i++)flat(mesh(new T.CircleGeometry(.25,10),MC(0x3d8a3a),8.5+rnd(-1.5,1.5),.06,32.5+rnd(-1.5,1.5),g));mesh(new T.SphereGeometry(.08,6,4),MC(0xf3a6c8),8,.12,32,g);addBlock(6,11,30,35,0);pop(g);},
 torches:()=>{const g=sceneGroup();for(let z=14;z<=40;z+=4.5)for(const x of [-2.1,2.1]){mesh(cyl(.04,.05,1.3,6),mat.dark,x,.65,z,g);mesh(new T.ConeGeometry(.09,.25,6),mat.glow,x,1.4,z,g);}pop(g);},
 flags:()=>{const g=sceneGroup();const cs=[0xe63946,0xffd23f,0x2a9d8f,0x9b5de5];for(const x of [-1.15,1.15])for(let i=0;i<14;i++){const z=RZ0+.3+i*.52,f=mesh(new T.ConeGeometry(.12,.25,3),MC(cs[i%4]),x,rampY(z)+1.6,z,g);f.rotation.x=Math.PI;}pop(g);},
 lampions:()=>{const g=sceneGroup();const cs=[0xff8a3d,0xf15bb5,0xffd23f];for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const b=mesh(new T.SphereGeometry(.22,10,8),M(cs[i%3],{emissive:cs[i%3],emissiveIntensity:.6}),Math.cos(a)*3.6,H+3+Math.sin(i)*.3,Math.sin(a)*3.6,g);b.scale.y=1.2;}pop(g);},
 flowerbox:()=>{ROOMS.forEach(r=>{if(B(r.id))flowerBox(r);});},
 seat1:()=>{const g=sceneGroup();const x=4.1,z=-4.2;withModel('sofa',g,fb=>{mesh(bx(1.6,.4,.7),MC(0x2a9d8f),x-.1,H+.25,z-.3,fb);mesh(bx(1.6,.5,.2),MC(0x2a9d8f),x-.1,H+.6,z-.6,fb);mesh(cyl(.35,.35,.05,14),mat.wood,x-.1,H+.4,z+.5,fb);},
  g=>whenModels(['stool','plant'],()=>{placeFit('sofa',g,x-.1,H,z-.35,{w:1.7});placeFit('stool',g,x-.1,H,z+.5,{h:.45});placeFit('plant',g,x-.1,H+.45,z+.5,{h:.3});}));pop(g);},
 seat2:()=>{const g=sceneGroup();for(const z of [36,39]){mesh(bx(.5,.08,1.8),mat.wood,-2.8,.45,z,g);mesh(bx(.08,.5,1.8),mat.wood,-3.05,.7,z,g);for(const dz of [-.7,.7])mesh(bx(.4,.45,.1),mat.dark,-2.8,.22,z+dz,g);}pop(g);},
 seat3:()=>{const g=sceneGroup();for(const [x,c] of [[-22,0xf15bb5],[-21.2,0xffd23f],[-21.6,0x00a6d6]]){const b=mesh(new T.SphereGeometry(.45,12,8),MC(c),x,.3,16.2+(x+21.6)*1.5,g);b.scale.y=.6;}pop(g);},
 seat4:()=>{const g=sceneGroup(true);const x=6.8,z=-4;mesh(cyl(.02,.02,2.4,4),mat.dark,x,U+2.4,z,g);const b=mesh(new T.SphereGeometry(.55,14,10,0,Math.PI*2,0,Math.PI*.65),MC(0xe9d8b5),x,U+1,z,g);b.rotation.x=Math.PI;b.material.side=T.DoubleSide;mesh(cyl(.4,.4,.15,12),MC(0xc0463a),x,U+.75,z,g);pop(g);},
 statue:()=>{const g=sceneGroup();mesh(bx(1,.4,1),mat.stone,-4,.2,36,g);mesh(cyl(.25,.4,1.8,8),mat.stone,-4,1.3,36,g);mesh(new T.IcosahedronGeometry(.6,0),mat.stone,-4,2.4,36,g);for(const dx of [-.4,.4])mesh(new T.SphereGeometry(.07,6,4),MC(0x7ad1ff),-4+dx*.4,2.5,36.5,g);pop(g);},
 balloon:()=>{const g=sceneGroup();mesh(bx(1.4,1,1.4),MC(0x9b6638),22,.5,29,g);const b=new T.Group();b.position.set(22,7,29);g.add(b);for(let i=0;i<8;i++){const sg=mesh(new T.SphereGeometry(3,16,12,i/8*Math.PI*2,Math.PI/4),MC(i%2?0xe63946:0xffd23f),0,0,0,b);sg.scale.y=1.2;}mesh(new T.ConeGeometry(1.4,2.2,16),MC(0xe63946),0,-3.8,0,b).rotation.x=Math.PI;for(const [dx,dz] of [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])mesh(cyl(.02,.02,4.5,4),mat.dark,22+dx,3.2,29+dz,g);bobbers.push({o:b,y:7});pop(g);},
 carousel:()=>{const g=sceneGroup();const x=-20,z=34;mesh(cyl(3.2,3.3,.4,24),MC(0xd9a066),x,.2,z,g);const r=new T.Group();r.position.set(x,0,z);g.add(r);mesh(cyl(.25,.25,3.6,10),MC(0xffd23f),0,2,0,r);for(let i=0;i<12;i++)mesh(new T.ConeGeometry(3.6,1.4,12,1,false,i/12*Math.PI*2,Math.PI/6),MC(i%2?0xe63946:0xffffff),0,4.4,0,r);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(cyl(.04,.04,3.2,6),mat.gold,Math.cos(a)*2.4,2.1,Math.sin(a)*2.4,r);const h=mesh(bx(.35,.55,1),MC([0xffffff,0x8a5a2f,0x2e2e2e][i%3]),Math.cos(a)*2.4,1.2,Math.sin(a)*2.4,r);h.rotation.y=-a;}spinners.push(r);addBlock(x-3.3,x+3.3,z-3.3,z+3.3,0);pop(g);},
 castle:()=>{const g=sceneGroup();const x=-28,z=-6;mesh(cyl(2.4,2.6,9,16),MC(0xd8d0c0),x,4.5,z,g);mesh(new T.ConeGeometry(2.9,4,16),MC(0x3f5fb0),x,11,z,g);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;mesh(bx(.6,.8,.6),MC(0xd8d0c0),x+Math.cos(a)*2.3,9.3,z+Math.sin(a)*2.3,g);}for(const y of [3,6])mesh(bx(.5,.9,.1),MC(0x2a3a5a),x,y,z+2.42,g);mesh(bx(1.2,2,.1),mat.dark,x,1,z+2.5,g);mesh(cyl(.03,.03,1.6,4),mat.dark,x,13.6,z,g);mesh(bx(.8,.45,.02),MC(0xe63946),x+.4,14.1,z,g);addBlock(x-2.6,x+2.6,z-2.6,z+2.6,0);pop(g);},
 fountain:()=>{const g=sceneGroup();mesh(cyl(1.6,1.7,.5,20),mat.stone,5,.25,37,g);flat(mesh(new T.CircleGeometry(1.4,20),mat.water,5,.46,37,g));mesh(cyl(.2,.3,1.4,10),mat.stone,5,.9,37,g);mesh(cyl(.6,.3,.25,14),mat.stone,5,1.6,37,g);mesh(new T.SphereGeometry(.25,10,8),mat.water,5,1.9,37,g);addBlock(3.3,6.7,35.3,38.7,0);pop(g);},
};
const SHOP=[
 {id:'rt2',tab:'Küche',name:'Restaurant: Bistro-Einrichtung',d:'Tischdecken, Stühle mit Lehne, Laternen. Neue Gerichte möglich, Essen bringt 15 % mehr.',cost:1500,ok:()=>B('north')&&B('kitchen')&&S.lv>=4},
 {id:'rt3',tab:'Küche',name:'Restaurant: Gourmet-Ausstattung',d:'Kerzen, Blumen, Pflanzen, Lichterketten. Essen bringt 35 % mehr.',cost:6000,ok:()=>S.shop.rt2&&S.lv>=6},
 {id:'rt4',tab:'Küche',name:'Restaurant: Fünf-Sterne-Haus',d:'Edelholzboden, Kronleuchter, Gold-Platzteller, roter Teppich. Essen bringt 60 % mehr.',cost:20000,ok:()=>S.shop.rt3&&S.lv>=8},
 {id:'lachs',tab:'Küche',name:'Lachsfilet mit Champagnerschaum',d:'Neues Gericht 🐟 · 58 € · braucht Bistro-Einrichtung',cost:3000,ok:()=>rtier()>=2},
 {id:'tartar',tab:'Küche',name:'Trüffel-Tartar',d:'Neues Gericht 🍄 · 64 € · braucht Bistro-Einrichtung',cost:4000,ok:()=>rtier()>=2},
 {id:'wagyu',tab:'Küche',name:'Wagyu-Filet mit Trüffelsauce',d:'Neues Gericht 🥩 · 110 € · braucht Gourmet-Ausstattung',cost:9000,ok:()=>rtier()>=3},
 {id:'hummer',tab:'Küche',name:'Hummer in Safransauce',d:'Neues Gericht 🦞 · 125 € · braucht Gourmet-Ausstattung',cost:12000,ok:()=>rtier()>=3},
 {id:'kaviar',tab:'Küche',name:'Kaviar auf Kartoffelterrine',d:'Neues Gericht 🥄 · 160 € · braucht Fünf-Sterne-Haus',cost:25000,ok:()=>rtier()>=4},
 {id:'deck',tab:'Ausbau',name:'Pool: Sonnendeck',d:'Holzdeck mit Liegen und Schirmen. Eintritt +3 €, mehr Badegäste.',cost:2500,ok:()=>B('pool')},
 {id:'kidpool',tab:'Ausbau',name:'Pool: Kinderbecken',d:'Planschbecken mit Badeente. Eintritt +3 €, mehr Badegäste.',cost:4000,ok:()=>B('pool')&&S.lv>=5},
 {id:'slide',tab:'Ausbau',name:'Pool: Große Wasserrutsche',d:'Gäste rutschen in den Pool. Eintritt +3 €, mehr Badegäste.',cost:8000,ok:()=>B('pool')&&S.lv>=6},
 {id:'waterfall',tab:'Ausbau',name:'Pool: Wasserfall-Felsen',d:'Felsen mit Wasserfall am Beckenrand. Eintritt +3 €, mehr Badegäste.',cost:12000,ok:()=>B('pool')&&S.lv>=7},
 {id:'recep',tab:'Personal',name:'Rezeptionshilfe',d:'Checkt Gäste automatisch ein.',cost:300,ok:()=>B('rec')},
 {id:'clean1',tab:'Personal',name:'Putzhilfe',d:'Putzt Zimmer.',cost:400,ok:()=>B('WS1')},
 {id:'clean2',tab:'Personal',name:'Zweite Putzhilfe',d:'Putzt Zimmer.',cost:1000,ok:()=>S.lv>=2&&S.shop.clean1},
 {id:'wclady',tab:'Personal',name:'Toilettenfrau',d:'Hält das Toilettenhaus sauber.',cost:600,ok:()=>B('wc')},
 {id:'waiter',tab:'Personal',name:'Kellner',d:'Bringt das Essen an die Tische.',cost:1200,ok:()=>B('kitchen')},
 {id:'gardener',tab:'Personal',name:'Gärtner',d:'Erntet und bringt Gemüse in den Vorrat.',cost:900,ok:()=>B('garden')},
 {id:'clean3',tab:'Personal',name:'Dritte Putzhilfe',d:'Putzt Zimmer.',cost:2000,ok:()=>S.lv>=5&&S.shop.clean2},
 {id:'lifeguard',tab:'Personal',name:'Bademeister',d:'Fischt die Blätter aus dem Pool.',cost:1200,ok:()=>B('pool')},
 {id:'keeper',tab:'Personal',name:'Tierpflegerin',d:'Füllt den Futtertrog nach.',cost:1000,ok:()=>B('zoo')},
 {id:'waiter2',tab:'Personal',name:'Zweite Bedienung',d:'Zweite Bedienung im Restaurant.',cost:2500,ok:()=>S.lv>=6&&S.shop.waiter},
 {id:'clean4',tab:'Personal',name:'Vierte Putzhilfe',d:'Putzt Zimmer.',cost:3500,ok:()=>S.lv>=7&&S.shop.clean3},
 {id:'salad',tab:'Küche',name:'Salatbar',d:'Neues Gericht: Salat 🥗 (braucht Gemüse).',cost:600,ok:()=>B('garden')&&B('kitchen')},
 {id:'soup',tab:'Küche',name:'Suppentopf',d:'Neues Gericht: Gemüsesuppe 🍲 (braucht Gemüse).',cost:1000,ok:()=>S.lv>=5&&B('garden')},
 {id:'pizza',tab:'Küche',name:'Pizzaofen',d:'Neues Gericht: Pizza 🍕 (braucht Gemüse).',cost:1800,ok:()=>S.lv>=6&&B('garden')},
 {id:'sign',tab:'Deko',name:'Holzschild am Weg',d:'Ambiente +5 %',cost:100,ok:()=>B('rec')},
 {id:'plants',tab:'Deko',name:'Pflanzkübel',d:'Ambiente +5 %',cost:180,ok:()=>B('rec')},
 {id:'birdhouse',tab:'Deko',name:'Vogelhäuschen',d:'Ambiente +5 %',cost:200,ok:()=>B('rec')},
 {id:'lanterns',tab:'Deko',name:'Laternen',d:'Ambiente +5 %',cost:280,ok:()=>B('rec')},
 {id:'seat1',tab:'Deko',name:'Sitzecke: Lounge auf der Terrasse',d:'Ambiente +5 %',cost:450,ok:()=>B('rec')},
 {id:'flowers',tab:'Deko',name:'Blumenbeete am Weg',d:'Ambiente +5 %',cost:350,ok:()=>S.lv>=2},
 {id:'flowerbox',tab:'Deko',name:'Blumenkästen an den Zimmern',d:'Ambiente +5 %',cost:500,ok:()=>S.lv>=2},
 {id:'lights',tab:'Deko',name:'Lichterketten',d:'Ambiente +5 %',cost:500,ok:()=>S.lv>=2},
 {id:'hammock',tab:'Deko',name:'Hängematte',d:'Ambiente +5 %',cost:650,ok:()=>S.lv>=2},
 {id:'fire',tab:'Deko',name:'Lagerfeuer mit Bänken',d:'Ambiente +5 %, ermöglicht Lagerfeuerabende',cost:800,ok:()=>S.lv>=3},
 {id:'gnomes',tab:'Deko',name:'Gartenzwerge',d:'Ambiente +5 %',cost:250,ok:()=>S.lv>=4},
 {id:'torches',tab:'Deko',name:'Wegfackeln',d:'Ambiente +5 %',cost:450,ok:()=>S.lv>=4},
 {id:'flags',tab:'Deko',name:'Wimpelketten an der Treppe',d:'Ambiente +5 %',cost:350,ok:()=>S.lv>=4},
 {id:'seat2',tab:'Deko',name:'Sitzecke: Bänke am Weg',d:'Ambiente +5 %',cost:400,ok:()=>S.lv>=4},
 {id:'lampions',tab:'Deko',name:'Lampions im Baum',d:'Ambiente +5 %',cost:600,ok:()=>S.lv>=4},
 {id:'pond',tab:'Deko',name:'Teich mit Seerosen',d:'Ambiente +5 %',cost:900,ok:()=>S.lv>=5},
 {id:'seat3',tab:'Deko',name:'Sitzecke: Sitzsäcke am Pool',d:'Ambiente +5 %',cost:600,ok:()=>B('pool')},
 {id:'seat4',tab:'Deko',name:'Sitzecke: Hängesessel in der Krone',d:'Ambiente +5 %',cost:900,ok:()=>B('upper')},
 {id:'statue',tab:'Deko',name:'Steinfigur Baumgeist',d:'Ambiente +5 %',cost:1500,ok:()=>S.lv>=6},
 {id:'fountain',tab:'Deko',name:'Springbrunnen',d:'Ambiente +5 %',cost:2200,ok:()=>S.lv>=7},
 {id:'hunter',tab:'Personal',name:'Jäger',d:'Bringt regelmäßig Wildfleisch in den Vorrat.',cost:3000,ok:()=>B('forest')&&B('kitchen')},
 {id:'goulash',tab:'Küche',name:'Gulaschtopf',d:'Neues Gericht: Wildgulasch 🍖 (braucht Fleisch aus dem Wald).',cost:1500,ok:()=>B('forest')&&B('kitchen')},
 {id:'spear',tab:'Du',name:'Jagdspeer',d:'Zum Jagen im Wald. Greift automatisch an.',cost:500,ok:()=>B('forest')},
 {id:'spear2',tab:'Du',name:'Silberspeer',d:'Doppelter Schaden.',cost:2500,ok:()=>S.shop.spear&&S.lv>=5},
 {id:'armor',tab:'Du',name:'Lederweste',d:'30 % weniger Schaden.',cost:800,ok:()=>B('forest')},
 {id:'armor2',tab:'Du',name:'Kettenhemd',d:'55 % weniger Schaden.',cost:3000,ok:()=>S.shop.armor&&S.lv>=6},
 {id:'potion',tab:'Du',name:'Heiltrank',d:'Wird im Wald automatisch getrunken, wenn deine Gesundheit unter 30 fällt (+60 ❤️).',cons:true,levels:[250,250,250,250,250],ok:()=>B('forest')},
 {id:'spear3',tab:'Du',name:'Goldspeer',d:'Dreifacher Schaden. Für Steintrolle und den Ober-Troll.',cost:12000,ok:()=>S.shop.spear2&&S.lv>=8},
 {id:'armor3',tab:'Du',name:'Drachenschuppen-Panzer',d:'70 % weniger Schaden.',cost:15000,ok:()=>S.shop.armor2&&S.lv>=8},
 {id:'balloon',tab:'Deko',name:'Heißluftballon',d:'Prestige: Ambiente +12 %',cost:12000,ok:()=>S.lv>=7},
 {id:'carousel',tab:'Deko',name:'Karussell',d:'Prestige: Ambiente +12 %',cost:20000,ok:()=>S.lv>=8},
 {id:'castle',tab:'Deko',name:'Märchenturm',d:'Prestige: Ambiente +12 %',cost:35000,ok:()=>S.lv>=9},
 {id:'trainH',tab:'Personal',name:'Schulung Hauswirtschaft',d:'Putzhilfen und Toilettenfrau: je Stufe 15 % schneller unterwegs und 10 % schneller fertig.',levels:ECO.train,ok:()=>S.lv>=7&&S.shop.clean1},
 {id:'trainS',tab:'Personal',name:'Schulung Service',d:'Kellner und Bedienung: je Stufe 15 % schneller unterwegs und 10 % schneller fertig.',levels:ECO.train,ok:()=>S.lv>=7&&S.shop.waiter},
 {id:'trainA',tab:'Personal',name:'Schulung Außenbereich',d:'Gärtner, Bademeister, Tierpflegerin und Jäger: je Stufe 15 % schneller unterwegs und 10 % schneller fertig.',levels:ECO.train,ok:()=>S.lv>=7&&(S.shop.gardener||S.shop.lifeguard||S.shop.keeper||S.shop.hunter)},
 {id:'speed',tab:'Du',name:'Wanderschuhe',d:'Schneller laufen',levels:[100,300,800,2000],ok:()=>B('rec')},
 {id:'cap',tab:'Du',name:'Großer Rucksack & Tablett',d:'Mehr tragen',levels:[150,400,900,2000],ok:()=>B('rec')},
];
const POOL_EXTRAS=['deck','kidpool','slide','waterfall'];
const DEF_NAMES={recep:'Lena',clean1:'Gerda',clean2:'Uschi',clean3:'Bärbel',clean4:'Doris',wclady:'Elfriede',waiter:'Luigi',waiter2:'Paola',gardener:'Hannes',lifeguard:'Kalle',keeper:'Mia',hunter:'Sepp',kiosk:'Toni',fashion:'Chiara'};
const staffName=r=>S.names[r]||DEF_NAMES[r]||'';
const STAFF_IDS=['hunter','recep','clean1','clean2','clean3','clean4','wclady','waiter','waiter2','gardener','lifeguard','keeper'];
const PRESTIGE={balloon:1,carousel:1,castle:1};
const amb=()=>1+Object.keys(DECO).filter(k=>S.shop[k]).reduce((a,k)=>a+(PRESTIGE[k]?.12:.05),0);
const cap=()=>2+2*(S.shop.cap||0);
const pspeed=()=>(4.4+.7*(S.shop.speed||0))*(P.boostT>0?1.35:1);
