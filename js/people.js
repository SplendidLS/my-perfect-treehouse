// My Perfect Treehouse · people.js
// ======================================================= Spieler & Personal
const P=agent(person(0xff8a3d,0xffdbac,0x5a3a20,{hat:0x2e7d32,model:'player',keepHair:1}),V(0,0,15.5),4.4);
const SAY={
 recep:['Willkommen im Baumhaus! Bitte die Eichhörnchen nicht füttern.','Alle unsere Zimmer haben Aussicht. Auf Blätter.','Ich hab heute schon drei Spechte eingecheckt.','Das WLAN heißt Baumkrone, das Passwort ist Blätterrauschen.','Frühstück gibt es, bis die Vögel aufhören zu singen.'],
 clean:['Wer legt bitte Tannenzapfen ins Bett?!','Staubsaugen auf vier Metern Höhe. Mein Fitnessprogramm.','Im Kleiderschrank wohnt jetzt ein Eichhörnchen.','Blitzblank! Fast so sauber wie Morgentau.','Ich finde ständig Socken. Nie Paare.','Schon wieder Moos in der Badewanne. Das ist ein Baumhaus, Leute!'],
 waiter:['Das Tagesgericht? Alles, was der Koch nicht anbrennen lässt.','Achtung, heiß und fettig!','Teller balancieren auf vier Metern Höhe. Gehaltserhöhung?','Jemand wollte Eichelkaffee. Haben wir nicht. Noch nicht.','Bitte kein Trinkgeld in Tannennadeln!'],
 wclady:['Sitzen ist gratis, Trinkgeld nicht.','Das stille Örtchen mit Waldblick!','Wer hat das Klopapier zur Girlande verarbeitet?','Hier wird nicht nur gespült, hier wird gestrahlt!'],
 gardener:['Die Karotten wachsen heute besonders motiviert.','Permakultur heißt: Die Natur arbeitet, ich mach Pause.','Ein Regenwurm hat mich gegrüßt.','Die Zucchini plant die Weltherrschaft.'],
 lifeguard:['Bitte nicht vom Baum in den Pool springen!','Ein Blatt im Wasser! Großeinsatz!','Ich hab heute drei Enten gerettet. Sie wollten nicht.'],
 keeper:['Das Alpaka hat meine Mütze gefressen. Schon wieder.','Wenn ein Alpaka spuckt, war es nicht persönlich gemeint. Meistens.','Der Esel heißt Herr Müller. Fragt nicht.','Das Pony glaubt, es sei ein Rennpferd.'],
 kiosk:['Eis! Honigeis! Tannenzapfeneis! Okay, das ist ausverkauft.','Heute im Angebot: Brause mit Waldgeschmack.'],
 fashion:['Der Trend dieses Jahr: Moosgrün.','Diese Mütze stand sogar dem Alpaka.','Flanellhemden, perfekt für Baumhaus-Influencer.'],
 hunter:['Im Wald ist heute was los. Ich hab Spuren gesehen!','Der Troll an der Brücke schuldet mir noch Geld.','Wildgulasch? Kommt sofort. Also, bald.','Pass auf die Wölfe auf, die mögen keine Touristen.'],
 dwarf:['Pilze! Ich brauche Pilze für meinen Eintopf!','Gold gegen Pilze, ehrlicher Zwergenhandel.','Hast du meinen Bruder gesehen? Er ist auch klein.'],
 troll:['ROOAARR!','Meine Brücke!','Zoll oder Keule!','Grrr, Brückenzoll!'],
 guest:['Was für ein Baum!','Ich will hier nie wieder weg.','Fünf Sterne für die Eichhörnchen!','Das beste Hotel im ganzen Wald!','Die Luft hier ist herrlich.']};
