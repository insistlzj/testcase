import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/repair-failed-settlement-record-observation.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),changed=[],touched=new Set();
for(const p of c.场景契约.filter(p=>p.验证子项==='一行失败整批不生成记录'&&!p.尚缺内容.length)){
 const host=p.页面.includes('admin-settlement-record.html'),object=host?'主播':'公会';assert(p.页面.includes(host?'admin-settlement-record.html':'admin-guild-settlement-record.html'));
 if(p.用例契约.预期结果[0]===`本次上传后${object}分成记录列表为空`)continue;
 const prior=structuredClone(p.用例契约);
 p.用例契约.前置条件.push(`本条独立测试环境中，${object}分成记录列表在上传前为空，上传期间无其他分成上传；F1除本条已声明的不存在账户ID外，模板和全部其他字段合法`);
 p.用例契约.操作步骤.push(`进入${object}分成记录列表`,`查看本条上传后的${object}分成记录列表`);p.用例契约.预期结果=[`本次上传后${object}分成记录列表为空`];
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'失败反馈不能替代记录未写入检查；补充空初始列表、无并发上传和实际记录列表观察'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'分成失败的记录结果使用实际列表观察，保持当前业务来源及其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/failed-settlement-record-observation-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'分成失败记录实际观察修复',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({修复失败记录观察:changed.length}));
