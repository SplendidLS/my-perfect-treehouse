// My Perfect Treehouse · world.js
// ======================================================= Landschaft
const ground=mesh(new T.PlaneGeometry(500,500),mat.grass);flat(ground);ground.receiveShadow=true;
const path=flat(mesh(new T.PlaneGeometry(3.2,44),mat.dirt,0,0.02,34));
const tree=new T.Group();scene.add(tree);
mesh(cyl(1.3,2.0,22,20),mat.bark,0,11,0,tree);
for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3,r=mesh(new T.ConeGeometry(.7,2.6,6),mat.bark,Math.cos(a)*2,.6,Math.sin(a)*2,tree);r.rotation.z=Math.cos(a)*1.1;r.rotation.x=-Math.sin(a)*1.1;}
for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.5,y=12.5+i*1.2,b=mesh(cyl(.25,.45,6,8),mat.bark,Math.cos(a)*2.6,y,Math.sin(a)*2.6,tree);b.lookAt(Math.cos(a)*8,y+3,Math.sin(a)*8);b.rotateX(Math.PI/2);}
const LEAVES=[];
for(let i=0;i<26;i++){const a=R()*Math.PI*2,r=R()*6,y=13+R()*9,s=2.2+R()*2.6;LEAVES.push(mesh(new T.IcosahedronGeometry(s,1),[mat.leaf,mat.leaf2,mat.leaf3][i%3],Math.cos(a)*r,y,Math.sin(a)*r,tree));}
const FC=V(0,0,4);
const SCAT={bush:[],stone:[],under:[],forest:[],flower:[]};// Positionen für die echten Modelle (assets.js)
const FR=[-70,70,-175,-29];
{
 const pts=[];for(let i=0;i<700&&pts.length<260;i++){const a=R()*Math.PI*2,r=40+R()*60,x=FC.x+Math.cos(a)*r,z=FC.z+Math.sin(a)*r;if(Math.abs(x)<5&&z>30)continue;if(x>4&&z>11&&z<20)continue;if(inRect(FR,x,z,3))continue;pts.push([x,z,.8+R()*.8,R()<.55]);}
 for(const [x,z] of [[-24,-12],[-28,0],[30,-14],[31,8],[-30,16],[26,30],[-26,34],[18,-18],[-16,-20]])pts.push([x,z,.9+R()*.4,R()<.5]);
 const pines=pts.filter(p=>p[3]),rounds=pts.filter(p=>!p[3]);
 const trunkI=new T.InstancedMesh(cyl(.25,.38,1,7),mat.stem,pts.length),coneI=new T.InstancedMesh(new T.ConeGeometry(1,1,8),mat.pine,pines.length*3),ballI=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat.round,rounds.length*3);
 const m=new T.Matrix4(),q=new T.Quaternion(),s=V(),p=V(),e=new T.Euler();
 pts.forEach((t,i)=>{m.compose(p.set(t[0],1.5*t[2],t[1]),q,s.set(t[2],3*t[2],t[2]));trunkI.setMatrixAt(i,m);});
 pines.forEach((t,i)=>{for(let k=0;k<3;k++){q.setFromEuler(e.set(0,R()*3,0));m.compose(p.set(t[0],(3+k*1.7)*t[2],t[1]),q,s.set((2.6-k*.6)*t[2],3*t[2],(2.6-k*.6)*t[2]));coneI.setMatrixAt(i*3+k,m);}});
 q.set(0,0,0,1);
 rounds.forEach((t,i)=>{for(let k=0;k<3;k++){m.compose(p.set(t[0]+(k-1)*.9*t[2],(4.2+k%2*1.1)*t[2],t[1]+(k%2?-.6:.4)),q,s.set((2.4-k*.3)*t[2],(2.1-k*.2)*t[2],(2.4-k*.3)*t[2]));ballI.setMatrixAt(i*3+k,m);}});
 [trunkI,coneI,ballI].forEach(o=>{o.castShadow=true;o.receiveShadow=true;scene.add(o);});
 SCAT.ring=pts;SCAT.ringMeshes=[trunkI,coneI,ballI];
}