const GRIPES=['Ein Specht klopft seit sechs Uhr an mein Fenster!','Mein Kissen ist voller Tannennadeln!','Ein Eichhörnchen hat meine Brille geklaut!','Die Eule nebenan schnarcht!','In meinem Schuh wohnt jetzt ein Frosch!','Mein Zimmer schwankt im Wind!','Der Aufzug quietscht wie ein Wildschwein!'];
const staff=[];
const STAFF={recep:{c:0x2a9d8f,x:{model:'suitF',hat:0x1d6f65},home:'BD',say:'recep'},clean1:{c:0x9b5de5,x:{model:'casual2F',shirt:'Shirt',apron:1},home:'BW',say:'clean'},clean2:{c:0xb47be8,x:{model:'casual2F',shirt:'Shirt',apron:1},home:'BE',say:'clean'},clean3:{c:0x7a4fc0,x:{model:'casualF',shirt:'Shirt',apron:1},home:'NW',say:'clean'},clean4:{c:0xc28bf0,x:{model:'casualF',shirt:'Shirt',apron:1},home:'NE',say:'clean'},
 wclady:{c:0x5aa0c8,x:{model:'doctorF',keepHair:1,apron:1},home:'TLF',say:'wclady'},waiter:{c:0x222222,x:{model:'chefM',apron:1},home:'KT',say:'waiter'},waiter2:{c:0x3a3a3a,x:{model:'chefF',apron:1},home:'KT',say:'waiter'},
 gardener:{c:0x6a994e,x:{model:'casual3M',shirt:'Shirt',hat:0x8a6a3a},home:'GH',say:'gardener'},lifeguard:{c:0xe63946,x:{model:'bald',shirt:'Shirt',cap:0xffd23f},home:'POE',say:'lifeguard'},keeper:{c:0x7a5a2a,x:{model:'cowgirl',hat:0x3d5a2a},home:'ZT',say:'keeper'},hunter:{c:0x4f6a2e,x:{model:'viking',keepHair:1,hat:0x6b4a2c},home:'GATE',say:'hunter'}};
function hire(role){const d=STAFF[role];const a=agent(person(d.c,pick(SKIN),pick(HAIR),d.x),NODES[d.home],2.7);a.role=role;a.nameEl=mkEl('','nm');a.home=d.home;a.node=d.home;a.task=null;a.busy=0;staff.push(a);}
function staffTask(a){const r=a.role;
 if(r.startsWith('clean')){const rm=ROOMS.find(x=>B(x.id)&&x.state==='dirty'&&!x.hk);if(rm){rm.hk=a;return{to:rm.id+'i',dur:2.4,done:()=>{if(rm.state==='dirty'){setDirty(rm,false);float(rm.bed.clone().setY(rm.y+1.5),'✨');}rm.hk=null;}};}
  if(!S.shop.wclady&&B('wc')&&wc.dirty&&!wc.hk){wc.hk=a;return{to:'TLI',dur:2.4,done:()=>{cleanWC();wc.hk=null;}};}return null;}
 if(r==='wclady'){if(wc.dirty&&!wc.hk){wc.hk=a;return{to:'TLI',dur:2,done:()=>{cleanWC();wc.hk=null;}};}return null;}
 if(r==='lifeguard'){if(pool.dirty)return{to:'POE',dur:2.5,done:()=>cleanPool()};return null;}
 if(r==='keeper'){if(zoo.feed<.5)return{to:'ZT',dur:2,done:()=>{zoo.feed=1;sfx('pet');}};return null;}
 if(r==='gardener'){if(a.items.length)return{to:'KP',dur:.8,done:()=>{S.pantry+=a.items.length;a.items=[];drawItems(a);}};
  const b=beds.find(b=>b.built&&b.grow>=1&&!b.hk);if(b){b.hk=a;return{to:b.node,dur:1.5,done:()=>{if(b.grow>=1){b.grow=0;a.items=['veg','veg','veg'];drawItems(a);S.stats.harvest+=3;}b.hk=null;}};}return null;}
 if(r==='waiter'||r==='waiter2'){if(a.items.length){const t=a.task;if(t&&t.st==='wait'&&a.items[0]===t.order)return{to:t.id+'w',dur:.3,done:()=>{if(t.st==='wait'&&t.order===a.items[0]){a.items=[];drawItems(a);serve(t);}t.wt=null;a.task=null;}};
   const t2=TABLES.find(t=>t.built&&t.st==='wait'&&!t.wt&&t.order===a.items[0]);if(t2){t2.wt=a;a.task=t2;return staffTask(a);}a.items=[];drawItems(a);return null;}
  const t=TABLES.find(t=>t.built&&t.st==='wait'&&!t.wt&&kitchen.stock[t.order]>0);if(t){t.wt=a;a.task=t;return{to:'KT',dur:.3,done:()=>{if(kitchen.stock[t.order]>0&&t.st==='wait'){kitchen.stock[t.order]--;a.items=[t.order];drawItems(a);}else{t.wt=null;a.task=null;}}};}return null;}
 return null;}
