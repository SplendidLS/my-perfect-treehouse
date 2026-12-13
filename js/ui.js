// My Perfect Treehouse · ui.js
// ======================================================= Eingabe
const keys={};
addEventListener('keydown',e=>{if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;keys[e.key.toLowerCase()]=true;if(e.key.startsWith('Arrow'))e.preventDefault();});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
let joy=null;const joyEl=$('joy'),cv=$('c');
cv.addEventListener('pointerdown',e=>{joy={sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,id:e.pointerId};joyEl.style.display='block';joyEl.style.left=e.clientX+'px';joyEl.style.top=e.clientY+'px';cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){joy.x=e.clientX;joy.y=e.clientY;const dx=joy.x-joy.sx,dy=joy.y-joy.sy,l=Math.hypot(dx,dy),k=l>45?45/l:1;joyEl.firstChild.style.transform=`translate(${dx*k}px,${dy*k}px)`;}});
const endJoy=e=>{if(joy&&e.pointerId===joy.id){joy=null;joyEl.style.display='none';joyEl.firstChild.style.transform='';}};
cv.addEventListener('pointerup',endJoy);cv.addEventListener('pointercancel',endJoy);

// ======================================================= Shop
let tab='Zimmer',shopHtml='';
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));shopHtml='';renderShop();});
$('shopBtn').onclick=()=>{$('panel').hidden=!$('panel').hidden;shopHtml='';renderShop();};
$('close').onclick=()=>{$('panel').hidden=true;};
// Kosten für das Upgrade von Stufe t auf t+1
const roomUpCost=(r,t)=>{const i=ROOMS.indexOf(r);if(t>=3)return Math.round(r.base*(t===3?ECO.tier4:ECO.tier5)/50)*50;return r.suite?[0,2500,5000][t]:[0,150+60*i+(r.y===U?600:0),450+150*i+(r.y===U?1500:0)][t];};
function shopRows(){const rows=[];
 if(tab==='Zimmer'){for(const r of ROOMS){if(!B(r.id))continue;const t=S.tier[r.id]||1;
   const up=t<tierMax(),next=t<5&&!up?` · ${TIER_NAME[t]} ab Level ${t===3?8:10}`:'';
   rows.push({id:'room:'+r.id,name:`${r.name} · ${TIER_NAME[t-1]}`,d:up?`Upgrade auf ${['','Komfort: größeres Bett, Pflanze, Bild','Luxus: Himmelbett, Sessel, Schrank','Panorama: Sofa, Kronleuchter, mehr Pflanzen','Baumkronen-Traum: Prunkschrank und Lichterkette'][t]}. Pro Nacht jetzt ${roomPrice(r)} €, danach ${Math.round(r.base*TIER_MULT[t]*amb()*rateMult())} €.`:`${roomPrice(r)} € pro Nacht${next}`,cost:up?roomUpCost(r,t):0,done:!up});}
  if(!rows.length)rows.push({info:'Bau zuerst ein Zimmer. Danach kannst du es hier aufwerten.'});}
 else for(const it of SHOP){if(it.tab!==tab)continue;const av=it.ok();
  if(it.levels){const l=S.shop[it.id]||0;rows.push({id:it.id,name:it.name+(it.cons?` (${l}/${it.levels.length} dabei)`:l?` (Stufe ${l})`:''),d:av?it.d:'Noch nicht verfügbar',cost:l<it.levels.length?it.levels[l]:0,done:l>=it.levels.length,doneTxt:it.cons?'✓ Voll':null,locked:!av});}
  else rows.push({id:it.id,name:it.name,d:av?it.d:'Noch nicht verfügbar',cost:it.cost,done:!!S.shop[it.id],locked:!av,role:it.tab==='Personal'&&S.shop[it.id]?it.id:null});}
 if(tab==='Personal'){for(const r of ['kiosk','fashion'])if(B(r))rows.push({id:r,name:r==='kiosk'?'Kioskverkäufer':'Modeverkäuferin',d:'Gehört zum Geschäft.',done:true,role:r});}
 if(tab==='Du'&&S.lv>=7)for(const k in FESTS){const f=FESTS[k];if(!f.ok())continue;const c=festCost();rows.push({id:'fest:'+k,name:'Fest: '+f.name,d:CHAL?'Erst die laufende Herausforderung abschließen.':festCD>0?`Das nächste Fest ist in ${Math.ceil(festCD/60)} Minute${festCD>60?'n':''} möglich.`:`4 Minuten Zeit. Gelingt es, gibt es ${fmt(Math.round(c*ECO.festReward/50)*50)} € zurück und bessere Bewertungen. Misslingt es, ist der Einsatz weg.`,cost:c,locked:!!CHAL||festCD>0});}
 if(tab==='Du')rows.push({save:true});
 rows.sort((a,b)=>(a.done-b.done)||((a.locked?1:0)-(b.locked?1:0)));return rows;}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderShop(){if($('panel').hidden)return;const ae=document.activeElement;if(ae&&ae.classList&&ae.classList.contains('nm-in'))return;const rows=shopRows();
 const html=rows.map(r=>r.save?`<div class="it"><div class="tx"><b>Spielstand</b><small>Als Datei sichern oder aus einer Datei wiederherstellen.</small></div><button class="btn2" id="exp">Sichern</button><label class="btn2">Laden<input type="file" id="imp" accept=".json,application/json" hidden></label></div>`:r.role?`<div class="it"><div class="tx"><b>${r.name}</b><small>${r.d} Name ändern:</small></div><input class="nm-in" data-role="${r.role}" value="${esc(staffName(r.role))}" maxlength="16" aria-label="Name"></div>`:r.info?`<div class="it"><div class="tx"><small>${r.info}</small></div></div>`:`<div class="it"><div class="tx"><b>${r.name}</b><small>${r.d}</small></div>${r.done?`<span class="ok">${r.doneTxt||'✓ Gekauft'}</span>`:`<button data-id="${r.id}" data-c="${r.cost}" ${r.locked||S.money<r.cost?'disabled':''}>${fmt(r.cost)} €</button>`}</div>`).join('');
 if(html===shopHtml)return;shopHtml=html;$('items').innerHTML=html;
 $('items').querySelectorAll('button[data-id]').forEach(b=>b.onclick=()=>buy(b.dataset.id,+b.dataset.c));
 $('items').querySelectorAll('input.nm-in').forEach(i=>{i.onchange=()=>{const v=i.value.trim().slice(0,16);if(v)S.names[i.dataset.role]=v;else delete S.names[i.dataset.role];save();shopHtml='';i.blur();renderShop();};i.onkeydown=e=>{if(e.key==='Enter')i.blur();};});
 const ex=$('exp');if(ex)ex.onclick=exportSave;const im=$('imp');if(im)im.onchange=()=>importSave(im.files[0]);}
