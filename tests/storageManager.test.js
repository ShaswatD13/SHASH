import test from 'node:test';
import assert from 'node:assert/strict';
import {ScoreStore,STORAGE_KEY,DEFAULT_SETTINGS} from '../js/storageManager.js';
import {ATTRIBUTES} from '../js/config.js';
import {resultText} from '../js/shareManager.js';
const memory=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
const entry=(id='a',score=73,won=true)=>({id,date:'2027-01-01T00:00:00Z',score,grade:'B',boss:'Hela',difficulty:'Extreme',won,picks:Object.fromEntries(ATTRIBUTES.map(a=>[a,{character:'Hero',value:73}]))});
test('score persistence, ties, wins, losses, best build and no repeat',()=>{
 const storage=memory(),s=new ScoreStore(storage);
 assert.equal(s.record(entry()),true);assert.equal(s.record(entry()),false);s.record(entry('b',92,false));
 const reloaded=new ScoreStore(storage);
 assert.equal(reloaded.stats.total,2);assert.equal(reloaded.stats.wins,1);assert.equal(reloaded.stats.losses,1);assert.equal(reloaded.stats.winRate,.5);assert.equal(reloaded.stats.highest,92);assert.equal(reloaded.stats.history[0].id,'b');
});
test('bounded history and best list preserve aggregate statistics',()=>{
 const s=new ScoreStore(memory());for(let i=0;i<70;i++)s.record(entry('id'+i,i,i%2===0));assert.equal(s.stats.total,70);assert.equal(s.stats.wins,35);assert.equal(s.stats.history.length,50);assert.equal(s.stats.best.length,10);assert.equal(s.stats.highest,69);
});
test('settings persist, sanitize invalid input, clear only scores',()=>{
 const storage=memory(),s=new ScoreStore(storage);s.updateSettings({difficulty:'Hard',muted:false,volume:2,motion:'reduce',speed:'fast'});s.record(entry());s.clearScores();const next=new ScoreStore(storage);assert.deepEqual(next.settings,{difficulty:'Hard',muted:false,volume:1,motion:'reduce',speed:'fast'});assert.equal(next.stats.total,0);next.updateSettings({difficulty:'bad',speed:'bad',volume:NaN});assert.equal(next.settings.difficulty,DEFAULT_SETTINGS.difficulty);assert.equal(next.settings.speed,'normal');assert.equal(next.settings.volume,DEFAULT_SETTINGS.volume);
});
test('blocked storage and corrupted data recover without blocking play',()=>{
 const blocked={getItem(){throw new Error('Blocked')},setItem(){throw new Error('Blocked')}};const s=new ScoreStore(blocked);assert.ok(s.warning);s.record(entry());assert.equal(s.stats.total,1);assert.ok(s.warning);const storage=memory();storage.setItem(STORAGE_KEY,'{broken');const bad=new ScoreStore(storage);assert.equal(bad.stats.total,0);assert.ok(bad.warning);bad.record(entry());assert.equal(new ScoreStore(storage).stats.total,1);
});
test('invalid game rejected and share text includes each stat and foe',()=>{
 const s=new ScoreStore(memory());assert.throws(()=>s.record({}));const e=entry();const text=resultText({...e,villain:{name:e.boss}},{won:true},e.difficulty);assert.match(text,/Victory vs Hela/);for(const a of ATTRIBUTES)assert.ok(text.toLowerCase().includes(a+': 73'));
});
