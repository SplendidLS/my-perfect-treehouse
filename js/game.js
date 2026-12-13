// My Perfect Treehouse · game.js
// ======================================================= Spiellogik
let guestT=2,dinerT=10,familyT=15,saveT=0,checkT=0,recT=0,pickT=0,talkT=8,birdT=3,liftT=0,dropT=0;
function banner(h,sub){const b=$('banner');b.innerHTML=h+(sub?`<small>${sub}</small>`:'');b.classList.add('on');clearTimeout(banner.t);banner.t=setTimeout(()=>b.classList.remove('on'),3800);}
function serve(t){t.st='eat';t.t=6;showTableFood(t,t.order);bubble(t.guest,'😋');sfx('serve');if(t.wait<15)praise(.02);}
function needDish(){const need={};for(const t of TABLES)if(t.built&&t.st==='wait'&&!t.wt)need[t.order]=(need[t.order]||0)+1;if(CHAL&&CHAL.kind==='deliver'&&DISHES[CHAL.item])need[CHAL.item]=(need[CHAL.item]||0)+CHAL.need-CHAL.have;for(const k in need)need[k]-=countItem(P,k);return need;}
function update(dt){S.stats.time=(S.stats.time||0)+dt;finTick(dt);
 TIME+=dt;
 for(const t of timers)t.t-=dt;for(let i=timers.length-1;i>=0;i--)if(timers[i].t<=0){const f=timers[i].fn;timers.splice(i,1);f();}
 // Spieler
 let mx=0,mz=0;
 if(keys.a||keys.arrowleft)mx--;if(keys.d||keys.arrowright)mx++;if(keys.w||keys.arrowup)mz--;if(keys.s||keys.arrowdown)mz++;
 if(joy){const dx=joy.x-joy.sx,dy=joy.y-joy.sy,l=Math.hypot(dx,dy);if(l>8){const k=Math.min(1,l/45);mx=dx/l*k;mz=dy/l*k;}}
 const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml;}
 if(P.lift){P.lift.t+=dt/1.6;const k=Math.min(1,P.lift.t);P.pos.y=P.lift.y0+(P.lift.y1-P.lift.y0)*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);P.moving=false;if(k>=1){P.pos.y=P.lift.y1;P.lift=null;P.liftLock=true;}}
 else{P.moving=ml>.05;P.speed=pspeed();
  if(P.moving){const sp=pspeed()*dt;const nx=P.pos.x+mx*sp,nz=P.pos.z+mz*sp;if(!tryMove(P.pos,nx,nz)){if(!tryMove(P.pos,nx,P.pos.z))tryMove(P.pos,P.pos.x,nz);}P.yaw=Math.atan2(mx,mz);}}
 P.mesh.position.copy(P.pos);{let d=P.yaw-P.mesh.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));P.mesh.rotation.y+=d*Math.min(1,dt*14);}animPerson(P,dt);
 const onH=Math.abs(P.pos.y-H)<.3,onU=Math.abs(P.pos.y-U)<.3,onG=P.pos.y<.3,lvlY=onU?U:onH?H:onG?0:-9;
 const near=(n,r)=>hd(P.pos,NODES[n])<(r||1.2)&&Math.abs(P.pos.y-NODES[n].y)<.5;
 ringVal=-1;
 // Aufzug
 if(B('upper')&&!P.lift){const onPad=hd(P.pos,NODES.LB)<.6&&(onH||onU);if(!onPad)P.liftLock=false;else if(!P.liftLock){liftT+=dt;ringVal=liftT/.5;if(liftT>.5){liftT=0;P.lift={y0:P.pos.y,y1:onH?U:H,t:0};P.pos.x=NODES.LB.x;P.pos.z=NODES.LB.z;sfx('up');}}else liftT=0;}
 // Bauplätze
 for(const s of SPOTS){if(!visibleSpot(s))continue;
  if(hd(P.pos,s.pos)<1.1&&Math.abs(P.pos.y-s.pos.y)<.7){const paid=S.paid[s.id]||0,rem=s.cost-paid;
   if(rem>0&&S.money>0){const a=Math.min(rem,S.money,Math.max(s.cost/1.3,30)*dt);S.paid[s.id]=paid+a;S.money-=a;if(Math.random()<dt*8)sfx('pop');}
   if((S.paid[s.id]||0)>=s.cost-1e-6)complete(s);}}
 // Rezeption
 if(B('rec')){if(near('BD',1)){checkT+=dt;if(checkT>.6){checkT=0;checkIn();}}else checkT=0;
  if(S.shop.recep){recT+=dt;if(recT>1.4){recT=0;checkIn();}}}
 if(noRoom>0)noRoom-=dt;
 // Putzen
 for(const r of ROOMS){if(r.state==='dirty'&&Math.abs(P.pos.y-r.y)<.3&&inRect([r.x0,r.x1,r.z0,r.z1],P.pos.x,P.pos.z)){r.cp+=dt;ringVal=r.cp/1.5;if(r.cp>=1.5){setDirty(r,false);float(r.bed.clone().setY(r.y+1.5),'✨ Sauber');sfx('clean');}}}
 if(B('wc')&&wc.dirty&&near('TLI')){wc.cp+=dt;ringVal=wc.cp/1.5;if(wc.cp>=1.5)cleanWC();}
 if(B('pool')&&pool.dirty&&near('POE',1.4)){pool.cp+=dt;ringVal=pool.cp/1.8;if(pool.cp>=1.8)cleanPool();}
 if(B('zoo')&&zoo.feed<.98&&near('ZT',1.3)){zoo.cp+=dt;ringVal=zoo.cp/1.2;if(zoo.cp>=1.2){zoo.feed=1;zoo.cp=0;float(NODES.ZT.clone().setY(1.8),'Futter aufgefüllt');sfx('pet');}}
 // Streicheln
 if(B('zoo')&&onG&&P.pos.z>3.2&&P.pos.z<5.4&&P.pos.x>PEN[0]&&P.pos.x<PEN[1]&&zoo.animals.some(a=>hd(a.pos,P.pos)<2)){zoo.petT+=dt;if(zoo.petT>2.5){zoo.petT=0;S.money+=2;S.stats.earned+=2;S.stats.pets++;float(P.pos.clone().setY(2.4),'❤️ +2 €','#ff9fb8');sfx('pet');}}
 // Garten
 const gs=B('garden2')?1/20:1/32;for(const b of beds)if(b.built){if(b.grow<1)b.grow=Math.min(1,b.grow+dt*gs);drawBed(b);}
 for(const b of beds)if(b.built&&b.grow>=1&&near(b.node,1.3)&&P.items.length<cap()){const n=Math.min(3,cap()-P.items.length);for(let i=0;i<n;i++)P.items.push('veg');b.grow=0;S.stats.harvest+=n;drawItems(P);sfx('harvest');float(P.pos.clone().setY(2.4),'+'+n+' Gemüse','#c8f0a0');}
 if(B('kitchen')&&near('KP',1.3)){const ci=CHAL&&CHAL.kind==='deliver'?CHAL.item:null;let n=0;for(const k of ['veg','mush','meat']){if(k===ci)continue;const c=countItem(P,k);if(!c)continue;P.items=P.items.filter(x=>x!==k);if(k==='meat')S.meat+=c;else S.pantry+=c;n+=c;}if(n){drawItems(P);float(NODES.KP.clone().setY(H+2),'+'+n+' in den Vorrat');sfx('pop');}}
 // Küche
 if(B('kitchen')){for(const d of dishList()){if(kitchen.stock[d]<4){const D=DISHES[d];if((D.veg&&S.pantry<1)||(D.meat&&S.meat<1)){kitchen.t[d]=0;continue;}kitchen.t[d]+=dt;if(kitchen.t[d]>(d==='burger'?3:4)){kitchen.t[d]=0;kitchen.stock[d]++;if(D.veg)S.pantry--;if(D.meat)S.meat--;}}}
  if(near('KT',1.3)&&P.items.length<cap()){pickT+=dt;if(pickT>.3){pickT=0;const need=needDish();const d=dishList().find(d=>need[d]>0&&kitchen.stock[d]>0);if(d){kitchen.stock[d]--;P.items.push(d);drawItems(P);sfx('pop');}}}
  drawKitchen();}
 for(const t of TABLES){if(!t.built)continue;
  if(t.st==='wait'){t.wait+=dt;if(countItem(P,t.order)&&onH&&Math.hypot(P.pos.x-t.x,P.pos.z-t.z)<1.9){takeItem(P,t.order);if(t.wt){t.wt.task=null;t.wt=null;}serve(t);}
   else if(t.wait>(t.guest.gourmet?40:45)){const g=t.guest;bubble(g,null);setPose(g,null);if(t.wt){t.wt.task=null;t.wt=null;}t.guest=null;t.st=null;g.pos.copy(NODES[t.id+'s']);if(g.gourmet&&CHAL&&CHAL.kind==='gourmet')CHAL.failed=true;leaveAngryTable(g,t);}}
  if(t.st==='eat'){t.t-=dt;if(t.t<=0){const g=t.guest,v=Math.round((DISHES[t.order].p+rnd(0,6))*RT_MULT[rtier()-1]);t.pile.v+=v;float(t.pile.pos,'+'+v+' €');S.stats.meals++;t.st=null;showTableFood(t,null);
   if(g.gourmet&&g.gOrders>1){g.gOrders--;order(t);}else{if(g.gourmet){g.gOrders=0;say(g,g.jury?'Hervorragend. Das notiere ich mir für die Jury.':'Magnifique! Drei Sterne für die Küche!',false,5);}t.guest=null;setPose(g,null);bubble(g,null);g.pos.copy(NODES[t.id+'s']);if(!g.plan)g.plan=planVisits(g,false);nextVisit(g,t.id+'s');}}}}
 // Geld einsammeln
 for(const p of piles){if(p.v>0&&hd(P.pos,p.pos)<1.8&&Math.abs(P.pos.y-p.pos.y)<1.6){S.money+=p.v;S.stats.earned+=p.v;float(P.pos.clone().setY(P.pos.y+2.4),'+'+p.v+' €');p.v=0;sfx('coin');}drawPile(p);}
 // Lieferaufgaben
 if(CHAL&&CHAL.kind==='deliver'){const c=CHAL;
  if(c.item==='log'&&B('wood')&&hd(P.pos,spotById.wood.pos)<1.6&&onG&&P.items.length<cap()&&countItem(P,'log')<c.need-c.have){dropT+=dt;if(dropT>.25){dropT=0;P.items.push('log');drawItems(P);sfx('pop');}}
  if(countItem(P,c.item)&&hd(P.pos,c.pos)<2&&Math.abs(P.pos.y-c.pos.y)<.5){dropT+=dt;if(dropT>.2){dropT=0;takeItem(P,c.item);c.have++;sfx('pop');}}}
 // Beschwerde-Ereignis
 const comp=guests.find(g=>g.complain);
 if(comp){comp.complain.t-=dt;if(hd(P.pos,comp.pos)<1.6&&Math.abs(P.pos.y-comp.pos.y)<.6){comp.complain.cp+=dt;ringVal=comp.complain.cp;if(comp.complain.cp>=1){say(comp,'Na gut, danke fürs Zuhören!',false,3);praise(.05);comp.complain=null;bubble(comp,null);sfx('serve');}}
  else if(comp.complain.t<=0){comp.complain=null;bubble(comp,null);complaint(comp,'Hier hört mir ja keiner zu!');S.rating=Math.max(1,S.rating-.15);}}
 else if(B('WS1')){gripeT-=dt;if(gripeT<=0){gripeT=rnd(100,170);const g=guests.find(g=>g.state==='room'&&g.route.length>1&&!g.pose&&!g.swim&&Math.abs(g.pos.y-H)<.1);if(g){g.complain={t:35,cp:0};bubble(g,'❗');say(g,pick(GRIPES),true,6);sfx('complain');}}}
 // Gäste erzeugen
 const nRooms=freeRooms().length+ROOMS.filter(r=>B(r.id)&&r.state!=='free').length;
 if(B('rec')&&nRooms>0){guestT-=dt;if(guestT<=0){guestT=Math.max(2.5,10-.7*nRooms)*(B('park')?.8:1)*(boomT>0?.5:1)*(1.3-.06*S.rating)*rnd(.8,1.2);if(queue.length+guests.filter(g=>!g.state).length<7)spawnHotelGuest();}}
 if(boomT>0)boomT-=dt;
 if(TABLES.some(t=>t.built)){dinerT-=dt;if(dinerT<=0){dinerT=rnd(11,16);if(freeTable()){const g=newGuest();g.state='diner';g.plan=planVisits(g,false);goEat(g,'S');}}}
 if(B('zoo')){familyT-=dt;if(familyT<=0){familyT=rnd(20,32);const a=newGuest(),k=newGuest({scale:.7});for(const g of [a,k]){g.state='family';g.plan=['zoo'];if(B('kiosk')&&Math.random()<.6)g.plan.push('kiosk');nextVisit(g,'S');}}}
 queue.forEach((g,i)=>{g.qt+=dt;const q=qpos(i);if(!g.route.length&&g.pos.distanceTo(q)>.05)go(g,[q]);if(g.qt>45&&!g.route.length)leaveAngry(g,'Wie lange dauert das denn?! Ich gehe!');});
 for(const g of guests)moveAgent(g,dt);
 for(let i=guests.length-1;i>=0;i--)if(guests[i].dead)guests.splice(i,1);
 updCars(dt);updStaff(dt);updZoo(dt);updChal(dt);updIncome(dt);updForest(dt);
 // Sprüche
 talkT-=dt;if(talkT<=0){talkT=rnd(12,22);const who=staff.concat(sellers).filter(a=>!a.say&&a.mesh.visible);if(who.length){const a=pick(who);const k=STAFF[a.role]?STAFF[a.role].say:a.role;if(SAY[k])say(a,pick(SAY[k]));}}
 birdT-=dt;if(birdT<=0){birdT=rnd(4,10);sfx('bird');}
 // Level
 if(levelDone())levelUp();
 if(!B('WS1')&&S.money<1){const s=SPOTS.find(visibleSpot);if(s){const rest=Math.ceil(s.cost-(S.paid[s.id]||0));if(rest>0){S.money+=rest;float(P.pos.clone().setY(P.pos.y+2.4),'Startkapital +'+rest+' €');}}}
 for(const p of pops){p.t+=dt*3;const k=Math.min(1,p.t);p.g.scale.setScalar(1-Math.pow(1-k,3)+Math.sin(k*Math.PI)*.08);}
 for(let i=pops.length-1;i>=0;i--)if(pops[i].t>=1){pops[i].g.scale.setScalar(1);pops.splice(i,1);}
 for(const f of floats){f.t-=dt;f.p.y+=dt*1.2;place(f.e,f.p,0);f.e.style.opacity=Math.min(1,f.t*2);}
 for(let i=floats.length-1;i>=0;i--)if(floats[i].t<=0){floats[i].e.remove();floats.splice(i,1);}
 saveT+=dt;if(saveT>4){saveT=0;save();}}
