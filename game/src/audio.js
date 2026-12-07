// Original synthesized sound only. Audio starts on the first user gesture.
let context, bus, drone, muted=false;
export function startAudio(){
 if(!context){context=new AudioContext();bus=context.createGain();bus.gain.value=muted?0:0.24;bus.connect(context.destination);drone=context.createOscillator();drone.type='sine';drone.frequency.value=55;const low=context.createGain();low.gain.value=0.09;drone.connect(low).connect(bus);drone.start();}
 if(context.state==='suspended')context.resume();
}
export function sound(kind='click'){
 if(!context)return;
 const notes=kind==='success'?[392,493.88,587.33,783.99]:kind==='pickup'?[440,659.25]:kind==='unlock'?[196,293.66]:[260];
 notes.forEach((hz,i)=>{const o=context.createOscillator(),g=context.createGain(),t=context.currentTime+i*0.13;o.type=kind==='click'?'triangle':'sine';o.frequency.setValueAtTime(hz,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.3,t+0.012);g.gain.exponentialRampToValueAtTime(0.001,t+0.42);o.connect(g).connect(bus);o.start(t);o.stop(t+0.45);});
}
export function toggleMute(){muted=!muted;if(bus)bus.gain.setTargetAtTime(muted?0:0.24,context.currentTime,0.04);return muted;}
export function isMuted(){return muted;}
