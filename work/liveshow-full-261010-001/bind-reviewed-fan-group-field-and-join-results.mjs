import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/bind-reviewed-fan-group-field-and-join-results.mjs`;
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [c,v,u,m]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
const mappings=[
 ['SC-17F3B67C221960','SC-0680A586F32218','BR-2E24F86318AD65','主播粉丝团名称'],
 ['SC-3DECA497B630CF','SC-6D6DE93AB7216D','BR-2E24F86318AD65','成员数'],
 ['SC-7DFD25E471F399','SC-1DAFD94C95DA9D','BR-2E24F86318AD65','当前等级'],
 ['SC-2D61E9047D9824','SC-73C0DEBB2FCF17','BR-A276A9D2116DBF','切换为已加入视图'],
 ['SC-92E583DD14244E','SC-A4E4AFACFF1650','BR-A276A9D2116DBF','开放粉丝群入口']
];
for(const [id,wid,rid,obligation]of mappings){
 const p=c.场景契约.find(p=>p.场景标识===id),w=c.场景契约.find(p=>p.场景标识===wid);assert(p&&w);if(!p.尚缺内容.length)continue;
 assert.deepEqual(p.规则标识,[rid]);assert(w.规则标识.includes(rid)&&w.尚缺内容.length===0);assert.equal(w.页面[0],'views/live-room/fan-club-not-joined.html');
 assert(p.来源.some(e=>e.原文.includes(obligation)));assert(w.用例契约.操作步骤.includes('点击H1当前直播间粉丝团入口'));
 const original=structuredClone(p);
 Object.assign(p,structuredClone(w),{场景标识:id,源场景类型:'原分支逐字段与单结果独立复核',说明:`原始${obligation}分支仅关联同一字段或同一业务结果的独立设计，保留原场景标识，不以团名称用例代替成员数或等级`});
 for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(b=>ids.includes(b)))rr.结果说明=p.用例契约.预期结果[0];}
 records.push({原分支场景:id,原始发现:original,对应原文义务:obligation,独立契约场景:[wid],复核说明:'按当前MainBasis逐字段与逐结果核对，保留本人未加入视角及真实直播间粉丝团入口'});
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'五个原始粉丝团分支逐一绑定对应字段或加入结果，需重新渲染',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);
const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});
if(!m.输入文件.some(x=>x.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前粉丝团逐字段及加入结果复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);
console.log(JSON.stringify({补齐原始粉丝团分支:records.length}));
