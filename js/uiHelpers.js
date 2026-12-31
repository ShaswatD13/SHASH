import {ATTRIBUTES} from './config.js';
export const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const capitalize=s=>s[0].toUpperCase()+s.slice(1);
const initials=name=>name.split(/\s+/).map(n=>n[0]).slice(0,2).join('');
export const portrait=c=>`<div class="portrait rarity-${esc(c.rarity.toLowerCase())}" style="--accent:${/^#[a-fA-F0-9]{6}$/.test(c.themeColor)?c.themeColor:'#aab4c6'}" aria-label="${esc(c.name)} placeholder portrait" role="img"><span class="monogram" aria-hidden="true">${esc(initials(c.name))}</span></div>`;
export const badge=c=>`<span class="badge rarity-${esc(c.rarity.toLowerCase())}" style="--accent:${/^#[a-fA-F0-9]{6}$/.test(c.themeColor)?c.themeColor:'#aab4c6'}">${esc(c.rarity)}</span>`;
export const pageHeader=(eyebrow,title)=>`<div class="stage-head"><div><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1></div><button class="secondary" id="menu">Main menu</button></div>`;
export function radar(stats){
 const cx=160,cy=140,r=91;
 const point=(i,ratio)=>{const angle=i*Math.PI*2/7-Math.PI/2;return [cx+Math.cos(angle)*r*ratio,cy+Math.sin(angle)*r*ratio]};
 const coords=ratio=>ATTRIBUTES.map((_,i)=>point(i,ratio).join(',')).join(' ');
 const values=ATTRIBUTES.map((a,i)=>point(i,stats[a]/100).join(',')).join(' ');
 return `<svg class="radar" viewBox="0 0 320 280" role="img" aria-label="Radar chart: ${ATTRIBUTES.map(a=>a+' '+stats[a]).join(', ')}">${[.25,.5,.75,1].map(ratio=>`<polygon points="${coords(ratio)}" fill="none" stroke="#41444f"/>`).join('')}${ATTRIBUTES.map((a,i)=>{const [x,y]=point(i,1),[lx,ly]=point(i,1.30);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#41444f"/><text x="${lx}" y="${ly}" fill="#c8cad3" text-anchor="middle" dominant-baseline="middle" font-size="11">${capitalize(a)}</text>`}).join('')}<polygon points="${values}" fill="#ef394844" stroke="#ff6070" stroke-width="2"/>${ATTRIBUTES.map((a,i)=>{const [x,y]=point(i,stats[a]/100);return `<circle cx="${x}" cy="${y}" r="3" fill="#e6b956"/>`}).join('')}</svg>`;
}