function buy(id,cost){if(S.money<cost)return false;
 if(id.startsWith('fest:')){const ok=startFest(id.slice(5));if(ok){sfx('up');$('panel').hidden=true;}shopHtml='';renderShop();return ok;}
 if(id.startsWith('room:')){const r=RD[id.slice(5)];if(!B(r.id)||(S.tier[r.id]||1)>=tierMax())return false;S.money-=cost;S.tier[r.id]=(S.tier[r.id]||1)+1;furnish(r);float(r.bed.clone().setY(r.y+2),'⭐ Upgrade!');}
 else{const it=SHOP.find(x=>x.id===id);if(!it||!it.ok())return false;if(it.levels){if((S.shop[id]||0)>=it.levels.length)return false;}else if(S.shop[id])return false;
  S.money-=cost;if(it.levels)S.shop[id]=(S.shop[id]||0)+1;else{S.shop[id]=1;if(DECO[id])DECO[id]();if(it.tab==='Personal')hire(id);if(it.tab==='Küche'){kitchenExtras();restaurantDeco();}if(POOL_EXTRAS.includes(id))buildPoolExtra(id);if(id==='spear'||id==='spear2'||id==='spear3')equipSpear();}}
 sfx('up');save();shopHtml='';renderShop();return true;}

// ======================================================= Herausforderungen
let CHAL=null,chT=150,boomT=0,gripeT=120;
const zoneMesh=flat(new T.Mesh(new T.CircleGeometry(1.8,28),mat.zone));zoneMesh.visible=false;scene.add(zoneMesh);
const CHS={
 campfire:{ok:()=>S.shop.fire,make:()=>({title:'Lagerfeuerabend',desc:'Bring 6 Holzscheite vom Holzstapel zum Lagerfeuer.',kind:'deliver',item:'log',need:6,pos:V(-5,0,22),t:150,reward:450})},
 buffet:{ok:()=>B('garden'),make:()=>({title:'Gartenbuffet',desc:'Bring 8 Gemüse zum Buffet am Garten.',kind:'deliver',item:'veg',need:8,pos:V(-12,0,22.5),t:200,reward:550})},
 picnic:{ok:()=>B('kitchen'),make:()=>({title:'Picknick im Grünen',desc:'Hol 4 Burger aus der Küche und bring sie zur Picknickdecke.',kind:'deliver',item:'burger',need:4,pos:V(-4.5,0,29),t:180,reward:400})},
 mayor:{ok:()=>B('WN1'),make:()=>({title:'Der Bürgermeister kommt',desc:'In 3 Minuten ist er da. Dann darf höchstens ein Zimmer schmutzig sein, und die Toiletten müssen sauber sein.',kind:'ready',t:180,reward:600,checks:[['Höchstens ein schmutziges Zimmer',()=>ROOMS.filter(r=>B(r.id)&&r.state==='dirty').length<=1],['Toiletten sauber',()=>!B('wc')||!wc.dirty]]})},
 influencer:{ok:()=>B('pool'),make:()=>({title:'Influencerin im Anmarsch',desc:'Sie will einen sauberen Pool und schöne Deko. Danach kommen mehr Gäste.',kind:'ready',t:180,reward:800,checks:[['Pool sauber',()=>!pool.dirty],['Ambiente mindestens +40 %',()=>amb()>=1.4]],win:()=>{boomT=120;}})},
 gourmet:{ok:()=>B('kitchen')&&dishList().length>=2&&freeTable(),make:()=>({title:'Feinschmecker zu Gast',desc:'Serviere ihm 3 Gerichte, jedes innerhalb von 40 Sekunden.',kind:'gourmet',t:300,reward:700})},
 hunt:{ok:()=>B('forest')&&S.shop.spear&&B('kitchen'),make:()=>({title:'Jagdauftrag',desc:'Das Restaurant braucht Wild: Bring 4 Fleisch in den Vorrat der Küche.',kind:'deliver',item:'meat',need:4,pos:NODES.KP.clone(),t:300,reward:900})},
 school:{ok:()=>B('zoo'),make:()=>({title:'Schulklasse im Streichelzoo',desc:'Wenn die Klasse kommt, muss der Futtertrog mindestens halb voll sein.',kind:'ready',t:120,reward:300,checks:[['Futtertrog halb voll',()=>zoo.feed>=.5]],win:()=>spawnSchool()})}};
