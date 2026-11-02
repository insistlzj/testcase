import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {fingerprint} from '../../scripts/requirement-traceability.mjs';import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',r=b+'/business-label-repair-261016',read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const check=await runGeneratorPreflight(process.cwd()),all=[];
for(let e of ['user','guild','admin']){
 let [source,semantic,manifest,library,catalog]=await Promise.all([read(b+'/'+e+'/independent-source-contracts.json'),read(b+'/'+e+'/semantic-scenario-designs.json'),read(b+'/'+e+'/generation-input-manifest.json'),read(r+'/'+e+'/test-scenario-library.json'),read(r+'/'+e+'/business-rule-catalog.json')]);
 let rules=new Map(catalog.规则.map(x=>[x.稳定规则标识,x])),scenes=new Map(library.场景.map(x=>[x.场景标识,x])),bindings=[];
 for(let p of source.场景契约){let sc=scenes.get(p.场景标识);if(!sc)continue;let old=rules.get(sc.正式规则标识);assert(old);p.固定流程编号=old.跨模块流程编号||'';let s=semantic.语义设计.find(s=>s.场景标识===p.场景标识);if(s)s.固定流程编号=p.固定流程编号;bindings.push({场景标识:p.场景标识,流程编号:p.固定流程编号});}
 all.push({e,source,semantic,manifest,bindings});
}
await assertGeneratorPreflightCurrent(process.cwd(),check);
for(let x of all){let dir=b+'/'+x.e;await save(dir+'/independent-source-contracts.json',x.source);await save(dir+'/semantic-scenario-designs.json',x.semantic);await save(dir+'/business-label-repair/tracking-id-baseline.json',{用途:'仅保留本轮已交付结构化追踪编号，不定义业务规则',绑定:x.bindings});for(let file of [b+'/preserve-label-repair-tracking.mjs',b+'/verify-business-label-repair.mjs',dir+'/business-label-repair/tracking-id-baseline.json'])if(!x.manifest.输入文件.some(e=>e.路径===file))x.manifest.输入文件.push({路径:file,角色:file.endsWith('.json')?'本次派生产物':'执行工具',内容类型:'本轮追踪标识保持及结果核对，不定义业务规则',允许定义业务规则:false});for(let e of x.manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(dir+'/generation-input-manifest.json',x.manifest);console.log(x.e,x.bindings.length);}
