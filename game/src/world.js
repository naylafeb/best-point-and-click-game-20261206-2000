import {LINES} from './data.js';
import {sound} from './audio.js';
export function createWorld(){return {key:false,oil:false,unlocked:false,filled:false,won:false,selected:null,dialogue:LINES.intro,speaker:'ORIN · THE KEEPER',hover:null,focus:-1,walkX:633,targetX:633,notes:new Set(),radioVisits:0,history:[],journal:false};}
export function say(s,text,speaker='ORIN · THE KEEPER'){s.dialogue=text;s.speaker=speaker;document.getElementById('spoken').textContent=text;}
export function objective(s){return s.won?'Mira is home. The promise is kept.':!s.key?'Find the brass key on the coat hook.':!s.unlocked?'Use the brass key on the lamp-room door.':!s.oil?'Find lamp oil in the supply crate.':!s.filled?'Use the oil can on the brass lamp.':'Click the brass lamp to strike a light.';}
export function interact(s,id){
 if(id==='restart'){Object.assign(s,createWorld());return;}
 if(id==='journal'){s.journal=!s.journal;return;}
 if(id==='key'||id==='oil'){if(s[id]){s.selected=s.selected===id?null:id;say(s,s.selected?`I'll use the ${id==='key'?'brass key':'oil can'}. Now choose an object in the room.`:'Hands free.');}return;}
 if(s.journal){s.journal=false;return;}
 s.history.push(id);s.notes.add(id);sound('click');
 if(id!=='window'&&id!=='chart')s.targetX=id==='radio'?510:id==='hook'?610:id==='crate'?714:id==='lamp'||id==='door'?731:633;
 if(id==='hook'){if(!s.key){s.key=true;say(s,LINES.key);sound('pickup');}else say(s,'An empty hook. The key is safe in my pocket.');}
 else if(id==='crate'){if(!s.oil){s.oil=true;say(s,LINES.oil);sound('pickup');}else say(s,s.filled?'The can is empty. Every last drop is in the lamp.':'No more supplies. This one can must be enough.');}
 else if(id==='door'){
  if(s.unlocked)say(s,'The lamp room is open. I can reach the brass lamp now.');
  else if(s.key){s.unlocked=true;s.selected=null;say(s,LINES.unlock);sound('unlock');}
  else say(s,LINES.door);
 }
 else if(id==='lamp'){
  if(s.won)say(s,'She answered with two short flashes. Mira is safe in the eastern channel.');
  else if(!s.unlocked)say(s,LINES.lamp);
  else if(!s.oil)say(s,'The door is open, but a dry wick will not burn. There is oil in the supply crate.');
  else if(!s.filled){s.filled=true;s.selected=null;say(s,LINES.fill);sound('pickup');}
  else{s.won=true;say(s,LINES.win);sound('success');}
 }
 else if(id==='radio'){s.radioVisits++;say(s,s.won?'I see you, Dad. I see you. The radio has never sounded so warm.':s.radioVisits>1?'Still here, Dad. She is keeping her voice steady. So must I.':LINES.radio,'RADIO · LITTLE WREN');}
 else if(id==='chart')say(s,LINES.chart);
 else if(id==='window')say(s,s.won?'A small boat slips into the channel. The sea gives back what it borrowed.':LINES.window);
 else if(id==='keeper')say(s,s.won?'Forty years tending this lamp. Tonight, I finally know what it means.':objective(s));
}
export function updateWorld(s,dt){s.walkX+=(s.targetX-s.walkX)*Math.min(1,dt*7);}
export function snapshot(s){return {...s,notes:[...s.notes],objective:objective(s)};}