function updStaff(dt){for(const a of staff){a.speed=2.7*(1+ECO.trainSpeed*trainLv(a.role));
 if(a.role==='recep'){a.pos.copy(NODES.BD);a.yaw=0;}
 else if(a.busy>0){a.busy-=dt;if(a.busy<=0&&a.job){const j=a.job;a.job=null;j.done();}}
 else if(!a.route.length){const j=staffTask(a);if(j){a.job=j;go(a,route(a.node,j.to),()=>{a.node=j.to;a.busy=j.dur*(1-ECO.trainWork*trainLv(a.role));});}else if(a.node!==a.home){const h=a.home;go(a,route(a.node,h),()=>{a.node=h;});}}
 moveAgent(a,dt);if(a.role==='recep')a.mesh.rotation.y=0;}
 for(const s of sellers)moveAgent(s,dt);
 for(const a of staff.concat(sellers)){if(!a.nameEl)continue;const near=hd(a.pos,P.pos)<7&&Math.abs(a.pos.y-P.pos.y)<1.5&&a.mesh.visible;if(near){const n=staffName(a.role);if(a.nameEl.textContent!==n)a.nameEl.textContent=n;place(a.nameEl,a.pos,(a.say?2.75:2.2)*a.mesh.scale.x);}else a.nameEl.style.display='none';}}
function cleanWC(){if(wc.dirty){wc.dirty=false;wc.uses=0;wc.cp=0;wc.dg.visible=false;float(NODES.TLI.clone().setY(2),'✨');sfx('clean');}}
function cleanPool(){if(pool.dirty){pool.dirty=false;pool.uses=0;pool.cp=0;pool.leaves.visible=false;float(NODES.POE.clone().setY(2),'✨');sfx('clean');}}

// ======================================================= Gäste
const guests=[],queue=[];
const qpos=i=>{const z=3.95+.8*i;return V(0,z<=RZ0?H:rampY(z),z);};
const GUEST_MODELS=['casualM','casualF','casual2M','casual2F','casual3M','casual3F','oldM','oldF'];
function newGuest(x){x=Object.assign({},x);if(!x.model){x.model=x.chef?'chefHat':x.crown?'oldF':x.hat===0x111111?'suitM':pick(GUEST_MODELS);if(/^casual/.test(x.model))x.shirt='Shirt';if(/^old/.test(x.model))x.keepHair=1;}
 if(x.crown){x.tint={Shirt:0x7a1f6a,Pants:0x5a1650,Hat:0x7a1f6a};x.hatY=.05;}
 const a=agent(person(pick(SHIRT),pick(SKIN),pick(HAIR),x),NODES.S,2.2);a.node='S';guests.push(a);return a;}
function removeGuest(g){bubble(g,null);if(g.say){g.say.e.remove();g.say=null;}scene.remove(g.mesh);g.dead=true;if(g.car)carLeave(g.car);}
function complaint(g,text){S.rating=Math.max(1,S.rating-.12);if(g){say(g,text,true,4.5);float(g.pos.clone().setY(g.pos.y+2.6),'😠 −★','#ff8a7a');}sfx('complain');}
function praise(v){S.rating=Math.min(5,S.rating+(v||.02));}
function spawnHotelGuest(){
 const free=B('park')&&slots.find(s=>!s.car);
 if(free&&Math.random()<.6){const c=newCar(free);c.onPark=()=>{const g=newGuest();g.pos.set(free.x+1.2,0,12);g.car=c;parkPile.v+=5;float(parkPile.pos,'+5 €');go(g,[NODES.PK.clone(),NODES.RB.clone()],()=>joinQueue(g));};}
 else{const g=newGuest();go(g,route('S','RB'),()=>joinQueue(g));}}
