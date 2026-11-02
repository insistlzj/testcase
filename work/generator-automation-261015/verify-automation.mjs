import fs from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {designCurrentSourceContracts} from '../../scripts/design-source-contracts.mjs';
const family='work/liveshow-regenerate-261015-001',out='work/generator-automation-261015';
const protectedFiles=[`${family}/batch.json`,`${family}/pipeline-metrics.json`,`${family}/current-export-delivery.json`,...['user','guild','admin'].flatMap(e=>['final-testcases.json','candidate-testcases.json','independent-source-contracts.json','semantic-scenario-designs.json','generation-input-manifest.json','requirement-coverage.json'].map(n=>`${family}/${e}/${n}`)),...['用户App','公会App','管理后台'].map(e=>`outputs/Luma Live-case/阶段性-${e}-全部模块-261015-005.xlsx`)];
const before=new Map(await Promise.all(protectedFiles.map(async p=>[p,hash(await fs.readFile(p))])));
const results=await Promise.all(['user','guild','admin'].map(async end=>{
 const start=performance.now();const r=await designCurrentSourceContracts(process.cwd(),`${family}/${end}`,`${out}/${end}/auto-source-contracts.json`);
 const reasons={};for(const p of r.场景契约.filter(p=>!p.用例契约))reasons[p.说明]=(reasons[p.说明]||0)+1;
 return {端:end,输入门禁:'pre-generate通过',...r.汇总,试设计耗时毫秒:Math.round(performance.now()-start),待补原因:Object.entries(reasons).sort((a,b)=>b[1]-a[1]).slice(0,8)};
}));
const changed=[];for(const[p,sha]of before)if(hash(await fs.readFile(p))!==sha)changed.push(p);
if(changed.length)throw new Error('暂停任务数据变化：'+changed.join('、'));
const report={说明:'仅验证生成器自动草稿，不恢复业务覆盖生成；耗时含pre-generate与当前基线及输入检查，不代表正式用例交付总耗时',结果:results,原任务及交付物检查:{文件数:protectedFiles.length,哈希变化数:changed.length,文件:[...before].map(([路径,SHA256])=>({路径,SHA256}))}};
await fs.writeFile(`${out}/verification.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report.结果));console.log(JSON.stringify({检查文件:protectedFiles.length,哈希变化数:changed.length}));
