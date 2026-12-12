// My Perfect Treehouse · assets.js
// Echte Grafik von Poly Haven (CC0): Texturen, Himmelslicht und 3D-Modelle. Figuren und Tiere: chars.js (Quaternius).
// Das Spiel startet sofort mit der eingebauten Grafik. Die Assets laden im Hintergrund
// und werden eingetauscht, sobald sie da sind. Fehlt ein Asset (offline, file://),
// bleibt einfach die eingebaute Grafik stehen.
const ASSET_V=4;
const AS={idx:null,tex:{},models:{},size:{},vars:{},wait:{},texWait:{},total:0,done:0,failed:0};
const assetUrl=p=>'assets/'+p+'?v='+ASSET_V;
const MAX_ANISO=Math.min(8,renderer.capabilities.getMaxAnisotropy());

// ---------------------------------------------------------------- Fortschrittsanzeige
const assetBar=document.createElement('div');assetBar.id='assetbar';assetBar.innerHTML='<span>Lade echte Grafik</span><i><b></b></i>';document.body.appendChild(assetBar);
function assetTick(){const k=AS.total?AS.done/AS.total:0;assetBar.querySelector('b').style.width=(k*100).toFixed(0)+'%';if(AS.done>=AS.total){assetBar.classList.add('off');setTimeout(()=>assetBar.remove(),1200);}}

// ---------------------------------------------------------------- Abfragen für andere Module
// whenModel('gnome', m => …) ruft die Funktion auf, sobald das Modell geladen ist (sofort, wenn schon da)
function whenModel(k,fn){if(AS.models[k])fn(AS.models[k]);else(AS.wait[k]=AS.wait[k]||[]).push(fn);}
function whenTex(k,fn){if(AS.tex[k])fn(AS.tex[k]);else(AS.texWait[k]=AS.texWait[k]||[]).push(fn);}
// Kopie eines Modells, auf Höhe h (Meter) skaliert, Unterkante auf y
function modelClone(k,h){const src=AS.models[k],c=src.clone(true);const s=h?h/AS.size[k].y:1;c.scale.setScalar(s);c.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});return c;}
function placeModel(k,parent,x,y,z,h,ry){const c=modelClone(k,h);c.position.set(x,y,z);c.rotation.y=ry||0;(parent||scene).add(c);return c;}
// Modell gleichmäßig so skalieren, dass es in Breite w (x), Tiefe d (z) und Höhe h passt. ry dreht um die Hochachse.
function placeFit(k,parent,x,y,z,o){const sz=AS.size[k],c=modelClone(k),q=Math.abs(Math.sin(o.ry||0))>.7;const sx=q?sz.z:sz.x,sd=q?sz.x:sz.z;
 let s=Math.min(o.w?o.w/sx:1e9,o.d?o.d/sd:1e9,o.h?o.h/sz.y:1e9);if(s===1e9)s=1;c.scale.setScalar(s);c.position.set(x,y,z);c.rotation.y=o.ry||0;(parent||scene).add(c);return c;}
// Ersatzgrafik gegen Modell tauschen: build(g) baut die eingebaute Grafik in eine eigene Gruppe,
// real(g) setzt das Modell ein. Beide hängen an parent.
function withModel(k,parent,build,real){const fb=new T.Group();parent.add(fb);
 if(AS.models[k]){parent.remove(fb);real(parent);return;}
 build(fb);whenModel(k,()=>{parent.remove(fb);real(parent);});}
// Varianten: Ein Sammel-Modell (set) enthält mehrere Pflanzen oder Steine nebeneinander.
// Jede wird ein eigenes Teil, mit Fußpunkt in der Mitte ihrer Unterseite.
// Achtung: boundingBox nicht neu berechnen, der GLTFLoader setzt sie für quantisierte Daten richtig.
function makeVars(k,root,isSet){root.updateMatrixWorld(true);const parts=[];root.traverse(o=>{if(o.isMesh)parts.push(o);});
 const groups=isSet?parts.map(p=>[p]):[parts];
 AS.vars[k]=groups.map(g=>{const bb=new T.Box3();for(const p of g){if(!p.geometry.boundingBox)p.geometry.computeBoundingBox();bb.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld));}
  const c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3()),off=new T.Matrix4().makeTranslation(-c.x,-bb.min.y,-c.z);
  return {size:sz,parts:g.map(p=>({geo:p.geometry,mat:p.material,m:new T.Matrix4().multiplyMatrices(off,p.matrixWorld)}))};});}