function joinQueue(g){g.state='queue';g.qt=0;queue.push(g);}
function leaveAngry(g,text){const i=queue.indexOf(g);if(i>=0)queue.splice(i,1);g.state='angry';complaint(g,text);g.pos.y=g.pos.z<=RZ0?H:rampY(g.pos.z);go(g,[NODES.RB.clone(),...route('RB',g.car?'PK':'S')],()=>exitFinal(g));}
function exitFinal(g){if(g.car)go(g,[V(g.car.slot.x+1.2,0,12)],()=>removeGuest(g));else removeGuest(g);}
const VISIT={
 eat:(g,from)=>{if(!goEat(g,from))nextVisit(g,from);},
 wc:(g,from)=>go(g,route(from,'TLI'),()=>{if(wc.dirty)complaint(g,'Iiih, die Toilette ist ja eklig!');else{wc.uses++;wcPile.v+=3;float(wcPile.pos,'+3 €');if(wc.uses>=3){wc.dirty=true;wc.dg.visible=true;}}later(1.5,()=>nextVisit(g,'TLI'));}),
 pool:(g,from)=>go(g,route(from,'POE'),()=>{const w=V(rnd(-21.7,-15.3),-.35,rnd(6.3,11.7));const slide=S.shop.slide&&Math.random()<.45;const pts=slide?[V(-24,0,15.6),...SLIDE_PATH.map(p=>V(p[0],p[1]+.3,p[2])),w]:[w];if(slide)g.speed=3;go(g,pts,()=>{g.speed=2.2;g.swim=true;sfx('splash');later(rnd(6,10),()=>{g.swim=false;if(pool.dirty)complaint(g,'Da schwimmen ja Blätter im Pool!');else{const f=poolFee();poolPile.v+=f;float(poolPile.pos,'+'+f+' €');S.stats.swims++;}pool.uses++;if(pool.uses>=5&&!pool.dirty){pool.dirty=true;pool.leaves.visible=true;}go(g,[NODES.POE.clone()],()=>nextVisit(g,'POE'));});});}),
 zoo:(g,from)=>{const n=pick(['ZV1','ZV2','ZV3']);go(g,route(from,n),()=>{g.zoo=true;g.yaw=Math.PI;g.mesh.rotation.y=Math.PI;setPose(g,'pet');bubble(g,pick(['🦙','🫏','🐴']));later(4,()=>{g.zoo=false;setPose(g,null);bubble(g,null);if(zoo.feed<.15)complaint(g,'Die armen Tiere haben Hunger!');else{zooPile.v+=6;float(zooPile.pos,'+6 €');S.stats.pets++;zoo.feed=Math.max(0,zoo.feed-.06);if(Math.random()<.3)say(g,'So flauschig!');}nextVisit(g,n);});});},
 kiosk:(g,from)=>go(g,route(from,'KO'),()=>later(1.2,()=>{const v=4+Math.floor(rnd(0,5));kioskPile.v+=v;float(kioskPile.pos,'+'+v+' €');nextVisit(g,'KO');})),
 fashion:(g,from)=>go(g,route(from,'FO'),()=>later(2,()=>{const v=20+Math.floor(rnd(0,21));fashionPile.v+=v;float(fashionPile.pos,'+'+v+' €');if(Math.random()<.3)say(g,'Moosgrün steht mir!');nextVisit(g,'FO');}))};
function planVisits(g,eat){const p=[];if(eat&&Math.random()<.55&&freeTable())p.push('eat');
 const ex=[['wc',.35,'wc'],['pool',.35+.08*POOL_EXTRAS.filter(k=>S.shop[k]).length,'pool'],['zoo',.35,'zoo'],['kiosk',.45,'kiosk'],['fashion',.3,'fashion']].filter(e=>B(e[2])&&Math.random()<e[1]).map(e=>e[0]);
 ex.sort(()=>Math.random()-.5);return p.concat(ex.slice(0,2));}
function nextVisit(g,from){const v=g.plan&&g.plan.shift();if(v)VISIT[v](g,from);else go(g,route(from,g.car?'PK':'S'),()=>exitFinal(g));}
function freeTable(){return TABLES.find(t=>t.built&&!t.guest);}
function goEat(g,from){const t=freeTable();if(!t)return false;t.guest=g;go(g,route(from,t.id+'s'),()=>{g.mesh.rotation.y=Math.PI;setPose(g,'sit');order(t);});return true;}
function order(t){const l=dishList();t.order=t.guest.gourmet&&t.guest.gourmetOrders?pick(l):pick(l);t.st='wait';t.wait=0;bubble(t.guest,DISHES[t.order].i);}
let noRoom=0;
function freeRooms(){return ROOMS.filter(r=>B(r.id)&&r.state==='free'&&(r.id!=='SU'||S.queenOK));}
function checkIn(){const g=queue[0];if(!g||g.route.length||g.pos.distanceTo(qpos(0))>.2)return false;
 const fr=freeRooms();if(!fr.length){noRoom=1.5;return false;}const r=pick(fr);
 queue.shift();g.state='room';r.state='res';const price=roomPrice(r);deskPile.v+=price;float(deskPile.pos,'+'+price+' €');S.stats.checkins++;sfx('bell');praise(.01);
 const side=r.cx<0||r.y===U?'CW':'CE';
 go(g,[NODES[side].clone(),...route(side,r.id+'i'),r.bed.clone()],()=>{r.state='occ';g.mesh.rotation.y=r.s?Math.PI:0;setPose(g,'lie');bubble(g,'💤');
  later(rnd(13,19),()=>{setPose(g,null);bubble(g,null);setDirty(r,true);g.pos.copy(NODES[r.id+'i']);if(Math.random()<.15)say(g,pick(SAY.guest));g.plan=planVisits(g,true);nextVisit(g,r.id+'i');});});
 return true;}
