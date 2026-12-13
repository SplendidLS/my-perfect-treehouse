// My Perfect Treehouse · data.js
// ======================================================= Daten
// Ökonomie-Stellschrauben (Balancing ohne Codeänderung, geprüft mit tools/sim)
// tier4/tier5: Kosten für Panorama und Baumkronen-Traum als Vielfaches des Zimmer-Grundpreises
// train: Kosten der Schulungsstufen; trainSpeed/trainWork: Tempo plus und Arbeitszeit minus je Stufe
// goalEarn/goalEarnGrow: Level-Ziel „€ verdienen“ ab Level 8 = goalEarn · m · goalEarnGrow^(m−1), m = Level − 7
// fest: Feste ab Level 7. Kosten = festCost Minuten Einkommen (mindestens festMin), Belohnung = Kosten · festReward, festPause Sekunden bis zum nächsten Fest
const ECO={tier4:400,tier5:1100,train:[2000,5000,12000,30000,70000],trainSpeed:.15,trainWork:.1,goalEarn:8000,goalEarnGrow:1.12,festCost:4,festMin:1500,festReward:1.5,festPause:180};
const TRAIN_DEPT={clean1:'trainH',clean2:'trainH',clean3:'trainH',clean4:'trainH',wclady:'trainH',recep:'trainS',waiter:'trainS',waiter2:'trainS',gardener:'trainA',lifeguard:'trainA',keeper:'trainA',hunter:'trainA'};
const trainLv=role=>(S.shop[TRAIN_DEPT[role]]||0);
const RD={
 WS1:{x0:-9.5,x1:-5,z0:1,z1:5,y:H,s:1,name:'Zimmer 1',base:20,corr:'WC1'},WN1:{x0:-9.5,x1:-5,z0:-5,z1:-1,y:H,s:0,name:'Zimmer 2',base:20,corr:'WC1'},
 WS2:{x0:-14,x1:-9.5,z0:1,z1:5,y:H,s:1,name:'Zimmer 3',base:26,corr:'WC2'},WN2:{x0:-14,x1:-9.5,z0:-5,z1:-1,y:H,s:0,name:'Zimmer 4',base:26,corr:'WC2'},
 ES1:{x0:5,x1:9.5,z0:1,z1:5,y:H,s:1,name:'Zimmer 5',base:32,corr:'EC1'},EN1:{x0:5,x1:9.5,z0:-5,z1:-1,y:H,s:0,name:'Zimmer 6',base:32,corr:'EC1'},
 ES2:{x0:9.5,x1:14,z0:1,z1:5,y:H,s:1,name:'Zimmer 7',base:40,corr:'EC2'},EN2:{x0:9.5,x1:14,z0:-5,z1:-1,y:H,s:0,name:'Zimmer 8',base:40,corr:'EC2'},
 TW1:{x0:-9,x1:-5,z0:1,z1:5,y:U,s:1,name:'Turmzimmer 1',base:55,corr:'UW'},TW2:{x0:5,x1:9,z0:1,z1:5,y:U,s:1,name:'Turmzimmer 2',base:55,corr:'UE'},
 SU:{x0:-6,x1:6,z0:-9,z1:-5,y:U,s:0,name:'Königssuite',base:110,corr:'UN',suite:true}};
