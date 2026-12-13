// My Perfect Treehouse · finale.js
// ======================================================= Finale: Die Goldene Eichel
// Auf Level FIN_LV muss das Resort erst auf Hochglanz (Levelziele: Bewertung, Ambiente, Traumzimmer). Dann reist die Jury
// des Wettbewerbs „Goldene Eichel – Bestes Baumhaushotel“ an: Dinner, Galabuffet, Preisverleihung mit Feuerwerk, Bilanz und Abspann.
// Danach geht das Spiel weiter. S.fin = bestandene Jury-Prüfungen (2 erst nach dem Abspann), S.won = Preis gewonnen.
const FIN_LV=15;
const FIN={rating:4.8,amb:130,dinner:4,buffet:8,retry:45};// Stellschrauben: Testspieler erreicht die Hochglanz-Ziele etwa 30 Minuten nach Level 15
const FIN_TROPHY=V(2.8,0,20.5),FIN_BUFFET=V(-4,0,20.5);
let finT=6,finFx=[],finGalaOn=false,trophy=null;
const dreamRooms=()=>ROOMS.filter(r=>B(r.id)&&(S.tier[r.id]||1)>=5).length;
function finDish(){const l=dishList();return l.slice().sort((a,b)=>DISHES[b].p-DISHES[a].p)[0]||'burger';}
function finGoals(){if(S.won)return[{k:'fin',n:2,l:'Goldene Eichel gewonnen'}];// nach dem Sieg nichts mehr halten müssen
 return[{k:'rating',n:FIN.rating,l:'Bewertung (★)'},{k:'amb',n:FIN.amb,l:'Ambiente (%)'},{k:'dream',n:ROOMS.length,l:'Zimmer auf Baumkronen-Traum'},{k:'fin',n:2,l:'Prüfungen der Jury'}];}
function finActive(){return S.lv>=FIN_LV&&!S.won;}
// Jury kommt, sobald die drei Hochglanz-Ziele stehen; wer eine Prüfung schon bestanden hat, muss sie nicht halten
function finReady(){return finActive()&&((S.fin||0)>0||finGoals().slice(0,3).every(g=>gprog(g).ok));}
function finChal(){const st=S.fin||0;
 if(st===0)return{title:'Goldene Eichel: Dinner mit der Jury',desc:`Die Jurorin isst im Restaurant. Serviere ihr ${FIN.dinner} Gerichte, jedes innerhalb von 40 Sekunden.`,kind:'gourmet',jury:true,orders:FIN.dinner,fin:true,t:420,reward:0,win:finNext,fail:finRetry};
 const d=finDish();
 return{title:'Goldene Eichel: Das Galabuffet',desc:`Für die Preisverleihung: Hol ${FIN.buffet}× ${DISHES[d].n} aus der Küche und bring es zum Galabuffet am Platz.`,kind:'deliver',item:d,need:FIN.buffet,pos:FIN_BUFFET.clone(),fin:true,t:480,reward:0,win:finNext,fail:finRetry};}
function finNext(){if((S.fin||0)>=1){finGala();return;}S.fin=1;finT=12;save();}
function finRetry(){finT=FIN.retry;}
let finAnnounced=false;
function updFinale(dt){if(CHAL||finGalaOn)return;finT-=dt;if(finT>0)return;finT=20;
 if(!finAnnounced&&!S.fin){finAnnounced=true;banner('Die Jury ist da!','Das Resort glänzt. Jetzt prüft die Jury der Goldenen Eichel Küche und Service.');sfx('chal');finT=6;return;}
 if(S.fin===0&&!freeTable())return;if(!dishList().length)return;startChal(finChal());}

// ---------------------------------------------------------------- Preisverleihung
function buildTrophy(){if(trophy)return;trophy=new T.Group();const st=MC(0xcfc8b8);
 mesh(cyl(.75,.85,.5,16),st,0,.25,0,trophy);mesh(cyl(.55,.6,.9,16),st,0,.95,0,trophy);mesh(cyl(.7,.7,.12,16),st,0,1.46,0,trophy);
 const a=mesh(G.sph(.42,16,12),M(0xe0a100,{metalness:.85,roughness:.28,emissive:0x3a2600}),0,2.0,0,trophy);a.scale.set(1,1.25,1);
 const cap=mesh(G.sph(.47,16,8),M(0x8a5a10,{metalness:.7,roughness:.45}),0,2.3,0,trophy);cap.scale.set(1,.55,1);mesh(cyl(.05,.07,.35,8),MC(0x8a6a1a),0,2.6,0,trophy);
 const sg=mesh(new T.PlaneGeometry(1.1,.3),new T.MeshStandardMaterial({map:signTex('GOLDENE EICHEL',26)}),0,.95,.62,trophy);sg.castShadow=false;
 trophy.position.copy(FIN_TROPHY);trophy.traverse(o=>{if(o.isMesh)o.castShadow=true;});scene.add(trophy);if(typeof pop==='function')pop(trophy);}