// ======================================================= Wilder Wald (Landschaft)
// Orte im Wald (auch von forest.js genutzt)
const FPL={camp:V(-35,0,-100),swamp:V(-45,0,-84),gateZ:-125,cave:V(0,0,-152),caveR:13,mine:V(25,0,-50),glade:V(-22,0,-75)};
const FT=[],FTD=[],FTG=new Map();let ftMeshes=null,forestFloorM=null;
const ftKey=(x,z)=>Math.floor(x/4)+','+Math.floor(z/4);
function treeHit(x,z,r){const cx=Math.floor(x/4),cz=Math.floor(z/4);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=FTG.get((cx+i)+','+(cz+j));if(a)for(const t of a)if((x-t.x)**2+(z-t.z)**2<(t.r+r)**2)return true;}return false;}
{
 const okp=(x,z)=>!(Math.abs(x)<3.2)&&!(z>-67&&z<-56)&&Math.hypot(x-25,z+50)>8&&Math.hypot(x+22,z+75)>7&&!(z>-37&&Math.abs(x)<9)
  &&Math.hypot(x-FPL.camp.x,z-FPL.camp.z)>11&&Math.hypot(x-FPL.swamp.x,z-FPL.swamp.z)>8&&!(z>FPL.gateZ-4&&z<FPL.gateZ+5)&&!(z>FPL.gateZ-1&&z<FPL.gateZ+9&&Math.abs(x)<12)&&Math.hypot(x-FPL.cave.x,z-FPL.cave.z)>FPL.caveR+4;
 const pts=[];let tries=0;
 while(pts.length<470&&tries<16000){tries++;const x=FR[0]+1+R()*(FR[1]-FR[0]-2),z=FR[2]+1+R()*(FR[3]-FR[2]-2);if(!okp(x,z))continue;if(treeHitPts(pts,x,z))continue;pts.push([x,z,.85+R()*.75,R()<.6]);}
 function treeHitPts(pts,x,z){for(const p of pts)if((p[0]-x)**2+(p[1]-z)**2<6.5)return true;return false;}
 const pines=pts.filter(p=>p[3]).length,rounds=pts.length-pines;
 const trunkI=new T.InstancedMesh(cyl(.25,.38,1,7),mat.stem,pts.length),coneI=new T.InstancedMesh(new T.ConeGeometry(1,1,8),mat.pine2,pines*3),ballI=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat.round,rounds*3);
 const q=new T.Quaternion(),sc=V(),p=V(),e=new T.Euler();let ci=0,bi=0;
 pts.forEach((t,i)=>{const d={x:t[0],z:t[1],s:t[2],pine:t[3],idx:[],hid:false};const m=new T.Matrix4().compose(p.set(t[0],1.5*t[2],t[1]),q.set(0,0,0,1),sc.set(t[2],3*t[2],t[2]));trunkI.setMatrixAt(i,m);d.idx.push([trunkI,i,m]);
  if(t[3]){for(let k=0;k<3;k++){q.setFromEuler(e.set(0,R()*3,0));const m2=new T.Matrix4().compose(p.set(t[0],(3+k*1.7)*t[2],t[1]),q,sc.set((2.6-k*.6)*t[2],3*t[2],(2.6-k*.6)*t[2]));coneI.setMatrixAt(ci,m2);d.idx.push([coneI,ci,m2]);ci++;}}
  else{for(let k=0;k<3;k++){const m2=new T.Matrix4().compose(p.set(t[0]+(k-1)*.9*t[2],(4.2+k%2*1.1)*t[2],t[1]+(k%2?-.6:.4)),q.set(0,0,0,1),sc.set((2.4-k*.3)*t[2],(2.1-k*.2)*t[2],(2.4-k*.3)*t[2]));ballI.setMatrixAt(bi,m2);d.idx.push([ballI,bi,m2]);bi++;}}
  const tr={x:t[0],z:t[1],r:.45*t[2]};FT.push(tr);FTD.push(d);const k=ftKey(tr.x,tr.z);if(!FTG.has(k))FTG.set(k,[]);FTG.get(k).push(tr);});
 {let n=0,tr=0;while(n<150&&tr<6000){tr++;const x=FR[0]+2+R()*(FR[1]-FR[0]-4),z=FR[2]+2+R()*(FR[3]-FR[2]-4);if(!okp(x,z)||treeHitPts(pts,x,z)||SCAT.forest.some(f=>(f.x-x)**2+(f.z-z)**2<9))continue;const k=n%5;SCAT.forest.push({x,z,k:['stump','log','rocks','branches','rocks'][k],ry:R()*6.28,s:.8+R()*.5});n++;}}
 ftMeshes=[trunkI,coneI,ballI];ftMeshes.forEach(o=>{o.castShadow=true;o.receiveShadow=true;scene.add(o);});
 const ffT=grassTex.clone();ffT.needsUpdate=true;ffT.repeat.set(13,13);forestFloorM=M(0x7f9466,{map:ffT});const fl=flat(mesh(new T.PlaneGeometry(FR[1]-FR[0],FR[3]-FR[2]+4),forestFloorM,(FR[0]+FR[1])/2,.01,(FR[2]+FR[3])/2-2));fl.receiveShadow=true;
 flat(mesh(new T.PlaneGeometry(3,FR[3]-FR[2]),mat.dirt,0,.025,(FR[2]+FR[3])/2));
 flat(mesh(new T.PlaneGeometry(FR[1]-FR[0]+20,4),mat.water,0,.06,-62));
 for(let i=0;i<64;i++){const x=FR[0]-8+i*2.4;for(const z of [-64.2,-59.8])mesh(new T.DodecahedronGeometry(.35+R()*.3,0),mat.stone,x+R(),.1,z+(R()-.5)*.4);}
 mesh(bx(2.8,.2,5.4),mat.plank,0,.18,-62);for(const x of [-1.35,1.35]){mesh(bx(.1,.1,5.4),mat.wood,x,1,-62);for(let i=0;i<4;i++)mesh(cyl(.06,.07,.9,6),mat.dark,x,.6,-64.5+i*1.65);}
 const rockMine=M(0x8a8478);retex(rockMine,'rock',[2,2],{color:0xa09a8e});const rock=mesh(new T.DodecahedronGeometry(4,1),rockMine,25,1,-51);rock.scale.set(1.1,.75,.9);mesh(bx(1.6,1.9,.3),MC(0x141414),25,1,-47.25);
 for(let i=0;i<3;i++)mesh(bx(.15,.15,1.4),mat.stem,24.2+i*.8,.08,-45.6);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;mesh(cyl(.06,.08,.25,6),mat.white,-22+Math.cos(a)*3,.12,-75+Math.sin(a)*3);mesh(new T.SphereGeometry(.22,10,6,0,Math.PI*2,0,Math.PI/2),M(0x7ad1ff,{emissive:0x3aa0ff,emissiveIntensity:.8}),-22+Math.cos(a)*3,.24,-75+Math.sin(a)*3);}
 {const n=520,fI=new T.InstancedMesh(new T.ConeGeometry(.35,.6,5),MC(0x26481c),n),m=new T.Matrix4();let k=0;
  for(let i=0;i<n*2&&k<n;i++){const x=FR[0]+R()*(FR[1]-FR[0]),z=FR[2]+R()*(FR[3]-FR[2]);if(z>-66&&z<-58)continue;if(Math.hypot(x-FPL.cave.x,z-FPL.cave.z)<FPL.caveR+1)continue;const s2=.7+R()*.7,ry=R()*3;m.compose(p.set(x,.3*s2,z),q.setFromEuler(e.set(0,ry,0)),sc.set(s2,s2,s2));fI.setMatrixAt(k++,m);SCAT.under.push({x,z,s2,ry});}
  fI.count=k;fI.receiveShadow=true;scene.add(fI);SCAT.underMesh=fI;}
 const sg=mesh(new T.PlaneGeometry(2.2,.5),new T.MeshStandardMaterial({map:signTex('BRÜCKENZOLL 150 €',24)}),-3,1.6,-56.3);mesh(cyl(.06,.06,1.6,6),mat.dark,-3,.8,-56.35);
}
function updForestCut(){if(!ftMeshes)return;const px=P.pos.x,pz=P.pos.z,inF=pz<-28;const zero=new T.Matrix4().makeScale(0,0,0);let ch=false;
 for(const d of FTD){const hid=inF&&Math.abs(d.x-px)<7&&d.z>pz-1.5&&d.z<pz+12;if(hid!==d.hid){d.hid=hid;ch=true;for(const [im,i,m] of d.idx)im.setMatrixAt(i,hid?zero:m);}}
 if(ch)ftMeshes.forEach(o=>o.instanceMatrix.needsUpdate=true);}