// Feste: selbst gekaufte Herausforderungen. Kosten wachsen mit dem Einkommen, damit Geld nie wertlos wird.
// Gelingt das Fest, gibt es mehr zurück, plus Bewertung und eine gemeisterte Herausforderung. Misslingt es, ist das Geld weg.
const FESTS={
 wedding:{name:'Hochzeit im Baumhaus',ok:()=>B('kitchen'),make:()=>{const d=dishList().filter(k=>!DISHES[k].veg&&!DISHES[k].meat).pop()||'burger';return{title:'Hochzeit im Baumhaus',desc:`Bring 6× ${DISHES[d].n} aus der Küche zur Hochzeitstafel.`,item:d,need:6,pos:V(-4.5,0,29)};}},
 garden:{name:'Gartenfest',ok:()=>B('garden'),make:()=>({title:'Gartenfest',desc:'Bring 10 Gemüse zum Festbuffet am Garten.',item:'veg',need:10,pos:V(-12,0,22.5)})},
 concert:{name:'Lagerfeuerkonzert',ok:()=>S.shop.fire,make:()=>({title:'Lagerfeuerkonzert',desc:'Bring 10 Holzscheite zum Lagerfeuer, damit die Band die ganze Nacht spielt.',item:'log',need:10,pos:V(-5,0,22)})}};
