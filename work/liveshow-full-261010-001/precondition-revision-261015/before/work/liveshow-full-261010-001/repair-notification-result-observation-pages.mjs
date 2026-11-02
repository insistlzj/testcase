import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/repair-notification-result-observation-pages.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),changed=[],touched=new Set();
const profileProof=currentPageEvidence(['profile.html']);assert(profileProof.length);
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&(/^首页模拟授权(?:允许|不允许)后设置状态为/u.test(p.验证子项)||(/^首次选择/u.test(p.验证子项)&&p.用例契约.操作步骤.some(x=>x==='进入U1本人我的页'))))){
 const prior=structuredClone(p);
 p.入口证据??=[];for(const e of profileProof)if(!p.入口证据.some(x=>fingerprint(x)===fingerprint(e)))p.入口证据.push(e);
 if(/^首页模拟授权(?:允许|不允许)后设置状态为/u.test(p.验证子项)){
  p.页面=['settings.html',...p.页面.filter(x=>x!=='settings.html')];p.入口='liveshow-proto/prototype/pages/user/profile/settings.html';
 }
 if(fingerprint(prior)===fingerprint(p))continue;
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'授权后状态在本人设置页观察，按该实际观察页面归入我的模块；补齐当前MainBasis真实profile.html入口证据，不改变业务预期'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'授权结果实际观察页面与模块归属复核，保持当前业务来源及其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/notification-result-observation-pages-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'授权结果实际观察页面与模块归属复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({修复授权结果观察归属:changed.length}));
