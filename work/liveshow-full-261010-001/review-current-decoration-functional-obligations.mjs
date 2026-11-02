import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/review-current-decoration-functional-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const specs=[
 ['BR-64EC63CFE101CE',['勋章数量仅在分类标签显示'],'只核对已拥有勋章列表下方不重复显示数量；分类标签数量由已有独立规则验证。'],
 ['BR-909CE9B268A4E9',['头像框','聊天气泡','勋章'].map(t=>t+'金币不足去充值进入充值页'),'三类商品余额各为价格减一，从不足弹窗点击去充值进入本人充值页；不推定已支付或到账。'],
 ['BR-72D715AB2CAE89',['头像框','聊天气泡','勋章'].flatMap(t=>['允许购买','不允许购买'].flatMap(a=>['已上架','已下架'].map(s=>t+a+s+'资格判定'))),'逐类完成购买设置与上架状态的四种组合，仅允许购买且已上架出现在商城。'],
 ['BR-C7B7806F539E26',['头像框','聊天气泡','勋章'].flatMap(t=>['过期'+t+'显示失效状态','过期'+t+'不可操作']),'三类已持有且昨天结束期限的道具分别验证已过期文字和卡片不可操作；不推定已佩戴道具自动卸下的其他规则。'],
 ['BR-2094FBB807CD0A',['五枚勋章不再佩戴第六枚','卸下一枚后允许新勋章'],'五枚时第六枚保持未佩戴，卸下一枚后允许第六枚佩戴，两种独立结果共同核对需先卸下一枚。'],
 ['BR-DDBB74C7E97D93',['头像框','聊天气泡','勋章'].flatMap(t=>[t+'不足额购买弹窗余额值',t+'不足额购买弹窗取消按钮',t+'不足额购买弹窗去充值按钮',t+'金币不足提示内容',t+'金币不足装扮预览隐藏',t+'金币不足商品价格隐藏',t+'金币不足独立不足标题隐藏']),'三类商品以真实余额比价格少一金币准备；分别核对余额提示、取消和去充值动作、不显示装扮预览及价格和独立不足标题。未把点击次数演示当产品规则。']
];
const audits=[],touched=new Set();
for(const [rid,points,note] of specs){
 const rule=ex.规则.find(r=>r.规则标识===rid);assert.ok(rule);
 const plans=points.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length));assert.ok(plans.every(Boolean),rid);
 for(const p of plans){if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of rule.来源)if(!p.来源.some(v=>fingerprint(v)===fingerprint(e)))p.来源.push(structuredClone(e));}
 let closed=0;
 for(const e of rule.来源){
  const u=units.find(u=>u.路径===e.路径&&u.行===Number(e.位置.split(':').at(-1))),row=cov.逐项.find(r=>r.来源标识===u.标识);assert.ok(u.原文.includes(rule.条款));
  for(const p of plans){if(row.分支基线?.some(b=>b.源场景标识===p.场景标识&&b.源规则标识===rid))continue;
   const bid='RB-'+fingerprint([u.标识,rid,p.场景标识]).slice(0,16).toUpperCase();row.分支基线??=[];row.结果基线??=[];
   row.分支基线.push({标识:bid,来源片段:rule.条款,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:structuredClone(p.用例契约),尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.结果基线.push({标识:'RR-'+fingerprint([u.标识,rid,p.场景标识]).slice(0,16).toUpperCase(),来源片段:rule.条款,结果说明:p.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:rule.条款,状态:'未覆盖',说明:'先行当前独立设计按同一明确业务义务补充关联，尚待锁定及渲染'});
  }
  for(const [i,b] of row.分支基线.filter(b=>b.源规则标识===rid&&b.尚缺内容.length).entries()){
   const original=structuredClone(b),w=plans[i%plans.length],old=c.场景契约.find(p=>p.场景标识===b.源场景标识);assert.ok(old?.尚缺内容.length);
   Object.assign(old,{...structuredClone(w),场景标识:b.源场景标识,原未完成装扮功能发现:original,独立设计复核:{条款:rule.条款,逐结果场景:plans.map(p=>({标识:p.场景标识,子项:p.验证子项,契约:p.用例契约})),说明:note}});
   b.原未完成装扮功能发现=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原未完成结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
  }
  touched.add(u.标识);
 }
 audits.push({规则:rid,条款:rule.条款,核销原发现:closed,独立结果:plans.map(p=>p.场景标识),语义依据:note});
}
for(const row of cov.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'本轮装扮功能义务逐项复核；保留原发现编号、原契约和所有未完成其他义务，未读取候选或Excel反填。',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'只核销已逐结果审阅的六条装扮功能义务；其他全文生成缺口继续保留。',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);await fs.writeFile(task+'/reviewed-decoration-functional-obligations.json',JSON.stringify(audits,null,2)+'\n',{flag:'wx'});
for(const end of ['user','guild','admin']){const p=family+'/'+end+'/generation-input-manifest.json',m=await read(p);if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前装扮功能独立义务复核工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(p,m);}
console.log(JSON.stringify({复核义务:audits.length,核销原发现:audits.reduce((n,a)=>n+a.核销原发现,0)}));
