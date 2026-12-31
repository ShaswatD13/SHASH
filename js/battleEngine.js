import {ATTRIBUTES,DIFFICULTIES,DIFFICULTY_OFFSETS} from './config.js';
import {evaluateBuild} from './ratingEngine.js';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function validateCounters(villain){
 if(!DIFFICULTIES.includes(villain.difficulty)||!Array.isArray(villain.counters))throw new Error('Invalid villain difficulty or counters: '+villain.name);
 for(const c of villain.counters){
  if(!ATTRIBUTES.includes(c.attribute)||!['gte','lte'].includes(c.operator)||!Number.isInteger(c.threshold)||c.threshold<0||c.threshold>100||!Number.isFinite(c.modifier)||Math.abs(c.modifier)>10||typeof c.description!=='string'||!c.description.trim())throw new Error('Invalid counter: '+villain.name);
 }
}
export function battlePreview(stats,villain,offset=DIFFICULTY_OFFSETS[villain.difficulty]){
 validateCounters(villain);if(!Number.isFinite(offset))throw new Error('Invalid difficulty offset');
 const player=evaluateBuild(stats),opponent=evaluateBuild(villain.stats);
 const applied=villain.counters.filter(c=>c.operator==='gte'?stats[c.attribute]>=c.threshold:stats[c.attribute]<=c.threshold);
 const modifier=clamp(applied.reduce((s,c)=>s+c.modifier,0),-10,10);
 const edge=player.score-opponent.score+modifier+offset;
 const probability=clamp(1/(1+Math.exp(-edge/8)),.05,.95);
 const gaps=ATTRIBUTES.map(attribute=>({attribute,player:stats[attribute],villain:villain.stats[attribute],difference:stats[attribute]-villain.stats[attribute]})).sort((a,b)=>Math.abs(b.difference)-Math.abs(a.difference));
 return {player,opponent,applied,modifier,offset,edge,probability,gaps};
}
export function battleOutcome(preview,random=Math.random){
 const draw=random();
 if(!Number.isFinite(draw)||draw<0||draw>=1)throw new Error('Invalid random draw');
 if(!Number.isFinite(preview.probability)||preview.probability<.05||preview.probability>.95)throw new Error('Invalid battle probability');
 return {...preview,draw,won:draw<preview.probability};
}

