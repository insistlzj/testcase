import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=family+'/close-current-decoration-navigation-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const specs={user:[
 ['BR-F27C7267AC0233','已拥有卡片 -> 直接佩戴或卸下并刷新状态，不跳转新页面', ['头像框','聊天气泡','勋章'].flatMap(t=>[t+'卡片直接佩戴',t+'卡片直接卸下',t+'卡片佩戴保持当前页面',t+'卡片卸下保持当前页面']), '三类当前已拥有且在有效期限内的道具，佩戴与卸下各有状态及不跳转结果；已有状态设计与本轮页面保持设计均先于渲染，不以页面保持替代佩戴状态。'],
 ['BR-EB5A29341E3876','页面不显示期限字段名，限时格式为 DD/MM/YYYY-DD/MM/YYYY', ['头像框','聊天气泡','勋章'].flatMap(t=>[t+'已拥有限时装扮日期范围',t+'限时期限定值不显示字段名']), '三类本人已拥有限时道具的日期范围值与期限字段名隐藏分别观察；起止日均为当前配置的12/10/2026-11/11/2026，不用商城预览结果代替已拥有卡片字段。']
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
await fs.writeFile(family+'/reviewed-decoration-navigation-obligations.json',JSON.stringify(audit,null,2)+'\n',{flag:'wx'});
for(const slug of ['user','guild','admin']){const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前独立入口义务逐结果核对工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);}
console.log(JSON.stringify({原发现核销:audit.reduce((n,r)=>n+r.核销原发现,0),逐条语义复核:audit.length,任务状态:'继续补齐其余缺口'}));
