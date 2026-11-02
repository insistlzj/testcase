import fs from 'node:fs/promises';import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/review-current-user-guild-history-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const spec=[
 ['BR-4BD38DA781543D',4,'公会驳回、平台驳回、退会驳回分别显示该笔原因；历史驳回记录未保存原因则隐藏。未将查看历史空原因当作本次审核允许空原因。'],
 ['BR-EA3F95D49DE93C',6,'KTP和SIM两类分别显示提交时证件类型，正面和反面材料分别只读；不根据材料占位证明证件真实性或审核通过。'],
 ['BR-341B6B9815E7FA',3,'当前本人G1的两笔加入、两笔退出均保留；排除本人G2记录和U2同G1记录。'],
 ['BR-306EA5A992AE1D',1,'四笔记录按确切提交时间排序，包含加入与退出；不使用处理时间排序。'],
 ['BR-4D59132F408D8F',2,'退会待审核和已驳回两种情况下本人当前关系仍是已加入；申请处理状态另由独立时间轴字段检查。'],
 ['BR-AF6E2605E6D7AC',12,'KTP和SIM申请各自的本人、正面、反面材料分别显示占位且不暴露实际上传文件名；这是字段隐私与内容规则，不比较图片美观。'],
 ['BR-3DF423C52C2C25',4,'已加入无处理中退会申请及退会被驳回后无处理中退会申请两种情况，均分别观察申请退出入口及点击进入G1退出申请页。后者依照当前仍为已加入的关系及概要明确可重新提交。'],
 ['BR-8230CE42C842AA',6,'未加入、入会已驳回、入会已失效、已退出及被移除情况下不显示退出入口；仍加入但已有处理中退会申请时也不显示。']
];
const audit=[],touched=new Set();
for(const [rid,count,note] of spec){
 const rule=ex.规则.find(r=>r.规则标识===rid);assert.ok(rule);
 const plans=c.场景契约.filter(p=>p.规则标识.includes(rid)&&!p.尚缺内容.length&&p.场景==='验证本人公会历史申请范围、关系及退出入口');assert.equal(plans.length,count,rid);
 let closed=0;
 for(const e of rule.来源){const u=units.find(u=>u.路径===e.路径&&u.行===Number(e.位置.split(':').at(-1))),row=cov.逐项.find(r=>r.来源标识===u.标识);assert.ok(u.原文.includes(rule.条款));
  for(const [i,b] of row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length).entries()){
   const original=structuredClone(b),w=plans[i%plans.length],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert.ok(old?.尚缺内容.length);
   Object.assign(old,{...structuredClone(w),场景标识:b.源场景标识,原未完成公会历史发现:original,独立设计复核:{条款:rule.条款,逐结果場景:plans.map(p=>({标识:p.场景标识,子项:p.验证子项,契约:p.用例契约})),说明:note}});
   b.原未完成公会历史发现=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原未完成结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
  }
  touched.add(u.标识);
 }
 audit.push({规则:rid,条款:rule.条款,核销原发现:closed,逐场景设计:plans.map(p=>p.场景标识),语义依据:note});
}
for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'当前公会历史及退出入口八项独立义务逐条复核；原发现、原缺口和其他未完成状态转换保留，不从候选或Excel反填。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'当前只核销已逐场景完成的公会历史与退出入口义务；状态转换及其他三端全文缺口继续处理。',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);await fs.writeFile(task+'/reviewed-guild-history-obligations.json',JSON.stringify(audit,null,2)+'\n',{flag:'wx'});
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前用户公会申请记录及退出入口义务复核工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({复核义务:audit.length,核销原发现:audit.reduce((n,a)=>n+a.核销原发现,0)}));
