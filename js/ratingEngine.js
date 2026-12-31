import {ATTRIBUTES,WEIGHTS,RANKS} from './config.js';
export const SYNERGIES=Object.freeze([
 {name:'Warrior Instinct',attributes:['strength','combat']},
 {name:'Technological Genius',attributes:['intelligence','technology']},
 {name:'Mystic Overlord',attributes:['magic','power']},
 {name:'Lightning Reflexes',attributes:['speed','combat']},
 {name:'Unstoppable Force',attributes:['strength','power']},
 {name:'Arcane Mastermind',attributes:['intelligence','magic']}
].map(rule=>Object.freeze({...rule,attributes:Object.freeze(rule.attributes),threshold:85,bonus:2})));
export function rating(stats){
 if(!ATTRIBUTES.every(a=>Number.isFinite(stats[a])&&stats[a]>=0&&stats[a]<=100))throw new Error('Incomplete stats');
 // Integer weights avoid floating point rank errors for integer stats.
 return ATTRIBUTES.reduce((sum,a,i)=>sum+stats[a]*Math.round(WEIGHTS[i]*100),0)/100;
}
export function rank(score){
 if(!Number.isFinite(score)||score<0||score>100)throw new Error('Invalid score');
 const [,grade,label]=RANKS.find(([min])=>score>=min);return {grade,label};
}
export function synergies(stats){
 const unlocked=SYNERGIES.filter(rule=>rule.attributes.every(a=>stats[a]>=rule.threshold));
 return {unlocked,bonus:Math.min(5,unlocked.reduce((s,r)=>s+r.bonus,0))};
}
export function evaluateBuild(stats){
 const base=rating(stats),{unlocked,bonus}=synergies(stats),score=Math.min(100,base+bonus);
 return {base,bonus,unlocked,score,...rank(score)};
}

