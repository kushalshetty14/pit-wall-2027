// Pit Wall 2027 - static data: teams, drivers, power units, circuits.
// Ratings are my own estimates, tuned for gameplay. Not official numbers.

// Power units: rating shared by every team that uses them
const PU0={MER:{n:'Mercedes',r:92,works:'MER'},FER:{n:'Ferrari',r:88,works:'FER'},RBF:{n:'Red Bull Ford',r:85,works:'RBR'},HON:{n:'Honda',r:77,works:'AST'},AUD:{n:'Audi',r:80,works:'AUD'}};
// aero, ch(assis), rel(iability), pit crew/tunnel/sim/factory levels 1-5, rep, exp = board target position
const TEAMS0=[
 {id:'MER',name:'Mercedes',col:'#27F4D2',pu:'MER',aero:92,ch:91,rel:90,pit:4,tun:5,sim:5,fac:5,rep:92,exp:2},
 {id:'FER',name:'Ferrari',col:'#E8002D',pu:'FER',aero:89,ch:88,rel:86,pit:4,tun:4,sim:5,fac:4,rep:96,exp:3},
 {id:'RBR',name:'Red Bull',col:'#3671C6',pu:'RBF',aero:90,ch:88,rel:84,pit:5,tun:5,sim:5,fac:5,rep:90,exp:3},
 {id:'MCL',name:'McLaren',col:'#FF8000',pu:'MER',aero:87,ch:87,rel:88,pit:5,tun:5,sim:5,fac:5,rep:88,exp:3},
 {id:'RB',name:'Racing Bulls',col:'#6692FF',pu:'RBF',aero:82,ch:81,rel:84,pit:3,tun:3,sim:4,fac:3,rep:58,exp:6},
 {id:'ALP',name:'Alpine',col:'#FF87BC',pu:'MER',aero:78,ch:78,rel:84,pit:3,tun:3,sim:3,fac:4,rep:62,exp:6},
 {id:'HAA',name:'Haas',col:'#E6E6E6',pu:'FER',aero:78,ch:77,rel:83,pit:3,tun:2,sim:2,fac:2,rep:48,exp:8},
 {id:'AUD',name:'Audi',col:'#9AA5B1',pu:'AUD',aero:78,ch:77,rel:80,pit:3,tun:4,sim:4,fac:4,rep:66,exp:8},
 {id:'WIL',name:'Williams',col:'#64C4FF',pu:'MER',aero:75,ch:76,rel:82,pit:4,tun:3,sim:3,fac:3,rep:60,exp:8},
 {id:'AST',name:'Aston Martin',col:'#229971',pu:'HON',aero:76,ch:77,rel:78,pit:4,tun:5,sim:4,fac:5,rep:70,exp:9,dev:1.3},
 {id:'CAD',name:'Cadillac',col:'#D4AF37',pu:'FER',aero:72,ch:73,rel:80,pit:3,tun:3,sim:3,fac:3,rep:54,exp:10}
];
// id, name, nat, age(2027), pace, racecraft, tyre, wet, consistency, potential, team, salary $M, years left (incl. 2027)
const DRV0=[
 ['ANT','Kimi Antonelli','ITA',20,92,88,86,88,86,96,'MER',15,2],
 ['RUS','George Russell','GBR',29,91,88,88,88,90,91,'MER',30,2],
 ['HAM','Lewis Hamilton','GBR',42,90,92,92,94,88,90,'FER',50,1],
 ['LEC','Charles Leclerc','MON',29,94,89,85,87,86,94,'FER',35,3],
 ['VER','Max Verstappen','NED',29,97,97,92,97,94,97,'RBR',55,4],
 ['HAD','Isack Hadjar','FRA',22,86,84,82,80,83,91,'RBR',5,1],
 ['NOR','Lando Norris','GBR',27,93,88,89,88,87,94,'MCL',35,4],
 ['PIA','Oscar Piastri','AUS',26,91,89,90,84,89,93,'MCL',30,3],
 ['LAW','Liam Lawson','NZL',25,82,84,80,78,80,86,'RB',4,1],
 ['LIN','Arvid Lindblad','GBR',19,80,79,77,76,76,92,'RB',1.5,2],
 ['GAS','Pierre Gasly','FRA',31,84,85,84,84,85,85,'ALP',9,2],
 ['COL','Franco Colapinto','ARG',23,79,79,77,78,75,85,'ALP',2,1],
 ['BEA','Oliver Bearman','GBR',21,83,83,80,80,80,90,'HAA',3,1],
 ['CAM','Rafael Camara','BRA',22,77,75,76,74,74,88,'HAA',1,2],
 ['HUL','Nico Hulkenberg','GER',39,82,83,85,82,88,82,'AUD',6,1],
 ['BOR','Gabriel Bortoleto','BRA',22,81,80,80,79,80,89,'AUD',3,2],
 ['SAI','Carlos Sainz','ESP',32,87,87,88,86,89,87,'WIL',15,2],
 ['ALB','Alex Albon','THA',31,84,84,85,82,86,84,'WIL',10,2],
 ['ALO','Fernando Alonso','ESP',45,88,94,91,93,92,88,'AST',20,1],
 ['STR','Lance Stroll','CAN',28,77,78,80,80,77,78,'AST',10,2],
 ['PER','Sergio Perez','MEX',37,83,84,88,82,80,83,'CAD',10,2],
 ['BOT','Valtteri Bottas','FIN',37,82,80,84,81,86,82,'CAD',7,1],
 // free agents, reserves and juniors (ratings are game estimates)
 ['OCO','Esteban Ocon','FRA',30,82,84,83,80,84,83,null,5,0],
 ['TSU','Yuki Tsunoda','JPN',26,82,80,78,80,77,84,null,4,0],
 ['DOO','Jack Doohan','AUS',24,76,75,76,75,73,82,null,1,0],
 ['SCH','Mick Schumacher','GER',28,78,78,79,78,80,79,null,1.5,0],
 ['DRU','Felipe Drugovich','BRA',27,77,77,79,77,79,78,null,1,0],
 ['ARO','Paul Aron','EST',23,78,77,76,76,77,84,null,1,0],
 ['BRO','Luke Browning','GBR',25,76,76,77,75,77,82,null,.8,0],
 ['BEG','Dino Beganovic','SWE',23,75,76,75,74,75,83,null,.8,0],
 ['FOR','Leonardo Fornaroli','ITA',22,77,77,78,75,78,86,null,.8,0],
 ['DUN','Alex Dunne','IRL',21,76,78,74,75,74,87,null,.8,0],
 ['CRA','Jak Crawford','USA',22,76,76,76,75,76,83,null,.8,0],
 ['MIN','Gabriele Mini','ITA',21,75,75,75,74,75,86,null,.7,0],
 ['UGO','Ugo Ugochukwu','USA',19,72,73,72,72,72,91,null,.5,0],
 ['MAI','Kush Maini','IND',26,75,75,76,73,75,79,null,.7,0],
 ['MAR','Victor Martins','FRA',25,75,76,75,74,75,80,null,.7,0],
 ['POU','Theo Pourchaire','FRA',23,76,75,76,75,76,81,null,.7,0],
 ['MAL','Zane Maloney','BRB',23,76,76,75,75,75,82,null,.7,0]
];
// name, circuit, code, laps, base lap s, pit loss s, tyre wear, overtaking 0-1, power sensitivity 0-1, rain chance, incident factor, sprint, street
const TRACKS=[
 ['Bahrain','Sakhir','BHR',57,92,23,1.2,.7,.55,.03,1,1,0],
 ['Saudi Arabia','Jeddah','KSA',50,90,20,.9,.6,.65,.02,1.5,0,1],
 ['Australia','Melbourne','AUS',58,80,19,.9,.45,.5,.18,1.3,1,0],
 ['Japan','Suzuka','JPN',53,92,22,1.15,.35,.4,.28,1,1,0],
 ['China','Shanghai','CHN',56,95,23,1.1,.6,.5,.18,1,0,0],
 ['Miami','Miami','MIA',57,90,20,1,.5,.55,.2,1.2,0,1],
 ['Canada','Montreal','CAN',70,74,19,.85,.6,.65,.28,1.5,1,0],
 ['Monaco','Monte Carlo','MON',78,74,20,.6,.06,.2,.15,1.7,1,1],
 ['Portugal','Portimao','POR',66,82,21,1.1,.5,.5,.1,1,0,0],
 ['Great Britain','Silverstone','GBR',52,89,21,1.2,.55,.4,.38,1,1,0],
 ['Austria','Spielberg','AUT',71,67,20,1,.65,.6,.28,1,0,0],
 ['Belgium','Spa-Francorchamps','BEL',44,106,18,1.05,.7,.7,.48,1.1,0,0],
 ['Hungary','Budapest','HUN',70,79,21,1.05,.25,.3,.15,.9,0,0],
 ['Italy','Monza','ITA',53,82,24,.9,.65,.85,.15,1,1,0],
 ['Spain','Madrid','ESP',57,88,22,1,.45,.5,.08,1.3,0,1],
 ['Azerbaijan','Baku','AZE',51,104,20,.8,.7,.8,.04,1.8,0,1],
 ['Turkey','Istanbul','TUR',58,87,21,1.15,.6,.5,.2,1,0,0],
 ['Singapore','Marina Bay','SGP',62,93,28,.9,.2,.3,.3,1.6,0,1],
 ['United States','Austin','USA',56,97,20,1.1,.55,.5,.1,1,0,0],
 ['Mexico','Mexico City','MEX',71,79,22,.9,.5,.6,.1,1,0,0],
 ['Brazil','Sao Paulo','BRA',71,72,21,1,.65,.55,.42,1.3,1,0],
 ['Las Vegas','Las Vegas','LVG',50,95,21,.8,.65,.8,.02,1.3,0,1],
 ['Qatar','Lusail','QAT',57,84,25,1.3,.45,.45,.01,1,1,0],
 ['Abu Dhabi','Yas Marina','ABU',58,87,22,.9,.45,.55,.01,.9,1,0]
].map(a=>({n:a[0],c:a[1],cc:a[2],laps:a[3],b:a[4],pl:a[5],wr:a[6],ov:a[7],pw:a[8],rn:a[9],sc:a[10],sp:a[11],st:a[12]}));
const DATES=['12-14 Mar','19-21 Mar','2-4 Apr','9-11 Apr','16-18 Apr','30 Apr-2 May','21-23 May','4-6 Jun','18-20 Jun','2-4 Jul','9-11 Jul','23-25 Jul','30 Jul-1 Aug','3-5 Sep','10-12 Sep','24-26 Sep','1-3 Oct','8-10 Oct','22-24 Oct','29-31 Oct','5-7 Nov','18-20 Nov','3-5 Dec','10-12 Dec'];
const SUMMER=12; // index of Hungary: market opens after it
const FIRST=['Luca','Mateo','Noah','Kai','Leo','Arjun','Hugo','Theo','Max','Oscar','Rafael','Yuto','Ethan','Diego','Felix','Aiden','Rohan','Pablo','Jonas','Elias','Tomas','Ivan','Sami','Nico'];
const LAST=['Moreau','Silva','Kowalski','Tanaka','Reyes','Lindqvist','Fischer','Rossi','Mehta','Carter','Novak','Bianchi','Okafor','Haddad','Dubois','Larsen','Sato','Ortega','Kapoor','Walsh','Petrov','Costa','Brandt','Ferreira'];
const NATS=['ITA','BRA','GBR','FRA','IND','JPN','ESP','GER','USA','NED','AUS','MEX','SWE','POL'];
const SIZES={minor:{n:'Minor update',cost:3,races:2,mu:.9,sd:.4},major:{n:'Major package',cost:7,races:4,mu:2.3,sd:1},radical:{n:'Radical concept',cost:12,races:6,mu:4.5,sd:2.6}};
const AREAS={aero:'Aerodynamics',ch:'Chassis & tyre wear',pu:'Power unit',rel:'Reliability'};
const FACS={tun:'Wind tunnel',sim:'Simulator',fac:'Factory',pit:'Pit crew'};
const ATR=[.8,.85,.9,.95,1,1.03,1.06,1.09,1.12,1.15,1.18];
const PRIZE=[60,54,48,43,39,35,31,28,25,22,20];
const EXPPPR=[30,24,18,14,7,5,3,2,1.3,.8,.4];
const COST_CAP=45;

