import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/repair-guild-review-target-and-avatar-data.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),changed=[],touched=new Set();
assert.notEqual(fingerprint(await fs.readFile(`${task}/test-fixtures/photo.jpg`)),fingerprint(await fs.readFile(`${task}/test-fixtures/P1.jpg`)));
for(const p of c.场景契约.filter(p=>['目标公会名称','退会申请头像取主播当前资料'].includes(p.验证子项)&&!p.尚缺内容.length)){
 const prior=structuredClone(p.用例契约);
 if(p.验证子项==='目标公会名称'){
  const rule=(await read(`${task}/source-rule-extraction.json`)).规则.find(x=>x.规则标识==='BR-384F5C4E1EA170');assert.equal(rule.条款,'本次申请目标公会名称');
  p.执行角色='公会长C1本人';p.用例契约={前置条件:['公会长C1本人正常登录，当前只管理启用公会G1，G1名称为测试公会甲；具备本人公会申请查询权限','U1向G1提交入会申请J1，当前查看J1；其他公会G2名为测试公会乙，不将其申请作为本条可操作对象；无并发更名或申请变更'],操作步骤:['进入本公会入会申请J1详情','查看J1的申请公会名称'],预期结果:['申请公会显示“测试公会甲”']};
 }else p.用例契约.前置条件=p.用例契约.前置条件.map(x=>x.replaceAll('test-fixtures/P2.jpg','test-fixtures/photo.jpg'));
 if(fingerprint(prior)===fingerprint(p.用例契约))continue;
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'公会长本人仅查询管理公会G1的J1；历史头像使用实际存在且与P1内容不同的photo.jpg素材，不引用未准备的P2.jpg'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
await fs.access(`${task}/test-fixtures/back.webp`);
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&p.用例契约?.前置条件.some(x=>x.includes('本轮front.png及back.png')))){
 const prior=structuredClone(p.用例契约);p.用例契约.前置条件=p.用例契约.前置条件.map(x=>x.replaceAll('本轮front.png及back.png','本轮front.png及back.webp'));
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'证件反面素材使用本轮已准备的可读取back.webp；原back.png不存在；不改变必填图片规则、角色、动作或预期'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const p of c.场景契约.filter(p=>p.规则标识.includes('BR-80E9B63DB6828C')&&!p.尚缺内容.length&&p.场景.includes('undefined'))){
 const prior=p.场景;p.场景=`验证退会申请列表的${p.验证子项}`;changed.push({场景:p.场景标识,原场景描述:prior,修复说明:'补齐退会申请列表的中文描述，不改变来源、测试数据或预期'});
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'公会申请目标归属及当前头像使用具体本端角色和实际素材，保持当前业务来源及其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/guild-review-target-and-avatar-data-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'公会申请目标与头像数据复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({修复公会申请数据:changed.length}));
