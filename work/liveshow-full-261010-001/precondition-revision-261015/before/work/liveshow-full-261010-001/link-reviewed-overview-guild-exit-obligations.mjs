import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-overview-guild-exit-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs={user:[[134,'6. 主播可申请退会，公会也可直接移除主播；退出公会将失去主播身份。',['退会提交待公会审核','通过退会后我的公会显示已退出','移除主播后我的公会显示已退出','通过退会后开播进入申请页','移除主播后开播进入申请页']]],guild:[[134,'6. 主播可申请退会，公会也可直接移除主播；退出公会将失去主播身份。',['主播提交退会申请进入公会审核中','移除主播后公会关系','已退会身份标记']]]};
for(const end of Object.keys(specs)){
 const task=`${family}/${end}`,[units,cov,contracts,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),auditPath=`${task}/reviewed-overview-guild-exit-obligation-links.json`,audit=await read(auditPath).catch(()=>({说明:'回读概要原文并关联当前来源设计，未读取候选或Excel建立业务事实',关联:[]}));let count=0;
 for(const [line,text,points]of specs[end]){
  const unit=units.find(u=>!u.风险&&u.行===line);assert.equal(unit?.原文,text);
  const row=cov.逐项.find(r=>r.来源标识===unit.标识),rule=extraction.规则.find(r=>r.来源.some(e=>e.位置===`MainBasis统一需求文档.md:${line}`)&&r.条款===text);assert(rule);
  const plans=points.map(point=>contracts.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length));assert(plans.every(Boolean));
  assert(!row.分支基线?.some(b=>!b.尚缺内容?.length&&!plans.some(p=>p.场景标识===b.源场景标识)),'同一概要已有其他设计，需要人工处理而非覆盖');
  row.分支基线??=[];row.结果基线??=[];
  for(const p of plans){
   const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);for(const e of rule.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
   const after=[...p.来源,...(p.入口证据||[])];for(const x of p.外部配合||[])x.证据=x.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
   const id=`RB-${fingerprint([unit.标识,rule.规则标识,p.场景标识,'reviewed-overview-guild-exit']).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;
   row.分支基线.push({标识:id,来源片段:text,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:text,状态:'未覆盖',说明:'当前概要退会及退出公会结果与已有独立场景关联；原逐页覆盖记录保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:text,结果说明:p.用例契约.预期结果[0],分支标识:[id]});audit.关联.push({概要行:line,源规则:rule.规则标识,源场景:p.场景标识,独立分支:id,依据:text,复核时间:new Date().toISOString()});count++;
  }
  rule.页面=[...new Set(plans.flatMap(p=>p.页面))];rule.建模状态='已结构化';rule.建模说明='概要要求按退会实际提交、公会退出关系与失去主播身份关联本端具体观察设计；其他端义务和逐页分支继续保留';
  row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐条回读概要申请规则，用户端核对退会实际提交、通过退会或移除后的本人公会关系与开播申请入口；公会端核对收到退会申请、移除后历史关系与已退会身份标记。本轮只关联此端明确观察义务，其他端未完成分支保持原状，不借新单记录证明其他端已完整覆盖',内容SHA256:requirementBranchHash(unit,row)};
 }
 sealCoverageBranches(units,cov);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/source-rule-extraction.json`,extraction);await save(`${task}/requirement-coverage.json`,cov);await save(auditPath,audit);
 for(const [p,role,type]of [[script,'执行工具','概要退会申请与退出关系身份的逐条来源关联'],[auditPath,'本次派生产物','概要退会申请与退出关系身份来源关联追溯']])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:role,内容类型:type,允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,补齐概要分支:count,新增用例:0}));
}
