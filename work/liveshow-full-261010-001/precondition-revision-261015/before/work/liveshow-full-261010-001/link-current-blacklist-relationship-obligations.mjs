import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/link-current-blacklist-relationship-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const rule=ex.规则.find(r=>r.规则标识==='BR-49C1BD0E5EAB18');
assert.equal(rule.条款,'拉黑后双向解除关注和好友关系，使待处理好友申请失效');
const u=units.find(u=>u.行===2586&&!u.风险),row=cov.逐项.find(r=>r.来源标识===u.标识);assert.ok(u.原文.includes(rule.条款));
// These are this batch's source-first designs. Reuse their design and bind the
// equivalent current requirement; no candidate, exported workbook or old batch
// is read. Each application direction has both recipient and applicant views.
const points=['申请发起方拉黑后发起方收到失效结果','申请发起方拉黑后接收方原申请失效','申请接收方拉黑后发起方收到失效结果','申请接收方拉黑后接收方原申请失效','对方拉黑后被拉黑方好友列表移除对方','本人拉黑好友后本人列表移除对方'];
const selected=points.map(point=>{const p=c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&!p.原未完成列表基线);assert.ok(p,point);assert.ok(p.来源.every(e=>e.SHA256===rule.来源[0].SHA256));return p;});
for(const p of selected){
 const bid='RB-'+fingerprint([u.标识,rule.规则标识,p.场景标识]).slice(0,16).toUpperCase();
 if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);
 for(const e of rule.来源)if(!p.来源.some(s=>fingerprint(s)===fingerprint(e)))p.来源.push(structuredClone(e));
 if(!row.分支基线.some(b=>b.标识===bid)){
  row.分支基线.push({标识:bid,来源片段:rule.条款,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:structuredClone(p.用例契约),尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});
  row.结果基线.push({标识:'RR-'+fingerprint([u.标识,p.场景标识]).slice(0,16).toUpperCase(),来源片段:rule.条款,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});
  row.分支.push({标识:bid,来源片段:rule.条款,状态:'未覆盖',说明:'本批当前来源等价关系义务绑定，先行独立设计保留'});
 }
}
// Only this complete compound obligation is closed; the confirmation/cancel
// interaction remains open until pending-application cancellation is designed.
const groups=[
 {rid:rule.规则标识,clause:rule.条款,points:[...points,'确认拉黑后主动方关注列表移除对方','确认拉黑后被拉黑方关注列表移除对方']},
 {rid:'BR-300128D3632439',clause:'双方加入对方粉丝团的关系和已有房管关系同步解除，粉丝团即对应粉丝群',points:['H1','H2'].flatMap(t=>['H1','H2'].flatMap(o=>['粉丝团','房管'].map(k=>t+'确认拉黑后'+o+k+'关系解除')))}
];
let closed=0;
for(const spec of groups){
 const r=ex.规则.find(r=>r.规则标识===spec.rid);assert.equal(r.条款,spec.clause);
 const plans=spec.points.map(point=>{const p=c.场景契约.find(p=>p.验证子项===point&&p.规则标识.includes(spec.rid)&&!p.尚缺内容.length);assert.ok(p,point);return p;});
 // Fan-group access is a separate observable result. Do not mark this compound
 // membership rule finished on the strength of card disappearance alone.
 if(spec.rid==='BR-300128D3632439')continue;
 for(const b of row.分支基线.filter(b=>b.源规则标识===spec.rid&&b.尚缺内容.length)){
  const original=structuredClone(b),w=plans[0],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert.ok(old?.尚缺内容.length);
  Object.assign(old,{...structuredClone(w),场景标识:b.源场景标识,原未完成关系基线:original,独立设计复核:{条款:spec.clause,逐项场景:plans.map(p=>({场景:p.场景标识,子项:p.验证子项})),说明:'双方关注解除、双方好友解除以及两个拉黑方向的申请人和接收方失效分别有当前来源设计；仅此原子义务完成。'}});
  b.原未完成关系基线??=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
  for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原关系义务结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
 }
}
row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}
row.分支基线复核={说明:'按当前源原文核对关系义务；复用的是本批先行设计，未读取候选或旧Excel。团籍群聊及取消复合分支仍保留待补。',内容SHA256:requirementBranchHash(u,row)};
sealCoverageBranches(units,cov);cov.语义复核={说明:'本轮仅完成已逐结果核对的拉黑关系义务，其他未完成覆盖继续保留',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const slug of ['user','guild','admin']){
 const file=family+'/'+slug+'/generation-input-manifest.json',m=await read(file);
 for(const p of [script,family+'/complete-current-blacklist-relation-observers.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前拉黑关系逐结果设计和本批义务绑定',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(file,m);
}
console.log(JSON.stringify({关联当前先行设计:selected.length,完成原发现:closed,仍待补:'团籍解除后的群聊访问、取消拉黑弹窗的待处理申请保持，及其余全文缺口'}));
