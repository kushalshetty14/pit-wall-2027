// Legends mode: classic cars, all-time greats and old circuits.

// ================= LEGENDS MODE =================
// id, team, car, year, colour, engine name, engine rating, aero, chassis, reliability
const LTEAMS=[
 ['MP44','McLaren','MP4/4',1988,'#F4F4F4','Honda',96,95,94,90],
 ['F204','Ferrari','F2004',2004,'#DC0000','Ferrari',95,95,95,95],
 ['FW14','Williams','FW14B',1992,'#FFD200','Renault',93,96,95,86],
 ['RB19','Red Bull','RB19',2023,'#3671C6','Honda RBPT',95,96,95,95],
 ['W11','Mercedes','W11',2020,'#27F4D2','Mercedes',97,95,94,96],
 ['L79','Lotus','79',1978,'#C9A227','Cosworth DFV',88,94,90,80],
 ['BT52','Brabham','BT52',1983,'#8FC3FF','BMW turbo',95,89,88,78],
 ['T003','Tyrrell','003',1971,'#7D5BA6','Cosworth DFV',88,90,90,82],
 ['W196','Mercedes','W196',1954,'#B8B8B8','Mercedes straight-8',90,90,91,80],
 ['B194','Benetton','B194',1994,'#00A651','Ford Zetec-R',91,93,92,86],
 ['BGP','Brawn','BGP 001',2009,'#D7FF3A','Mercedes',93,94,92,92]
];
// code, name, nationality, peak year, pace, racecraft, tyre, wet, consistency, world titles (ratings are game estimates)
const LDRV=[
 ['SEN','Ayrton Senna','BRA',1988,98,96,90,99,91,3],['PRO','Alain Prost','FRA',1985,95,95,97,92,97,4],
 ['MSC','Michael Schumacher','GER',2004,98,95,95,98,96,7],['HAM','Lewis Hamilton','GBR',2020,97,96,96,97,96,7],
 ['VER','Max Verstappen','NED',2023,98,97,94,98,95,4],['FAN','Juan Manuel Fangio','ARG',1957,96,95,94,94,96,5],
 ['CLA','Jim Clark','GBR',1965,97,94,93,95,94,2],['STE','Jackie Stewart','GBR',1971,94,93,94,96,94,3],
 ['LAU','Niki Lauda','AUT',1984,93,92,95,88,96,3],['VET','Sebastian Vettel','GER',2013,94,90,91,90,92,4],
 ['ALO','Fernando Alonso','ESP',2006,95,97,94,95,95,2],['PIQ','Nelson Piquet','BRA',1983,92,91,91,88,90,3],
 ['MAN','Nigel Mansell','GBR',1992,94,95,88,90,86,1],['HAK','Mika Hakkinen','FIN',1998,95,90,90,88,91,2],
 ['RAI','Kimi Raikkonen','FIN',2007,94,90,92,89,89,1],['GHI','Graham Hill','GBR',1962,89,89,88,88,90,2],
 ['DHI','Damon Hill','GBR',1996,89,88,88,88,90,1],['GVI','Gilles Villeneuve','CAN',1979,95,95,85,97,80,0],
 ['RIN','Jochen Rindt','AUT',1970,94,92,88,90,88,1],['FIT','Emerson Fittipaldi','BRA',1972,92,91,90,89,91,2],
 ['BRB','Jack Brabham','AUS',1966,91,91,90,88,92,3],['ASC','Alberto Ascari','ITA',1952,95,92,92,90,93,2],
 ['MOS','Stirling Moss','GBR',1958,96,95,92,95,93,0],['AND','Mario Andretti','USA',1978,91,92,89,90,88,1],
 ['HUN','James Hunt','GBR',1976,92,92,86,91,84,1],['SCK','Jody Scheckter','RSA',1979,90,89,88,88,88,1],
 ['NRO','Nico Rosberg','GER',2016,92,87,90,88,91,1],['BUT','Jenson Button','GBR',2009,90,91,93,95,91,1],
 ['LEC','Charles Leclerc','MON',2024,95,89,86,88,87,0],['NOR','Lando Norris','GBR',2025,94,89,90,89,88,1],
 ['BAR','Rubens Barrichello','BRA',2004,89,88,89,90,90,0],['PET','Ronnie Peterson','SWE',1978,93,92,86,92,85,0],
 ['JVI','Jacques Villeneuve','CAN',1997,88,88,87,86,86,1],['COU','David Coulthard','GBR',2000,88,86,88,88,89,0],
 ['WEB','Mark Webber','AUS',2010,89,87,87,87,88,0],['KUB','Robert Kubica','POL',2008,90,90,88,89,88,0],
 ['MON','Juan Pablo Montoya','COL',2003,91,92,85,90,84,0],['KRO','Keke Rosberg','FIN',1982,91,92,86,90,86,1],
 ['ICK','Jacky Ickx','BEL',1970,91,90,88,96,88,0],['ALE','Jean Alesi','FRA',1995,90,90,85,94,84,0],
 ['BER','Gerhard Berger','AUT',1990,90,88,88,88,88,0],['RIC','Daniel Ricciardo','AUS',2018,91,95,89,89,88,0],
 ['ANT','Kimi Antonelli','ITA',2026,92,88,86,88,86,1]
];
const LCAL=[
 ['South Africa','Kyalami','RSA',72,78,22,1.05,.55,.6,.05,1,0,0],
 ['Brazil','Interlagos','BRA',71,72,21,1,.65,.55,.4,1.3,1,0],
 ['San Marino','Imola','SMR',63,77,24,.95,.3,.5,.25,1.2,0,0],
 ['Monaco','Monte Carlo','MON',78,74,20,.6,.06,.2,.15,1.7,0,1],
 ['Belgium','Spa (old 14km circuit)','BEL',21,210,25,1,.7,.75,.5,1.2,0,0],
 ['Netherlands','Zandvoort','NED',72,72,20,1,.35,.45,.3,1,1,0],
 ['France','Paul Ricard','FRA',53,92,23,1.1,.55,.7,.05,1,0,0],
 ['Great Britain','Brands Hatch','GBR',75,72,20,1.05,.4,.45,.3,1.1,0,0],
 ['Germany','Nurburgring Nordschleife','GER',14,430,30,1.1,.5,.5,.4,1.5,0,0],
 ['Austria','Osterreichring','AUT',54,95,22,1,.6,.75,.25,1,1,0],
 ['Hungary','Hungaroring','HUN',77,79,21,1.05,.25,.3,.15,.9,0,0],
 ['Italy','Monza','ITA',53,82,24,.9,.65,.85,.15,1,1,0],
 ['Hockenheim','Hockenheim (forest circuit)','HOC',45,105,22,.9,.7,.9,.2,1,0,0],
 ['Portugal','Estoril','POR',70,82,22,1.05,.4,.5,.2,1,0,0],
 ['Spain','Jerez','ESP',72,85,22,1.05,.35,.45,.1,1,0,0],
 ['United States','Watkins Glen','USA',59,95,20,1,.55,.6,.3,1.2,1,0],
 ['Canada','Montreal','CAN',70,74,19,.85,.6,.65,.28,1.5,0,0],
 ['Japan','Suzuka','JPN',53,92,22,1.15,.35,.4,.3,1,1,0],
 ['Mexico','Mexico City','MEX',69,79,22,.9,.5,.6,.1,1,0,0],
 ['Australia','Adelaide','AUS',81,77,20,.95,.45,.5,.15,1.5,0,1]
].map(a=>({n:a[0],c:a[1],cc:a[2],laps:a[3],b:a[4],pl:a[5],wr:a[6],ov:a[7],pw:a[8],rn:a[9],sc:a[10],sp:a[11],st:a[12]}));
const LDATES=['Mar','Mar','Apr','May','May','Jun','Jun','Jul','Jul','Aug','Aug','Sep','Sep','Sep','Oct','Oct','Oct','Nov','Nov','Nov'];
const CAL=G=>G&&G.legends?LCAL:TRACKS;
const NR=G=>CAL(G).length;
const DT=(G,i)=>(G&&G.legends?LDATES:DATES)[i];
const SUMR=G=>G&&G.legends?10:SUMMER;
const YL=(G,y)=>G&&G.legends?`Legends season ${y}`:String(y);
function newLegends(me){
 const G={v:1,legends:true,year:1,round:0,me,teams:{},pu:{},drivers:{},ds:{},cs:{},dw:{},cw:{},res:[],projects:[],devLeft:COST_CAP,conf:60,news:[],ach:{},history:[],titles:{wdc:0,wcc:0},
  stats:{wins:0,pod:0,poles:0,pts:0,starts:0,onetwo:0},lastRank:{},autopause:true,phase:'draft',obj:null,media:null,sacked:false,jr:0,season:{wins:0,pod:0,poles:0,dnf:0}};
 LTEAMS.forEach(a=>{const [id,name,car,yr,col,pun,pur,aero,ch,rel]=a;G.pu[id]={n:pun,r:pur,works:id};
  G.teams[id]={id,name:`${name} ${car}`,short:name,car,yr,col,pu:id,aero,ch,rel,pit:4,tun:4,sim:4,fac:4,rep:85,exp:6,d:[],cash:70};G.cs[id]=0;G.cw[id]=0;});
 carRank(G).forEach((t,i)=>{G.lastRank[t]=i+1;G.teams[t].exp=Math.min(10,i+2);});G.teams[carRank(G)[0]].exp=2;
 LDRV.forEach(a=>{const d=mkDriver(['L'+a[0],a[1],a[2],30,a[4],a[5],a[6],a[7],a[8],a[4],null,1,0]);d.code=a[0];d.era=a[3];d.st.titles=a[9];G.drivers[d.id]=d;G.ds[d.id]=0;G.dw[d.id]=0;});
 const base=Object.keys(G.teams).sort(()=>Math.random()-.5);
 G.draft={order:base.concat(base.slice().reverse()),i:0,log:[]};
 draftAI(G);
 return G;
}
function draftAssign(G,id,tid){const d=G.drivers[id];d.team=tid;d.yrs=RI(2,3);d.sal=+(askSal(d)*.6).toFixed(1);G.teams[tid].d.push(id);G.draft.log.unshift(`${G.teams[tid].name} pick ${d.n}`);G.draft.i++;}
function draftAI(G){
 const D=G.draft;
 while(D.i<D.order.length&&D.order[D.i]!==G.me){
  const pool=Object.values(G.drivers).filter(d=>!d.team).sort((a,b)=>(drvRating(b)+R_(0,4))-(drvRating(a)+R_(0,4)));
  draftAssign(G,pool[0].id,D.order[D.i]);}
 if(D.i>=D.order.length){G.phase='hq';G.obj=makeObjective(G);
  news(G,`The Legends draft is done. You run the ${G.teams[G.me].name} with ${G.teams[G.me].d.map(id=>G.drivers[id].n).join(' and ')}. Board target: P${G.teams[G.me].exp}.`);}
}
function draftPick(G,id){if(G.phase!=='draft'||G.draft.order[G.draft.i]!==G.me||G.drivers[id].team)return;draftAssign(G,id,G.me);draftAI(G);}

