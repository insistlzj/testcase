import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/repair-admin-host-material-snapshot-data.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),changed=[],touched=new Set();
for(const p of c.场景契约.filter(p=>p.规则标识.includes('BR-305ED356A297B2')&&!p.尚缺内容.length&&p.用例契约.前置条件.some(x=>x.includes('U1当前实名资料已变更为Beta User')))){
 const prior=structuredClone(p.用例契约);p.用例契约.前置条件=p.用例契约.前置条件.map(x=>x.includes('U1当前实名资料已变更为Beta User')?'J1已完成平台驳回并结束；U1之后实际提交新的申请J2，J2使用SIM、姓名Beta User、年龄27岁，已独立进入公会初审；J1保持原单，不把J2材料用于替换J1快照':x);
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'以驳回后新的入会申请材料作为对照，避免假定当前账号存在实名修改入口；本条仅查询J1快照，年龄不定义认证门槛'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const [id,wid]of [['SC-C46E02615EE305','SC-402EC38782CF60'],['SC-B8300C1CB9FED9','SC-443F118B887B3B'],['SC-E7975FF80A6C4B','SC-AA1211A9E649E2']]){
 const p=c.场景契约.find(p=>p.场景标识===id),w=c.场景契约.find(p=>p.场景标识===wid);assert(p&&w&&!w.尚缺内容.length);
 if(fingerprint(p.用例契约)===fingerprint(w.用例契约))continue;const prior=structuredClone(p);Object.assign(p,structuredClone(w),{场景标识:id,说明:'同源同字段的重复设计归并到既有独立快照路径；保留发现标识，渲染按同契约去重'});
 changed.push({场景:id,原观察设计:prior,对应独立契约:wid,修复说明:'当前来源已具备本字段快照设计，复用同一独立契约以防重复进入正式用例；不读取候选或Excel'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'主播申请材料快照使用独立新旧申请对照，保持当前业务来源及其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/admin-host-material-snapshot-data-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'主播申请材料快照数据复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({修复申请材料数据:changed.length}));
