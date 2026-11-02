import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {homeObligations} from './reviewed-home-source-obligations.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`;
await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const [extraction,contracts,coverage,units,manifest]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`)));
let linked=0;
for(const r of extraction.规则.filter(r=>r.来源.every(e=>e.证据类型!=='当前MainBasis全文条款'))){
 const sourcePage=r.页面[0],points=homeObligations.get(`${sourcePage}|${r.条款}`);if(!points)continue;
 const eligible=p=>p.页面[0]===sourcePage||(sourcePage==='live-plaza.html'&&p.入口.endsWith('/live-room.html'))||(sourcePage==='search.html'&&p.页面[0]==='search-results.html');
 const plans=points.flatMap(point=>contracts.场景契约.filter(p=>p.验证子项===point&&!p.尚缺内容.length&&eligible(p)));
 assert.ok(points.every(point=>plans.some(p=>p.验证子项===point)),r.条款);
 for(const p of plans){assert.equal(p.目标端,'用户App');assert.ok(p.入口.startsWith('liveshow-proto/prototype/pages/user/'));
  p.结果契约标识=`RC-${fingerprint([p.执行角色,p.目标端,p.入口,p.用例契约]).slice(0,16).toUpperCase()}`;
  if(!p.规则标识.includes(r.规则标识)){p.规则标识.push(r.规则标识);p.同义来源关联??=[];p.同义来源关联.push({规则标识:r.规则标识,直接条款:r.条款,结果契约标识:p.结果契约标识,依据:'逐项核对当前关键词、对象聚合、统计周期、排序或密码准入原文；保持同一目标端和实际观察路径，不推定未列出的复合义务'});linked++;}
  for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);
  for(const row of coverage.逐项)for(const result of row.结果基线||[])if(result.分支标识.some(id=>row.分支基线.some(b=>b.标识===id&&b.源场景标识===p.场景标识)))result.结果契约标识=p.结果契约标识;
 }
}
for(const row of coverage.逐项){if(!row.分支基线?.length)continue;const hash=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);if(row.分支基线复核?.内容SHA256===hash)continue;row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'当前首页相关条款逐项关联先行独立场景的实际路径和单一结果，不读取候选或工作簿，其他生成缺口保留',内容SHA256:hash};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
for(const script of ['link-reviewed-home-source-obligations.mjs','reviewed-home-source-obligations.mjs'].map(n=>`${family}/${n}`))if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'首页相关条款的显式义务关联',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({独立来源关联:linked,新增业务用例:0}));
