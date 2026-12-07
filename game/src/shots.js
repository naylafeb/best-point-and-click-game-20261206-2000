// Reproducible previews replay the same ordinary object interactions as a player.
// The acceptance screenshots are separately earned with real CDP pointer events.
import {interact} from './world.js';
export function replayPreview(world){
 const shot=new URLSearchParams(location.search).get('shot');
 const routes={menu:['hook','crate'],scene:['hook','crate','radio','radio'],puzzle:['hook','door','crate','lamp'],win:['hook','door','crate','lamp','lamp']};
 for(const id of routes[shot]??[])interact(world,id);
}
