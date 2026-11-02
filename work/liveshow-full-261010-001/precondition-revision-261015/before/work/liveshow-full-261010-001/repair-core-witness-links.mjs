import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const wrong={user:['关注关系'],guild:['公告'],admin:['用户资料']};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[units,cov,catalog,rules,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));let repaired=0;
 for(const rule of rules.规则.filter(r=>r.章节==='系统概要核心用例拆分'&&wrong[end].includes(r.业务对象))){
  const ready=catalog.场景契约.find(p=>p.规则标识.includes(rule.规则标识)&&!p.尚缺内容.length);if(!ready)continue;
  ready.规则标识=ready.规则标识.filter(id=>id!==rule.规则标识);
  const sid=`SC-${fingerprint([rule.规则标识,'待完成']).slice(0,14).toUpperCase()}`,missing=['入口','前置条件','操作步骤','预期结果'];
  catalog.场景契约.push({场景标识:sid,规则标识:[rule.规则标识],来源:rule.来源,页面:[],执行角色:rule.角色,目标端:ready.目标端,源场景类型:'核心职责待逐场景设计',尚缺内容:missing,说明:'现有独立路径未能证明此概要职责；取消不成立的关联，保留当前明细用例及概要缺口'});
  rule.页面=[];rule.建模状态='生成待复核';rule.建模说明='搜索列表不等于管理关系、运营消息不等于公告、注册时间字段不等于资料管理；重新设计本职责入口与结果';
  for(const row of cov.逐项.filter(r=>r.分支基线?.some(b=>b.源规则标识===rule.规则标识))){for(const b of row.分支基线.filter(b=>b.源规则标识===rule.规则标识)){b.源场景标识=sid;b.入口='';b.用例契约={};b.尚缺内容=missing;}row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'依据当前概要职责与具体路径语义重新核对，撤销不成立的功能替代关系',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
  repaired++;
 }
 sealCoverageBranches(units,cov);await save(`${task}/independent-source-contracts.json`,catalog);await save(`${task}/source-rule-extraction.json`,rules);await save(`${task}/requirement-coverage.json`,cov);
 const script=`${family}/repair-core-witness-links.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'概要职责语义关联修正',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);console.log(JSON.stringify({端:end,撤销错误职责关联:repaired}));
}
