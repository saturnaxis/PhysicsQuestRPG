'use strict';
// Copied into development output only. Never loaded by the public build.
function pqDeveloperMenu(){
 const back=onTitle?intro:showPauseMenu;
 const name=avatar||savedRun?.avatar||Object.keys(avatars)[0];
 dialog('<h2>Development · test scenarios</h2><p>Choose a destination. This replaces the development run with a reproducible prerequisite state.</p><div class="choices" id="dev-destinations"></div><button id="dismiss">Back</button>');
 const list=$('dev-destinations');
 for(let id=0;id<rooms.length;id++)button(list,rooms[id].name,()=>pqDeveloperPresets(name,id,back));
 $('dismiss').onclick=back;setChoice(0);
}
function pqDeveloperPresets(name,id,back){
 dialog('<h2>Test scenario</h2><p>'+rooms[id].name+'</p><div class="choices" id="dev-presets"></div><button id="dismiss">Back</button>');
 for(const [preset,label] of [['entry','Prerequisites satisfied'],['complete','Area completed'],['preserve','Preserve current flags (may be locked)']])button($('dev-presets'),label,()=>pqDeveloperJump(name,id,preset));
 $('dismiss').onclick=pqDeveloperMenu;setChoice(0);
}
function pqDeveloperJump(name,id,preset){
 if(!rooms[id]||!Object.hasOwn(avatars,name))return;
 if(preset==='preserve'&&(avatar||savedRun)){if(!avatar)resumeRun();setTitleScreen(false);close();enter(id);return;}
 clearSession();checkpoint=null;avatar=name;setTitleScreen(false);close();
 const owner=rooms[id].planOwner??id;
 const castleComplete=(id>=10&&id<=15)||id>=observatory.lobby&&id!==calibrationRoom||preset==='complete';
 const max=castleComplete?6:id===7?0:id===8?2:id===9||id===calibrationRoom?0:Math.max(-1,Math.min(6,owner-1));
 for(let i=0;i<=max;i++){solved.add(i);reported.add(i);consulted.add(i);recovered.add(i);acquired.add(scienceLabs.instrumentByRoom[i]);if(scienceLabs.requiredReadings.includes(i))recordedReadings.add(i);}
 if(solved.has(0))Object.assign(mira,{x:235,y:252,walking:false});
 finished=castleComplete;vistaSeen=castleComplete;arrived=id>=13&&id<=15||id>=observatory.lobby;
 if(arrived){checkpoint={area:13,survey:false,shortcut:false};observatoryState.intro=true;}
 const floor=observatory.floorFor(id);
 if(observatory.inside(id)||inNacre(id)){
  const all=id===observatory.secret||id===observatory.offworld||inNacre(id)||preset==='complete';
  for(const f of observatory.floors)if(all||floor&&f.index<floor.index){observatoryState.notes.push(f.index);observatoryState.reports[f.index]={complete:true,confirmed:true};}
  if(all){observatoryState.aligned=true;observatoryState.sector=1;}
  if(id===observatory.offworld||inNacre(id)||preset==='complete'){observatoryState.contact=true;observatoryState.arrived=true;}
  if(inNacre(id)||preset==='complete')observatoryState.archived=true;
 }
 if(rooms[id].planOwner!==undefined){consulted.add(owner);researchRequired.add(owner);}
 if(id===calibrationRoom){gardenBridge=true;surveyRead=true;reported.add(9);consulted.add(9);}
 enter(id);
 if(!canStand(player.x,player.y)){
  outer:for(let y=75;y<=295;y+=10)for(let x=55;x<=665;x+=10)if(canStand(x,y)){Object.assign(player,{x,y});break outer;}
 }
 saveProgress();
}
