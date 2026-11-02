import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/repair-current-core-path-source-bindings.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');await verifyMainBasis(process.cwd(),'liveshow-proto');
for(const end of ['user','guild']){
 const task=`${family}/${end}`,[c,v,u,r,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),reportPath=`${task}/core-path-binding-repair.json`,report=await read(reportPath).catch(()=>({关联:[]})),touched=new Set();
 const ids=end==='user'?['BR-F9E7D82772D665','BR-A822DBC8FC0667','BR-988E82B0159A69','BR-67264D1E3D4B74','BR-20521A70A0BC42']:['BR-80DFCA8E1DE941','BR-C71E4D70FD11DA','BR-FF9D3D145A375D','BR-5F7B23984B2EF3'];
 for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&p.规则标识.length===1&&ids.includes(p.规则标识[0]))){
  const rid=p.规则标识[0],rule=r.规则.find(x=>x.规则标识===rid);assert(rule);for(const e of rule.来源){const unit=u.find(x=>!x.风险&&x.行===Number(e.位置.split(':').at(-1)));assert(unit);const row=v.逐项.find(x=>x.来源标识===unit.标识);if(row.分支基线?.some(b=>b.源场景标识===p.场景标识))continue;
   const id=`RB-${fingerprint([unit.标识,rid,p.场景标识,'current-core-path-repair']).slice(0,16).toUpperCase()}`;row.分支基线??=[];row.结果基线??=[];row.分支基线.push({标识:id,来源片段:unit.原文,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:unit.原文,状态:'未覆盖',说明:'当前概要职责的实际动作独立来源关联；原发现分支不删除'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:unit.原文,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(unit.标识);report.关联.push({规则:rid,场景:p.场景标识,分支:id,来源:e,说明:'补齐现有就绪契约到当前来源的遗漏关联，保留其他未设计发现'});
  }
 }
 for(const row of v.逐项.filter(x=>touched.has(x.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'补齐当前核心职责的同端就绪路径关联，保留原始编号与其他独立发现，不从候选反填',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
 sealCoverageBranches(u,v);await save(`${task}/requirement-coverage.json`,v);await save(reportPath,report);for(const [p,role]of [[script,'执行工具'],[reportPath,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:role,内容类型:'当前核心职责来源路径遗漏关联修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log({端:end,补齐关联:report.关联.length});
}