// Einkommen der letzten 5 Minuten, ohne Belohnungen aus Herausforderungen und Festen (sonst schaukeln sich Festkosten und Belohnungen gegenseitig hoch)
const incHist=[];let incT=0,chalEarned=0,festCD=0;
function updIncome(dt){if(festCD>0)festCD-=dt;incT-=dt;if(incT>0)return;incT=30;incHist.push((S.stats.earned||0)-chalEarned);if(incHist.length>11)incHist.shift();}
const incomeRate=()=>incHist.length>=3?(incHist[incHist.length-1]-incHist[0])/((incHist.length-1)*.5):150*S.lv;
const festCost=()=>Math.max(ECO.festMin,Math.round(incomeRate()*ECO.festCost/100)*100);
function startFest(id){const f=FESTS[id];if(!f||CHAL||festCD>0||!f.ok())return false;const cost=festCost();if(S.money<cost)return false;S.money-=cost;
 startChal(Object.assign(f.make(),{kind:'deliver',t:240,reward:Math.round(cost*ECO.festReward/50)*50,fest:true}));return true;}
function queenChal(t){return{title:'Die Königin kommt!',desc:'Bau die Königssuite in der Kronen-Etage und rüste sie auf Luxus auf.',kind:'ready',early:true,queen:true,t:t||900,reward:3000,checks:[['Königssuite gebaut',()=>B('SU')],['Königssuite auf Luxus',()=>(S.tier.SU||1)>=3],['Bewertung mindestens 3,5 ★',()=>S.rating>=3.5]],win:()=>{S.queenOK=true;spawnQueen();},fail:()=>later(200,()=>startChal(queenChal(600)))};}
function startChal(c){if(CHAL&&!c.queen)return;if(CHAL&&c.queen){CHAL=null;}c.have=0;c.T=c.t;CHAL=c;banner('Herausforderung: '+c.title,c.desc);sfx('chal');
 if(c.kind==='gourmet'){const tb=freeTable();if(!tb){CHAL=null;return;}const g=newGuest(c.jury?{model:'suitF',tint:{Suit:0x2b3a67}}:{chef:1});g.gourmet=true;g.gOrders=c.orders||3;g.jury=!!c.jury;c.guest=g;g.plan=[];tb.guest=g;go(g,route('S',tb.id+'s'),()=>{g.mesh.rotation.y=Math.PI;setPose(g,'sit');order(tb);});}}
function endChal(ok){const c=CHAL;CHAL=null;zoneMesh.visible=false;if(c.fest)festCD=ECO.festPause;if(ok&&c.fin){S.stats.ch++;praise(.1);if(!S.fin)banner('Geschafft: '+c.title.replace('Goldene Eichel: ',''),'Die Jury ist beeindruckt. Gleich folgt die letzte Prüfung.');sfx('level');if(c.win)c.win();}
 else if(ok){S.money+=c.reward;S.stats.earned+=c.reward;chalEarned+=c.reward;S.stats.ch++;praise(.15);banner('Geschafft: '+c.title,'+'+fmt(c.reward)+' € Belohnung');sfx('level');if(c.win)c.win();}
 else if(c.fin){banner('Nicht geschafft: '+c.title.replace('Goldene Eichel: ',''),'Die Jury gibt dir gleich eine neue Chance.');sfx('fail');if(c.fail)c.fail();}
 else{S.rating=Math.max(1,S.rating-.3);banner('Nicht geschafft: '+c.title,'Die Bewertung sinkt.');sfx('fail');if(c.fail)c.fail();}chT=rnd(120,200);save();}
function updChal(dt){
 if(!CHAL&&finReady()){updFinale(dt);return;}
 if(!CHAL){if(S.lv>=3){chT-=dt;if(chT<=0){const av=Object.keys(CHS).filter(k=>CHS[k].ok());if(av.length)startChal(CHS[pick(av)].make());else chT=60;}}return;}
 const c=CHAL;c.T-=dt;
 if(c.kind==='deliver'){zoneMesh.visible=true;zoneMesh.position.set(c.pos.x,.05,c.pos.z);if(c.have>=c.need)return endChal(true);if(c.T<=0)return endChal(false);}
 else if(c.kind==='ready'){if(c.early&&c.checks.every(k=>k[1]()))return endChal(true);if(c.T<=0)return endChal(c.checks.every(k=>k[1]()));}
 else if(c.kind==='gourmet'){if(c.guest&&c.guest.gOrders<=0)return endChal(true);if(c.T<=0||c.failed)return endChal(false);}}