const ROOMS=Object.keys(RD).map(k=>{const d=RD[k];d.id=k;d.cx=(d.x0+d.x1)/2;d.state='free';d.cp=0;d.hk=null;d.bed=V(d.cx,d.y,d.s?d.z1-1.1:d.z0+1.1);return d;});
const TB={T1:[-2.6,-8],T2:[2.6,-8],T3:[-2.6,-11],T4:[2.6,-11]};
const TABLES=Object.keys(TB).map(k=>({id:k,x:TB[k][0],z:TB[k][1],guest:null,st:null,t:0,wt:null,built:false,order:null,wait:0}));
const tableById=id=>TABLES.find(t=>t.id===id);
const SPOTS=[
 ['wood',1,'Holzstapel',20,[-4,0,17],[]],['saw',1,'Säge',40,[4,0,17],['wood']],['core',1,'Plattform & Treppe',60,[0,0,14.6],['saw']],
 ['rec',1,'Rezeption',30,[0,H,4.1],['core']],['west',1,'Westflügel',80,[-4.1,H,0],['rec']],['WS1',1,'Zimmer 1',50,null,['west']],['WN1',1,'Zimmer 2',100,null,['WS1']],
 ['park',2,'Parkplatz',150,[12,0,11.5],[]],['wc',2,'Toilettenhaus',200,[-8,0,11.3],[]],['WS2',2,'Zimmer 3',220,null,['west']],['WN2',2,'Zimmer 4',300,null,['WS2']],
 ['east',2,'Ostflügel',400,[4.1,H,0],[]],['ES1',2,'Zimmer 5',380,null,['east']],['EN1',2,'Zimmer 6',450,null,['ES1']],
 ['north',3,'Restaurant-Terrasse',600,[0,H,-4.3],[]],['kitchen',3,'Küche',500,[1.8,H,-12.2],['north']],['T1',3,'Tisch 1',200,[-2.6,H,-8],['kitchen']],
 ['T2',3,'Tisch 2',300,[2.6,H,-8],['T1']],['T3',3,'Tisch 3',400,[-2.6,H,-11],['T2']],['ES2',3,'Zimmer 7',700,null,['east']],['EN2',3,'Zimmer 8',900,null,['ES2']],
 ['garden',4,'Gemüsegarten',700,[-17.5,0,22.4],[]],['kiosk',4,'Kiosk',600,[4,0,25.5],[]],['forest',4,'Waldtor (Wilder Wald)',800,[0,0,-27],[]],['T4',4,'Tisch 4',600,[2.6,H,-11],['T3']],
 ['pool',5,'Pool',1500,[-13,0,9.5],[]],['zoo',5,'Streichelzoo',1200,[21,0,5],[]],['garden2',5,'Permakultur-Beete',900,[-17.5,0,27.8],['garden']],
 ['upper',6,'Kronen-Etage mit Aufzug',2500,[-4.2,H,-4.2],[]],['TW1',6,'Turmzimmer 1',1500,null,['upper']],['TW2',6,'Turmzimmer 2',1800,null,['TW1']],
 ['fashion',6,'Modegeschäft',2000,[11.5,0,22],[]],['SU',6,'Königssuite',4000,null,['upper']],
].map(([id,lv,name,cost,pos,req])=>{const r=RD[id];return{id,lv,name,cost,req,pos:pos?V(...pos):V(r.cx,r.y,(r.z0+r.z1)/2)};});
const spotById={};SPOTS.forEach(s=>spotById[s.id]=s);
const LVN=['','Das erste Baumhaus','Parkplatz & Toilette','Restaurant in der Krone','Garten & Kiosk','Badespaß & Tiere','Die Kronen-Etage','Feinschliff'];
const lvName=l=>l===15?'Die Goldene Eichel':l>15?'Ehrenrunde '+(l-15):LVN[l]||('Hotel-Legende '+(l-7));

const NODES={S:[0,0,44],P1:[0,0,18],RB:[0,0,12.5],RT:[0,H,5],CW:[-3.4,H,4.3],CE:[3.4,H,4.3],W0:[-3.4,H,0],E0:[3.4,H,0],NW:[-3.4,H,-3.4],NE:[3.4,H,-3.4],NN:[0,H,-3.6],
 BW:[-2.6,H,2.3],BE:[2.6,H,2.3],BD:[0,H,2.3],WC1:[-7.25,H,0],WC2:[-11.75,H,0],EC1:[7.25,H,0],EC2:[11.75,H,0],R0:[0,H,-6],KT:[1.8,H,-12.2],KP:[-3.9,H,-12.4],
 T1s:[-2.6,H,-7.1],T2s:[2.6,H,-7.1],T3s:[-2.6,H,-10.1],T4s:[2.6,H,-10.1],T1w:[-1.65,H,-8],T2w:[1.65,H,-8],T3w:[-1.65,H,-11],T4w:[1.65,H,-11],
 LB:[-4.2,H,-4.2],LT:[-4.2,U,-4.2],UW:[-7,U,-1.5],UE:[7,U,-1.5],UN:[0,U,-3.3],
 PK:[6.5,0,16.5],TLF:[-8,0,10.8],TLI:[-8,0,8.3],GATE:[3.2,0,-27.5],HW:[-9.5,0,16],POE:[-13,0,9.5],GH:[-12,0,22.5],GB1:[-20,0,21.6],GB2:[-15,0,21.6],GB3:[-20,0,26.1],GB4:[-15,0,26.1],
 KO:[4,0,25.5],FO:[11.5,0,22],ZE:[21,0,9.5],ZO:[21,0,5.2],ZV1:[18,0,4.2],ZV2:[21.5,0,4.2],ZV3:[24.5,0,4.2],ZT:[26.6,0,5.2]};
