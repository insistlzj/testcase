import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {designCurrentSourceContracts} from '../../scripts/design-source-contracts.mjs';
const family='work/liveshow-regenerate-261015-001',out='work/generator-incremental-261015/current';
const protectedFiles=[`${family}/batch.json`,`${family}/pipeline-metrics.json`,`${family}/current-export-delivery.json`,...['user','guild','admin'].flatMap(e=>['final-testcases.json','candidate-testcases.json','independent-source-contracts.json','semantic-scenario-designs.json','generation-input-manifest.json','requirement-coverage.json'].map(n=>`${family}/${e}/${n}`)),...['用户App','公会App','管理后台'].map(e=>`outputs/Luma Live-case/阶段性-${e}-全部模块-261015-005.xlsx`)];
const before=new Map(await Promise.all(protectedFiles.map(async p=>[p,hash(await fs.readFile(p))])));
const results=await Promise.all(['user','guild','admin'].map(async end=>{
 const start=performance.now();
 const r=await designCurrentSourceContracts(process.cwd(),`${family}/${end}`,`${out}/${end}/auto-source-contracts.json`);
 const previous=JSON.parse(await fs.readFile(`work/generator-incremental-261015/baseline/${end}/auto-source-contracts.json`));
 assert.deepEqual(r.场景契约,previous.场景契约,'优化前后全部场景草稿应完全一致');
 assert.equal(r.增量设计.重建设计,r.汇总.来源场景);
 assert.equal(r.增量设计.复用草稿,0);
 assert.deepEqual(r.场景契约.filter(p=>p.用例契约),previous.场景契约.filter(p=>p.用例契约),'前置检查不应修改已形成的有效契约');
 assert.deepEqual(r.场景契约.map(p=>p.场景标识),previous.场景契约.map(p=>p.场景标识),'不得删除场景');
 assert.equal(r.生成前检查.公共反例检查.状态,'通过');
 const problemIds=r.生成前检查.质量问题定位.map(p=>p.场景标识);
 assert.deepEqual(new Set(problemIds),new Set(r.场景契约.filter(p=>p.质量问题).map(p=>p.场景标识)));
 assert(r.生成前检查.质量问题定位.every(p=>p.来源位置.length&&p.规则标识.length&&p.问题.every(s=>s.includes(p.场景标识))));
 return {端:end,输入门禁:'pre-generate通过',...r.汇总,代表场景数:r.生成前检查.代表场景.length,
   代表状态统计:r.生成前检查.代表场景.reduce((o,p)=>(o[p.状态]=(o[p.状态]||0)+1,o),{}),
   质量问题定位数:problemIds.length,公共反例测试数:r.生成前检查.公共反例检查.测试数,
   反例检查版本:r.生成前检查.公共反例检查.内容SHA256,有效契约与第1项一致:true,场景集合完整:true,
   单端经过毫秒:Math.round(performance.now()-start)};
}));
const changed=[];for(const[p,sha]of before)if(hash(await fs.readFile(p))!==sha)changed.push(p);
assert.equal(changed.length,0,'暂停任务或交付物不得改变');
assert.equal(new Set(results.map(r=>r.反例检查版本)).size,1,'三端应使用同一套公共反例版本');
await fs.writeFile(`${out}/verification.json`,JSON.stringify({说明:'仅验证第3项自动入口；保留当前输入校验与全部草稿内容；不批准业务语义，不恢复正式生成，不把耗时当作提速收益',结果:results,原任务及交付物检查:{文件数:protectedFiles.length,哈希变化数:changed.length,文件:[...before].map(([路径,SHA256])=>({路径,SHA256}))}},null,2)+'\n');
console.log(JSON.stringify(results));console.log(JSON.stringify({检查文件:protectedFiles.length,哈希变化数:changed.length}));
