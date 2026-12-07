// Every hit region corresponds to a painted, labeled object in the room.
export const HOTSPOTS=[
{id:'radio',name:'Old radio',verb:'Listen',x:240,y:367,w:218,h:125,anchor:[344,466]},
{id:'chart',name:'Tide chart',verb:'Read',x:736,y:113,w:154,h:213,anchor:[812,320]},
{id:'lamp',name:'Brass lamp',verb:'Examine',x:968,y:243,w:160,h:220,anchor:[1044,458]},
{id:'door',name:'Lamp-room door',verb:'Unlock',x:1136,y:120,w:100,h:293,anchor:[1167,423]},
{id:'hook',name:'Coat hook',verb:'Search',x:594,y:131,w:110,h:130,anchor:[643,263]},
{id:'crate',name:'Supply crate',verb:'Search',x:758,y:396,w:165,h:119,anchor:[831,511]},
{id:'keeper',name:'Keeper Orin',verb:'Talk',x:528,y:272,w:205,h:240,anchor:null},
{id:'window',name:'Harbor window',verb:'Look',x:89,y:103,w:476,h:248,anchor:null}
];
export const LINES={
intro:'One boat is still out there. I promised her a light before dawn.',
radio:'Little Wren to shore… following your light, Dad. Not long now, Mira.',
chart:'Low tide at dawn. Mira must take the eastern channel. Our lamp is her only mark.',
lamp:'A dry wick. First open the lamp-room door, then oil, then a spark.',
door:'Locked for the storm. My brass key should still be on the coat hook.',
key:'There you are, old friend. This brass key opens the lamp-room door.',
oil:'A little oil left in the can. Enough to bring one boat home.',
unlock:'The key turns. The lamp room is open; now the wick needs oil.',
fill:'Steady hands, Orin. The wick is soaked. Click the lamp once more to strike a light.',
win:'There. A little sun, made by hand. Come home, Mira.',
window:'Somewhere beyond that breakwater, my daughter is counting the seconds between waves.'
};
