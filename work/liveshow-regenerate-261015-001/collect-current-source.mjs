import fs from 'node:fs/promises';
import path from 'node:path';
import {collectScopeEvidence} from '../../scripts/liveshow-scope-evidence.mjs';
import {readAnnotations,hash} from '../../scripts/evidence-discovery.mjs';
import {extractPrototypeDirectory} from '../../scripts/prototype-directory.mjs';
const task=import.meta.dirname,root=path.resolve(task,'../..');
const index=await fs.readFile('liveshow-proto/prototype/index.html','utf8');
const directory=extractPrototypeDirectory(index,'liveshow-proto/prototype/index.html');
for(const [slug,end]of [['user','用户App'],['guild','公会App'],['admin','管理后台']]){
 const evidence=await collectScopeEvidence(root,end);
 const annotationPath=`liveshow-proto/prototype/annotations/${slug}.js`,text=await fs.readFile(annotationPath,'utf8'),annotations=readAnnotations(text);
 const unmapped=Object.keys(annotations).filter(k=>k!=='*'&&!evidence.pages[k]);
 await fs.writeFile(path.join(task,`${slug}-current-evidence.json`),JSON.stringify({end,directory:directory.页面.filter(r=>r.端名===end),...evidence,allAnnotations:annotations,unmapped},null,2)+'\n');
 console.log(JSON.stringify({end,pages:Object.keys(evidence.pages).length,rules:evidence.documents?.map(d=>({path:d.path,entries:d.entries.length})),unmapped}));
}