function drawChal(){const e=$('chal');if(!CHAL){e.hidden=true;return;}e.hidden=false;const c=CHAL,m=Math.max(0,Math.ceil(c.T)),ts=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
 let body=`<b><span>${c.title}</span><span>${c.noTimer?'':'⏱ '+ts}</span></b><div>${c.desc}</div>`;
 if(c.kind==='deliver')body+=`<div class="${c.have>=c.need?'ok':''}">Geliefert: ${c.have}/${c.need}</div>`;
 if(c.kind==='ready')body+=c.checks.map(k=>`<div class="${k[1]()?'ok':'no'}">${k[1]()?'✓':'✗'} ${k[0]}</div>`).join('');
 if(c.kind==='gourmet')body+=`<div>Noch ${c.guest?c.guest.gOrders:3} Gerichte</div>`;
 if(e._h!==body){e._h=body;e.innerHTML=body;}}
function spawnQueen(){const q=newGuest({crown:1,pants:0x5a1650});q.speed=1.8;const gd=[newGuest({hat:0x111111}),newGuest({hat:0x111111})];
 bubble(q,'👑');float(NODES.S.clone().setY(3),'Die Königin ist da!');
 const r=RD.SU;r.state='res';go(q,[...route('S','SUi'),r.bed.clone()],()=>{r.state='occ';q.mesh.rotation.y=0;setPose(q,'lie');bubble(q,'💤');later(25,()=>{setPose(q,null);bubble(q,null);setDirty(r,true);q.pos.copy(NODES.SUi);say(q,'Ein königliches Baumhaus! Wir sind entzückt.',false,5);deskPile.v+=500;float(deskPile.pos,'+500 € 👑');q.plan=[];nextVisit(q,'SUi');});});
 gd.forEach((g,i)=>{g.speed=1.8;g.pos.x+=i?1:-1;go(g,route('S','RB'),()=>later(30,()=>go(g,route('RB','S'),()=>removeGuest(g))));});}
function spawnSchool(){for(let i=0;i<6;i++)later(i*.6,()=>{const k=newGuest({scale:.7});k.speed=2.6;k.plan=['zoo'];if(B('kiosk'))k.plan.push('kiosk');nextVisit(k,'S');});}

// ======================================================= Speichern
const KEY='treehouse3d_v2';
function saveData(){return{v:SAVE_VERSION,at:Date.now(),m:S.money,lv:S.lv,b:Object.keys(S.built),p:S.paid,t:S.tier,s:S.shop,r:S.rating,st:S.stats,gb:S.gb,pa:S.pantry,me:S.meat,q:S.queenOK,n:S.names,a:S.adv,f:S.fin,w:S.won};}
function migrate(d){if(!d||typeof d!=='object')return null;if(!d.v)d.v=2;if(d.v<3){d.n=d.n||{};d.v=3;}if(d.v<4){d.a=d.a||{};d.v=4;}if(d.v<5){d.f=d.f||0;d.w=!!d.w;d.v=5;}return d;}
function exportSave(){save();const blob=new Blob([JSON.stringify(saveData(),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='treehouse-spielstand-'+new Date().toLocaleDateString('de-DE').replace(/\./g,'-')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
function importSave(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=migrate(JSON.parse(r.result));if(!d||!Array.isArray(d.b))throw 0;localStorage.setItem(KEY,JSON.stringify(d));location.reload();}catch(e){banner('Datei nicht lesbar','Das ist kein gültiger Spielstand.');}};r.readAsText(f);}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saveData()));}catch(e){}}
function load(){let d=null;try{d=migrate(JSON.parse(localStorage.getItem(KEY)));}catch(e){}if(!d)return;S.names=d.n||{};S.adv=d.a||{};
 S.money=d.m;S.lv=d.lv||1;S.paid=d.p||{};S.tier=d.t||{};S.shop=d.s||{};S.rating=d.r||4;Object.assign(S.stats,d.st||{});S.gb=d.gb||{};S.pantry=d.pa||0;S.meat=d.me||0;S.queenOK=!!d.q;S.fin=d.f||0;S.won=!!d.w;if(S.won){S.fin=2;buildTrophy();}
 for(const s of SPOTS)if((d.b||[]).includes(s.id))complete(s,true);
 for(const k in DECO)if(S.shop[k])DECO[k]();for(const r of STAFF_IDS)if(S.shop[r])hire(r);kitchenExtras();restaurantDeco();for(const k of POOL_EXTRAS)if(S.shop[k]&&B('pool'))buildPoolExtra(k);if(S.shop.spear)equipSpear();
 if(S.lv>=6&&!S.queenOK)later(5,()=>{if(!S.queenOK)startChal(queenChal(900));});}