const EDGES=[['S','P1'],['P1','RB'],['RB','RT'],['RT','CW'],['RT','CE'],['CW','W0'],['CE','E0'],['W0','NW'],['E0','NE'],['NW','NN'],['NE','NN'],['W0','WC1'],['WC1','WC2'],['E0','EC1'],['EC1','EC2'],
 ['CW','BW'],['CE','BE'],['BW','BD'],['BE','BD'],['W0','BW'],['E0','BE'],['NN','R0'],['R0','KT'],['KT','KP'],['R0','T1s'],['R0','T2s'],['R0','T3s'],['R0','T4s'],['R0','T1w'],['R0','T2w'],['KT','T3w'],['KT','T4w'],['R0','T3w'],
 ['NW','LB'],['LB','LT'],['LT','UW'],['LT','UN'],['UN','UE'],
 ['P1','PK'],['RB','PK'],['RB','TLF'],['TLF','TLI'],['P1','HW'],['HW','TLF'],['HW','POE'],['HW','GH'],['GH','GB2'],['GB2','GB1'],['GH','GB4'],['GB4','GB3'],
 ['P1','KO'],['S','KO'],['KO','FO'],['PK','FO'],['PK','ZE'],['ZE','ZO'],['ZO','ZV1'],['ZO','ZV2'],['ZO','ZV3'],['ZO','ZT']];
ROOMS.forEach(r=>{NODES[r.id+'i']=[r.cx,r.y,r.s?r.z0+1.4:r.z1-1.4];EDGES.push([r.corr,r.id+'i']);});
const ADJ={};for(const k in NODES){NODES[k]=V(...NODES[k]);ADJ[k]=[];}
EDGES.forEach(([a,b])=>{ADJ[a].push(b);ADJ[b].push(a);});
function route(a,b){if(!a||a===b)return[];const prev={[a]:null},q=[a];while(q.length){const n=q.shift();if(n===b)break;for(const m of ADJ[n])if(!(m in prev)){prev[m]=n;q.push(m);}}if(!(b in prev))return[];const out=[];let n=b;while(n!==a){out.unshift(NODES[n].clone());n=prev[n];}return out;}

// ======================================================= Kollision
const blockers=[];
const addBlock=(x0,x1,z0,z1,y)=>blockers.push({x0,x1,z0,z1,y});
addBlock(20.5,29.5,-55,-47.5,0);
const inDU=(x,z,y)=>{for(const k in DECK){const d=DECK[k];if(d[4]===y&&B(k)&&inRect(d,x,z))return true;}return y===H&&B('core')&&Math.abs(x)<1.1&&z>=4.9&&z<5.8;};
function surfaces(x,z){const s=[];
 const onRamp=B('core')&&x>-1.1&&x<1.1&&z>=RZ0&&z<=RZ1;if(onRamp)s.push(rampY(z));
 for(const y of [H,U])if(inDU(x,z,y)&&inDU(x+.3,z,y)&&inDU(x-.3,z,y)&&inDU(x,z+.3,y)&&inDU(x,z-.3,y))s.push(y);
 let under=false;for(const k in DECK){const d=DECK[k];if(d[4]===H&&B(k)&&inRect(d,x,z,.4))under=true;}if(onRamp&&z<11.5)under=true;
 if(!under&&(Math.hypot(x-FC.x,z-FC.z)<39||(B('forest')&&inRect(FR,x,z,-1)&&!(z>-64.6&&z<-59.4&&Math.abs(x)>1.25))))s.push(0);return s;}
function blocked(x,z,y){
 if(Math.hypot(x,z)<(y>U-1?2.05:y>1?2.2:2.5))return true;
 if(z<-28&&y<1&&treeHit(x,z,.33))return true;
 for(const b of blockers)if(Math.abs(b.y-y)<1.2&&x>b.x0-.33&&x<b.x1+.33&&z>b.z0-.33&&z<b.z1+.33)return true;return false;}
function tryMove(p,nx,nz){const s=surfaces(nx,nz);let best=null;for(const y of s)if(Math.abs(y-p.y)<.6&&(best===null||Math.abs(y-p.y)<Math.abs(best-p.y)))best=y;
 if(best===null||blocked(nx,nz,best))return false;p.x=nx;p.z=nz;p.y=best;return true;}
