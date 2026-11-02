import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-overview-application-cycle-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs={user:[
 [128,'3. 公会通过后，申请进入平台终审，此时用户尚未加入公会，也未获得主播身份。',['仅初审通过公会关系仍申请中','仅初审通过仍进入申请成为主播','公会初审期间直播资格未获得']],
 [130,'4. 平台驳回后，申请单作废，用户可以重新提交申请。',['平台驳回显示重新申请','驳回后新单重新初审']]
],guild:[
 [126,'2. 公会驳回后，申请单作废，用户可以重新提交申请。',['公会驳回申请终态','公会驳回后实际重新提交的新申请审核阶段','公会驳回后实际重新提交仍保留旧申请提交时间']],
 [130,'4. 平台驳回后，申请单作废，用户可以重新提交申请。',['平台驳回后实际重新提交的新申请审核阶段','平台驳回后实际重新提交仍保留旧申请提交时间','平台驳回旧单后新J2通过须二次确认','平台驳回旧单后新J2驳回入口仍可操作']]
]};
for(const end of Object.keys(specs)){
 const task=`${family}/${end}`,[units,cov,contracts,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),auditPath=`${task}/reviewed-overview-application-cycle-obligation-links.json`,audit=await read(auditPath).catch(()=>({说明:'回读概要原文并关联当前来源设计，未读取候选或Excel建立业务事实',关联:[]}));let count=0;
 for(const [line,text,points]of specs[end]){
  const unit=units.find(u=>!u.风险&&u.行===line);assert.equal(unit?.原文,text);
  const row=cov.逐项.find(r=>r.来源标识===unit.标识),rule=extraction.规则.find(r=>r.来源.some(e=>e.位置===`MainBasis统一需求文档.md:${line}`)&&r.条款===text);assert(rule);
  const plans=points.map(point=>contracts.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length));assert(plans.every(Boolean));
  assert(!row.分支基线?.some(b=>!b.尚缺内容?.length&&!plans.some(p=>p.场景标识===b.源场景标识)),'同一概要已有其他设计，需要人工处理而非覆盖');
  row.分支基线??=[];row.结果基线??=[];
  for(const p of plans){
   const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);for(const e of rule.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
   const after=[...p.来源,...(p.入口证据||[])];for(const x of p.外部配合||[])x.证据=x.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
   const id=`RB-${fingerprint([unit.标识,rule.规则标识,p.场景标识,'reviewed-overview-application-cycle']).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;
   row.分支基线.push({标识:id,来源片段:text,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:text,状态:'未覆盖',说明:'当前概要申请生命周期结果与已有独立场景关联；原逐页覆盖记录保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:text,结果说明:p.用例契约.预期结果[0],分支标识:[id]});audit.关联.push({概要行:line,源规则:rule.规则标识,源场景:p.场景标识,独立分支:id,依据:text,复核时间:new Date().toISOString()});count++;
  }
  rule.页面=[...new Set(plans.flatMap(p=>p.页面))];rule.建模状态='已结构化';rule.建模说明='概要要求按公会初审未生效身份、驳回原单结束和重新提交新单分别关联本端独立设计，不替代其他逐页规则';
  row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐条回读概要申请规则，用户端核对公会初审未获得身份及平台驳回新申请；公会端观察旧单驳回终态、新申请实际提交及旧记录保留。本轮只关联此端明确观察义务，其他端未完成分支保持原状，不借新单记录证明其他端已完整覆盖',内容SHA256:requirementBranchHash(unit,row)};
 }
 sealCoverageBranches(units,cov);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/source-rule-extraction.json`,extraction);await save(`${task}/requirement-coverage.json`,cov);await save(auditPath,audit);
 for(const [p,role,type]of [[script,'执行工具','概要审核与新旧申请的逐条来源关联'],[auditPath,'本次派生产物','概要审核与新旧申请来源关联追溯']])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:role,内容类型:type,允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,补齐概要分支:count,新增用例:0}));
}
