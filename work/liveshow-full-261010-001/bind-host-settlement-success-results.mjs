import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/bind-host-settlement-success-results.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),rid='BR-47BAE8EE58E948',touched=new Set(),records=[];
assert.equal(rules.规则.find(r=>r.规则标识===rid).条款,'校验通过 -> 直接生成锁定记录并增加对应主播账户余额');
const points=['成功上传增加H1账户余额','成功上传增加H2账户余额','本次成功上传记录不可编辑','本次成功上传记录不可删除'],all=points.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid)));assert(all.every(Boolean));
for(const [i,p]of all.slice(0,2).entries()){
 const before=i===0?100:200,amount=i===0?10:20,host=i===0?'H1':'H2';
 p.用例契约.预期结果=[`${host}账户余额计算结果为${before}+${amount}=${before+amount} USD`];
 p.计算={公式:'上传后余额 = 上传前余额 + 本次该主播有效分成金额',数据范围:`仅本条F1的${host}入账，无其他余额变化`,结果单位:'USD',证据:[0],变量:[{名称:'B',业务含义:'该主播上传前账户余额',单位:'USD',数值:before},{名称:'A',业务含义:'本次该主播已核算并成功上传的分成金额',单位:'USD',数值:amount}],表达式:{运算:'+',参数:[{变量:'B'},{变量:'A'}]},最终值:before+amount};
}
for(const [id,point]of [['SC-953123F6AC2C01','本次成功上传记录不可编辑'],['SC-8E2A769ABC6536','成功上传增加H1账户余额']]){
 const p=c.场景契约.find(p=>p.场景标识===id),w=all.find(p=>p.验证子项===point);assert(p&&w);if(!p.尚缺内容.length)continue;const original=structuredClone(p);
 Object.assign(p,structuredClone(w),{场景标识:id,规则标识:[rid],源场景类型:'分成成功上传原结果分支独立复核',说明:'记录锁定与对应账户入账分别保留观察目标；先复核当前条款全部指定结果，再绑定原始分支，不把记录存在作为余额增加证明'});
 records.push({原分支场景:id,原始发现:original,对应单结果:point,独立契约场景:[w.场景标识],条款全部义务复核:all.map(p=>({场景:p.场景标识,验证子项:p.验证子项}))});
}
for(const row of v.逐项){
 const ids=[];
 for(const b of row.分支基线||[]){const p=c.场景契约.find(p=>p.场景标识===b.源场景标识);if(!p||!p.规则标识.includes(rid)||p.尚缺内容.length)continue;Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];}
 if(ids.length){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'回读当前分成成功原文，分别复核锁定限制和每名主播入账结果及算式',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});
if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'分成成功结果与原独立分支复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);
console.log(JSON.stringify({补齐原始分成成功分支:records.length,对应主播入账算式:2}));