$('reset').onclick=function(){if(this.dataset.c){try{localStorage.removeItem(KEY);}catch(e){}location.reload();}else{this.dataset.c=1;this.textContent='Wirklich? Nochmal';setTimeout(()=>{delete this.dataset.c;this.textContent='Neu starten';},3000);}};

// ======================================================= Level & Ziele
function goals(lv){if(lv<=3)return[];
 if(lv===4)return[{k:'meals',n:12,l:'Mahlzeiten servieren'}];
 if(lv===5)return[{k:'checkins',n:25,l:'Gäste einchecken'},{k:'ch',n:1,l:'Herausforderung meistern'}];
 if(lv===6)return[{k:'queen',n:1,l:'Besuch der Königin'}];
 if(lv===FIN_LV)return finGoals();
 if(lv===7)return[{k:'amb',n:60,l:'Ambiente (%)'},{k:'ch',n:2,l:'Herausforderungen meistern'},{k:'lux',n:3,l:'Zimmer auf Luxus'}];
 const m=lv-7,pool=[{k:'meals',n:20+10*m,l:'Mahlzeiten servieren'},{k:'checkins',n:40+10*m,l:'Gäste einchecken'},{k:'earned',n:Math.round(ECO.goalEarn*m*Math.pow(ECO.goalEarnGrow,m-1)/1000)*1000,l:'€ verdienen'},{k:'ch',n:2+Math.floor(m/3),l:'Herausforderungen meistern'},{k:'pets',n:20+10*m,l:'Tiere gestreichelt'},{k:'harvest',n:30+10*m,l:'Gemüse geerntet'},{k:'rating',n:Math.min(4.6,3.8+.1*m),l:'Bewertung (★)'},{k:'hunted',n:5+3*m,l:'Wildtiere gejagt'},{k:'treasures',n:3+m,l:'Schätze gefunden'},{k:'lux',n:Math.min(11,3+m),l:'Zimmer auf Luxus'},{k:'pano',n:Math.min(11,m+1),l:'Zimmer auf Panorama'},{k:'train',n:Math.min(15,m+1),l:'Schulungsstufen'}];
 if(m>=3)pool.push({k:'dream',n:Math.min(11,m-2),l:'Zimmer auf Baumkronen-Traum'});
 const out=[];let i=lv*7;while(out.length<3){const g=pool[i%pool.length];if(!out.includes(g))out.push(g);i+=3;}return out;}
function gprog(g){let have;if(g.k==='amb')have=Math.round((amb()-1)*100);else if(g.k==='rating')have=S.rating;else if(g.k==='lux'||g.k==='pano'||g.k==='dream'){const need={lux:3,pano:4,dream:5}[g.k];have=ROOMS.filter(r=>B(r.id)&&(S.tier[r.id]||1)>=need).length;}else if(g.k==='train')have=['trainH','trainS','trainA'].reduce((a,k)=>a+(S.shop[k]||0),0);else if(g.k==='queen')have=S.queenOK?1:0;else if(g.k==='fin')have=S.fin||0;else have=(S.stats[g.k]||0)-(S.gb[g.k]||0);return{have,ok:have>=g.n-1e-9};}
function levelDone(){const sp=SPOTS.filter(s=>s.lv===S.lv);return sp.every(s=>B(s.id))&&goals(S.lv).every(g=>gprog(g).ok);}
function levelUp(){S.lv++;S.gb=Object.assign({},S.stats);const bonus=S.lv>=4?150*S.lv:0;S.money+=bonus;
 const news={2:'Neu: Parkplatz, Toilettenhaus, Ostflügel und mehr Zimmer.',3:'Neu: Restaurant-Terrasse, Küche, Tische und Luxuszimmer.',4:'Neu: Gemüsegarten, Kiosk, Tisch 4 und Salatbar im Shop.',5:'Neu: Pool, Streichelzoo, Permakultur und Suppentopf.',6:'Neu: Kronen-Etage mit Turmzimmern, Modegeschäft und Königssuite.',7:'Neu: Pizzaofen, mehr Personal und Deko.',[FIN_LV]:'Die Jury der Goldenen Eichel hat sich angekündigt. Gewinnst du den Preis für das beste Baumhaushotel?',[FIN_LV+1]:'Dein Resort ist ausgezeichnet. Spiel weiter, so lange du willst.'}[S.lv]||'Neue Ziele warten. Dein Hotel wird zur Legende!';
 banner(`Level ${S.lv}: ${lvName(S.lv)}`,news+(bonus?` Bonus: +${fmt(bonus)} €`:''));sfx('level');
 if(S.lv===6&&!S.queenOK)later(6,()=>{if(!S.queenOK)startChal(queenChal(900));});save();}
