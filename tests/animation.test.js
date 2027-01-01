import test from 'node:test';
import assert from 'node:assert/strict';
import {motionTimings,reelFrame} from '../js/animation.js';
test('motion timing respects reduce and speed preference',()=>{
 assert.deepEqual(motionTimings('slow',true),{roll:0,battle:0,reel:0});
 assert.ok(motionTimings('fast').roll<motionTimings('normal').roll);
 assert.ok(motionTimings('normal').battle<motionTimings('slow').battle);
 assert.deepEqual(motionTimings('invalid'),motionTimings('normal'));
});
test('visual reel previews exclude seen identities, no stats, no mutations',()=>{
 const pool=[{name:'One',characterId:'1',stats:{power:99}},{name:'Two',characterId:'2'},{name:'Three',characterId:'3'}];const seen=new Set(['2']);const frame=reelFrame(pool,seen,0);assert.deepEqual(frame,['Three','One','Three']);assert.ok(!frame.includes('Two'));assert.equal(pool.length,3);assert.equal(seen.size,1);assert.deepEqual(reelFrame(pool,new Set(['1','2','3']),0),['—','Scanning…','—']);
});
