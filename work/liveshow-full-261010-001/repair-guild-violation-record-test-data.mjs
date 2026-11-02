import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/guild`,script=`${family}/repair-guild-violation-record-test-data.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),changed=[],touched=new Set();
const formalPath='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(formalPath),lines=bytes.toString().split('\n');
const proof=n=>({路径:formalPath,SHA256:fingerprint(bytes),位置:`MainBasis统一需求文档.md:${n}`,原文:lines[n-1],页面:'guild-all-violations.html',证据类型:'当前MainBasis全文条款'});
assert(lines[311].includes('|关闭直播权限|'));assert(lines[324].includes('|封禁账号|'));
for(const p of c.场景契约.filter(p=>!p.尚缺内容.length&&p.用例契约.前置条件.some(x=>x.includes('账号违规V4属于H2，发生时间13:00，举报时间07:00，处理结果关闭直播权限')))){
 const prior=structuredClone(p);assert(!(p.外部配合||[]).length);
 p.用例契约.前置条件=p.用例契约.前置条件.map(x=>x.replace('事件发生10:50','事件发生08:50').replace('发生时间2026年10月12日12:00，举报时间08:00','发生时间2026年10月12日12:00，举报时间12:30'));
 const livePermission=p.验证子项==='公会违规V4展示实际处置结果';
 p.用例契约.前置条件=p.用例契约.前置条件.map(x=>livePermission?x.replace('账号违规V4属于H2，发生时间13:00，举报时间07:00，处理结果关闭直播权限','直播间违规V4属于H2，举报时间2026年10月12日13:00，事件发生07:00，处理结果关闭直播权限'):x.replace('账号违规V4属于H2，发生时间13:00，举报时间07:00，处理结果关闭直播权限','账号违规V4属于H2，发生时间13:00，举报时间13:30，处理结果账号封禁'));
 if(livePermission)p.用例契约.操作步骤=p.用例契约.操作步骤.map(x=>x.replace('选择账号违规','选择直播间违规'));
 p.入口证据??=[];for(const e of [proof(312),proof(325)])if(!p.入口证据.some(x=>fingerprint(x)===fingerprint(e)))p.入口证据.push(e);
 if(fingerprint(prior)===fingerprint(p))continue;
 changed.push({场景:p.场景标识,原观察设计:prior,修复说明:'按系统概要区分直播场次关闭权限与账号封禁；关闭权限结果在直播间违规范围观察，账号排序对照记录采用合法账号封禁，事件时间早于举报时间；各用例独立准备样本，不串为同次执行'});
 for(const row of v.逐项)for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];touched.add(row.来源标识);}
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'违规记录测试对象、处置类型与时序复核，保持当前业务来源及其余分支',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/guild-violation-record-test-data-review.json`,prior=await read(report).catch(()=>({修复:[]}));await save(report,{修复:[...prior.修复,...changed]});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'违规记录测试对象、处置类型与时序复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({修复违规记录数据:changed.length}));
