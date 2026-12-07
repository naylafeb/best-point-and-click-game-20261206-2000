import {HOTSPOTS} from './data.js';
import {interact} from './world.js';
import {startAudio,toggleMute} from './audio.js';
export function bindInput(canvas,s){
 const point=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*720/r.height};};
 function hit(p){
  if(p.y<75){if(p.x>1160)return 'mute';if(p.x>1030)return 'journal';}
  if(s.journal)return 'journal';
  if(s.won&&p.x>1045&&p.y>648)return 'restart';
  if(p.y>640&&p.y<709){if(p.x>184&&p.x<376&&s.key)return 'key';if(p.x>394&&p.x<586&&s.oil)return 'oil';}
  if(p.y>535)return null;
  return HOTSPOTS.find(h=>p.x>=h.x&&p.x<h.x+h.w&&p.y>=h.y&&p.y<h.y+h.h)?.id??null;
 }
 function activate(id){startAudio();if(id==='mute')toggleMute();else if(id)interact(s,id);}
 canvas.addEventListener('pointermove',e=>{s.hover=hit(point(e));canvas.style.cursor=s.hover?'pointer':'default';});
 canvas.addEventListener('pointerleave',()=>{s.hover=null;});
 canvas.addEventListener('pointerdown',e=>{canvas.focus();activate(hit(point(e)));});
 canvas.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()==='m'){startAudio();toggleMute();}
  else if(e.key==='Escape'){s.dialogue='';s.selected=null;s.journal=false;}
  else if(e.key.toLowerCase()==='j')s.journal=!s.journal;
  else if(e.key==='Tab'){e.preventDefault();s.focus=(s.focus+(e.shiftKey?-1:1)+HOTSPOTS.length)%HOTSPOTS.length;s.hover=HOTSPOTS[s.focus].id;}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(s.hover||'keeper');}
  else if(e.key.toLowerCase()==='r'&&s.won)interact(s,'restart');
 });
 canvas.focus();return {hit};
}
