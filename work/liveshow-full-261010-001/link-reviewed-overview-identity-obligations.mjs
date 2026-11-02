import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-overview-identity-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs={user:[
 [132,'5. 平台通过后，用户加入公会并获得主播身份。',['终审通过公会关系变为已加入','终审通过获得主播中心入口']],
 [111,'- 主播身份与直播权限分别管理。成为主播且直播权限开启后才能开播。',['有效直播权限进入本场开播设置','关闭直播权限阻止进入开播设置','无主播身份点击开始直播进入申请']]
],admin:[[132,'5. 平台通过后，用户加入公会并获得主播身份。',['终审通过获得主播身份','终审通过加入申请公会']]]};
for(const end of Object.keys(specs)){
 const task=`${family}/${end}`,[units,cov,contracts,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),auditPath=`${task}/reviewed-overview-identity-obligation-links.json`,audit=await read(auditPath).catch(()=>({说明:'回读概要原文并关联当前来源设计，未读取候选或Excel建立业务事实',关联:[]}));let count=0;
 for(const [line,text,points]of specs[end]){
  const unit=units.find(u=>!u.风险&&u.行===line);assert.equal(unit?.原文,text);
  const row=cov.逐项.find(r=>r.来源标识===unit.标识),rule=extraction.规则.find(r=>r.来源.some(e=>e.位置===`MainBasis统一需求文档.md:${line}`)&&r.条款===text);assert(rule);
  const plans=points.map(point=>contracts.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length));assert(plans.every(Boolean));
  assert(!row.分支基线?.some(b=>!b.尚缺内容?.length&&!plans.some(p=>p.场景标识===b.源场景标识)),'同一概要已有其他设计，需要人工处理而非覆盖');
  row.分支基线??=[];row.结果基线??=[];
  for(const p of plans){
   const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);for(const e of rule.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
   const after=[...p.来源,...(p.入口证据||[])];for(const x of p.外部配合||[])x.证据=x.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
   const id=`RB-${fingerprint([unit.标识,rule.规则标识,p.场景标识,'reviewed-overview-identity']).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;
   row.分支基线.push({标识:id,来源片段:text,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:text,状态:'未覆盖',说明:'当前概要身份或关系结果与已有独立场景关联；原逐页覆盖记录保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:text,结果说明:p.用例契约.预期结果[0],分支标识:[id]});audit.关联.push({概要行:line,源规则:rule.规则标识,源场景:p.场景标识,独立分支:id,依据:text,复核时间:new Date().toISOString()});count++;
  }
  rule.页面=[...new Set(plans.flatMap(p=>p.页面))];rule.建模状态='已结构化';rule.建模说明='概要要求按身份、有效公会关系及直播资格分别关联已有独立设计，不替代其他逐页规则';
  row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐条确认概要的全部身份/关系义务及正负资格路径，关联先行来源设计；公会端尚无身份观察契约，因此未扩展或核销公会端相同原文',内容SHA256:requirementBranchHash(unit,row)};
 }
 sealCoverageBranches(units,cov);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/source-rule-extraction.json`,extraction);await save(`${task}/requirement-coverage.json`,cov);await save(auditPath,audit);
 for(const [p,role,type]of [[script,'执行工具','概要身份及直播资格的逐条来源关联'],[auditPath,'本次派生产物','概要身份及直播资格来源关联追溯']])if(!manifest.输入文件.some(e=>e.路径===p))manifest.输入文件.push({路径:p,角色:role,内容类型:type,允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,补齐概要分支:count,新增用例:0}));
}