function leaveAngryTable(g,t){complaint(g,'Ich warte ewig aufs Essen! Unverschämt!');g.plan=[];nextVisit(g,t.id+'s');}

// ======================================================= Hinweise
function hint(){
 const v=SPOTS.filter(visibleSpot).sort((a,b)=>a.cost-b.cost);
 if(!B('wood'))return{t:'Willkommen! Auf der Lichtung steht nur ein riesiger Baum. Lauf auf den Bauplatz „Holzstapel“. (WASD, Pfeiltasten oder ziehen)',p:spotById.wood.pos};
 if((!B('rec')||!B('WS1'))&&v[0])return{t:`Bau jetzt: ${v[0].name}. Stell dich auf den Bauplatz.`,p:v[0].pos};
 const comp=guests.find(g=>g.complain);if(comp)return{t:'Ein Gast beschwert sich! Geh schnell hin und hör ihm zu.',p:comp.pos};
 if(P.pos.z<-29.5){if(P.hp<35)return{t:'Du bist verletzt! Lauf zurück auf die Lichtung, dort erholst du dich.',p:V(0,0,-26)};
  if(!S.shop.spear)return{t:'Ohne Speer kannst du nicht jagen. Kauf ihn im Shop unter „Du“. Vorsicht vor Wölfen und Wildschweinen!',p:null};
  if(countItem(P,'mush')>=3&&forest.dw)return{t:'Der Zwerg an der Mine tauscht 3 Pilze gegen Gold. Oder bring sie in den Vorrat der Küche.',p:forest.dw.pos};
  if(P.items.length>=cap())return{t:'Dein Rucksack ist voll. Bring Fleisch und Pilze in den Vorrat der Küche.',p:NODES.KP};
  if(!(CHAL&&CHAL.kind==='deliver')){const fh=forestHint();if(fh)return fh;return{t:'Wilder Wald: Jage Wild für Wildgulasch, sammle Pilze, öffne Schatztruhen und such die Feen.',p:null};}}
 if(CHAL&&CHAL.kind==='deliver'){const c=CHAL;if(countItem(P,c.item))return{t:`${c.title}: Bring alles in die gelbe Zone.`,p:c.pos};
  if(c.item==='log')return{t:`${c.title}: Hol Holz am Holzstapel.`,p:spotById.wood.pos};if(c.item==='veg'){const b=beds.find(b=>b.built&&b.grow>=1);return{t:`${c.title}: Ernte reifes Gemüse im Garten.`,p:b?NODES[b.node]:spotById.garden.pos};}
  if(DISHES[c.item])return{t:`${c.title}: Hol ${DISHES[c.item].n} in der Küche.`,p:NODES.KT};
  if(c.item==='meat')return{t:`${c.title}: Jage im Wilden Wald.`,p:V(0,0,-27)};}
 const ready=queue.length&&!queue[0].route.length&&queue[0].pos.distanceTo(qpos(0))<.2;
 if(ready&&freeRooms().length&&!S.shop.recep)return{t:'Ein Gast wartet! Stell dich hinter die Rezeption im Baumhaus.',p:NODES.BD};
 const dirty=ROOMS.find(r=>B(r.id)&&r.state==='dirty'&&!r.hk);if(dirty)return{t:`${dirty.name} muss geputzt werden. Geh hinein.`+(dirty.y===U?' (Aufzug benutzen)':''),p:dirty.bed};
 if(B('wc')&&wc.dirty&&!wc.hk)return{t:'Das Toilettenhaus ist schmutzig. Putz es, sonst gibt es Beschwerden.',p:NODES.TLI};
 if(B('pool')&&pool.dirty&&!S.shop.lifeguard)return{t:'Blätter im Pool! Stell dich an den Beckenrand und fisch sie raus.',p:NODES.POE};
 if(B('zoo')&&zoo.feed<.3&&!S.shop.keeper)return{t:'Die Tiere haben Hunger. Füll den Futtertrog am Streichelzoo auf.',p:NODES.ZT};
 const wt=TABLES.find(t=>t.built&&t.st==='wait'&&!t.wt);
 if(wt){if(countItem(P,wt.order))return{t:`Servier ${DISHES[wt.order].n} am Tisch.`,p:V(wt.x,H,wt.z)};if(DISHES[wt.order].meat&&S.meat<1&&!kitchen.stock[wt.order])return{t:'Für Wildgulasch fehlt Fleisch. Jage im Wilden Wald und bring es in den Vorrat.',p:B('forest')?V(0,0,-27):NODES.KP};if(DISHES[wt.order].veg&&S.pantry<1&&!kitchen.stock[wt.order])return{t:`Für ${DISHES[wt.order].n} fehlt Gemüse. Ernte im Garten und bring es in den Vorrat der Küche.`,p:beds.find(b=>b.built&&b.grow>=1)?NODES[beds.find(b=>b.built&&b.grow>=1).node]:NODES.KP};return{t:`Ein Gast möchte ${DISHES[wt.order].n} ${DISHES[wt.order].i}. Hol es in der Küche.`,p:NODES.KT};}
 if(countItem(P,'veg')||countItem(P,'meat')||countItem(P,'mush'))return{t:'Bring Gemüse, Fleisch und Pilze in den Vorrat der Küche.',p:NODES.KP};
 {const fh=finHint();if(fh)return fh;}
 const pl=piles.find(p=>p.v>=40);if(pl)return{t:'Sammle dein Geld ein.',p:pl.pos};
 const aff=v.find(s=>S.money>=s.cost-(S.paid[s.id]||0));if(aff)return{t:`Du kannst bauen: ${aff.name}.`+(aff.pos.y===U?' (Aufzug benutzen)':''),p:aff.pos};
 if(!S.shop.clean1&&B('WS1')&&S.money>=400)return{t:'Tipp: Im Shop kannst du eine Putzhilfe einstellen.',p:null};
 if(v[0])return{t:`Nächstes Ziel: ${v[0].name}. Noch ${fmt(Math.max(0,v[0].cost-(S.paid[v[0].id]||0)-S.money))} € sparen. Im Shop gibt es Upgrades, Personal und Deko.`,p:v[0].pos};
 const gl=goals(S.lv).filter(g=>!gprog(g).ok);if(gl.length)return{t:`Level-Ziel: ${gl[0].l}. Im Shop findest du Upgrades, Personal und Deko.`,p:null};
 return{t:'Werte deine Zimmer auf Luxus auf und kauf Deko für mehr Ambiente.',p:null};}
