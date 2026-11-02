import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/link-guild-notification-business-entry.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(read));
const rule=extraction.规则.find(r=>r.规则标识==='BR-BB91D411667371');assert.equal(rule.条款,'有关联记录且有权限时显示，进入对应业务记录');
const p=catalog.场景契约.find(p=>p.验证子项==='N1详情业务入口打开原申请J1'&&!p.尚缺内容.length);assert(p);let added=0;
if(!p.规则标识.includes(rule.规则标识))p.规则标识.push(rule.规则标识);for(const e of rule.来源)if(!p.来源.some(x=>x.位置===e.位置))p.来源.push(e);
for(const e of rule.来源){const unit=units.find(u=>u.行===Number(e.位置.split(':').at(-1))&&!u.风险),row=coverage.逐项.find(r=>r.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rule.规则标识,p.场景标识]).slice(0,16).toUpperCase()}`;if(row.分支基线.some(b=>b.标识===id))continue;
 row.分支基线.push({标识:id,来源片段:rule.条款,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rule.规则标识});row.分支.push({标识:id,来源片段:rule.条款,状态:'未覆盖',说明:'业务入口字段与交互同一实际点击路径关联，原发现编号保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:rule.条款,结果说明:p.用例契约.预期结果[0],分支标识:[id]});row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'当前字段明确点击后进入对应记录，将先行独立J1跳转设计同时关联字段义务；没有以入口显示替代实际跳转',内容SHA256:requirementBranchHash(unit,row)};added++;
}
sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前通知业务入口字段和交互关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);console.log(JSON.stringify({关联独立分支:added,新增用例:0}));
