// My Perfect Treehouse · core.js
const $=id=>document.getElementById(id);
const T=window.THREE;
if(!T){$('load').textContent='Die 3D-Grafik konnte nicht geladen werden. Bitte Internetverbindung prüfen und neu laden.';throw new Error('three.js fehlt');}
// ======================================================= Grundgerüst
const H=3.5,U=8.5,RZ0=5,RZ1=12.5;
const rampY=z=>H*(RZ1-z)/(RZ1-RZ0);
const DECK={core:[-5,5,-5,5,H],west:[-14,-5,-5,5,H],east:[5,14,-5,5,H],north:[-5,5,-14,-5,H],upper:[-9,9,-9,5,U]};
const inRect=(r,x,z,m)=>{m=m||0;return x>r[0]-m&&x<r[1]+m&&z>r[2]-m&&z<r[3]+m;};
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
let seed=11;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const hd=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const V=(x,y,z)=>new T.Vector3(x,y,z);
const fmt=n=>Math.floor(n+1e-6).toLocaleString('de-DE');

const S={money:300,lv:1,built:{},paid:{},tier:{},shop:{},rating:4,stats:{checkins:0,meals:0,harvest:0,pets:0,swims:0,ch:0,earned:0,hunted:0,treasures:0,time:0},gb:{},pantry:0,meat:0,queenOK:false,names:{},adv:{},fin:0,won:false};
const SAVE_VERSION=5;
const B=id=>!!S.built[id];
const timers=[];const later=(s,fn)=>timers.push({t:s,fn});
let TIME=0;

const renderer=new T.WebGLRenderer({canvas:$('c'),antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new T.Scene();scene.fog=new T.Fog(0xd5e9f2,45,110);
const camera=new T.PerspectiveCamera(45,1,0.1,600);
function resize(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
const hemi=new T.HemisphereLight(0xe4f4ff,0x506b30,0.65);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff0d0,1.35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:130});sun.shadow.bias=-0.0006;sun.shadow.radius=3;
scene.add(sun,sun.target);
const sky=new T.Mesh(new T.SphereGeometry(400,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
 fragmentShader:'varying vec3 vP;void main(){float h=max(vP.y,0.0);vec3 c=mix(vec3(0.84,0.91,0.95),vec3(0.30,0.55,0.85),pow(h,0.55));gl_FragColor=vec4(c,1.0);}'}));
scene.add(sky);

