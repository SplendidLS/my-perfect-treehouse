// My Perfect Treehouse · chars.js
// ======================================================= Figuren und Tiere von Quaternius (CC0)
// Animierte Modelle für Spielfigur, Personal, Gäste, Trolle und Tiere. Wie bei der übrigen Grafik startet
// das Spiel mit der eingebauten Grafik; ein Modell wird erst geladen, wenn es gebraucht wird, und dann eingetauscht.
// Menschen teilen ein Skelett: ihre Animationen stehen einmal in 'hanim'.
const CH={src:{},wait:{},busy:{},ready:false,fail:{}};
const HUMAN_H=3.2,HUMAN_S=1.75/HUMAN_H;// Modellhöhe im Paket, Zielhöhe im Spiel
const FACE_DARK=0x2b2320;
function chIndexReady(){CH.ready=true;for(const k of Object.keys(CH.wait))chLoad(k);chLoad('hanim');chLoad('player');}
function chLoad(k){if(CH.src[k]||CH.busy[k]||!CH.ready||CH.fail[k])return;const e=AS.idx&&AS.idx.chars&&AS.idx.chars[k];if(!e){CH.fail[k]=1;return;}CH.busy[k]=1;
 new T.GLTFLoader().load(assetUrl(e.f),g=>{const root=g.scene;
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;// Hüllquader passt nicht zur bewegten Figur
   o.material.flatShading=true;o.material.roughness=.75;o.material.metalness=0;o.material.envMapIntensity=.8;o.material.needsUpdate=true;}});
  CH.src[k]={root,anims:g.animations,h:e.h||1};/* h = Höhe im Paket, beim Aufbereiten gemessen */const w=CH.wait[k]||[];delete CH.wait[k];w.forEach(fn=>{try{fn(CH.src[k]);}catch(err){console.warn(err);}});},
  undefined,()=>{CH.fail[k]=1;delete CH.wait[k];});}
function chWhen(k,fn){if(CH.src[k]){fn(CH.src[k]);return;}(CH.wait[k]=CH.wait[k]||[]).push(fn);chLoad(k);}
function chWhenAll(keys,fn){let n=keys.length;for(const k of keys)chWhen(k,()=>{if(--n===0)fn();});}

// Material-Kopien je Farbe einmal anlegen, nicht je Figur
const chMatC={};
function chMat(m,hex){const key=m.uuid+'|'+hex;if(!chMatC[key]){const c=m.clone();c.color.setHex(hex).convertSRGBToLinear();/* Modellfarben sind linear, unsere Farbwerte sRGB */chMatC[key]=c;}return chMatC[key];}
// Kopie mit eigenem Skelett, Farben nach Materialname (tint: {Skin:0x…, Shirt:0x…})
function chClone(k,tint){const c=T.SkeletonUtils.clone(CH.src[k].root);tint=tint||{};
 c.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;let hex=tint[n];
  if(hex===undefined&&n==='Face'&&tint.Skin!==undefined&&tint.Face===undefined)hex=FACE_DARK;
  if(hex!==undefined&&hex!==null)o.material=chMat(o.material,hex);});
 return c;}

// ---------------------------------------------------------------- Abspielen
// rig: {mixer, act:{name:action}, base, cur, one}
function mkRig(obj,clips){const mixer=new T.AnimationMixer(obj),act={};for(const c of clips)act[c.name]=mixer.clipAction(c);return{obj,mixer,act,cur:null,one:null,scrub:null};}
function rigPlay(r,name,o){o=o||{};const a=r.act[name];if(!a)return;r.scrub=null;
 if(r.cur===a){a.timeScale=o.ts||1;a.paused=false;return;}
 a.reset();a.setLoop(o.once?T.LoopOnce:T.LoopRepeat);a.clampWhenFinished=!!o.once;a.timeScale=o.ts||1;a.enabled=true;a.setEffectiveWeight(1);
 if(o.at)a.time=o.at*a.getClip().duration;a.play();
 if(r.cur&&o.fade!==0)r.cur.crossFadeTo(a,o.fade||.18,false);else if(r.cur)r.cur.stop();r.cur=a;}
// Standbild aus einer Animation: Anteil k (0 bis 1) der Dauer
function rigHold(r,name,k){const a=r.act[name];if(!a)return;if(r.cur!==a){if(r.cur)r.cur.stop();a.reset();a.play();r.cur=a;}a.paused=true;a.time=k*a.getClip().duration;r.scrub=name;}
function rigOnce(r,name,o){o=o||{};r.one={name,t:0,dur:r.act[name]?r.act[name].getClip().duration*(1-(o.at||0))/(o.ts||1):0};rigPlay(r,name,Object.assign({once:true,fade:.08},o));}