const noRoomEl=mkEl('Kein Zimmer frei','bub');noRoomEl.style.display='none';
const cars=[];
function newCar(slot){const g=new T.Group(),col=pick([0xc0392b,0x2e86c1,0xf1c40f,0x27ae60,0xecf0f1,0x34495e]);
 mesh(bx(1.8,.6,3.6),gc('cm'+col,()=>M(col,{roughness:.35,metalness:.35})),0,.6,0,g);mesh(bx(1.6,.55,1.9),gc('cglass',()=>M(0x9fc4dc,{roughness:.15,metalness:.5})),0,1.15,.2,g);
 for(const x of [-.9,.9])for(const z of [-1.2,1.2]){const w=mesh(cyl(.33,.33,.25,12),mat.black,x,.33,z,g);w.rotation.z=Math.PI/2;}
 for(const x of [-.6,.6])mesh(bx(.3,.15,.05),mat.glow,x,.65,-1.81,g);
 scene.add(g);const car={g,slot,pos:V(60,0,15.6),route:[V(slot.x,0,15.6),V(slot.x,0,10.4)],speed:7,onPark:null,state:'in'};slot.car=car;cars.push(car);return car;}
function carLeave(c){c.state='out';c.route=[V(c.slot.x,0,15.6),V(62,0,15.6)];}
function updCars(dt){for(const c of cars){if(c.route.length){const t=c.route[0];tv.subVectors(t,c.pos);const L=tv.length(),m=c.speed*dt;if(L>.01)c.g.rotation.y=Math.atan2(tv.x,tv.z);
  if(L<=m){c.pos.copy(t);c.route.shift();if(!c.route.length){if(c.state==='in'){c.state='parked';if(c.onPark)c.onPark();}else if(c.state==='out'){scene.remove(c.g);c.dead=true;c.slot.car=null;}}}else c.pos.addScaledVector(tv,m/L);}
  c.g.position.copy(c.pos);}for(let i=cars.length-1;i>=0;i--)if(cars[i].dead)cars.splice(i,1);}

// ======================================================= Bauplätze
for(const s of SPOTS){const g=new T.Group();g.position.copy(s.pos);g.position.y+=.04;
 g.add(flat(new T.Mesh(new T.PlaneGeometry(1.9,1.9),mat.spot)));const f=flat(new T.Mesh(new T.PlaneGeometry(1.7,1.7),mat.fill));f.position.y=.01;g.add(f);
 s.g=g;s.fillM=f;g.visible=false;scene.add(g);s.el=mkEl('','spot');s.el.style.display='none';if(s.pos.y===U)upperG.push(g);}
const visibleSpot=s=>!B(s.id)&&s.lv<=S.lv&&s.req.every(B);
function complete(s,silent){S.built[s.id]=true;S.paid[s.id]=s.cost;s.g.visible=false;s.el.style.display='none';
 const id=s.id;
 if(DECK[id]){buildDeck(id);if(id==='core')buildRamp();}
 else if(id==='wood')buildWood();else if(id==='saw')buildSaw();else if(id==='rec')buildRec();
 else if(RD[id])buildRoom(RD[id]);else if(id==='wc')buildWC();else if(id==='park')buildPark();
 else if(id==='kitchen')buildKitchen();else if(TB[id])buildTable(tableById(id));
 else if(id==='garden')buildGarden(1);else if(id==='garden2')buildGarden(2);else if(id==='pool')buildPool();else if(id==='zoo')buildZoo();
 else if(id==='kiosk')buildKiosk();else if(id==='forest')buildGate();else if(id==='fashion')buildFashion();
 if(!silent){float(s.pos.clone().setY(s.pos.y+1.5),s.name+' gebaut!');sfx('build');save();}}
