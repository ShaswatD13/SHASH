import {ATTRIBUTES,DIFFICULTIES,RANKS} from './config.js';
export const STORAGE_KEY='multiverse-draft:v1';
export const DEFAULT_SETTINGS=Object.freeze({difficulty:'Normal',muted:true,volume:0.45,motion:'system',speed:'normal'});
const defaultState=()=>({version:1,settings:{...DEFAULT_SETTINGS},total:0,wins:0,history:[],best:[]});
const validScore=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=100;
const validEntry=e=>e&&typeof e.id==='string'&&e.id.length<100&&typeof e.date==='string'&&Number.isFinite(Date.parse(e.date))&&typeof e.boss==='string'&&DIFFICULTIES.includes(e.difficulty)&&typeof e.won==='boolean'&&validScore(e.score)&&RANKS.some(r=>r[1]===e.grade)&&e.picks&&ATTRIBUTES.every(a=>typeof e.picks[a]?.character==='string'&&validScore(e.picks[a].value));
function normalizeSettings(s){return {difficulty:DIFFICULTIES.includes(s?.difficulty)?s.difficulty:DEFAULT_SETTINGS.difficulty,muted:typeof s?.muted==='boolean'?s.muted:DEFAULT_SETTINGS.muted,volume:typeof s?.volume==='number'&&Number.isFinite(s.volume)?Math.min(1,Math.max(0,s.volume)):DEFAULT_SETTINGS.volume,motion:['system','reduce'].includes(s?.motion)?s.motion:'system',speed:['normal','fast','slow'].includes(s?.speed)?s.speed:'normal'};}
function restore(raw){
 if(!raw)return defaultState();const obj=JSON.parse(raw);
 if(obj?.version!==1||!Number.isSafeInteger(obj.total)||obj.total<0||!Number.isSafeInteger(obj.wins)||obj.wins<0||obj.wins>obj.total||!Array.isArray(obj.history)||!Array.isArray(obj.best)||obj.history.some(e=>!validEntry(e))||obj.best.some(e=>!validEntry(e)))throw new Error('Invalid save data');
 return{version:1,settings:normalizeSettings(obj.settings),total:obj.total,wins:obj.wins,history:obj.history.slice(0,50),best:obj.best.slice(0,10)};
}
export class ScoreStore{
 constructor(storage){this.storage=storage;this.warning='';this.state=defaultState();try{if(!storage)throw new Error('Unavailable');this.state=restore(storage.getItem(STORAGE_KEY));}catch(e){this.warning=e.message==='Invalid save data'||e instanceof SyntaxError?'Saved data was invalid; this session starts fresh.':'Browser storage is unavailable; progress is kept for this session only.';}}
 persist(){try{if(!this.storage)throw new Error('Unavailable');this.storage.setItem(STORAGE_KEY,JSON.stringify(this.state));this.warning='';return true;}catch{this.warning='Browser storage is unavailable; progress is kept for this session only.';return false;}}
 get settings(){return {...this.state.settings};}
 get stats(){const {total,wins,history,best}=this.state;return{total,wins,losses:total-wins,winRate:total?wins/total:0,history:[...history],best:[...best],highest:best[0]?.score??null};}
 updateSettings(changes){this.state.settings=normalizeSettings({...this.state.settings,...changes});this.persist();return this.settings;}
 record(entry){if(!validEntry(entry))throw new Error('Invalid completed game');if(this.state.history.some(e=>e.id===entry.id)||this.state.best.some(e=>e.id===entry.id))return false;
 const safe=JSON.parse(JSON.stringify(entry));this.state.total++;this.state.wins+=Number(safe.won);this.state.history=[safe,...this.state.history].slice(0,50);this.state.best=[safe,...this.state.best].sort((a,b)=>b.score-a.score||b.date.localeCompare(a.date)).slice(0,10);this.persist();return true;}
 clearScores(){this.state.total=0;this.state.wins=0;this.state.history=[];this.state.best=[];return this.persist();}
}

