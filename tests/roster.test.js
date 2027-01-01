import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {ATTRIBUTES,RARITIES,DIFFICULTIES,DIFFICULTY_OFFSETS} from '../js/config.js';import {evaluateBuild} from '../js/ratingEngine.js';
const json=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const characters=json('data/characters.json'),villains=json('data/villains.json'),report=json('docs/balance-report.json');
test('complete roster: unique identities, title references, ranges and no boss reuse',()=>{
 assert.equal(characters.length,150);assert.equal(villains.length,5);const all=[...characters,...villains];assert.equal(new Set(all.map(c=>c.characterId)).size,155);assert.equal(new Set(all.map(c=>c.name.toLowerCase())).size,155);
 for(const c of all){assert.ok(c.evidence.title);assert.match(c.evidence.notes,/unverified/i);assert.equal(Object.keys(c.stats).length,7);assert.ok(ATTRIBUTES.every(a=>Number.isInteger(c.stats[a])&&c.stats[a]>=0&&c.stats[a]<=100));assert.ok(c.abilities.length>=2);}
});
test('rarity tiers all represented and mean final scores increase',()=>{
 let previous=-1;for(const tier of Object.keys(RARITIES)){const group=characters.filter(c=>c.rarity===tier);assert.ok(group.length>0);const mean=group.reduce((s,c)=>s+evaluateBuild(c.stats).score,0)/group.length;assert.ok(mean>previous,tier);previous=mean;}
});
test('published balance report matches config and contains all strategies',()=>{
 assert.equal(report.rosterSize,150);assert.equal(report.gamesPerDifficultyPerStrategy,10000);assert.deepEqual(report.offsets,DIFFICULTY_OFFSETS);
 for(const d of DIFFICULTIES){const v=report.strategies.knowledge[d];assert.ok(Math.abs(v.expected-report.targets[d])<.02);assert.equal(Object.values(v.ranks).reduce((s,x)=>s+x,0),10000);}
 const stats=Object.fromEntries(report.exactMaximum.picks.map(p=>[p.attribute,p.value]));assert.equal(new Set(report.exactMaximum.picks.map(p=>p.character)).size,7);assert.equal(evaluateBuild(stats).score,report.exactMaximum.score);assert.ok(report.exactMaximum.score>=95);
});
