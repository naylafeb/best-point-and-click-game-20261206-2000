import {COLORS,SHOT} from './config.js';
import {HOTSPOTS} from './data.js';
import {objective} from './world.js';
import {isMuted} from './audio.js';
import {paintRoom,paintHarbor,paintRain,paintKeeper,paintDoorAndLamp} from './scene.js';
import {path,line,oval,rect,gradient,glow,text,rounded,keyIcon,oilIcon,lampIcon} from './paint.js';
export function createRenderer(canvas){
 const c=canvas.getContext('2d'),background=paintRoom();
 function wrap(str,x,y,width,size=21,color=COLORS.paper){c.font=`${size}px Georgia,serif`;let current='',row=0;for(const word of str.split(' ')){const next=current?current+' '+word:word;if(c.measureText(next).width>width&&current){text(c,current,x,y+row*26,size,color,'Georgia,serif');current=word;row++;}else current=next;}text(c,current,x,y+row*26,size,color,'Georgia,serif');}
 function tag(h,s){
  if(!h.anchor)return;let [x,y]=h.anchor;if(h.id==='hook')y=230;
  const active=s.hover===h.id,w=h.name.length*6.2+34;
  rounded(c,x-w/2,y-16,w,25,4,active?'#d8ba78':'#12262bdc',active?'#ffe6a6':'#83988966');
  oval(c,x-w/2+12,y-3,3,3,active?'#344d4a':'#d5b46c');text(c,h.name,x-w/2+23,y+1,11,active?'#203838':'#e0d5b4','sans-serif');
 }
 function header(s){
  rect(c,0,0,1280,75,gradient(c,0,0,0,75,['#14272d','#0d1e27']));line(c,[[30,74],[1250,74]],'#a78a4b66');
  lampIcon(c,43,37,s.won,0.42);text(c,'THE LANTERN KEEPER',78,34,27,'#f0dfb2','Georgia,serif');
  text(c,'A SMALL LIGHT AGAINST A VERY LARGE SEA',79,55,10,'#90aaa6','sans-serif');
  text(c,s.won?'THE PROMISE IS KEPT':'01 / THE WATCH ROOM',841,31,11,'#d9bc7e','sans-serif','center');
  text(c,s.won?'DAWN · EASTERN CHANNEL':'04:48 · GREYFIN HARBOR',841,52,10,'#839f9f','sans-serif','center');
  rounded(c,1033,22,111,32,5,s.hover==='journal'?'#334c4b':'#1c343a','#6c80744d');text(c,'J  ·  JOURNAL',1088,43,11,'#c5d2bd','sans-serif','center');
  rounded(c,1159,22,89,32,5,s.hover==='mute'?'#334c4b':'#1c343a','#6c80744d');text(c,isMuted()?'M · MUTED':'M · SOUND',1203,43,10,'#c5d2bd','sans-serif','center');
 }
 function dialogue(s){
  rect(c,0,535,1280,101,gradient(c,0,535,0,100,['#132930','#0e2028']));line(c,[[30,535],[1250,535]],'#ab905277');
  rounded(c,31,551,53,63,6,'#263d3f','#8f8c5a66');lampIcon(c,57,582,s.won,0.47);
  text(c,s.dialogue?s.speaker:'THE WATCH CONTINUES',108,559,10,'#d8b96e','sans-serif');
  if(s.dialogue)wrap('“'+s.dialogue+'”',108,587,1090,20);
  else text(c,'Click an object to examine it. A light will not make itself.',108,590,19,'#aebcb1','Georgia,serif');
  text(c,'ESC · DISMISS',1248,627,8,'#6e8b89','sans-serif','right');
 }
 function inventory(s){
  rect(c,0,636,1280,84,'#0b1922');line(c,[[30,637],[1250,637]],'#536d654a');
  text(c,'YOUR POCKETS',33,663,10,'#c9b47c','sans-serif');text(c,'Select → use',33,684,11,'#6f9293','serif');
  for(const [i,id] of ['key','oil'].entries()){
   const x=184+i*210,selected=s.selected===id,owned=s[id];
   rounded(c,x,648,192,58,6,selected?'#374d47':s.hover===id?'#293e3d':'#182e34',selected?'#e5c27d':'#66857966');
   if(owned){if(id==='key')keyIcon(c,x+37,677,0.72);else oilIcon(c,x+35,675,0.7);
    text(c,id==='key'?'Brass key':'Oil can',x+69,674,15,'#e7d7b0','Georgia,serif');
    text(c,id==='key'?(s.unlocked?'DOOR UNLOCKED':'LAMP-ROOM KEY'):(s.filled?'WICK FILLED':'A LITTLE LEFT'),x+69,692,8,selected?'#f3d28c':'#88aaa2','sans-serif');
   }else{line(c,[[x+25,676],[x+45,676]],'#627975',1);text(c,id==='key'?'Something brass…':'Something useful…',x+63,682,12,'#668380','Georgia,serif');}
  }
  text(c,s.won?'THE LAST BOAT IS HOME':'BEFORE THE FIRST LIGHT',624,664,9,'#b49d69','sans-serif');
  wrap(objective(s),624,687,s.won?400:585,14,'#a9bfb1');
  if(s.won){rounded(c,1056,653,191,43,5,'#b99c5e','#efcf86');text(c,'KEEP ANOTHER WATCH  ↺',1152,679,10,'#183237','sans-serif','center');}
 }
 function journal(s){
  rect(c,0,75,1280,460,'#061720a6');rounded(c,330,107,620,399,8,gradient(c,330,107,620,399,['#d9caa0','#b5b58e']),'#e6d6a8');
  text(c,'Notes from the night watch',372,152,29,'#273e3b','Georgia,serif');line(c,[[372,169],[905,169]],'#6b79644a');
  const entries=[['01',s.key?'The brass key is in my pocket.':'The key hangs on the coat hook.',s.key],['02',s.unlocked?'The storm door stands open.':'Unlock the glazed lamp-room door.',s.unlocked],['03',s.oil?'One can of oil. Enough for tonight.':'Search the supply crate for lamp oil.',s.oil],['04',s.filled?'The wick is soaked and ready.':'Pour the oil into the brass lamp.',s.filled],['05',s.won?'Mira has found her way home.':'Strike a light. Keep the promise.',s.won]];
  entries.forEach(([n,str,done],i)=>{text(c,done?'✓':n,376,205+i*47,17,done?'#45776b':'#6c7c65','serif');text(c,str,416,205+i*47,18,'#354b44','Georgia,serif');});
  text(c,'J / ESC / CLICK TO CLOSE',640,484,10,'#586e5d','sans-serif','center');
 }
 return function render(s,seconds){
  const t=SHOT?4:seconds;c.clearRect(0,0,1280,720);c.drawImage(background,0,0);
  if(s.won)paintHarbor(c,true);paintRain(c,t);
  if(!s.key)keyIcon(c,650,189,0.6);
  if(!s.oil)oilIcon(c,848,413,0.68);
  paintDoorAndLamp(c,s,t);paintKeeper(c,s.walkX,t);
  // A small persistent oil lamp supplies the keeper's warm working light.
  glow(c,181,378,145,'#ffcf6b25');lampIcon(c,181,379,true,0.48);
  for(const h of HOTSPOTS)tag(h,s);
  if(s.hover){const h=HOTSPOTS.find(h=>h.id===s.hover);if(h){
   c.save();c.strokeStyle='#f0ce83';c.lineWidth=1.5;c.setLineDash([5,5]);c.strokeRect(h.x+4,h.y+4,h.w-8,h.h-8);c.restore();
   const verb=s.selected?'Use '+(s.selected==='key'?'brass key':'oil can')+' → '+h.name:h.verb+' '+h.name;
   rounded(c,28,498,Math.min(370,verb.length*6.6+29),25,4,'#10292de6','#80978a66');text(c,verb,42,515,12,'#efd08e','sans-serif');
  }}
  if(s.won){
   rounded(c,137,149,379,137,5,'#102c31e8','#c3b079');text(c,'THE LAST BOAT IS HOME',326,182,11,'#dfc47f','sans-serif','center');
   text(c,'A light to come home to.',326,222,29,'#f3dfaf','Georgia,serif','center');text(c,'The sea gives back what it borrowed.',326,254,15,'#b5c8b8','Georgia,serif','center');
  }
  header(s);dialogue(s);inventory(s);if(s.journal)journal(s);
 };
}
