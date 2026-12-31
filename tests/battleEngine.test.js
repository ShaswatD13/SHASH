import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ATTRIBUTES} from '../js/config.js';
import {evaluateBuild,synergies,rank} from '../js/ratingEngine.js';
import {battlePreview,battleOutcome,validateCounters} from '../js/battleEngine.js';
import {Game} from '../js/gameEngine.js';
const data=n=>JSON.parse(readFileSync(new URL('../data/'+n+'.json',import.meta.url)));
const chars=data('characters'),villains=data('villains');
const build=n=>Object.fromEntries(ATTRIBUTES.map(a=>[a,n]));
test('synergy threshold inclusive, cap 5, final cap 100',()=>{
 assert.equal(synergies(build(84)).bonus,0);
 assert.equal(synergies({...build(0),strength:85,combat:85}).bonus,2);
 assert.equal(synergies(build(85)).unlocked.length,6);
 assert.equal(synergies(build(85)).bonus,5);assert.equal(evaluateBuild(build(100)).score,100);
 assert.equal(evaluateBuild(build(90)).score,95);assert.equal(evaluateBuild(build(90)).grade,'SS');
 assert.equal(rank(94.999).grade,'S');
});
test('positive and negative counters and net cap',()=>{
 const v={...villains[0],counters:[{attribute:'strength',operator:'gte',threshold:80,modifier:8,description:'test'},{attribute:'power',operator:'gte',threshold:80,modifier:7,description:'test'},{attribute:'speed',operator:'lte',threshold:30,modifier:-8,description:'test'}]};
 assert.equal(battlePreview(build(90),v,0).modifier,10);assert.equal(battlePreview(build(0),v,0).modifier,-8);
 assert.equal(battlePreview({...build(90),speed:30},v,0).modifier,7);
 assert.throws(()=>validateCounters({...v,counters:[{...v.counters[0],threshold:101}]}));
});
test('same formula for villain, logistic chance and bounds',()=>{
 const stats=build(65),v={...villains[0],stats,counters:[]};
 assert.equal(battlePreview(stats,v,0).probability,.5);
 assert.equal(battlePreview(build(100),v,1000).probability,.95);
 assert.equal(battlePreview(build(0),v,-1000).probability,.05);
 assert.ok(battlePreview(build(75),v,0).probability>.5);
});
test('one random draw, strict boundary',()=>{
 const preview=battlePreview(build(80),villains[1]);let calls=0;
 assert.equal(battleOutcome(preview,()=>{calls++;return preview.probability-.00001}).won,true);
 assert.equal(calls,1);assert.equal(battleOutcome(preview,()=>preview.probability).won,false);
 assert.throws(()=>battleOutcome(preview,()=>1));
});
test('battle can only occur once after completing seven picks; replay resets',()=>{
 const g=new Game(chars,villains,()=>.3);g.start('Easy');assert.equal(g.fight(),null);assert.equal(g.preview(),null);
 for(const a of ATTRIBUTES){g.reveal();g.pick(a)}
 const before=g.preview(),first=g.fight();assert.equal(g.phase,'RESULTS');assert.equal(first.probability,before.probability);
 assert.equal(g.fight(),null);assert.equal(g.battle,first);assert.ok(g.result());
 g.start('Hard');assert.equal(g.battle,null);assert.equal(g.fight(),null);
});
