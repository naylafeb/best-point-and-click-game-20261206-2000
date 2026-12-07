export const WIDTH=1280, HEIGHT=720;
export const COLORS={ink:'#0c1921',paper:'#efe0bc',gold:'#dfb668',muted:'#92aaa8',teal:'#69b5b6'};
export const INVENTORY_Y=636;
export const SHOT=new URLSearchParams(location.search).get('shot');
export function seededRandom(seed=7){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
