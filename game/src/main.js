import {createWorld,updateWorld,snapshot} from './world.js';
import {createRenderer} from './render.js';
import {bindInput} from './input.js';
import {isMuted} from './audio.js';
import {replayPreview} from './shots.js';
const canvas=document.getElementById('game');
const world=createWorld();
replayPreview(world);
const render=createRenderer(canvas);
bindInput(canvas,world);
// Read-only observability: tests use real pointer/key events, never mutate state.
Object.defineProperty(window,'lantern',{value:Object.freeze({snapshot:()=>({...snapshot(world),muted:isMuted()})})});
let previous=performance.now();
function frame(now){const dt=Math.min((now-previous)/1000,0.05);previous=now;updateWorld(world,dt);render(world,now/1000);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
