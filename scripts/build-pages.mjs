import {mkdirSync,cpSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url)),out=join(root,'_site');
// Static deployment includes only root HTML and the public CSS, JS, data and illustration assets.
// No environment variables, history, test artifacts or repository internals.
mkdirSync(out,{recursive:true});
for(const item of ['index.html','css','js','data','assets']){
 const source=join(root,item);if(!existsSync(source))throw new Error('Missing required resource: '+item);
 cpSync(source,join(out,item),{recursive:true});
}
writeFileSync(join(out,'.nojekyll'),'');
console.log('Prepared static site in _site.');
