import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',script=family+'/bind-current-blacklist-live-exit.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async f=>JSON.parse(await fs.readFile(f)),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const [c,states,units,cov,ex]=await Promise.all([read(task+'/independent-source-contracts.json'),read(family+'/reviewed-state-transitions.json'),...['requirement-units.json','requirement-coverage.json','source-rule-extraction.json'].map(n=>read(task+'/'+n))]);
const p=c.场景契约.find(p=>p.验证子项==='所属主播拉黑使在线观众立即离场');assert.ok(p&&!p.尚缺内容.length);
const id='ST-'+fingerprint(p.状态转换).slice(0,16).toUpperCase(),t=states.状态转换.find(t=>t.状态转换标识===id);assert.ok(t);
p.状态转换标识=id;p.投影类型='结果观察';p.投影依据={触发操作步骤:[],结果观察端:['用户App'],说明:'所属主播实际确认拉黑，普通观众保持原在线客户端观察离场；不是主播踢出或后台关播。'};
const r=ex.规则.find(r=>r.规则标识==='BR-AB121B52AD73B3');assert.equal(r.条款,'主播拉黑直播间内的对方时，对方立即退出');
const u=units.find(u=>!u.风险&&u.行===2592),row=cov.逐项.find(z=>z.来源标识===u.标识);assert.ok(u.原文.includes(r.条款));let closed=0;
for(const b of row.分支基线.filter(b=>b.源规则标识===r.规则标识&&b.尚缺内容.length)){
 const original=structuredClone(b),old=c.场景契约.find(z=>z.场景标识===b.源场景标识);assert.ok(old?.尚缺内容.length);
 Object.assign(old,{...structuredClone(p),场景标识:b.源场景标识,原未完成直播离场基线:original,独立设计复核:{条款:r.条款,场景:p.场景标识,说明:'当前场次、普通在线观众、所属主播真实拉黑、原客户端被动离场的路径已单独设计；同条其他准入限制保留，不核销推荐或第三方场景。'}});
 b.原未完成直播离场基线??=original;Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:structuredClone(p.用例契约),尚缺内容:[]});
 for(const rr of row.结果基线)if(rr.分支标识.includes(b.标识)){rr.原离场义务结果说明??=rr.结果说明;rr.结果说明=p.用例契约.预期结果[0];}closed++;
}
row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}
row.分支基线复核={说明:'只完成所属主播拉黑本场在线观众离场义务；双方进房限制等其他分支保留',内容SHA256:requirementBranchHash(u,row)};
sealCoverageBranches(units,cov);cov.语义复核={说明:'已设计离场转换，其他全文缺口保留',内容SHA256:reviewHash(cov)};
await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',cov);
for(const slug of ['user','guild','admin']){
 const local=family+'/'+slug+'/state-transition-baseline.json',b=await read(local);b.状态转换=structuredClone(states.状态转换);await save(local,b);
 const f=family+'/'+slug+'/generation-input-manifest.json',m=await read(f);
 for(const s of [script,family+'/complete-current-blacklist-discovery-and-live-exit.mjs'])if(!m.输入文件.some(e=>e.路径===s))m.输入文件.push({路径:s,角色:'执行工具',内容类型:'当前拉黑发现与在线观众离场设计',允许定义业务规则:false});
 for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(f,m);
}
console.log(JSON.stringify({完成原发现:closed,绑定共同状态转换:id,仍待补:'推荐入口、第三方互动及其余源规则'}));
