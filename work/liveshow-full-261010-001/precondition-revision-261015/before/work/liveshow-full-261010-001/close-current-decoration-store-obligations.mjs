import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/close-current-decoration-store-obligations.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const [units,cov,c,ex]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json'].map(n=>read(task+'/'+n)));
const u=units.find(u=>!u.风险&&u.行===1560),row=cov.逐项.find(r=>r.来源标识===u.标识);
const fieldRule=ex.规则.find(r=>r.规则标识==='BR-08A964C50DC50D');assert.equal(fieldRule.条款,'商城按头像框、聊天气泡、勋章分类，展示名称、可佩戴期限和金币价格');
const fields=['头像框','聊天气泡','勋章'].flatMap(t=>['类型列表','名称','可佩戴期限','金币价格'].map(k=>{
 const p=c.场景契约.find(p=>p.规则标识.includes(fieldRule.规则标识)&&p.验证子项===t+'商城'+k+'取当前商品'&&!p.尚缺内容.length);assert.ok(p);return p;
}));
const ownedRule=ex.规则.find(r=>r.规则标识==='BR-2B03C0C4BFAFE2');assert.equal(ownedRule.条款,'已购买商品显示“已获得”');
const owned=c.场景契约.find(p=>p.验证子项==='购买成功商品标记已获得'&&!p.尚缺内容.length);assert.ok(owned);assert.deepEqual(owned.用例契约.预期结果,['P1商品卡片显示“已获得”']);
assert.ok(owned.来源.every(e=>e.SHA256===ownedRule.来源[0].SHA256));
if(!owned.规则标识.includes(ownedRule.规则标识))owned.规则标识.push(ownedRule.规则标识);
for(const e of ownedRule.来源)if(!owned.来源.some(s=>fingerprint(s)===fingerprint(e)))owned.来源.push(structuredClone(e));
const bid='RB-'+fingerprint([u.标识,ownedRule.规则标识,owned.场景标识]).slice(0,16).toUpperCase();
if(!row.分支基线.some(b=>b.标识===bid)){
 row.分支基线.push({标识:bid,来源片段:ownedRule.条款,执行角色:owned.执行角色,目标端:owned.目标端,入口:owned.入口,用例契约:structuredClone(owned.用例契约),尚缺内容:[],源场景标识:owned.场景标识,源规则标识:ownedRule.规则标识});
 row.结果基线.push({标识:'RR-'+fingerprint([u.标识,owned.场景标识]).slice(0,16).toUpperCase(),来源片段:ownedRule.条款,结果说明:owned.用例契约.预期结果[0],分支标识:[bid]});row.分支.push({标识:bid,来源片段:ownedRule.条款,状态:'未覆盖',说明:'同批当前购买成功后的商品持有标记设计关联'});
}
let closed=0;
for(const [r,plans] of [[fieldRule,fields],[ownedRule,[owned]]]){
 assert.ok(u.原文.includes(r.条款));
 const pending=row.分支基线.filter(b=>b.源规则标识===r.规则标识&&b.尚缺内容.length);
 for(const [i,b] of pending.entries()){
  const old=c.场景契约.find(p=>p.场景标识===b.源场景标识),original=structuredClone(b),w=plans[i];assert.ok(old?.尚缺内容.length&&w);
  Object.assign(old,{...structuredClone(w),场景标识:b.源场景标识,原未完成商城基线:original,独立设计复核:{条款:r.条款,逐项场景:plans.map(p=>({场景:p.场景标识,子项:p.验证子项})),说明:'三类商品的分类、名称、限定日期期限值和金币价格逐项有独立当前配置数据；持有标记关联本批实际购买动作后的先行设计。未将装扮效果转换为外观美观测试，未读取旧用例作为业务规则。'}});
  b.原未完成商城基线??=original;Object.assign(b,{执行角色:w.执行角色,目标端:w.目标端,入口:w.入口,用例契约:structuredClone(w.用例契约),尚缺内容:[]});
  for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原商城义务结果说明??=rr.结果说明;rr.结果说明=w.用例契约.预期结果[0];}closed++;
 }
}
row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}
row.分支基线复核={说明:'商城三个类型、字段值及持有标记完成当前独立逐项设计；其他商品购买和权限规则继续单独保留',内容SHA256:requirementBranchHash(u,row)};
sealCoverageBranches(units,cov);cov.语义复核={说明:'本次商城显示义务局部完成，其他全文缺口继续生成',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const slug of ['user','guild','admin']){
 const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);
 for(const p of [script,family+'/complete-current-decoration-store-fields.mjs',family+'/complete-current-home-banner-observations.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'当前首页与商城逐字段设计复核',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);
}
console.log(JSON.stringify({完成原发现:closed,分类及字段逐项设计:fields.length,已购标记关联:1,仍未完成:'完整批次'}));
