// Visual timing is separate from game logic and random outcomes.
export const MOTION_TIMINGS=Object.freeze({
 fast:{roll:440,battle:320,reel:70},
 normal:{roll:900,battle:760,reel:100},
 slow:{roll:1350,battle:1100,reel:130}
});
export function motionTimings(speed,reduced=false){
 if(reduced)return {roll:0,battle:0,reel:0};
 return {...(MOTION_TIMINGS[speed]??MOTION_TIMINGS.normal)};
}
export function reelFrame(characters,seen,step){
 const pool=characters.filter(c=>!seen.has(c.characterId));if(!pool.length)return ['—','Scanning…','—'];
 const offset=((step%pool.length)+pool.length)%pool.length;
 return [-1,0,1].map(delta=>pool[(offset+delta+pool.length)%pool.length].name);
}
