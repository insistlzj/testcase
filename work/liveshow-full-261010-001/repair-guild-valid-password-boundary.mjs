import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/repair-guild-valid-password-boundary.mjs`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),save=async(n,v)=>fs.writeFile(`${task}/${n}`,JSON.stringify(v,null,2)+'\n');
const [units,coverage,catalog,extraction,manifest]=await Promise.all(['requirement-units.json','requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','generation-input-manifest.json'].map(read)),password='Abc1234567890123456!',audit=[],touched=new Set();
assert.equal(password.length,20);assert(extraction.规则.some(r=>r.页面[0]==='guild-login.html'&&/8-20/.test(r.条款)));
const p=catalog.场景契约.find(p=>p.场景标识==='SC-62BDD2E54E1166');assert(p);
if(p.验证子项==='有效21位公会密码进入选择公会'){
 audit.push({场景:p.场景标识,原子项:p.验证子项,原契约:structuredClone(p.用例契约),修正说明:'21位样本不能作为有效密码；改为20位边界，保留原场景及分支编号'});
 p.验证子项='有效20位公会密码进入选择公会';for(const field of ['前置条件','操作步骤'])p.用例契约[field]=p.用例契约[field].map(s=>s.replaceAll('Abc12345678901234567!',password));
 for(const row of coverage.逐项){const branches=row.分支基线?.filter(b=>b.源场景标识===p.场景标识)||[];if(!branches.length)continue;for(const b of branches)b.用例契约=p.用例契约;touched.add(row.来源标识);}
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'按当前公会密码8–20位要求，修正有效上边界样本真实字符数；保留原始场景及分支编号，不从最终用例或历史Excel反推规则',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save('requirement-coverage.json',coverage);await save('independent-source-contracts.json',catalog);
const report='guild-valid-password-boundary-review.json',prior=await read(report).catch(()=>({复核:[]}));await save(report,{复核:[...prior.复核,...audit]});for(const [路径,角色]of[[script,'执行工具'],[`${task}/${report}`,'本次派生产物']])if(!manifest.输入文件.some(e=>e.路径===路径))manifest.输入文件.push({路径,角色,内容类型:'公会有效密码上边界真实数据修正',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',manifest);console.log(JSON.stringify({修正用例:audit.length,正确样本位数:password.length}));
