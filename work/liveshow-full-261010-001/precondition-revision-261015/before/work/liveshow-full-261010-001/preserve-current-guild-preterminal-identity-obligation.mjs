import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/guild',script=family+'/preserve-current-guild-preterminal-identity-obligation.mjs';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const [units,coverage,contracts,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const unit=units.find(x=>!x.风险&&x.行===128),rule=ex.规则.find(x=>x.规则标识==='BR-67144DC2412B8D');assert(unit.原文.includes('也未获得主播身份'));
const row=coverage.逐项.find(x=>x.来源标识===unit.标识),sc='SC-'+fingerprint([rule.规则标识,'guild-preterminal-identity-observer']).slice(0,14).toUpperCase(),id='RB-'+fingerprint([unit.标识,sc]).slice(0,16).toUpperCase();
if(!contracts.场景契约.some(x=>x.场景标识===sc)){
 const missing=['前置条件','操作步骤','预期结果','公会端直接观察未获得主播身份的路径仍需核对；待平台审核阶段或不在本会成员列表不能单独证明全局身份未授予'];
 contracts.场景契约.push({场景标识:sc,规则标识:[rule.规则标识],源场景类型:'已确认业务结果待核对本端观察位置',来源:rule.来源,页面:rule.页面,说明:'保留初审后的未获得主播身份义务，成员关系与处理阶段两条正式场景不代替此结果',尚缺内容:missing,执行角色:'公会长C1本人',目标端:'公会App',入口:'liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html',验证子项:'公会初审后用户尚未获得主播身份的本端观察',用例契约:{}});
 row.分支基线.push({标识:id,来源片段:'也未获得主播身份',执行角色:'公会长C1本人',目标端:'公会App',入口:'liveshow-proto/prototype/pages/guild/approval/guild-join-review-detail.html',用例契约:{},尚缺内容:missing,源场景标识:sc,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:'也未获得主播身份',状态:'未覆盖',说明:missing[3]});row.结果基线.push({标识:'RR-'+fingerprint(id).slice(0,16).toUpperCase(),来源片段:'也未获得主播身份',结果说明:'公会初审通过后用户尚未获得主播身份',分支标识:[id]});
 row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'初审后关系未加入和平台审核阶段已设计，未获得主播身份的观察义务单独保留，不能以两条结果声明概要三项全部覆盖',内容SHA256:requirementBranchHash(unit,row)};
 sealCoverageBranches(units,coverage);await save(task+'/independent-source-contracts.json',contracts);await save(task+'/requirement-coverage.json',coverage);
}
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'公会初审身份观察独立缺口保留',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({保留独立未完成结果:'初审后未获得主播身份',其他已明确结果继续生成:true}));