const arrow=new T.Group();{const am=M(0xffd23f,{emissive:0x8a6a00});const c=new T.Mesh(new T.ConeGeometry(.35,.6,12),am);c.rotation.x=Math.PI;arrow.add(c);const s=new T.Mesh(cyl(.13,.13,.6,10),am);s.position.y=.55;arrow.add(s);scene.add(arrow);}

// ======================================================= Render-Schleife
const camOff=V(),want=V(),tgt=V();let hintT=0,curHint={t:'',p:null},shopT=0,uiT=0;
const leafMats=[mat.leaf,mat.leaf2,mat.leaf3];
function frame(dt){
 update(dt);
 const far=innerWidth<innerHeight?1.4:1;camOff.set(0,13*far,11*far);
 tgt.set(P.pos.x,P.pos.y+1,P.pos.z);want.copy(tgt).add(camOff);camera.position.lerp(want,Math.min(1,dt*5));tgt.copy(camera.position).sub(camOff);camera.lookAt(tgt);
 sky.position.copy(camera.position);updChunks(tgt,dt);
 sun.position.set(P.pos.x+18,P.pos.y+32,P.pos.z+10);sun.target.position.set(P.pos.x,P.pos.y,P.pos.z);
 const onU=P.pos.y>U-1,behind=(P.pos.z<3&&Math.abs(P.pos.x)<9.5&&P.pos.z>-16)||onU,trunkB=P.pos.z<-.5&&Math.abs(P.pos.x)<4.5&&P.pos.z>-16;
 for(const m of leafMats){const op=behind?0:1;m.opacity+=(op-m.opacity)*Math.min(1,dt*6);m.depthWrite=m.opacity>.95;}
 {const lv=leafMats[0].opacity>.12;if(LEAVES[0].visible!==lv)LEAVES.forEach(l=>l.visible=lv);}
 {const op=trunkB?.15:1;mat.bark.opacity+=(op-mat.bark.opacity)*Math.min(1,dt*6);mat.bark.depthWrite=mat.bark.opacity>.95;}
 upperHidden=!P.lift&&Math.abs(P.pos.y-H)<.5&&P.pos.x>-12&&P.pos.x<12&&P.pos.z>-12&&P.pos.z<8;
 for(const g of upperG)g.visible=!upperHidden;
 for(const s of SPOTS){const vis=visibleSpot(s)&&!(upperHidden&&s.pos.y===U);s.g.visible=vis;if(!vis){s.el.style.display='none';continue;}
  const f=(S.paid[s.id]||0)/s.cost;s.fillM.scale.set(1,Math.max(.001,f),1);s.fillM.position.z=.85*(1-f);
  const html=`<div class="n">${s.name}</div><div class="c">💰 ${fmt(Math.ceil(s.cost-(S.paid[s.id]||0)))}</div>`;if(s.el._h!==html){s.el.innerHTML=html;s.el._h=html;}place(s.el,s.pos,.4);}
 hintT-=dt;if(hintT<=0){hintT=.25;curHint=hint();if($('hint').textContent!==curHint.t)$('hint').textContent=curHint.t;}
 if(curHint.p&&!(upperHidden&&curHint.p.y>U-1)){arrow.visible=true;arrow.position.set(curHint.p.x,curHint.p.y+2.6+Math.sin(TIME*4)*.25,curHint.p.z);arrow.rotation.y+=dt*2;}else arrow.visible=false;
 if(ringVal>=0){ringEl.style.background=`conic-gradient(#7CFC9A ${Math.min(1,ringVal)*360}deg, rgba(0,0,0,.3) 0)`;place(ringEl,P.pos,2.6);}else ringEl.style.display='none';
 if(noRoom>0)place(noRoomEl,V(0,H+2.9,3.1),0);else noRoomEl.style.display='none';
 if(pool.water)pool.water.position.y=.5+Math.sin(TIME*1.5)*.01;
 for(const r of spinners)r.rotation.y+=dt*.7;for(const b of bobbers)b.o.position.y=b.y+Math.sin(TIME*.8)*.35;
 uiT-=dt;if(uiT<=0){uiT=.2;
  $('money').textContent='💰 '+fmt(S.money);
  const cur=SPOTS.filter(s=>s.lv===S.lv),gl=goals(S.lv),tot=cur.length+gl.length,dn=cur.filter(s=>B(s.id)).length+gl.filter(g=>gprog(g).ok).length;
  $('lvl').textContent='Level '+S.lv;$('lvbar').style.width=(tot?dn/tot*100:100)+'%';
  $('rate').textContent='★ '+S.rating.toFixed(1).replace('.',',');
  $('amb').textContent='✨ +'+Math.round((amb()-1)*100)+' %';
  $('hp').hidden=!(P.hp<99.5||P.pos.z<-29);$('hp').textContent='❤️ '+Math.max(0,Math.round(P.hp))+(P.boostT>0?' ✨':'');
  $('carry').hidden=!P.items.length;$('carry').textContent='🎒 '+P.items.length+'/'+cap();
  drawGoals();drawChal();}
 shopT-=dt;if(shopT<=0){shopT=.5;renderShop();}
 renderer.render(scene,camera);}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;frame(dt);requestAnimationFrame(loop);}
load();
camera.position.set(P.pos.x,P.pos.y+14,P.pos.z+12);
$('load').remove();
requestAnimationFrame(loop);
loadAssets();
addEventListener('beforeunload',save);
window.__tree={S,P,SPOTS,NODES,ROOMS,TABLES,queue,guests,staff,frame,update,complete,buy,wc,pool,zoo,kitchen,piles,timers,beds,startChal,CHS,queenChal,get CHAL(){return CHAL;},forest,scene,camera,goals,gprog,SHOP};
