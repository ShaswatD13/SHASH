import {readFileSync} from 'node:fs';
import {ATTRIBUTES,WEIGHTS,DIFFICULTIES,DIFFICULTY_OFFSETS,RARITIES} from '../js/config.js';
import {Game} from '../js/gameEngine.js';
import {battlePreview,battleOutcome} from '../js/battleEngine.js';
import {synergies} from '../js/ratingEngine.js';
const read=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url),'utf8'));
const pool=read('characters'),villains=read('villains');
const targets=[.8,.6,.45,.3,.15];
const seeded=seed=>()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
const rngFor=(seed,d)=>seed+DIFFICULTIES.indexOf(d)*10007;
// Weighted average by rarity for a static, transparent opportunity-cost heuristic.
const averages=Object.fromEntries(ATTRIBUTES.map(a=>[a,Object.entries(RARITIES).reduce((s,[r,w])=>{const group=pool.filter(c=>c.rarity===r);return s+(group.length?group.reduce((t,c)=>t+c.stats[a],0)/group.length*w/100:0)},0)]));
const weight=a=>WEIGHTS[ATTRIBUTES.indexOf(a)];
function decide(g,strategy,random){
 const open=ATTRIBUTES.filter(a=>!Object.hasOwn(g.picks,a));
 if(strategy==='random')return open[Math.floor(random()*open.length)];
 // A knowledgeable blind-draft player estimates each ability coarsely from prior character knowledge.
 // This synthetic estimate adds bounded error before rounding, never exposing the game's exact values.
 const estimates=Object.fromEntries(open.map(a=>[a,strategy==='knowledge'?Math.round(Math.max(0,Math.min(100,g.current.stats[a]+(random()-.5)*24))/10)*10:g.current.stats[a]]));
 const score=a=>strategy==='greedy'?estimates[a]*weight(a):(estimates[a]-(strategy==='knowledge'?Math.round(averages[a]/10)*10:averages[a]))*weight(a);
 const best=open.reduce((b,a)=>score(a)>score(b)?a:b);
 // Skip a weak opportunity in either strategy, but always preserve the last roll if useful.
 if(g.skips && (strategy==='greedy'?score(best)<5:score(best)<0))return 'skip';
 return best;
}
function games(d,strategy,n,seed,offset=0){
 const random=seeded(rngFor(seed,d)),g=new Game(pool,villains,random),edges=[],ranks={SS:0,S:0,A:0,B:0,C:0,D:0,E:0};let wins=0,expected=0,score=0,skips=0;
 for(let i=0;i<n;i++){
  g.start(d);
  while(g.phase!=='COMPLETE'){g.reveal();const choice=decide(g,strategy,random);if(choice==='skip'){g.skip();skips++;}else g.pick(choice);}
  const result=g.result(),preview=battlePreview(result.stats,g.villain,offset);
  edges.push(preview.edge-offset);ranks[result.grade]++;wins+=Number(battleOutcome(preview,random).won);expected+=preview.probability;score+=result.score;
 }
 return {edges,wins:wins/n,expected:expected/n,meanScore:score/n,ranks,skipRate:skips/n};
}
const chance=edge=>Math.max(.05,Math.min(.95,1/(1+Math.exp(-edge/8))));
function fit(edges,target){let lo=-150,hi=150;for(let i=0;i<50;i++){let m=(lo+hi)/2;let mean=edges.reduce((s,e)=>s+chance(e+m),0)/edges.length;if(mean<target)lo=m;else hi=m;}return Math.round((lo+hi)*50)/100;}
function exactMaximum(){
 // DP over picked attribute mask and mask of attributes at >=85. Unique person groups.
 const groups=new Map();for(const c of pool){if(!groups.has(c.characterId))groups.set(c.characterId,[]);groups.get(c.characterId).push(c);}
 let dp=new Map([[0,{points:0,picks:[]}]]);
 for(const group of groups.values()){
  const next=new Map(dp);
  for(const [key,state] of dp){
   const mask=key>>7,high=key&127;
   for(const c of group)for(let i=0;i<7;i++){
    const bit=1<<i;if(mask&bit)continue;
    const attribute=ATTRIBUTES[i],value=c.stats[attribute],newHigh=high|(value>=85?bit:0),newKey=((mask|bit)<<7)|newHigh;
    const points=state.points+value*Math.round(WEIGHTS[i]*100);
    if(!next.has(newKey)||next.get(newKey).points<points)next.set(newKey,{points,picks:[...state.picks,{attribute,character:c.name,value}]});
   }
  }
  dp=next;
 }
 let best={score:0};
 for(const [key,state] of dp)if(key>>7===127){const stats=Object.fromEntries(state.picks.map(p=>[p.attribute,p.value]));const score=Math.min(100,state.points/100+synergies(stats).bonus);if(score>best.score)best={score,picks:state.picks};}
 return best;
}
const n=10000;
if(process.argv.includes('--calibrate')){
 const offsets=Object.fromEntries(DIFFICULTIES.map((d,i)=>[d,fit(games(d,'knowledge',n,20270101).edges,targets[i])]));
 console.log(JSON.stringify(offsets));process.exit(0);
}
const report={rosterSize:pool.length,gamesPerDifficultyPerStrategy:n,calibration:'Knowledge-estimate strategy (rounded ratings with bounded noise); seed 20270101. Independent evaluation seed 20270301.',offsets:DIFFICULTY_OFFSETS,targets:Object.fromEntries(DIFFICULTIES.map((d,i)=>[d,targets[i]])),strategies:{},exactMaximum:exactMaximum()};
for(const strategy of ['knowledge','strategic','greedy','random'])report.strategies[strategy]=Object.fromEntries(DIFFICULTIES.map(d=>{const {edges,...result}=games(d,strategy,n,20270301,DIFFICULTY_OFFSETS[d]);return[d,result]}));
console.log(JSON.stringify(report,null,2));

