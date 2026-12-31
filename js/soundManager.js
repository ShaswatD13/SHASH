// Original short interface sound effects, synthesized locally. No music or audio files.
export class SoundManager{
 constructor(getSettings){this.getSettings=getSettings;this.context=null;}
 play(event){
  const {muted,volume}=this.getSettings();if(muted||volume===0)return;
  try{
   const AudioContext=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AudioContext)return;
   this.context??=new AudioContext();const ctx=this.context;if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   const spec={roll:[180,120,.13,'sine'],reveal:[350,540,.15,'sine'],rare:[480,810,.19,'triangle'],pick:[360,280,.10,'triangle'],skip:[230,130,.12,'sine'],win:[320,740,.28,'triangle'],loss:[240,95,.26,'sine']}[event];if(!spec)return;
   const [from,to,duration,type]=spec,now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=type;
   osc.frequency.setValueAtTime(from,now);osc.frequency.exponentialRampToValueAtTime(to,now+duration);
   gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(Math.max(.001,volume*.1),now+.012);gain.gain.exponentialRampToValueAtTime(.001,now+duration);
   osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+duration+.02);
  }catch{/* Audio is optional and never blocks gameplay. */}
 }
}

