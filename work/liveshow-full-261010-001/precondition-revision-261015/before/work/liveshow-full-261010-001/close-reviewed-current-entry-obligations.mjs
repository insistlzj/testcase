import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=family+'/close-reviewed-current-entry-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const specs={user:[
 ['BR-645B6E62974991','未获得主播身份时进入主播申请流程',['无主播身份从主播中心进入申请页','无主播身份从开始直播进入申请页'],'未取得主播身份从主播中心及开始直播两条当前入口均进入申请页；不推定申请通过、认证或权限开启。'],
 ['BR-FFCE5DF3F56672','充值 -> 进入充值流程',['本人我的页充值打开充值'],'当前本人我的页充值按钮的结果是进入已有充值页；支付、充值金额及到账另有独立规则，不由跳转核销。'],
 ['BR-9813133A0CE48E','普通用户取消 -> 关闭弹窗且不购买',['取消装扮购买关闭确认弹窗','取消装扮购买不新增持有道具'],'普通用户在P1未购买的确认弹窗取消，关闭与P1未新增持有分别有独立结果。这里只核销取消动作，不推定确认购买的支付、余额、期限或佩戴行为。']
 ],admin:[
 ['BR-C3EA0127C8E0BD','礼物编辑 -> 进入配置详情',['列表编辑带入所选幸运礼物'],'管理员从L1行编辑进入配置详情，并通过唯一ID8001观察对象；不把修改或保存成功作为入口跳转结果。'],
 ['BR-8BBC2B83566020','点击编辑 -> 比例可输入、按钮变为保存',['点击编辑允许修改收益比例','点击编辑切换收益保存按钮'],'全局收益比例编辑动作有两个明确结果，输入可编辑与按钮文字保存分别保留；此动作未修改或提交收益比例，不证明保存生效。']
 ]};
const audit=[];
for(const [slug,list] of Object.entries(specs)){
 const task=family+'/'+slug,[units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n))),touched=new Set();
 for(const [rid,clause,points,note] of list){
  const rule=ex.规则.find(r=>r.规则标识===rid);assert.equal(rule.条款,clause);
  const plans=points.map(point=>c.场景契约.find(p=>p.规则标识.includes(rid)&&p.验证子项===point&&!p.尚缺内容.length));assert.ok(plans.every(Boolean));
  let closed=0;
  for(const e of rule.来源){const u=units.find(u=>u.路径===e.路径&&u.行===Number(e.位置.split(':').at(-1))),row=cov.逐项.find(r=>r.来源标识===u.标识);assert.ok(u.原文.includes(clause));
   // Preserve source discoveries whose contracts existed but were never linked to a source baseline.
   for(const p of c.场景契约.filter(p=>p.规则标识.includes(rid)&&p.尚缺内容.length))if(!cov.逐项.some(r=>r.分支基线?.some(b=>b.源场景标识===p.场景标识))){
    const bid='RB-'+fingerprint([u.标识,rid,p.场景标识,'补回当前发现关联']).slice(0,16).toUpperCase();row.分支基线??=[];row.结果基线??=[];
    row.分支基线.push({标识:bid,来源片段:clause,执行角色:'角色待映射',目标端:plans[0].目标端,入口:plans[0].入口,用例契约:structuredClone(p.用例契约||{}),尚缺内容:structuredClone(p.尚缺内容),源场景标识:p.场景标识,源规则标识:rid,发现修复说明:'原独立发现仍在当前契约库，但先前遗漏来源基线关联；本轮补回并逐需求复核，未删除发现或读取历史用例。'});
    row.结果基线.push({标识:'RR-'+fingerprint([u.标识,p.场景标识]).slice(0,16).toUpperCase(),来源片段:clause,结果说明:clause,分支标识:[bid]});row.分支.push({标识:bid,来源片段:clause,状态:'未覆盖',说明:'补回已存在当前发现的基线关联，随后按当前独立契约核对'});
   }
   const pending=(row.分支基线||[]).filter(b=>b.源规则标识===rid&&b.尚缺内容.length);
   for(const [i,b] of pending.entries()){
    const original=structuredClone(b),w=plans[Math.min(i,plans.length-1)];let p=c.场景契约.find(p=>p.场景标识===b.源场景标识);
    if(!p){p={场景标识:b.源场景标识};c.场景契约.push(p);}else assert.ok(p.尚缺内容.length);
    Object.assign(p,{...structuredClone(w),场景标识:b.源场景标识,原未完成入口发现:original,独立设计复核:{条款:clause,逐结果当前场景:plans.map(p=>({标识:p.场景标识,子项:p.验证子项,契约:p.用例契约})),说明:note}});
    b.原未完成入口发现=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
    for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原未完成入口结果=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}
    closed++;touched.add(u.标识);
   }
  }
  assert.ok(closed);audit.push({端:slug,规则:rid,原文:clause,核销原发现:closed,当前独立结果:plans.map(p=>p.场景标识),语义依据:note});
 }
 for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'当前条款逐结果复核，已有当前独立契约满足列明入口义务；原发现保留编号及原文，其他业务分支保留。先锁定再渲染，不读取候选或工作簿反填。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,cov);cov.语义复核={说明:'仅核销逐结果确认的入口或取消义务，不以跳转证明后续业务完成；其他缺口继续处理。',内容SHA256:reviewHash(cov)};
 await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
}
await fs.writeFile(family+'/reviewed-current-entry-obligations.json',JSON.stringify(audit,null,2)+'\n',{flag:'wx'});
for(const slug of ['user','guild','admin']){const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前独立入口义务逐结果核对工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);}
console.log(JSON.stringify({原发现核销:audit.reduce((n,r)=>n+r.核销原发现,0),逐条语义复核:audit.length,任务状态:'继续补齐其余缺口'}));