// Viele Kopien als InstancedMesh. items: [{x,y,z,w,h,hmax,ry,s,v}] mit Breite w, Höhe h oder Faktor s, höchstens hmax hoch, v = Variante
// opt: parent, shadow (false = wirft keinen Schatten), refs (Array: refs[i] = [[mesh,index,matrix],...] je Eintrag)
const _im=new T.Matrix4(),_iq=new T.Quaternion(),_ie=new T.Euler(),_iv=new T.Vector3(),_is=new T.Vector3();
const depthMats=new Map();// Schatten mit Blattform statt Rechteck
function depthFor(m){if(!depthMats.has(m))depthMats.set(m,new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:m.map,alphaTest:m.alphaTest}));return depthMats.get(m);}
function instModel(k,items,opt){opt=opt||{};const vars=AS.vars[k],out=[];
 vars.forEach((vr,vi)=>{const mine=[];items.forEach((it,i)=>{if(((it.v!==undefined?it.v:i)%vars.length)===vi)mine.push(i);});if(!mine.length)return;
  const mats=mine.map(i=>{const it=items[i];let s=it.w?it.w/Math.max(vr.size.x,vr.size.z):it.h?it.h/vr.size.y:(it.s||1);if(it.hmax)s=Math.min(s,it.hmax/vr.size.y);
   _iq.setFromEuler(_ie.set(it.rx||0,it.ry||0,it.rz||0));return new T.Matrix4().compose(_iv.set(it.x,it.y||0,it.z),_iq,_is.set(s,s*(it.sy||1),s));});
  for(const p of vr.parts){const im=new T.InstancedMesh(p.geo,p.mat,mats.length);
   mats.forEach((m,j)=>{const mm=new T.Matrix4().multiplyMatrices(m,p.m);im.setMatrixAt(j,mm);if(opt.refs)(opt.refs[mine[j]]=opt.refs[mine[j]]||[]).push([im,j,mm]);});
   if(p.mat.alphaTest>0)im.customDepthMaterial=depthFor(p.mat);
   im.frustumCulled=false;// three r128 prüft nur die Form eines Exemplars am Ursprung, nicht alle Kopien
   im.castShadow=opt.shadow!==false;im.receiveShadow=true;(opt.parent||scene).add(im);out.push(im);}});
 return out;}
// Wie instModel, aber in Kacheln von cell Metern. Nur Kacheln in der Nähe der Kamera werden gezeichnet (updChunks).
const CHUNKS=[];
function instChunked(k,items,opt){opt=Object.assign({},opt);const cell=opt.cell||24,groups=new Map(),out=[];
 items.forEach((it,i)=>{const key=Math.floor(it.x/cell)+','+Math.floor(it.z/cell);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(i);});
 for(const idx of groups.values()){const g=new T.Group();scene.add(g);const sub=idx.map(i=>items[i]),refs=opt.refs?[]:null;
  out.push(...instModel(k,sub,Object.assign({},opt,{parent:g,refs})));if(refs)refs.forEach((r,j)=>{(opt.refs[idx[j]]=opt.refs[idx[j]]||[]).push(...r);});
  CHUNKS.push({g,x:sub.reduce((a,b)=>a+b.x,0)/sub.length,z:sub.reduce((a,b)=>a+b.z,0)/sub.length});}
 return out;}
// Sichtweite passt sich an: Läuft das Spiel dauerhaft unter 30 Bildern pro Sekunde, werden weniger Bäume gezeichnet.
let chunkT=0,chunkK=1,fpsT=0,fpsN=0,fpsCheck=10;
function updChunks(p,dt){fpsT+=dt;fpsN++;fpsCheck-=dt;
 if(fpsCheck<=0){const fps=fpsN/fpsT;if(fps<28&&chunkK>.62&&CHUNKS.length){chunkK-=.13;}fpsT=0;fpsN=0;fpsCheck=6;}
 chunkT-=dt;if(chunkT>0)return;chunkT=.25;const R2=((innerWidth<innerHeight?70:58)*chunkK)**2;for(const c of CHUNKS)c.g.visible=(c.x-p.x)**2+(c.z-p.z)**2<R2;}
function whenModels(keys,fn){let n=keys.length;for(const k of keys)whenModel(k,()=>{if(--n===0)fn();});}