// ======================================================= Cheat: Sprung zum nächsten Level
// Einschalten: fünfmal schnell auf die Level-Anzeige tippen oder ?cheat an die Adresse hängen. Gleiches Antippen schaltet ihn wieder aus.
const CHEAT_KEY='mpt_cheat';
function cheatOn(){try{return localStorage.getItem(CHEAT_KEY)==='1';}catch(e){return false;}}
function cheatShow(){$('cheat').hidden=!cheatOn();}
function cheatSet(v){try{if(v)localStorage.setItem(CHEAT_KEY,'1');else localStorage.removeItem(CHEAT_KEY);}catch(e){}cheatShow();}
function cheatLevel(){
 // alle Bauplätze bis zum aktuellen Level fertigstellen, in der Reihenfolge ihrer Voraussetzungen
 for(let n=0;n<200;n++){const s=SPOTS.find(visibleSpot);if(!s)break;complete(s,true);}
 if(S.lv===6){S.queenOK=true;if(CHAL&&CHAL.queen){CHAL=null;zoneMesh.visible=false;}}
 levelUp();sfx('build');}
if(/[?&]cheat\b/.test(location.search))cheatSet(true);
$('cheat').onclick=e=>{e.stopPropagation();cheatLevel();};
{let taps=[];$('lvpill').addEventListener('pointerdown',e=>{e.stopPropagation();const t=performance.now();taps=taps.filter(x=>t-x<2500);taps.push(t);if(taps.length>=5){taps=[];cheatSet(!cheatOn());banner('Cheat '+(cheatOn()?'an':'aus'),cheatOn()?'Mit ⏭ springst du zum nächsten Level.':'Der Level-Sprung ist ausgeblendet.');}});}
cheatShow();

function drawGoals(){const gl=goals(S.lv),e=$('goals');if(!gl.length&&S.lv<=3){const sp=SPOTS.filter(s=>s.lv===S.lv);const html=`<b>Level ${S.lv}: ${lvName(S.lv)}</b><div><span>Bauplätze</span><span>${sp.filter(s=>B(s.id)).length}/${sp.length}</span></div>`;if(e._h!==html){e._h=html;e.innerHTML=html;}e.hidden=false;return;}
 const sp=SPOTS.filter(s=>s.lv===S.lv);let html=`<b>Level ${S.lv}: ${lvName(S.lv)}</b>`;if(sp.length)html+=`<div class="${sp.every(s=>B(s.id))?'ok':''}"><span>Bauplätze</span><span>${sp.filter(s=>B(s.id)).length}/${sp.length}</span></div>`;
 for(const g of gl){const p=gprog(g);const hv=g.k==='rating'?p.have.toFixed(1).replace('.',','):fmt(Math.max(0,p.have));const nd=g.k==='rating'?g.n.toFixed(1).replace('.',','):fmt(g.n);html+=`<div class="${p.ok?'ok':''}"><span>${p.ok?'✓ ':''}${g.l}</span><span>${g.k==='queen'?(p.ok?'erledigt':'offen'):hv+'/'+nd}</span></div>`;}
 if(e._h!==html){e._h=html;e.innerHTML=html;}e.hidden=false;}
