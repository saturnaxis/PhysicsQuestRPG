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
 return {sites,draw};
})();
