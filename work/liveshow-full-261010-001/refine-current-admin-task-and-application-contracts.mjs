import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {refinePreconditions} from './reviewed-preconditions.mjs';
const family='work/liveshow-full-261010-001',task=family+'/admin',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const [c,v,u]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(task+'/'+n))),updated=new Map();let numeric=0,external=0;
for(const p of c.场景契约){
 if(/实际修改保存记录12点时间$/.test(p.验证子项)&&p.用例契约.操作步骤.some(s=>/^输入唯一达成条件(?:20分钟|2个)/.test(s))){p.原修正前契约??=structuredClone(p.用例契约);p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.replace(/^输入唯一达成条件20分钟$/,'输入唯一达成条件数值20').replace(/^输入唯一达成条件2个$/,'输入唯一达成条件数值2'));numeric++;updated.set(p.场景标识,p);}
 if(/^(首次申请|平台驳回后重新申请)平台列表/.test(p.验证子项)&&!p.尚缺内容.length){p.原修正前契约??=structuredClone(p.用例契约);for(const ext of p.外部配合){if(!p.用例契约.前置条件.some(s=>s.includes(ext.动作)))p.用例契约.前置条件.push('外部配合：'+ext.角色+'在'+ext.端+ext.动作+'；时点：'+ext.时点);}refinePreconditions(p);external++;updated.set(p.场景标识,p);}
}
assert.equal(numeric,3);assert.equal(external,6);
for(const row of v.逐项){let changed=false;for(const b of row.分支基线||[]){const p=updated.get(b.源场景标识);if(p){b.用例契约=structuredClone(p.用例契约);changed=true;}}if(changed){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'达成条件输入纯正整数数值，单位由固定统计维度承载；申请准备逐角色写明实际提交与公会确认动作，不合并模糊前提。保留原场景及原始契约，仅修正这些受影响记录',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}}
sealCoverageBranches(u,v);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',v);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path),script=family+'/refine-current-admin-task-and-application-contracts.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮纯整数输入与分角色外部动作前提修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}console.log(JSON.stringify({修正输入:numeric,补齐分角色前提:external}));
