import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/link-reviewed-guild-admission-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[["BR-8A083A8943627D", "旧单审核结果只读保留，不继承到新单", ["公会驳回旧单后新J2仍待公会审核", "公会驳回旧单后新J2通过须二次确认", "公会驳回旧单后新J2驳回入口仍可操作", "平台驳回旧单后新J2仍待公会审核", "平台驳回旧单后新J2通过须二次确认", "平台驳回旧单后新J2驳回入口仍可操作", {"id": "SC-25055B267F6B8C"}, {"id": "SC-BFA26580056E41"}]], ["BR-CC561CEE0D09B8", "通过 -> 二次确认 -> 提交平台终审", [{"id": "SC-EA77B5DE61A978"}, "公会驳回旧单后新J2通过须二次确认", "平台驳回旧单后新J2通过须二次确认"]], ["BR-18EA1AA6DEC6FC", "驳回 -> 填写可选理由 -> 结束申请", [{"id": "SC-ED1D15016CD4E0"}, {"id": "SC-BEDD3C351B7389"}]]];
specs.push(...[["BR-5087D6575FD54C", "重新申请生成新单并重新由公会审核，旧单结果不继承", ["公会驳回后实际重新提交的新申请提交时间", "公会驳回后实际重新提交的新申请审核阶段", "平台驳回后实际重新提交的新申请提交时间", "平台驳回后实际重新提交的新申请审核阶段", "公会驳回后实际重新提交仍保留旧申请提交时间", "平台驳回后实际重新提交仍保留旧申请提交时间", "公会驳回旧单后新J2仍待公会审核", "公会驳回旧单后新J2通过须二次确认", "公会驳回旧单后新J2驳回入口仍可操作", "平台驳回旧单后新J2仍待公会审核", "平台驳回旧单后新J2通过须二次确认", "平台驳回旧单后新J2驳回入口仍可操作"]], ["BR-8A083A8943627D", "旧单审核结果只读保留，不继承到新单", ["公会驳回后实际重新提交仍保留旧申请提交时间", "平台驳回后实际重新提交仍保留旧申请提交时间"]]]);
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),audit=[];
for(const [rid,text,points]of specs){
 const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);
 for(const point of points){
  const p=c.场景契约.find(p=>(typeof point==='string'?p.验证子项===point:p.场景标识===point.id)&&!p.尚缺内容.length);assert(p,JSON.stringify(point));
  const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);const after=[...p.来源,...(p.入口证据||[])];for(const ext of p.外部配合||[])ext.证据=ext.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
  for(const e of r.来源){const unit=u.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rid,p.场景标识,'reviewed-guild-admission']).slice(0,16).toUpperCase()}`;
   row.分支基线??=[];row.结果基线??=[];if(row.分支基线.some(b=>b.标识===id))continue;const fragment=unit.原文.includes(text)?text:e.原文;
   row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'回读当前条款逐项关联对应的已独立设计路径，原发现分支保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(unit.标识);audit.push({源规则:rid,条款:text,场景:p.场景标识,验证子项:point,分支:id});
  }
 }
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'公会入会新旧单、二次确认及选填驳回理由按当前条款分别关联，未读取候选或工作簿',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/reviewed-guild-admission-obligation-links.json`,prior=await read(report).catch(()=>({关联:[]}));await save(report,{说明:'仅按当前来源逐项关联，不把其他未设计原文核销',关联:[...prior.关联,...audit]});
for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'公会入会审核的当前原文义务逐项关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({新增关联:audit.length}));
