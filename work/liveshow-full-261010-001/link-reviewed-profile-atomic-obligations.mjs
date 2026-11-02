import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/link-reviewed-profile-atomic-obligations.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(read));
const specs=[
 ['BR-26FB0290E7F536','最多佩戴 5 个',['四枚勋章允许佩戴第五枚','五枚勋章不再佩戴第六枚']],
 ['BR-645B6E62974991','未获得主播身份时进入主播申请流程',['无主播身份从主播中心进入申请页','无主播身份从开始直播进入申请页']],
 ['BR-2C9A6F519BA884','获得主播身份后仍须校验直播权限才能开播',['有效直播权限进入本场开播设置','中心加载后关闭权限再次校验拦截','关闭直播权限阻止进入开播设置']],
 ['BR-FC6994B41DB0F5','进入主播中心 -> 按主播身份和权限展示申请或主播工具',['无主播身份从主播中心进入申请页','已有主播身份从主播中心进入主播中心']],
 ['BR-FFCE5DF3F56672','充值 -> 进入充值流程',['本人我的页充值打开充值']],
 ['BR-5876384C31BDD5','入口：联系客服；功能说明：进入客服联系方式页面。；权限判断：登录用户可用',['本人我的页联系客服打开客服联系方式']]
];
const audit=[],touched=new Set();
for(const row of coverage.逐项)for(const b of row.分支基线||[])for(const [rid]of specs){const expected=`RB-${fingerprint([row.来源标识,rid,b.源场景标识,'reviewed-profile-atomic']).slice(0,16).toUpperCase()}`;if(b.标识===expected&&b.源规则标识!==rid){audit.push({修复来源关联:b.标识,原关联:b.源规则标识,恢复关联:rid,依据:'本工具以当前条款和独立场景生成的稳定分支编号'});b.源规则标识=rid;touched.add(row.来源标识);}}
for(const [rid,text,points] of specs){
 const rule=extraction.规则.find(r=>r.规则标识===rid);assert.equal(rule.条款,text);
 const plans=points.map(point=>catalog.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.来源[0]?.位置===rule.来源[0]?.位置)||catalog.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid))||catalog.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length));assert(plans.every(Boolean),rid);
 for(const row of coverage.逐项.filter(r=>r.分支基线?.some(b=>b.源规则标识===rid))){
  const old=row.分支基线.filter(b=>b.源规则标识===rid);if(plans.every(p=>old.some(b=>b.源场景标识===p.场景标识&&!b.尚缺内容.length))&&!old.some(b=>b.尚缺内容.length))continue;
  touched.add(row.来源标识);audit.push({当前源规则:rid,条款:text,原分支:old,独立路径:plans.map(p=>p.场景标识),来源:rule.来源});
  const ids=new Set(old.map(b=>b.标识)),fragment=old[0].来源片段;row.分支基线=row.分支基线.filter(b=>!ids.has(b.标识));row.分支=row.分支.filter(b=>!ids.has(b.标识));row.结果基线=row.结果基线.filter(r=>!r.分支标识.some(id=>ids.has(id)));
  for(const p of plans){
   if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of rule.来源)if(!p.来源.some(x=>x.位置===e.位置))p.来源.push(e);
   const id=`RB-${fingerprint([row.来源标识,rid,p.场景标识,'reviewed-profile-atomic']).slice(0,16).toUpperCase()}`;
   assert(!row.分支基线.some(b=>b.标识===id),`${rid} ${p.场景标识} ${row.来源标识}`);row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});
   row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'逐条当前原子义务的先行独立设计关联，待渲染复核'});
   row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});
  }
  for(const p of catalog.场景契约.filter(p=>!plans.includes(p)&&p.规则标识.includes(rid)&&p.尚缺内容.length))Object.assign(p,{处理去向:plans.map(p=>p.场景标识),说明:'原始发现保留，当前原子义务由列明独立设计承载，不核销复合字段或其他来源义务'});
  row.状态='未覆盖';row.分支基线复核={说明:'逐条回读当前个人页原子条款；最大佩戴数核对4到5及5到6，身份核对实际入口，直播权限核对允许、关闭及进入前再次校验，导航只核销明确的页面跳转',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};
 }
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核.内容SHA256=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);}
sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
const report='reviewed-profile-atomic-links.json';await save(report,{复核:audit,说明:'没有使用最终用例或Excel补写需求；复合功能、隐私、支付渠道限制及负余额消费全域义务继续保留'});
for(const [路径,角色]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'当前个人页原子义务关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);
console.log(JSON.stringify({原子条款关联:audit.length,新增业务用例:0}));
