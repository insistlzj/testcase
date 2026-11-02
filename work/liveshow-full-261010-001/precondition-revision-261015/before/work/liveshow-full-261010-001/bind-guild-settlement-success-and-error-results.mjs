import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/bind-guild-settlement-success-and-error-results.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[],links=[];
const rid='BR-8D0A3878A260A5';assert.equal(rules.规则.find(r=>r.规则标识===rid).条款,'全部通过 -> 生成锁定记录并增加对应公会账户余额');
const points=['公会分成成功增加G1余额','公会分成成功增加G2余额','本次成功上传公会记录不可编辑','本次成功上传公会记录不可删除'],all=points.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid)));assert(all.every(Boolean));
for(const [id,point]of [['SC-AA2E97D29E6502','本次成功上传公会记录不可编辑'],['SC-1D732628201CA1','公会分成成功增加G1余额']]){
 const p=c.场景契约.find(p=>p.场景标识===id),w=all.find(p=>p.验证子项===point);assert(p&&w);if(!p.尚缺内容.length)continue;const original=structuredClone(p);
 Object.assign(p,structuredClone(w),{场景标识:id,规则标识:[rid],源场景类型:'公会分成成功上传原结果分支独立复核',说明:'分别核对本次新增公会记录锁定和每个对应公会余额增加；记录存在不能证明所有账户已正确入账'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});touched.add(row.来源标识);for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];}
 records.push({原分支场景:id,原始发现:original,对应单结果:point,独立契约场景:[w.场景标识],条款全部义务复核:all.map(p=>({场景:p.场景标识,验证子项:p.验证子项}))});
}
const errorRid='BR-0F728D5E2D78BB',r=rules.规则.find(r=>r.规则标识===errorRid);assert.equal(r.条款,'失败 -> 显示行号、ID 和原因，支持复制');
for(const point of ['公会分成失败第8行配对ID与原因','公会分成失败第9行配对ID与原因','公会分成全部错误数据可复制']){
 const p=c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes('BR-F74CAAE84AF03D'));assert(p);if(!p.规则标识.includes(errorRid))p.规则标识.push(errorRid);for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
 for(const e of r.来源){const unit=u.find(x=>!x.风险&&x.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,errorRid,p.场景标识,'guild-settlement-error']).slice(0,16).toUpperCase()}`;if(row.分支基线?.some(b=>b.标识===id))continue;
  row.分支基线??=[];row.结果基线??=[];row.分支基线.push({标识:id,来源片段:r.条款,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:errorRid});row.分支.push({标识:id,来源片段:r.条款,状态:'未覆盖',说明:'失败交互中的行号、ID、原因及复制关联当前字段独立验证'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:r.条款,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(row.来源标识);links.push({源规则:errorRid,场景:p.场景标识,原文:r.条款,分支:id});
 }
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'公会分成成功结果与失败错误反馈逐原文核对，各结果独立保存',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records],公会分成错误关联:[...(prior.公会分成错误关联||[]),...links]});if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'公会分成成功原分支与错误反馈复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);
console.log(JSON.stringify({补齐原始公会分成成功分支:records.length,错误反馈关联:links.length}));
