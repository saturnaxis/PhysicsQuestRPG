'use strict';
// Original reduced-scale exploration map. Research sites are previews until implemented.
const nacre=(()=>{
 const sites=[{name:'Pearlhaven',x:360,y:240,topic:'Settlement and archive'},{name:'Gravity Basin',x:145,y:210,topic:'Orbital motion and gravity'},{name:'Transit Ridge',x:550,y:210,topic:'Exoplanet detection'},{name:'Spectral Peaks',x:145,y:100,topic:'Spectroscopy and stellar classification'},{name:'Habitable Valley',x:550,y:100,topic:'Planetary habitability'},{name:'Orbital Station',x:360,y:80,topic:'Integrated expedition finale'}];
 function draw({rect,line,label}){
  rect(0,0,720,360,'#25374f');
  for(let y=0;y<360;y+=12)for(let x=0;x<720;x+=12){const n=(x*13+y*7+x*y)%31;rect(x,y,12,12,['#42546d','#465973','#4b6079'][n%3]);if(n%5===0)rect(x+3,y+5,3,2,'#8294a8');}
  for(const [x,y] of [[40,90],[90,130],[235,85],[275,110],[450,110],[650,100],[660,170],[70,290],[250,300],[480,300]]){rect(x-14,y,28,8,'#34445c');rect(x-10,y-8,20,8,'#697c9a');rect(x-5,y-15,10,7,'#a3b5c8');}
  for(const [a,b] of [[0,1],[0,2],[1,3],[2,4],[3,5],[4,5]])line(sites[a].x,sites[a].y,sites[b].x,sites[b].y,'#a6a08e',9);
  line(360,240,625,308,'#a6a08e',9);
  for(const s of sites){rect(s.x-12,s.y-13,24,16,'#263348');rect(s.x-9,s.y-17,18,10,'#a5b8ca');rect(s.x-3,s.y-5,6,8,'#d8c6a0');label(s.name,s.x,s.y+19,'#fff0d2',12);}
  label('NACRE · EXPEDITION MAP',360,28,'#e5e9f3',15);label('Landing',625,286,'#fff0d2',12);
 }
 const residents=[
  {name:'Archivist Vela',sprite:'vela',x:360,y:135,text:'An older archive entry describes a similar fault. Some observation timestamps disagree. We must compare independent measurements before deciding whether the instruments or the sky are responsible.'},
  {name:'Workshop notice',sprite:null,x:145,y:225,text:'The workshop supports instrument checks. Gravity Basin is a good place to begin: a satellite trajectory gives us an independent test of our timing.'},
  {name:'Expedition notice',sprite:null,x:550,y:225,text:'Transit Ridge records brightness, Spectral Peaks records wavelengths, and Habitable Valley compares planetary environments. Each provides a different kind of evidence.'}
 ];
 const fixtures=[{name:'Archive ledger',x:405,y:135,text:'Archive entry: similar fault reported. Timing records disagree; cause undetermined. Compare orbital predictions, transit observations, spectral calibration and environmental records.'},{name:'Workshop bench',x:145,y:130,text:'Field equipment is ready for inspection. No new tool is required to travel to the research regions.'},{name:'Guest lodge',x:550,y:130,text:'A quiet place for visiting researchers. Your expedition progress is saved when you travel between locations.'}];
 const buildings=[[65,72,225,115],[265,65,455,111],[495,72,655,115]];
 const blocks=(x,y)=>buildings.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d);
 function drawTown({rect,line,label}){
  rect(0,0,720,360,'#34465a');
  for(let y=0;y<360;y+=12)for(let x=0;x<720;x+=12){rect(x,y,12,12,['#465a69','#4b6070','#506474'][(x*7+y*11+x*y)%3]);if((x+y)%36===0)rect(x+2,y+5,4,2,'#8196a3');}
  rect(40,170,638,42,'#8c9290');rect(340,111,40,196,'#8c9290');rect(360,275,265,32,'#8c9290');
  for(const [i,[a,b,c,d]] of buildings.entries()){
   rect(a-5,b+8,c-a+10,d-b+12,'#293746');rect(a,b,c-a,d-b,'#b2a58c');rect(a-5,b-12,c-a+10,24,'#466782');rect(a,b-10,c-a,3,'#9db9c8');rect(a+10,b+18,22,14,'#e8c88e');rect(c-32,b+18,22,14,'#e8c88e');rect((a+c)/2-12,d-20,24,20,'#354657');label(['WORKSHOP','ARCHIVE','GUEST LODGE'][i],(a+c)/2,b-19,'#fff0d2',12);
  }
  for(const x of [65,255,465,655]){rect(x,245,18,18,'#263e48');rect(x+3,240,12,12,'#779caa');rect(x+7,236,5,7,'#b8d6cf');}
  label('PEARLHAVEN',360,28,'#fff0d2',16);label('OVERWORLD',625,289,'#fff0d2',12);rect(600,307,50,18,'#a7a18e');
 }
 return {sites,draw,residents,fixtures,blocks,drawTown};
})();