// ---------------------------------------------------------------- Texturen auf Materialien
// Kachelmuster brechen: Textur zusätzlich gedreht und größer abtasten und mit weichem Rauschen mischen
function antiTile(m,scale){m.onBeforeCompile=sh=>{sh.uniforms.atScale={value:scale||.06};
 sh.fragmentShader='uniform float atScale;\nfloat atH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat atN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(atH(i),atH(i+vec2(1,0)),f.x),mix(atH(i+vec2(0,1)),atH(i+vec2(1,1)),f.x),f.y);}\n'+sh.fragmentShader.replace('#include <map_fragment>',
 '#ifdef USE_MAP\n vec2 atUv2=mat2(0.8,-0.6,0.6,0.8)*vUv*0.47+vec2(0.31,0.17);\n float atK=smoothstep(0.3,0.7,atN(vUv*atScale)+0.25*atN(vUv*atScale*4.1)-0.12);\n vec4 texelColor=mix(texture2D(map,vUv),texture2D(map,atUv2),atK);\n texelColor=mapTexelToLinear(texelColor);\n texelColor.rgb*=0.86+0.28*atN(vUv*atScale*0.5+7.0);\n diffuseColor*=texelColor;\n#endif');};
 m.customProgramCacheKey=()=>'antitile'+(scale||.06);m.needsUpdate=true;}
// Material bekommt die Poly-Haven-Textur key; rep = Wiederholung, opt.color = Tönung, opt.n = Stärke der Normalmap
function retex(m,key,rep,opt){if(!m)return;opt=opt||{};whenTex(key,t=>{
 const d=t.diff.clone();d.needsUpdate=true;d.repeat.set(rep[0],rep[1]);m.map=d;
 if(t.nor&&opt.n!==0){const n=t.nor.clone();n.needsUpdate=true;n.repeat.set(rep[0],rep[1]);m.normalMap=n;m.normalScale=new T.Vector2(opt.n||1,opt.n||1);}
 m.color.set(opt.color!==undefined?opt.color:0xffffff);if(opt.rough!==undefined)m.roughness=opt.rough;
 if(opt.anti)antiTile(m,opt.anti);m.needsUpdate=true;});}

// ---------------------------------------------------------------- Laden
function loadTex(url){return new Promise((ok,no)=>new T.TextureLoader().load(assetUrl(url),t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=MAX_ANISO;ok(t);},undefined,no));}
function step(){AS.done++;assetTick();}
function loadAssets(){
 if(location.protocol==='file:'||!T.GLTFLoader){assetBar.remove();return;}
 fetch(assetUrl('index.json')).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(idx=>{
  AS.idx=idx;chIndexReady();const tk=Object.keys(idx.tex),mk=Object.keys(idx.models),hk=Object.keys(idx.hdri);
  AS.total=tk.length+mk.length+hk.length;assetTick();
  // Himmelslicht zuerst: verändert die Beleuchtung der ganzen Szene
  for(const k of hk)new T.RGBELoader().setDataType(T.UnsignedByteType).load(assetUrl(idx.hdri[k]),tex=>{
   const pm=new T.PMREMGenerator(renderer);const env=pm.fromEquirectangular(tex).texture;tex.dispose();pm.dispose();
   scene.environment=env;for(const m of [mat.pine,mat.pine2,mat.round,mat.leaf,mat.leaf2,mat.leaf3,mat.bush])m.color.multiplyScalar(.62);hemi.intensity=.15;sun.intensity=1.6;renderer.toneMappingExposure=.8;step();},undefined,()=>{AS.failed++;step();});
  for(const k of tk){const e=idx.tex[k];Promise.all([loadTex(e.diff),e.nor?loadTex(e.nor):null]).then(([d,n])=>{d.encoding=T.sRGBEncoding;AS.tex[k]={diff:d,nor:n};
   (AS.texWait[k]||[]).forEach(f=>{try{f(AS.tex[k]);}catch(err){console.warn(err);}});delete AS.texWait[k];step();}).catch(()=>{AS.failed++;step();});}
  const gl=new T.GLTFLoader();
  for(const k of mk)gl.load(assetUrl(idx.models[k].f),g=>{const root=g.scene;makeVars(k,root,idx.models[k].set);
   root.traverse(o=>{if(o.isMesh&&o.material){o.material.envMapIntensity=1;if(o.material.alphaTest>0)o.material.side=T.DoubleSide;}});
   const bb=new T.Box3().setFromObject(root);AS.size[k]=bb.getSize(new T.Vector3());AS.models[k]=root;
   (AS.wait[k]||[]).forEach(f=>{try{f(root);}catch(err){console.warn(err);}});delete AS.wait[k];step();},undefined,()=>{AS.failed++;step();});
 }).catch(()=>assetBar.remove());}
