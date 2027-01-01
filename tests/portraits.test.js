import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {portrait} from '../js/uiHelpers.js';
const data=name=>JSON.parse(readFileSync(new URL('../data/'+name+'.json',import.meta.url),'utf8'));
const records=[...data('characters'),...data('villains')];
test('every character and boss has a unique local vector illustration',()=>{
 const folder=new URL('../assets/portraits/',import.meta.url);
 const files=readdirSync(folder).sort();
 assert.deepEqual(files,records.map(c=>c.id+'.svg').sort());
 const svg=new Set();
 for(const c of records){
  const raw=readFileSync(new URL(c.id+'.svg',folder),'utf8');
  assert.match(raw,/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 240 180"/);
  assert.doesNotMatch(raw,/<(?:script|image|foreignObject)\b|\bhref=/i);
  assert.match(raw,/<path /);
  svg.add(raw.replace(/aria-label="[^"]*"/,''));
 }
 assert.equal(svg.size,155);
});
test('blind and revealed portraits never disclose rarity or stats',()=>{
 for(const c of records){
  const html=portrait(c), blind=portrait({...c,rarity:'unknown',stats:{},themeColor:'#8590a8'});
  assert.equal(html,blind);
  assert.match(html,new RegExp('assets/portraits/'+c.id+'\\.svg'));
  assert.match(html,/alt="[^"]+ illustrated portrait"/);
 }
});
