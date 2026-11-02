import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/refine-current-rejection-observer-actions.mjs';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const [c,v,u]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(task+'/'+n)));const changed=new Map();
for(const p of c.场景契约.filter(p=>['平台实际驳回后本人J1记录显示本次原因','平台实际驳回后本人系统通知包含本次原因'].includes(p.验证子项))){
 p.原动作修正前契约??=structuredClone(p.用例契约);p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.replace(/^找到/,'查看'));changed.set(p.场景标识,p);
}
assert.equal(changed.size,2);
for(const row of v.逐项){let affected=false;for(const b of row.分支基线||[]){const p=changed.get(b.源场景标识);if(p){b.用例契约=structuredClone(p.用例契约);affected=true;}}if(affected){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'将两条结果观察动作明确为查看当前本单记录，保持数据、角色、场景标识和预期不变，原动作契约保留审计',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}}
sealCoverageBranches(u,v);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',v);
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮申请人结果观察动作局部修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({局部修正:changed.size,保留场景标识:true}));
