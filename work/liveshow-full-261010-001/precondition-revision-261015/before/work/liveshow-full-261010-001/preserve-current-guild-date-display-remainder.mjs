import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/guild',script=family+'/preserve-current-guild-date-display-remainder.mjs';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const [units,coverage,contracts,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const unit=units.find(x=>!x.风险&&x.行===9298),rule=ex.规则.find(x=>x.规则标识==='BR-E69D72406F0136');assert(unit.原文.includes('带日期时间的字段统一显示'));
const row=coverage.逐项.find(x=>x.来源标识===unit.标识),sc='SC-'+fingerprint([rule.规则标识,'guild-date-display-remaining-fields']).slice(0,14).toUpperCase(),id='RB-'+fingerprint([unit.标识,sc]).slice(0,16).toUpperCase();
if(!contracts.场景契约.some(x=>x.场景标识===sc)){
 const missing=['前置条件','操作步骤','预期结果','剩余已登记日期字段继续设计：入会公会及平台审核节点、失效时间、退会申请及失效时间、日收益日期、消费自然日以及日期筛选；现有时间字段抽查不能代表全页面完成'];
 contracts.场景契约.push({场景标识:sc,规则标识:[rule.规则标识],源场景类型:'已确认统一格式待补逐字段覆盖',来源:rule.来源,页面:rule.页面,说明:'保留公会其余已登记字段的格式覆盖，当前已设计字段不能替代所有页面',尚缺内容:missing,执行角色:'公会长C1本人',目标端:'公会App',入口:'liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html',验证子项:'公会其余已登记日期字段的格式覆盖',用例契约:{}});
 row.分支基线.push({标识:id,来源片段:unit.原文,执行角色:'公会长C1本人',目标端:'公会App',入口:'liveshow-proto/prototype/pages/guild/data/guild-violation-host-select.html',用例契约:{},尚缺内容:missing,源场景标识:sc,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:unit.原文,状态:'未覆盖',说明:missing[3]});row.结果基线.push({标识:'RR-'+fingerprint(id).slice(0,16).toUpperCase(),来源片段:unit.原文,结果说明:'其余已登记公会日期字段的格式',分支标识:[id]});
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'已设计字段逐条记录；剩余公会节点、失效时间和纯日期字段继续保留未覆盖，不以样本时间格式声明全端已完成',内容SHA256:requirementBranchHash(unit,row)};
 sealCoverageBranches(units,coverage);await save(task+'/independent-source-contracts.json',contracts);await save(task+'/requirement-coverage.json',coverage);
}
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'公会日期格式逐字段覆盖剩余缺口保留',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({保留独立未完成结果:'公会剩余已登记日期字段',其他已明确结果继续生成:true}));
