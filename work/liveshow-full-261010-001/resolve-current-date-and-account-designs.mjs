import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=family+'/resolve-current-date-and-account-designs.mjs';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const version=await verifyMainBasis(process.cwd(),'liveshow-proto');
assert.equal(version.baseline.需求更新任务目录,family+'/basis-v6');
const evidenceFile='liveshow-proto/prototype/pages/guild/operations/guild-operation-account-compose.html';
const evidence=await fs.readFile(evidenceFile,'utf8');
assert.match(evidence,/<input id="account"[^>]*maxlength="30"/u);
assert.ok(!/account\.(?:oninput|addEventListener)|account\.value\s*=|pattern=/u.test(evidence));
const audit={说明:'业务结果仅依据当前MainBasis。当前原型文本输入控件允许21位或含下划线输入，且无输入清洗；用于核对入口及输入可执行性，未将其缺失格式校验实现作为业务预期。用户日期决定从v6当前基线恢复。',输入路径:evidenceFile,输入SHA256:fingerprint(evidence),处理:[]};
for(const slug of ['user','guild']){
 const task=family+'/'+slug,[units,cov,contracts]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json'].map(n=>read(task+'/'+n)));
 const touched=new Set();
 if(slug==='guild'){
  const plans=contracts.场景契约.filter(p=>p.规则标识.length===1&&p.规则标识[0]==='BR-C9943A5FD99BC1'&&p.执行角色==='公会长C1本人'&&p.尚缺内容.some(v=>v.includes('尚未证明超长或含符号输入')));
  assert.equal(plans.length,10);
  for(const p of plans){
   assert.ok(p.用例契约.操作步骤.includes('输入登录账号Ab1234567890123456789')||p.用例契约.操作步骤.includes('输入登录账号Alpha_01'));
   p.原输入可执行性待复核=structuredClone(p.尚缺内容);p.尚缺内容=[];p.说明='当前MainBasis:8362账号8-20位英文字母/数字与8395失败保留输入/提示规则决定预期；当前输入控件maxlength30且无即时清洗，只用于证明测试字符串可输入，不声称原型已实现校验。';
   for(const row of cov.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.原输入可执行性待复核=structuredClone(b.尚缺内容);b.尚缺内容=[];b.用例契约=structuredClone(p.用例契约);touched.add(row.来源标识);}
   audit.处理.push({端:slug,场景:p.场景标识,子项:p.验证子项,来源:p.来源});
  }
 }else{
  const u=units.find(u=>!u.风险&&u.行===5092),row=cov.逐项.find(r=>r.来源标识===u.标识);
  assert.ok(u.原文.includes('dd/mm/yyyy HH.mm'));
  const plans=['SC-95DFBE78EA00B7','SC-1F8F3695C84C28','SC-703E01D4935BDA'].map(id=>contracts.场景契约.find(p=>p.场景标识===id));
  assert.ok(plans.every(p=>p&&!p.尚缺内容.length));
  const pending=row.分支基线.filter(b=>b.尚缺内容.length);assert.equal(pending.length,1);
  const b=pending[0],w=plans[0];let p=contracts.场景契约.find(p=>p.场景标识===b.源场景标识);if(!p){p={场景标识:b.源场景标识,尚缺内容:structuredClone(b.尚缺内容)};contracts.场景契约.push(p);}assert.ok(p.尚缺内容.length);
  const original=structuredClone(b);
  Object.assign(p,{...structuredClone(w),场景标识:b.源场景标识,原未完成日期发现:original,独立设计复核:{条款:u.原文,逐项场景:plans.map(p=>({标识:p.场景标识,契约:p.用例契约})),说明:'原发现只有提交加七日及显示格式义务，普通日期、跨月、跨年均从当前用户确认规则独立计算。原发现保留编号并关联普通日期契约，不新增不同业务规则，不读取已导出用例。'}});
  b.原未完成日期发现=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
  for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原未完成日期结果=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}
  touched.add(u.标识);audit.处理.push({端:slug,原发现:b.源场景标识,当前独立日期场景:plans.map(p=>p.场景标识)});
 }
 for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;delete b.问题编号;delete b.缺失复核;}row.分支基线复核={说明:'逐项核对当前需求和独立先行契约，局部解除已解决生成复核，保留其他未完成分支。先锁定再渲染；不从候选或Excel反填业务。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,cov);cov.语义复核={说明:'局部日期显示及运营账号输入路径完成当前设计复核，其他全文缺口继续处理。',内容SHA256:reviewHash(cov)};
 await save(task+'/independent-source-contracts.json',contracts);await save(task+'/requirement-coverage.json',cov);
}
await fs.writeFile(family+'/current-date-account-design-review.json',JSON.stringify(audit,null,2)+'\n',{flag:'wx'});
for(const slug of ['user','guild','admin']){
 const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);
 if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前日期及账号输入可执行性复核工具',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);
}
console.log(JSON.stringify({日期原发现核销:1,运营账号输入待复核恢复:10,完整任务:'仍未完成'}));
