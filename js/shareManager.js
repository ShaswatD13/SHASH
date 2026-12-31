import {TITLE,ATTRIBUTES} from './config.js';
import {capitalize} from './uiHelpers.js';
export function resultText(result,battle,difficulty){
 return [TITLE+' • '+difficulty,'Rank '+result.grade+' | '+result.score.toFixed(2)+'/100',`${battle.won?'Victory':'Defeat'} vs ${result.villain.name}`,...ATTRIBUTES.map(a=>`${capitalize(a)}: ${result.picks[a].value} (${result.picks[a].character})`),'Unofficial fan game'].join('\n');
}
export async function copyText(text){
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return 'Result copied.';}}catch{}
 return null;
}
export async function shareText(text){
 if(typeof navigator.share==='function'){try{await navigator.share({title:TITLE,text});return 'Shared.';}catch(e){if(e.name==='AbortError')return 'Sharing cancelled.';}}
 return copyText(text);
}
export function downloadCard(result,battle,difficulty){
 const canvas=document.createElement('canvas');canvas.width=960;canvas.height=1100;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image export unavailable');
 const gradient=ctx.createLinearGradient(0,0,960,1100);gradient.addColorStop(0,'#31101a');gradient.addColorStop(.65,'#10111a');gradient.addColorStop(1,'#141b2a');ctx.fillStyle=gradient;ctx.fillRect(0,0,960,1100);
 ctx.strokeStyle='#a45d64';ctx.lineWidth=3;ctx.strokeRect(30,30,900,1040);
 const text=(str,x,y,size,color='#f7f5f6',weight=600)=>{ctx.font=weight+' '+size+'px system-ui, sans-serif';ctx.fillStyle=color;ctx.fillText(str,x,y,850);};
 text(TITLE.toUpperCase(),70,100,34,'#e2bb68',800);text(difficulty.toUpperCase()+' / '+(battle.won?'VICTORY':'DEFEAT'),70,150,24,battle.won?'#72e5a2':'#ff7b85',700);text(result.score.toFixed(2),70,300,118,'#e2bb68',900);text('RANK '+result.grade+' · '+result.label,70,355,37,'#ff6674',800);text('Opponent: '+result.villain.name,70,408,28);text('YOUR SEVEN ATTRIBUTES',70,465,22,'#e2bb68',800);
 ATTRIBUTES.forEach((a,i)=>{const p=result.picks[a],y=520+i*70;text(capitalize(a),70,y,26);text(p.character,290,y,24,'#b7bac7');text(String(p.value),800,y,28,'#e2bb68',800);ctx.fillStyle='#30323e';ctx.fillRect(70,y+13,820,5);ctx.fillStyle='#ef3948';ctx.fillRect(70,y+13,820*p.value/100,5);});
 text('Unofficial fan game • Fan-estimated ratings',70,1060,20,'#a6a9b5');
 const link=document.createElement('a');link.download='multiverse-draft-result.png';link.href=canvas.toDataURL('image/png');link.click();
}

