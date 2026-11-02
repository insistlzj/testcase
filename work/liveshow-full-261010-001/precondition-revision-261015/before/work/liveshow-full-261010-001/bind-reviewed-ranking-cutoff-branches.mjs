import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/bind-reviewed-ranking-cutoff-branches.mjs`;
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
for(const [id,witnessId,page]of [['SC-BC5E8165B8D3F3','SC-18FFE6C058DA95','host-ranking.html'],['SC-D1A068B52B48D2','SC-5BFFEC30E441BB','contribution-ranking.html']]){
 const p=c.场景契约.find(p=>p.场景标识===id),w=c.场景契约.find(p=>p.场景标识===witnessId);assert(p&&w);if(!p.尚缺内容.length)continue;
 assert.equal(p.源场景类型,'排名截断同分');assert.equal(p.页面[0],page);assert.equal(w.页面[0],page);assert.equal(w.尚缺内容.length,0);assert(w.用例契约.前置条件.some(s=>s.includes('前29位')));
 // The original discovery specifically requires a tie at the cutoff. These
 // independent designs place both records at value 100 and use the confirmed
 // next ranking field; ordinary top-of-list ranking tests cannot substitute.
 const original=structuredClone(p),rules=[...p.规则标识],proof=[...p.来源,...w.来源],unique=proof.filter((e,i)=>proof.findIndex(x=>fingerprint(x)===fingerprint(e))===i);
 Object.assign(p,structuredClone(w),{场景标识:id,规则标识:rules,来源:unique,源场景类型:'排名截断同分独立契约复核',说明:'以先行独立设计的第30与31名同值数据补齐原始同分分支，保留原标识和两条排名依据'});
 for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(b=>ids.includes(b)))rr.结果说明=p.用例契约.预期结果[0];}
 records.push({原分支场景:id,原始发现:original,独立契约场景:[witnessId],复核说明:'当前MainBasis的同分截断义务与后续排序字段均匹配，原始分支保留，不读取候选或已导出用例'});
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'第30与31名同值分支逐场景补齐，需重新绑定渲染',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});
if(!m.输入文件.some(x=>x.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前同分截断场景契约复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);
console.log(JSON.stringify({补齐原始同分分支:records.length}));
