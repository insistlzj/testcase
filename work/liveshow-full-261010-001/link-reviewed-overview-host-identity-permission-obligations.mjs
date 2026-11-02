import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-overview-host-identity-permission-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs={user:[[66,'|管理主播认证和直播权限|提交或补充认证资料，处理主播身份和直播权限状态。|',['公会驳回后本人重新提交本次新申请待公会审核','平台驳回后本人重新提交本次新申请待公会审核','终审通过获得主播中心入口','仅初审通过仍进入申请成为主播','有效直播权限进入本场开播设置','关闭直播权限阻止进入开播设置']]]};
for(const end of Object.keys(specs)){
 const task=`${family}/${end}`,[units,cov,contracts,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),auditPath=`${task}/reviewed-overview-host-identity-permission-obligation-links.json`,audit=await read(auditPath).catch(()=>({说明:'回读概要原文并关联当前来源设计，未读取候选或Excel建立业务事实',关联:[]}));let count=0;
 for(const [line,text,points]of specs[end]){
  const unit=units.find(u=>!u.风险&&u.行===line);assert.equal(unit?.原文,text);
  const row=cov.逐项.find(r=>r.来源标识===unit.标识),rule=extraction.规则.find(r=>r.来源.some(e=>e.位置===`MainBasis统一需求文档.md:${line}`)&&r.条款===text);assert(rule);
  const plans=points.map(point=>contracts.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length));assert(plans.every(Boolean));
  assert(!row.分支基线?.some(b=>!b.尚缺内容?.length&&!plans.some(p=>p.场景标识===b.源场景标识)),'本条概要已存在不同就绪设计，须逐项核对');
  row.分支基线??=[];row.结果基线??=[];
  for(const p of plans){
   const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);for(const e of rule.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
   const after=[...p.来源,...(p.入口证据||[])];for(const x of p.外部配合||[])x.证据=x.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
   const id=`RB-${fingerprint([unit.标识,rule.规则标识,p.场景标识,'reviewed-overview-host-identity-permission']).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;
   row.分支基线.push({标识:id,来源片段:text,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:text,状态:'未覆盖',说明:'当前概要认证及权限结果与已有独立场景关联；原逐页覆盖记录保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:text,结果说明:p.用例契约.预期结果[0],分支标识:[id]});audit.关联.push({概要行:line,源规则:rule.规则标识,源场景:p.场景标识,独立分支:id,依据:text,复核时间:new Date().toISOString()});count++;
  }
  rule.页面=[...new Set(plans.flatMap(p=>p.页面))];rule.建模状态='已结构化';rule.建模说明='概要管理认证资料、身份及直播权限分别关联当前实际重提材料、主播中心入口和开播权限结果；仅初审不能取得身份；不将本端观察写成公会或平台自行审批';
  row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐条回读概要申请规则，用户端分别核对重新提交有效认证材料、初审不获身份、终审取得主播入口及开播权限开启关闭后的实际入口结果。本轮只关联此端明确观察义务，其他端未完成分支保持原状，不借新单记录证明其他端已完整覆盖',内容SHA256:requirementBranchHash(unit,row)};
 }
 sealCoverageBranches(units,cov);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/source-rule-extraction.json`,extraction);await save(`${task}/requirement-coverage.json`,cov);await save(auditPath,audit);
 for(const [p,role,type]of [[script,'执行工具','概要主播身份及直播权限的逐条来源关联'],[auditPath,'本次派生产物','概要主播身份及直播权限来源关联追溯']])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:role,内容类型:type,允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,补齐概要分支:count,新增用例:0}));
}