function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t;}
const grassTex=ctex(512,512,(g,w,h)=>{g.fillStyle='#5c8c38';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=`rgba(${60+R()*40},${110+R()*40},${30+R()*20},.25)`;g.beginPath();g.arc(R()*w,R()*h,20+R()*60,0,7);g.fill();}for(let i=0;i<16000;i++){g.fillStyle=`hsl(${78+R()*38},${32+R()*28}%,${22+R()*26}%)`;g.fillRect(R()*w,R()*h,1+R()*2,2+R()*5);}},[40,40]);
const plankTex=ctex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(${26+R()*6},${42+R()*12}%,${46+R()*10}%)`;g.fillRect(0,i*32,w,32);g.fillStyle='rgba(60,30,10,.55)';g.fillRect(0,i*32,w,2);g.fillRect(R()*w,i*32,2,32);for(let k=0;k<26;k++){g.fillStyle='rgba(90,50,20,.13)';g.fillRect(R()*w,i*32+R()*30,20+R()*60,1);}}});
const barkTex=ctex(128,256,(g,w,h)=>{g.fillStyle='#5b3e27';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${25+R()*45},${18+R()*28},${8+R()*16},.65)`;g.fillRect(R()*w,R()*h,2+R()*4,20+R()*70);}},[3,5]);
const dirtTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#b8956a';g.fillRect(0,0,w,h);for(let i=0;i<1600;i++){g.fillStyle=`rgba(${100+R()*80},${80+R()*50},${50+R()*40},.5)`;g.fillRect(R()*w,R()*h,2,2);}},[1,8]);
const soilTex=ctex(64,64,(g,w,h)=>{g.fillStyle='#4a3322';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${30+R()*50},${20+R()*30},${10+R()*20},.7)`;g.fillRect(R()*w,R()*h,2,2);}},[2,1]);
const sandTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#cdb68a';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const l=55+R()*30;g.fillStyle=`hsla(${34+R()*10},${25+R()*20}%,${l}%,.55)`;g.fillRect(R()*w,R()*h,1+R()*2,1+R()*2);}for(let i=0;i<40;i++){g.fillStyle='rgba(140,120,90,.25)';g.beginPath();g.arc(R()*w,R()*h,1.5+R()*3,0,7);g.fill();}},[3,2]);
const gravelTex=ctex(256,256,(g,w,h)=>{g.fillStyle='#b9a888';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const l=45+R()*35;g.fillStyle=`hsl(${30+R()*15},${8+R()*12}%,${l}%)`;g.beginPath();g.arc(R()*w,R()*h,.8+R()*1.8,0,7);g.fill();}},[14,1]);
const tileTex=ctex(64,64,(g,w,h)=>{g.fillStyle='#5ab6d8';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2;g.strokeRect(0,0,w,h);},[8,8]);
const dashTex=ctex(128,128,(g)=>{g.fillStyle='rgba(255,255,255,.22)';g.beginPath();if(g.roundRect)g.roundRect(8,8,112,112,22);else g.rect(8,8,112,112);g.fill();g.setLineDash([16,10]);g.lineWidth=7;g.strokeStyle='#fff';g.stroke();});
const signTex=(txt,w2)=>ctex(256,64,(g,w,h)=>{g.fillStyle='#e8c88f';g.fillRect(0,0,w,h);g.strokeStyle='#6b4020';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6);g.fillStyle='#4a2c12';g.font=`900 ${w2||34}px Nunito,system-ui`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+2);});

const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o||{}));
const MCc={};const MC=c=>MCc[c]||(MCc[c]=M(c));
const mat={
 plank:M(0xffffff,{map:plankTex}),wood:M(0x9b6638),dark:M(0x5a3a20),light:M(0xd9b07a),
 bark:M(0xffffff,{map:barkTex,transparent:true}),leaf:M(0x467f34,{flatShading:true,transparent:true}),leaf2:M(0x5f9c42,{flatShading:true,transparent:true}),leaf3:M(0x3a6e2c,{flatShading:true,transparent:true}),
 pine:M(0x24552a,{flatShading:true}),pine2:M(0x2a5c2c,{flatShading:true}),round:M(0x3a7430,{flatShading:true}),bush:M(0x2f5a22,{flatShading:true}),stem:M(0x6b4a2c),
 white:M(0xf4f1ea),cream:M(0xf3e6cc),red:M(0xc0463a),green:M(0x4f8a4a),gold:M(0xffc933,{metalness:.6,roughness:.35}),stone:M(0xcfc8b8),
 glow:M(0xffe08a,{emissive:0xffc24a,emissiveIntensity:1.2}),asph:M(0x34373a),line:M(0xf0f0f0),metal:M(0x8c939a,{metalness:.5,roughness:.4}),
 black:M(0x2a2a2a),dirt:M(0xffffff,{map:dirtTex}),grass:M(0xffffff,{map:grassTex}),soil:M(0xffffff,{map:soilTex}),
 water:M(0x3aa6d0,{roughness:.05,metalness:.1,transparent:true,opacity:.78}),tile:M(0xffffff,{map:tileTex}),
 spot:new T.MeshBasicMaterial({map:dashTex,transparent:true,depthWrite:false}),fill:new T.MeshBasicMaterial({color:0x8cf07a,transparent:true,opacity:.45,depthWrite:false}),
 zone:new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.35,depthWrite:false}),
};
function mesh(geo,m,x,y,z,parent){const o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;(parent||scene).add(o);return o;}
const GC={};const gc=(k,f)=>GC[k]||(GC[k]=f());
const G={sph:(...a)=>gc('s'+a.join(),()=>new T.SphereGeometry(...a)),cone:(...a)=>gc('k'+a.join(),()=>new T.ConeGeometry(...a)),ico:(...a)=>gc('i'+a.join(),()=>new T.IcosahedronGeometry(...a))};
function bx(w,h,d,su,sv){if(!su)return gc('b'+w+','+h+','+d,()=>new T.BoxGeometry(w,h,d));const g=new T.BoxGeometry(w,h,d);if(su){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*su,uv.getY(i)*sv);}return g;}
const cyl=(a,b,h,s)=>gc('c'+a+','+b+','+h+','+(s||12),()=>new T.CylinderGeometry(a,b,h,s||12));
const flat=(o)=>{o.rotation.x=-Math.PI/2;o.castShadow=false;return o;};

// ======================================================= Sound
let AC=null,muted=false;try{muted=localStorage.getItem('treehouse_mute')==='1';}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();}
addEventListener('pointerdown',ac);addEventListener('keydown',ac);
function tone(f,d,type,vol,when,slide){if(!AC||muted)return;const t=AC.currentTime+(when||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.1,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05);}
function noise(d,vol,fc,when){if(!AC||muted)return;const t=AC.currentTime+(when||0),n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=fc;f.Q.value=.8;const g=AC.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);}
let lastCoin=0;
const SFX={coin:()=>{if(TIME-lastCoin<.08)return;lastCoin=TIME;tone(1320,.08,'triangle',.07);tone(1760,.14,'triangle',.07,.06);},
 build:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.08,i*.08)),bell:()=>{tone(1568,.7,'sine',.09);tone(2093,.5,'sine',.04,.01);},
 clean:()=>{noise(.35,.25,3500);noise(.3,.2,2500,.15);},complain:()=>{tone(230,.25,'sawtooth',.04,0,170);tone(190,.35,'sawtooth',.04,.2,120);},
 level:()=>[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.4,'triangle',.07,i*.1)),pet:()=>{tone(620,.14,'sine',.07,0,900);tone(900,.12,'sine',.05,.12,1200);},
 splash:()=>noise(.6,.3,700),pop:()=>tone(700,.07,'sine',.06,0,1100),up:()=>{tone(392,.15,'triangle',.08);tone(587,.15,'triangle',.08,.1);tone(784,.35,'triangle',.08,.2);},
 fail:()=>[392,330,262].forEach((f,i)=>tone(f,.35,'triangle',.07,i*.17)),serve:()=>{tone(988,.1,'sine',.06);tone(1319,.18,'sine',.06,.08);},
 chal:()=>{tone(659,.2,'square',.04);tone(880,.3,'square',.04,.15);},harvest:()=>tone(440,.1,'triangle',.06,0,660),
 hit:()=>{noise(.12,.4,1600);tone(170,.12,'square',.05,0,90);},hurt:()=>tone(320,.25,'sawtooth',.06,0,140),chest:()=>[784,988,1175,1568,1976].forEach((f,i)=>tone(f,.3,'triangle',.07,i*.07)),
 fairy:()=>[1760,2093,2637,3136].forEach((f,i)=>tone(f,.25,'sine',.05,i*.06)),growl:()=>{tone(95,.6,'sawtooth',.05,0,70);noise(.5,.15,300);},
 bird:()=>{const b=2400+Math.random()*1200;for(let i=0;i<2+Math.floor(Math.random()*3);i++)tone(b+Math.random()*400,.07,'sine',.025,i*.11,b*1.3);}};
function sfx(n){if(muted||!AC)return;try{SFX[n]();}catch(e){}}
$('snd').onclick=()=>{muted=!muted;try{localStorage.setItem('treehouse_mute',muted?'1':'0');}catch(e){}$('snd').textContent=muted?'🔇 Ton aus':'🔊 Ton an';ac();};
$('snd').textContent=muted?'🔇 Ton aus':'🔊 Ton an';