// ---------------------------------------------------------------- Menschen
// Wird von person() aufgerufen: Die eingebaute Figur bleibt sichtbar, bis Modell und Animationen geladen sind.
function rigAttach(g,k,tint,x){const u=g.userData;u.rigKey=k;
 chWhenAll([k,'hanim'],()=>{if(!g.parent&&!u.keep)return;// Figur wurde inzwischen entfernt
  const c=chClone(k,tint);c.scale.setScalar(HUMAN_S);g.add(c);
  const r=mkRig(c,CH.src.hanim.anims);u.rig=r;u.b.visible=false;
  // Ruhehaltung für die Hand: Idle-Pose einnehmen, dann den Halter an der rechten Faust ausrichten
  rigHold(r,'Idle',0);r.mixer.update(0);g.updateMatrixWorld(true);
  const fist=c.getObjectByName('FistR')||c.getObjectByName('Fist.R'),head=c.getObjectByName('Head');
  if(fist&&u.hand){const m=new T.Matrix4().copy(g.matrixWorld).invert().multiply(fist.matrixWorld),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();m.decompose(p,q,s);
   const an=new T.Group();an.quaternion.copy(q).invert();an.scale.set(1/s.x,1/s.y,1/s.z);fist.add(an);u.hand.position.set(0,.47,0);an.add(u.hand);}
  if(head&&u.hat){const m=new T.Matrix4().copy(g.matrixWorld).invert().multiply(head.matrixWorld),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();m.decompose(p,q,s);
   const an=new T.Group();an.quaternion.copy(q).invert();an.scale.set(1/s.x,1/s.y,1/s.z);head.add(an);u.hat.position.set(0,-p.y,0);an.add(u.hat);u.hat.position.y+=x&&x.hatY||0;}
  if(u.carryY===undefined)u.carryY=.95;
  r.cur.paused=false;rigPlay(r,'Idle');});}
// Bewegung eines Menschen: st = {moving, speed, carry, pose}
function rigHuman(u,dt,st){const r=u.rig;
 if(r.one){r.one.t+=dt;if(r.one.t<r.one.dur){r.mixer.update(dt);return;}r.one=null;}
 if(st.pose==='lie'){rigHold(r,'Death',.999);}
 else if(st.pose==='sit'){rigHold(r,'SitDown',.999);}
 else if(st.pose==='pet'){rigHold(r,'PickUp',.42);}
 else if(st.moving){const run=st.speed>3.3;const n=st.carry?(run?'Run_Carry':'Walk_Carry'):(run?'Run':'Walk');rigPlay(r,n,{ts:Math.max(.6,Math.min(1.7,st.speed/(run?4.4:2.4)))});}
 else if(st.carry)rigHold(r,'Walk_Carry',.25);
 else rigPlay(r,'Idle');
 // Liegen und Sitzen: Figur auf Bett und Stuhl ausrichten
 const c=r.obj;if(st.pose==='lie'){c.position.set(0,.62,.15);c.rotation.set(0,0,0);}else if(st.pose==='sit'){c.position.set(0,.02,-.12);c.rotation.set(0,0,0);}else{c.position.set(0,0,0);c.rotation.set(0,0,0);}
 r.mixer.update(dt);}

// ---------------------------------------------------------------- Tiere
// Tiermodell in parent einsetzen, Höhe h in Metern. Gibt das rig zurück (über parent.userData.rig).
function animalAttach(parent,k,h,fallback){const fb=fallback;
 chWhen(k,src=>{const c=chClone(k,{});c.scale.multiplyScalar(h/src.h);
  if(fb)fb.visible=false;parent.add(c);const r=mkRig(c,src.anims);parent.userData.rig=r;rigPlay(r,'Idle',{fade:0});r.mixer.update(Math.random()*3);});}
// Gangart nach Tempo: steht (Idle oder Fressen), geht, galoppiert
function animalTick(m,dt,sp,o){const r=m.userData.rig;if(!r)return false;o=o||{};
 if(r.one){r.one.t+=dt;if(r.one.t>=r.one.dur)r.one=null;}
 if(!r.one){if(sp>(o.gallop||2.6))rigPlay(r,'Gallop',{ts:Math.max(.7,Math.min(1.5,sp/(o.gallopRef||5)))});
  else if(sp>.05)rigPlay(r,'Walk',{ts:Math.max(.6,Math.min(1.6,sp/(o.walkRef||1.2)))});
  else{if(!r.idleT||r.idleT<0){r.idleT=4+Math.random()*5;r.graze=Math.random()<(o.graze||.4);}r.idleT-=dt;rigPlay(r,r.graze&&r.act.Eating?'Eating':'Idle');}}
 r.mixer.update(dt);return true;}
