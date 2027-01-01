import {ATTRIBUTES, RARITIES, DIFFICULTIES, MAX_ROUNDS, MAX_SKIPS} from './config.js';
import {evaluateBuild} from './ratingEngine.js';
import {battlePreview,battleOutcome,validateCounters} from './battleEngine.js';
export {rating,rank} from './ratingEngine.js';
export function validateData(characters, villains) {
  if (!Array.isArray(characters) || !Array.isArray(villains)) throw new Error('Invalid dataset');
  const ids = new Set();
  for (const row of [...characters,...villains]) {
    if (!row.id || ids.has(row.id) || !row.characterId || !row.name || !row.version || !row.universe || !row.category || !row.description || !row.themeColor || !Object.hasOwn(RARITIES,row.rarity) || !row.evidence || !Array.isArray(row.abilities) || !ATTRIBUTES.every(a => Number.isInteger(row.stats?.[a]) && row.stats[a] >= 0 && row.stats[a] <= 100)) throw new Error('Invalid or duplicate character record: '+(row.id||'unknown'));
    ids.add(row.id);
  }
  for(const v of villains) validateCounters(v);
  for (const difficulty of DIFFICULTIES) {
    const group = villains.filter(v=>v.difficulty===difficulty);
    if (!group.length) throw new Error('No villain for '+difficulty);
    if (group.some(v=>new Set(characters.filter(c=>c.characterId!==v.characterId).map(c=>c.characterId)).size<MAX_ROUNDS+MAX_SKIPS)) throw new Error('Not enough unique characters');
  }
}
function choose(list,random) { if(!list.length)throw new Error('Character pool exhausted');return list[Math.min(list.length-1,Math.floor(random()*list.length))]; }
export function weightedRoll(characters,excluded=new Set(),random=Math.random) {
  const eligible=characters.filter(c=>!excluded.has(c.characterId));
  const available=Object.entries(RARITIES).map(([name,weight])=>({weight,pool:eligible.filter(c=>c.rarity===name)})).filter(t=>t.pool.length);
  if(!available.length)throw new Error('Character pool exhausted');
  let target=random()*available.reduce((s,t)=>s+t.weight,0);
  for(const tier of available){target-=tier.weight;if(target<0)return choose(tier.pool,random);}
  return choose(available.at(-1).pool,random);
}
export class Game {
  constructor(characters,villains,random=Math.random){validateData(characters,villains);this.characters=characters;this.villains=villains;this.random=random;this.phase='MENU';}
  start(difficulty){if(!DIFFICULTIES.includes(difficulty))throw new Error('Choose a difficulty');this.difficulty=difficulty;this.villain=choose(this.villains.filter(v=>v.difficulty===difficulty),this.random);this.picks={};this.rollHistory=[];this.skips=MAX_SKIPS;this.rolls=0;this.seen=new Set([this.villain.characterId]);this.current=null;this.battle=null;this.phase='READY';}
  reveal(){if(this.phase!=='READY')return false;const next=weightedRoll(this.characters,this.seen,this.random);this.current=next;this.rollHistory.push({character:next,choice:null});this.seen.add(next.characterId);this.rolls++;this.phase='REVEALED';return true;}
  pick(attribute){if(this.phase!=='REVEALED'||!ATTRIBUTES.includes(attribute)||Object.hasOwn(this.picks,attribute))return false;this.rollHistory.at(-1).choice=attribute;this.picks[attribute]={character:this.current.name,version:this.current.version,characterId:this.current.characterId,value:this.current.stats[attribute]};this.current=null;this.phase=Object.keys(this.picks).length===MAX_ROUNDS?'COMPLETE':'READY';return true;}
  skip(){if(this.phase!=='REVEALED'||this.skips!==1)return false;this.skips=0;this.rollHistory.at(-1).choice='skip';this.current=null;this.phase='READY';return true;}
  get round(){return Math.min(MAX_ROUNDS,Object.keys(this.picks??{}).length+1);}
  result(){if(!['COMPLETE','RESULTS'].includes(this.phase))return null;const stats=Object.fromEntries(ATTRIBUTES.map(a=>[a,this.picks[a].value]));return{stats,...evaluateBuild(stats),picks:{...this.picks},villain:this.villain};}
  preview(){const result=this.result();return result?battlePreview(result.stats,this.villain):null;}
  fight(){if(this.phase!=='COMPLETE')return null;this.battle=battleOutcome(this.preview(),this.random);this.phase='RESULTS';return this.battle;}
}