const NOGRASS=[[-1.8,1.8,12,60],[-23,-14,5,13.2],[7,27.5,7.5,14],[-30.5,-24.5,3.5,8.8],[-27,-25,13.5,17],[-24.5,-13.5,13,16.8],[6,60,13.4,17.8],[-22,-13,19,26],[-15,15,-15,6],[15.5,27.5,-7.5,3.5],[12,18,19,25],[5,8,24,27]];
{
 const n=4500,gI=new T.InstancedMesh(new T.ConeGeometry(.05,.45,3),mat.bush,n);const m=new T.Matrix4(),q=new T.Quaternion(),s=V(),p=V(),e=new T.Euler(),c=new T.Color();let k=0;
 for(let i=0;i<n*3&&k<n;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*38,x=FC.x+Math.cos(a)*r,z=FC.z+Math.sin(a)*r;if(NOGRASS.some(g=>inRect(g,x,z)))continue;
  q.setFromEuler(e.set((R()-.5)*.5,R()*3,(R()-.5)*.5));const sc=.6+R()*.9;m.compose(p.set(x,.18*sc,z),q,s.set(sc,sc,sc));gI.setMatrixAt(k,m);gI.setColorAt(k,c.setHSL(.24+R()*.08,.45+R()*.2,.22+R()*.18));k++;}
 gI.count=k;gI.receiveShadow=true;scene.add(gI);
 const fl=[0xffffff,0xffd23f,0xe55b8f,0x9b7be8,0xff8a3d];
 for(let i=0;i<260;i++){const a=R()*Math.PI*2,r=6+Math.sqrt(R())*32,x=FC.x+Math.cos(a)*r,z=FC.z+Math.sin(a)*r;if(NOGRASS.some(g=>inRect(g,x,z,1)))continue;const f=mesh(new T.SphereGeometry(.07,6,4),MC(fl[i%5]),x,.22,z);f.castShadow=false;SCAT.flower.push({x,z,m:f});}
 for(let i=0;i<70;i++){const a=R()*Math.PI*2,r=10+R()*28,x=FC.x+Math.cos(a)*r,z=FC.z+Math.sin(a)*r;if(NOGRASS.some(g=>inRect(g,x,z,1.5)))continue;const r0=.35+R()*.45,b=mesh(new T.IcosahedronGeometry(r0,1),mat.bush,x,.2,z);b.scale.y=.65;SCAT.bush.push({x,z,r:r0,m:b,ry:R()*6.28});}
 for(let i=0;i<25;i++){const a=R()*Math.PI*2,r=10+R()*28,x=FC.x+Math.cos(a)*r,z=FC.z+Math.sin(a)*r;if(NOGRASS.some(g=>inRect(g,x,z,1.5)))continue;const r0=.3+R()*.4,b=mesh(new T.DodecahedronGeometry(r0,0),mat.stone,x,.12,z);b.scale.y=.55;SCAT.stone.push({x,z,r:r0,m:b,ry:R()*6.28});}
}

