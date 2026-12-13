// Testspieler für die Ökonomie: folgt dem Hinweispfeil (teleportiert), kauft im Shop wie ein vernünftiger Spieler.
// Läuft im Spiel (window.__tree), Aufruf über tools/sim/run.py. Ergebnis: window.__botLog (eine Zeile je Spielminute)
window.__bot=async function(minutes,opt){opt=opt||{};const t=__tree,W=ms=>new Promise(r=>setTimeout(r,ms));const log=[];window.__botLog=log;
 let fests=0,gt=0,lastMin=-1,lastEarned=0,lvT={},spent=0,buys=[];const m0=t.S.money;
 const prio={Personal:0,Du:1,'Küche':2,Ausbau:3,Deko:4};
 function shop(){const items=t.SHOP.filter(i=>{try{return i.ok()&&!i.cons&&(i.levels?(t.S.shop[i.id]||0)<i.levels.length:!t.S.shop[i.id]);}catch(e){return false;}}).map(i=>({i,c:i.levels?i.levels[t.S.shop[i.id]||0]:i.cost}));
  for(const r of t.ROOMS)if(t.S.built[r.id]&&(t.S.tier[r.id]||1)<tierMax())items.push({i:{id:'room:'+r.id,tab:'Zimmer'},c:roomUpCost(r,t.S.tier[r.id]||1)});
  items.sort((a,b)=>(prio[a.i.tab]??2)-(prio[b.i.tab]??2)||a.c-b.c);
  const next=t.SPOTS.filter(s=>s.lv<=t.S.lv&&!t.S.built[s.id]).map(s=>s.cost-(t.S.paid[s.id]||0)).sort((a,b)=>a-b)[0]||0;
  if(opt.fests!==false&&t.S.lv>=7&&!t.CHAL&&festCD<=0){const ks=Object.keys(FESTS).filter(k=>FESTS[k].ok());if(ks.length&&festCost()<=t.S.money*.6){const before=t.S.money;startFest(ks[Math.floor(Math.random()*ks.length)]);if(t.S.money<before){spent+=before-t.S.money;fests++;}}}
  for(const x of items){const free=t.S.money-(next>0?next:0);if(x.c<=free||x.c<=t.S.money*.35){const before=t.S.money;try{t.buy(x.i.id,x.c);}catch(e){}if(t.S.money<before){spent+=before-t.S.money;buys.push([Math.round(gt/60),x.i.id,x.c]);}}}}
 while(gt<minutes*60){
  {const fg=document.getElementById('finGo');if(fg&&!document.getElementById('finale').hidden)fg.click();}// Abspann des Finales wegklicken
  for(let k=0;k<100;k++){if(k%20===0){const pl=t.piles.filter(p=>p.v>0).sort((a,b)=>b.v-a.v)[0];if(pl){t.P.pos.copy(pl.pos);t.update(.1);gt+=.1;}}// Geld regelmäßig einsammeln, wie ein Spieler
   let h=hint();if(/Wald|Jage|Fleisch|Rucksack|Zwerg/.test(h.t)){t.S.meat=(t.S.meat||0)+1;if(t.P.pos.z<-26)t.P.pos.set(0,0,14);h=hint();}// Jagen wird angenommen: der Testspieler bekommt Fleisch
   if(h.p&&!h.t.startsWith('Nächstes Ziel')){t.P.pos.copy(h.p);}t.update(.1);gt+=.1;
   // Wald-Ziele kann der Testspieler nicht erledigen: als erledigt zählen
   if(opt.skipForest)for(const g of t.goals(t.S.lv))if(['hunted','treasures'].includes(g.k)){t.S.stats[g.k]=Math.max(t.S.stats[g.k]||0,(t.S.gb[g.k]||0)+g.n);}
   if(!lvT[t.S.lv])lvT[t.S.lv]=gt;}
  shop();
  const mi=Math.floor(gt/60);if(mi!==lastMin){lastMin=mi;const e=t.S.stats.earned||0;log.push({min:mi,lv:t.S.lv,won:t.S.won,fin:t.S.fin,rating:+t.S.rating.toFixed(2),amb:Math.round((amb()-1)*100),money:Math.round(t.S.money),perMin:Math.round(e-lastEarned),checkins:t.S.stats.checkins,fests,ch:t.S.stats.ch,meals:t.S.stats.meals,tiers:t.ROOMS.map(r=>t.S.tier[r.id]||1).join(''),train:['trainH','trainS','trainA'].map(k=>t.S.shop[k]||0).join(''),earned:Math.round(e),spent:Math.round(spent),built:Object.keys(t.S.built).length,hint:hint().t.slice(0,70),chal:t.CHAL&&t.CHAL.title,unbought:t.SHOP.filter(i=>{try{return !t.S.shop[i.id]&&!i.cons;}catch(e){return false}}).length});lastEarned=e;}
  await W(15);}
 return {lvT,buys,log};};
