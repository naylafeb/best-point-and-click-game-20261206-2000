import {seededRandom} from './config.js';
import {path,line,oval,rect,gradient,glow,text,rounded,keyIcon,oilIcon,lampIcon} from './paint.js';
// The room is an original procedural painting: layered washes, broken brushwork,
// scumbled stone, glass reflections and perspective timber. No image assets.
export function windowShape(c){c.beginPath();c.moveTo(92,365);c.lineTo(92,180);c.bezierCurveTo(92,67,553,67,553,180);c.lineTo(553,365);c.closePath();}
export function paintHarbor(c,dawn=false){
 c.save();windowShape(c);c.clip();
 rect(c,80,90,490,280,gradient(c,0,90,0,270,dawn?['#729995','#ddba83','#436d73']:['#132d46','#355567','#59818a']));
 glow(c,392,155,100,dawn?'#ffda9477':'#b8d2c938');oval(c,392,146,21,21,dawn?'#ffe6a6':'#d2ddd0');oval(c,383,138,21,20,dawn?'#c5b187':'#355467');
 const rng=seededRandom(37);
 for(let i=0;i<46;i++){const x=75+rng()*530,y=105+rng()*113;line(c,[[x,y],[x+30+rng()*90,y-3]],dawn?'#b7b5a439':'#1e3c5199',5+rng()*13);}
 path(c,[[80,258],[104,248],[129,250],[156,234],[188,241],[203,224],[220,237],[244,231],[263,246],[302,237],[334,251],[386,238],[429,245],[480,222],[564,241],[564,285],[80,285]],'#223f4b');
 for(let i=0;i<18;i++){const x=90+i*27,y=246-rng()*25,h=16+rng()*22;path(c,[[x,y],[x+9,y-9],[x+21,y],[x+21,y+h],[x,y+h]],'#1b3540');if(i%3!==0)rect(c,x+8,y+5,3,6,'#efbd708c');}
 line(c,[[82,282],[552,282]],'#73938c',3);
 rect(c,80,283,490,90,gradient(c,0,284,0,92,dawn?['#68908b','#304f5b']:['#315c70','#173746']));
 for(let i=0;i<155;i++){const x=80+rng()*490,y=286+rng()*90;line(c,[[x,y],[x+8+rng()*36,y-1]],i%6===0?'#b2c3a46b':'#7dada82f',0.6+rng()*2);}
 path(c,[[85,329],[230,303],[250,308],[106,352]],'#102d37');line(c,[[110,328],[229,307]],'#6b8580',3);
 for(let i=0;i<7;i++)line(c,[[110+i*18,325-i*3],[110+i*18,308-i*3]],'#193842',3);
 // Little Wren, the boat that motivates every action.
 path(c,[[420,312],[472,312],[462,323],[435,324]],'#132d38');line(c,[[446,314],[446,269]],'#c0b99b',2);path(c,[[449,275],[449,308],[468,308]],'#b8c1aa');line(c,[[421,327],[480,327]],'#a5baa373',2);oval(c,439,309,2,2,'#ffd483');
 c.restore();
 // Deep carved stone frame and transom.
 c.save();windowShape(c);c.strokeStyle='#111d24';c.lineWidth=22;c.stroke();c.strokeStyle='#72887d';c.lineWidth=2;c.stroke();c.restore();
 line(c,[[322,112],[322,365]],'#172d37',10);line(c,[[93,244],[552,244]],'#1b3037',9);line(c,[[318,115],[318,360]],'#7f938044',2);
 path(c,[[71,367],[567,367],[585,386],[59,386]],gradient(c,0,365,0,22,['#62786d','#1e3035']),'#11222a',2);
}
export function paintRoom(){
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;const c=canvas.getContext('2d');
 rect(c,0,75,1280,460,gradient(c,0,75,1280,420,['#1c333c','#314449','#17252a']));
 glow(c,685,282,470,'#c4aa5e24');glow(c,266,330,330,'#5795a82c');
 // Individual masonry blocks are staggered and brushed, not flat tiling.
 const rng=seededRandom(91);
 for(let row=0;row<7;row++)for(let col=0;col<13;col++){
  const x=col*109-(row%2)*54,y=77+row*51;
  path(c,[[x+3,y+2],[x+106,y],[x+107,y+47],[x+1,y+49]],`rgba(${52+rng()*20},${66+rng()*17},${65+rng()*17},.35)`);
  line(c,[[x+6,y+47],[x+105,y+47],[x+105,y+4]],'#06151c39',2);
 }
 // Timber ceiling ribs and a sliver of rafters.
 path(c,[[0,75],[1280,75],[1280,90],[670,106],[0,96]],'#121e24');
 path(c,[[0,75],[50,75],[204,535],[165,535]],'#1b292b');line(c,[[39,90],[180,525]],'#6b6b4c55',3);
 path(c,[[903,75],[926,75],[945,400],[926,400]],'#172329');line(c,[[920,90],[934,388]],'#7b77543d',2);
 // Floor perspective, worn timber and quiet reflected light.
 path(c,[[0,441],[1280,441],[1280,535],[0,535]],gradient(c,0,440,0,100,['#35403d','#172729']));
 for(let i=0;i<16;i++){const x=i*105-180;line(c,[[585+(x-585)*0.7,441],[x,535]],'#0b1b22',2);}
 for(let i=0;i<9;i++){let y=444+i*i*1.33;line(c,[[0,y],[1280,y]],'#6d75623e',1);}
 oval(c,667,494,116,17,'#07172080');
 // Wall bracing and copper pipe.
 line(c,[[718,83],[718,345],[746,372]],'#11262a',10);line(c,[[716,84],[716,343],[743,370]],'#887953',3);
 paintHarbor(c);
 // Mantel shelves, postcards and tin cups beneath the window.
 rect(c,81,410,432,19,'#17282c');rect(c,74,401,446,12,gradient(c,0,400,0,16,['#999477','#4e5a50']));
 path(c,[[96,420],[115,420],[108,501],[94,502]],'#1a2a2a');path(c,[[477,420],[494,420],[506,506],[490,506]],'#14272b');
 rect(c,102,371,59,28,'#253a3d');line(c,[[102,374],[163,374]],'#82908a',2);oval(c,118,373,9,3,'#596f69');rect(c,109,352,19,23,'#5d7169');line(c,[[129,356],[138,358],[137,370],[129,372]],'#829486',2);
 // Radio: worn walnut cabinet, grille, glowing dial and two large knobs.
 rounded(c,240,357,215,83,10,'#14242a');rounded(c,246,354,203,78,9,gradient(c,246,354,200,75,['#94724f','#5b4e37','#302f29']),'#b29a6b');
 rounded(c,258,365,98,53,6,'#273639','#8b805c');
 for(let i=0;i<11;i++)line(c,[[263,370+i*4],[350,370+i*4]],'#a4946859',1);
 rounded(c,367,365,66,23,3,'#c1ad6b','#e0c98e');for(let i=0;i<9;i++)line(c,[[372+i*7,370],[372+i*7,378+(i%2)*3]],'#56533e',1);line(c,[[405,367],[405,386]],'#a55135',2);
 oval(c,380,408,10,10,'#18292c');oval(c,420,408,10,10,'#18292c');oval(c,378,405,6,6,'#b5a47b');oval(c,418,405,6,6,'#b5a47b');
 line(c,[[442,357],[459,296]],'#8a998a',2);oval(c,459,296,2,2,'#bcba95');text(c,'COASTAL · 08',308,427,8,'#d7c496','sans-serif','center');
 // Coat hook and hanging length of rope; key changes independently.
 rounded(c,605,138,77,18,3,'#6f674a','#a99a6d');for(const x of [617,670])oval(c,x,146,2,2,'#282e28');
 line(c,[[641,148],[641,165],[650,172],[657,167],[657,159]],'#cfb373',5);
 for(let i=0;i<5;i++){c.beginPath();c.ellipse(618+i*4,207,18,34,0.15,0,Math.PI*2);c.strokeStyle=i%2?'#81774d':'#b1a06b';c.lineWidth=3;c.stroke();}
 line(c,[[611,237],[603,267]],'#a3925b',4);
 // Hand-drawn tide chart on curling parchment.
 path(c,[[748,121],[882,118],[887,295],[747,299],[736,288],[742,281]],'#0a1e2580');
 path(c,[[740,115],[879,119],[881,290],[747,296],[739,286]],gradient(c,740,115,140,180,['#c5ba8d','#a89c73','#ded0a2']),'#685e43');
 text(c,'EASTERN CHANNEL',810,140,11,'#374a43','serif','center');text(c,'TIDES / DECEMBER',811,154,8,'#65705c','sans-serif','center');
 c.save();c.beginPath();c.rect(750,166,119,105);c.clip();
 path(c,[[752,165],[783,176],[772,193],[800,207],[790,234],[814,251],[804,275],[749,275]],'#748d7b');
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(766+i*15,164);c.bezierCurveTo(839+i*6,206,759+i*20,226,823+i*10,274);c.strokeStyle=i===2?'#9a5d3d':'#6f8d7a66';c.lineWidth=i===2?2:1;c.stroke();}
 c.restore();text(c,'LOW WATER  05:12',812,284,8,'#4b584b','sans-serif','center');oval(c,749,124,3,3,'#443e2a');oval(c,871,126,3,3,'#443e2a');
 // The lamp room is visible behind its tall, glazed storm door.
 path(c,[[952,112],[1216,112],[1216,449],[952,449]],'#0b1b22','#65746a',4);
 rect(c,964,124,238,312,gradient(c,964,124,238,312,['#243b40','#101f27','#3b4439']));
 path(c,[[970,432],[1050,352],[1200,352],[1200,436]],'#414b40');for(let i=0;i<8;i++)line(c,[[980+i*13,429-i*10],[1200,429-i*10]],'#6b736047',1);
 // Lantern pedestal and the brass chain disappearing into the rafters.
 line(c,[[1050,122],[1050,208]],'#a99664',2);for(let i=0;i<12;i++)oval(c,1050,126+i*7,3,5,'#9c8d5e');
 path(c,[[985,391],[1123,391],[1140,408],[971,408]],gradient(c,0,391,0,17,['#a18a58','#5d583d']));
 path(c,[[996,408],[1112,408],[1102,440],[1007,440]],'#2c3d38');rect(c,1010,412,86,3,'#8e8458');
 // Crate with stencilled lettering and chamfered corners.
 path(c,[[766,415],[883,405],[911,425],[910,495],[777,502],[761,483]],'#2a2c25','#0d2024',2);
 path(c,[[768,416],[881,408],[900,426],[781,437]],'#898162');path(c,[[781,437],[900,426],[900,491],[781,500]],gradient(c,780,435,130,75,['#6b6c4e','#3e4939']));
 for(let i=0;i<5;i++)line(c,[[784,448+i*10],[897,437+i*10]],'#25372e',1.5);
 path(c,[[790,431],[802,430],[805,497],[794,498]],'#9c9164');path(c,[[875,425],[887,425],[886,491],[875,492]],'#8e865d');
 text(c,'LAMP OIL',841,472,12,'#c8bd8d','monospace','center');text(c,'KEEP DRY',842,487,8,'#a4a47d','monospace','center');
 // Scumbled brush marks unify the flat geometry into a painted surface.
 c.save();c.globalCompositeOperation='soft-light';
 for(let i=0;i<11500;i++){const x=rng()*1280,y=77+rng()*458;line(c,[[x,y],[x+1+rng()*8,y-rng()*2]],rng()>.5?'#e1d2a719':'#040e1426',0.4+rng()*1.8);}
 c.restore();
 // Foreground rope, pebbles and weather-worn threshold.
 for(let i=0;i<4;i++){c.beginPath();c.ellipse(1190+i*3,501,55-i*6,12-i,0,0,Math.PI*2);c.strokeStyle=i%2?'#9b8d60':'#5b624a';c.lineWidth=3;c.stroke();}
 line(c,[[1161,502],[1129,520],[1073,518]],'#938761',4);
 const vignette=c.createRadialGradient(640,300,180,640,300,700);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'#0610189c');rect(c,0,75,1280,460,vignette);
 return canvas;
}
export function paintRain(c,t){
 c.save();windowShape(c);c.clip();const rng=seededRandom(11);
 for(let i=0;i<90;i++){const x=90+rng()*470,y=108+(rng()*260+t*(18+rng()*26))%260;line(c,[[x,y],[x-3,y+10+rng()*13]],'#b6d4d331',0.7);if(i%5===0)oval(c,x,y,1.2,2.2,'#d9e4d943');}
 path(c,[[110,175],[183,124],[230,124],[112,240]],'#cde9df08');path(c,[[333,254],[456,254],[336,343]],'#d6efe908');c.restore();
}
export function paintKeeper(c,x,t){
 c.save();c.translate(x-633,Math.sin(t*1.8)*0.7);
 oval(c,633,500,69,11,'#06131c80');
 // Boots beneath a flaring heavy oilskin coat.
 path(c,[[602,457],[627,456],[625,495],[612,503],[589,502],[589,495],[600,489]],'#101f27','#53605a');
 path(c,[[640,458],[664,454],[670,493],[685,498],[686,504],[651,505],[645,491]],'#102128','#56635b');
 path(c,[[594,328],[615,312],[650,312],[671,332],[689,453],[675,473],[592,472],[577,454]],gradient(c,577,318,110,150,['#d0ae54','#c49a3b','#7f6c31']),'#382f25',2);
 path(c,[[612,324],[623,343],[617,464],[590,468],[584,453],[600,351]],'#d7b556');
 path(c,[[648,325],[636,346],[645,467],[676,463],[665,348]],'#a18436');
 line(c,[[630,352],[632,458]],'#63582b',2);for(let i=0;i<5;i++)oval(c,636,368+i*18,2,2,'#e2c77b');
 path(c,[[596,331],[578,341],[563,403],[571,421],[584,418],[602,365]],gradient(c,563,334,40,80,['#b89540','#dfb85c','#75672e']),'#4e482a');
 path(c,[[670,333],[683,350],[702,392],[696,416],[683,418],[667,368]],'#ab8b35','#4e482a');
 // Mittens and a hint of the match safe in the right hand.
 oval(c,575,420,9,13,'#b7a37b');line(c,[[569,417],[578,420]],'#6c6952',2);oval(c,690,418,9,12,'#c1aa81');rect(c,688,416,10,10,'#755541');line(c,[[688,416],[696,416]],'#d5b982',2);
 path(c,[[595,408],[620,410],[618,437],[595,434]],'#a58b3c');line(c,[[597,409],[618,412]],'#ead07c',2);
 path(c,[[649,408],[671,404],[674,431],[651,435]],'#8c7833');line(c,[[650,408],[671,405]],'#cdb35e',2);
 // Bent neck, wind-creased face, nose and silver beard.
 path(c,[[619,301],[643,298],[650,323],[635,336],[616,321]],'#b49c72');
 oval(c,631,286,25,33,gradient(c,607,266,50,50,['#d6c298','#ac9977','#6b7162']));
 path(c,[[649,277],[661,292],[655,298],[647,295]],'#caba92');
 oval(c,608,290,6,9,'#c5b38b');line(c,[[605,286],[611,291]],'#887e62',1);
 path(c,[[608,292],[618,307],[639,305],[652,295],[649,321],[636,335],[619,326],[609,310]],'#c2c7b0');
 path(c,[[617,311],[630,320],[645,308],[637,330],[627,326]],'#e2ddc1');
 line(c,[[636,284],[643,283]],'#293d3d',2);oval(c,642,286,1.5,1.5,'#162a30');line(c,[[618,280],[625,280]],'#53625b',2);
 line(c,[[637,298],[647,297]],'#756d55',1.4);line(c,[[637,300],[643,301]],'#e8d5ac',1);
 // Broad sou'wester hat: unmistakable silhouette.
 path(c,[[599,273],[602,252],[618,242],[640,243],[653,253],[655,273],[667,279],[651,287],[636,274],[612,274],[599,285],[588,282]],gradient(c,593,247,70,40,['#e0b953','#a88b36','#736b31']),'#423f2b',1.5);
 line(c,[[605,267],[648,264]],'#efd087',2);path(c,[[612,247],[623,246],[614,265],[604,268]],'#f2ca6d55');
 // Broken, directional brush highlights on the oilskin.
 for(let i=0;i<14;i++){const y=350+i*7;line(c,[[588+(i%3)*2,y],[596+(i%4)*2,y-3]],'#f1d58640',1.5);}
 c.restore();
}
export function paintDoorAndLamp(c,s,t){
 if(s.won){
  c.save();c.globalCompositeOperation='screen';path(c,[[1050,287],[560,112],[80,119],[80,349],[1050,322]],'#f6c46613');glow(c,1050,300,270,'#ffbb5060');glow(c,702,333,175,'#eac15b17');c.restore();
 }
 lampIcon(c,1051,323,s.won,1.8);
 if(!s.unlocked){
  path(c,[[961,120],[1204,120],[1204,435],[961,435]],'#3d656216','#7c8e78',5);
  line(c,[[966,214],[1199,214]],'#63715e',5);line(c,[[1132,124],[1132,431]],'#596c5c',6);
  path(c,[[974,139],[1001,139],[975,198]],'#c4dfd711');path(c,[[1142,229],[1191,229],[1142,360]],'#d0e2cb0b');
  rounded(c,1154,291,22,39,5,'#8c794a','#c4ab68');oval(c,1165,304,4,4,'#202d2b');rect(c,1163,305,4,10,'#202d2b');line(c,[[1166,325],[1186,325]],'#d3b774',4);
 }else{
  path(c,[[1204,120],[1243,103],[1243,443],[1204,435]],'#31463e','#9c986d',3);line(c,[[1222,277],[1222,300]],'#d4b771',3);
 }
 if(s.filled&&!s.won){glow(c,1050,340,45,'#e6b36122');oval(c,1051,352,12,4,'#d7ac60');}
}