function finGala(){finGalaOn=true;S.won=true;buildTrophy();
 const prize=Math.max(25000,Math.round(incomeRate()*15/1000)*1000);S.money+=prize;S.stats.earned+=prize;chalEarned+=prize;S.rating=5;
 banner('🏆 Die Goldene Eichel geht an dein Resort!','Bestes Baumhaushotel des Jahres · Preisgeld +'+fmt(prize)+' €');sfx('level');
 float(P.pos.clone().setY(3),'🏆 Gewonnen!');
 for(const a of guests.concat(staff))if(!a.pose&&Math.random()<.8){const r=a.mesh.userData.rig;if(r)rigOnce(r,'Victory',{fade:.1});bubble(a,pick(['🎉','👏','🏆','🥳']));later(4,()=>bubble(a,null));}
 for(let i=0;i<14;i++)later(.4+i*.55,()=>firework());
 save();later(7,showCredits);}
// Feuerwerk über dem Baum: Funken als Punkte mit Schwerkraft, nach 2,5 Sekunden weg
function firework(){const n=90,pos=new Float32Array(n*3),vel=[],c=new T.Color().setHSL(Math.random(),.9,.6);
 const o=V(rnd(-10,10),rnd(18,26),rnd(-8,6));for(let i=0;i<n;i++){pos.set([o.x,o.y,o.z],i*3);const d=V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize().multiplyScalar(rnd(5,8));vel.push(d);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
 const m=new T.PointsMaterial({color:c,size:.45,transparent:true,depthWrite:false,blending:T.AdditiveBlending});const p=new T.Points(geo,m);p.frustumCulled=false;scene.add(p);finFx.push({p,vel,t:0});sfx('up');}
function finTick(dt){for(let i=finFx.length-1;i>=0;i--){const f=finFx[i];f.t+=dt;const a=f.p.geometry.attributes.position;
  for(let j=0;j<f.vel.length;j++){const v=f.vel[j];v.y-=6*dt;v.multiplyScalar(1-1.2*dt);a.array[j*3]+=v.x*dt;a.array[j*3+1]+=v.y*dt;a.array[j*3+2]+=v.z*dt;}a.needsUpdate=true;
  f.p.material.opacity=Math.max(0,1-f.t/2.5);if(f.t>2.5){scene.remove(f.p);f.p.geometry.dispose();f.p.material.dispose();finFx.splice(i,1);}}}

// ---------------------------------------------------------------- Bilanz und Abspann
function fmtTime(s){const h=Math.floor(s/3600),m=Math.round((s%3600)/60);return h?`${h} Std. ${m} Min.`:`${m} Min.`;}
function showCredits(){const st=S.stats,rows=[['Spielzeit',st.time>120?fmtTime(st.time):null],['Gäste eingecheckt',st.checkins],['Mahlzeiten serviert',st.meals],['Gemüse geerntet',st.harvest],['Tiere gestreichelt',st.pets],['Wildtiere gejagt',st.hunted],['Schätze gefunden',st.treasures],['Herausforderungen gemeistert',st.ch],['Insgesamt verdient',fmt(st.earned)+' €'],['Gebaute Plätze',Object.keys(S.built).length+' von '+SPOTS.length]].filter(r=>r[1]!==null&&r[1]!==undefined);
 const e=$('finale');e.innerHTML=`<div class="fc"><div class="ft">🏆</div><h2>Die Goldene Eichel</h2><p class="fs">Dein Resort ist das beste Baumhaushotel des Jahres.<br>Aus einem einzigen Baum ist ein Natur- und Abenteuerresort geworden.</p>
 <table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${typeof r[1]==='number'?fmt(r[1]):r[1]}</td></tr>`).join('')}</table>
 <div class="roll"><div><b>My Perfect Treehouse</b><br><br>Figuren und Tiere<br>Quaternius (CC0)<br><br>Texturen, Bäume, Möbel und Himmel<br>Poly Haven (CC0)<br><br>3D-Grafik<br>three.js<br><br>Danke fürs Spielen!</div></div>
 <p class="fs">Das Resort gehört dir weiter. Spiel, so lange du willst: Feste, Gäste und neue Rekorde warten.</p><button id="finGo">Weiterspielen</button></div>`;
 e.hidden=false;$('finGo').onclick=()=>{e.hidden=true;finGalaOn=false;S.fin=2;save();};}
function finHint(){if(!finActive()||CHAL)return null;
 if(finReady())return{t:'Goldene Eichel: Die Jury ist unterwegs. Halte Küche und Tische bereit.',p:null};
 const miss=finGoals().slice(0,3).find(g=>!gprog(g).ok);if(!miss)return null;
 const tip=miss.k==='rating'?'Zufriedene Gäste, schneller Service und Feste heben die Bewertung.':miss.k==='amb'?'Kauf Deko im Shop.':'Rüste Zimmer im Shop unter „Zimmer“ auf.';
 return{t:`Goldene Eichel: ${miss.l} fehlt noch. ${tip}`,p:null};}