// ======================================================= Echte Grafik (Poly Haven)
retex(mat.grass,'lawn',[150,150],{anti:.05,color:0x8fb070,n:.8});
retex(forestFloorM,'forest',[46,50],{anti:.06,color:0xb9b29c,n:.9});
retex(mat.dirt,'path',[1,13],{color:0xe8dccb});
retex(mat.bark,'bark',[2,6],{n:1.2});
retex(mat.stem,'bark',[1,2],{color:0x9a8a7a});
retex(mat.stone,'rock',[1,1],{color:0xd8d2c4});
// Lichtung: Büsche und Steine gegen echte Pflanzen und Felsen tauschen, dazu Klee mit Blüten
const BUSHK=['nettle','fern','shrub'],BUSHW={nettle:2,fern:2.4,shrub:2.2};
for(const k of BUSHK)whenModel(k,()=>{const mine=SCAT.bush.filter((b,i)=>BUSHK[i%3]===k);mine.forEach(b=>b.m.visible=false);
 instChunked(k,mine.map((b,i)=>({x:b.x,z:b.z,w:b.r*BUSHW[k],ry:b.ry,v:i})),{shadow:k!=='fern'});});
whenModel('rocks',()=>{SCAT.stone.forEach(b=>b.m.visible=false);instChunked('rocks',SCAT.stone.map((b,i)=>({x:b.x,y:-.04,z:b.z,h:b.r*.9,ry:b.ry,v:i})));});
whenModel('sorrel',()=>{SCAT.flower.forEach(f=>f.m.visible=false);instChunked('sorrel',SCAT.flower.map((f,i)=>({x:f.x,z:f.z,w:.35+Math.random()*.25,hmax:.3,ry:Math.random()*6.28,v:i})),{shadow:false});});
// Riesenbaum: Krone aus Blattbüscheln (Blattbild von tree_a) statt Kugeln. Blendet aus wie bisher (leafMats in game.js).
whenModel('tree_a',()=>{const lp=AS.vars.tree_a.flatMap(v=>v.parts).find(p=>p.mat.alphaTest>0);if(!lp)return;
 const m=lp.mat.clone();m.transparent=true;m.color.multiplyScalar(.95);const P=[],N=[],UV=[],I=[];let sd=5;const r=()=>((sd=sd*16807%2147483647)/2147483647);
 const C=V(0,17,0);for(const L of LEAVES){const rad=L.geometry.parameters.radius,c=L.position;const n=Math.round(rad*rad*1.6);
  for(let k=0;k<n;k++){const d=V(r()-.5,r()-.5,r()-.5).normalize().multiplyScalar(rad*Math.cbrt(r())*.95),p=c.clone().add(d),s=1.6+r()*1.4;
   const q=new T.Quaternion().setFromEuler(new T.Euler((r()-.5)*1.4,r()*6.28,r()*6.28)),u=V(1,0,0).applyQuaternion(q).multiplyScalar(s/2),v=V(0,1,0).applyQuaternion(q).multiplyScalar(s/2);
   const nn=p.clone().sub(C);nn.y+=4;nn.normalize();const b=P.length/3,t=Math.floor(r()*4),ox=(t%2)*.5,oy=Math.floor(t/2)*.5;
   for(const [a,bb,uu,vv] of [[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,1,0,0]]){P.push(p.x+u.x*a+v.x*bb,p.y+u.y*a+v.y*bb,p.z+u.z*a+v.z*bb);N.push(nn.x,nn.y,nn.z);UV.push(ox+uu*.5,oy+vv*.5);}
   I.push(b,b+1,b+2,b,b+2,b+3,b,b+2,b+1,b,b+3,b+2);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setIndex(I);
 const crown=new T.Mesh(g,m);crown.castShadow=true;crown.receiveShadow=true;crown.customDepthMaterial=depthFor(lp.mat);tree.add(crown);
 for(const L of LEAVES)tree.remove(L);LEAVES.length=0;LEAVES.push(crown);leafMats.length=0;leafMats.push(m);});
// Bäume: echte Laubbäume und Tannen statt Kegeln und Kugeln. Tanne ~10 m, Laubbaum ~6,5 m je Faktor 1
const treeItem=(x,z,s,pine,i)=>pine?{x,z,h:10*s,ry:(i*2.399)%6.28}:{x,z,h:6.5*s*(.9+(i%5)*.05),ry:(i*2.399)%6.28};
whenModels(['tree_a','tree_b','fir','fir2'],()=>{
 // Lichtung: Ring um das Resort
 SCAT.ringMeshes.forEach(o=>o.visible=false);
 const ring=SCAT.ring.map((t,i)=>Object.assign(treeItem(t[0],t[1],t[2],t[3],i),{pine:t[3],i}));
 instChunked('fir',ring.filter(t=>t.pine&&t.i%2));instChunked('fir2',ring.filter(t=>t.pine&&!(t.i%2)));
 const lr=ring.filter(t=>!t.pine);instChunked('tree_a',lr.filter(t=>t.i%2));instChunked('tree_b',lr.filter(t=>!(t.i%2)));
 // Wilder Wald: Bäume, die vor der Figur stehen, blendet updForestCut aus
 ftMeshes.forEach(o=>o.visible=false);ftMeshes.length=0;for(const d of FTD){d.idx.length=0;d.hid=false;}
 for(const [k,f] of [['fir',(d,i)=>d.pine&&i%2],['fir2',(d,i)=>d.pine&&!(i%2)],['tree_a',(d,i)=>!d.pine&&i%2],['tree_b',(d,i)=>!d.pine&&!(i%2)]]){
  const sel=FTD.map((d,i)=>[d,i]).filter(([d,i])=>f(d,i)),refs=[];
  ftMeshes.push(...instChunked(k,sel.map(([d,i])=>treeItem(d.x,d.z,d.s,d.pine,i)),{refs}));
  refs.forEach((r,j)=>sel[j][0].idx.push(...r));}
});
// Wilder Wald: Farne statt Kegel-Unterholz, dazu Baumstümpfe, Totholz und bemooste Felsen
whenModel('fern',()=>{SCAT.underMesh.visible=false;instChunked('fern',SCAT.under.map((u,i)=>({x:u.x,z:u.z,w:1.5*u.s2,ry:u.ry,v:i})),{shadow:false});});
const FH={stump:.7,log:.3,rocks:.9,branches:.35};
for(const k of Object.keys(FH))whenModel(k,()=>{const list=SCAT.forest.filter(f=>f.k===k);instChunked(k,list.map((f,i)=>({x:f.x,z:f.z,h:FH[k]*f.s,ry:f.ry,v:i})));
 if(k!=='branches')for(const f of list){const tr={x:f.x,z:f.z,r:(k==='log'?.8:.6)*f.s};FT.push(tr);const kk=ftKey(tr.x,tr.z);if(!FTG.has(kk))FTG.set(kk,[]);FTG.get(kk).push(tr);}});

// ======================================================= Overlays
const ov=$('ov'),pv=V();
function mkEl(html,cls){const e=document.createElement('div');e.className='lb '+(cls||'');e.innerHTML=html;ov.appendChild(e);return e;}
function place(e,p,dy){pv.set(p.x,p.y+(dy||0),p.z).project(camera);if(pv.z>1||pv.z<-1){e.style.display='none';return;}e.style.display='';e.style.left=((pv.x+1)/2*innerWidth).toFixed(1)+'px';e.style.top=((1-pv.y)/2*innerHeight).toFixed(1)+'px';}
const floats=[];
function float(p,txt,col){const e=mkEl(txt,'fl');if(col)e.style.color=col;floats.push({e,p:p.clone(),t:1.4});}
const ringEl=mkEl('','ring');ringEl.style.display='none';let ringVal=-1;
