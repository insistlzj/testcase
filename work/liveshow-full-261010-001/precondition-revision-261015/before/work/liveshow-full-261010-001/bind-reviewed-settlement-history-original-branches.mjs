import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/bind-reviewed-settlement-history-original-branches.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[["BR-C9C0A9F029A8D7", "主播退会变为普通用户或注销后，已上传记录仍可按原始快照查询", ["主播退会成为普通用户后原分成批次仍可查询", "主播账号最终注销后原分成批次仍可查询", "主播退会成为普通用户后历史主播保持导入值", "主播退会成为普通用户后历史所属公会保持导入值", "主播退会成为普通用户后历史分成金额保持导入值", "主播账号最终注销后历史主播保持导入值", "主播账号最终注销后历史所属公会保持导入值", "主播账号最终注销后历史分成金额保持导入值"], [["SC-3E5FC0CE9E4699", "主播退会成为普通用户后原分成批次仍可查询"], ["SC-EC45B54DEB20A0", "主播账号最终注销后原分成批次仍可查询"]]], ["BR-F2CBFDA95AC477", "始终保留导入时的名称、ID 和金额", ["公会停用后历史公会名称保持导入值", "公会停用后历史公会ID保持导入值", "公会停用后历史分成金额保持导入值", "公会更名后历史公会名称保持导入值", "公会更名后历史公会ID保持导入值", "公会更名后历史分成金额保持导入值"], [["SC-8BFD8462CCCCE6", "公会更名后历史公会名称保持导入值"]]]];
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
for(const [rid,text,required,mappings]of specs){
 const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);const all=required.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid)));assert(all.every(Boolean));
 for(const [id,point]of mappings){
  const p=c.场景契约.find(p=>p.场景标识===id),w=all.find(p=>p.验证子项===point);assert(p&&w);if(!p.尚缺内容.length)continue;assert.deepEqual(p.规则标识,[rid]);
  const original=structuredClone(p);Object.assign(p,structuredClone(w),{场景标识:id,规则标识:[rid],源场景类型:'原占位分支对应义务逐项复核',说明:'保留原场景标识；主播退会与最终注销分别查询原批次，导入明细字段另有独立观察；公会更名及停用的名称、ID和金额逐项核对'});
  for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(b=>ids.includes(b)))rr.结果说明=p.用例契约.预期结果[0];}
  records.push({原分支场景:id,原始发现:original,当前条款:text,对应单结果:point,独立契约场景:[w.场景标识],条款全部义务复核:all.map(p=>({场景:p.场景标识,验证子项:p.验证子项})),复核说明:'原快照记录保留与字段保留逐项核对，全部列举场景已具备可准备数据和单一观察结果，不读取候选或Excel反填'});
 }
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'财务历史快照的当前原文义务逐原分支补齐，需重新绑定渲染',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});
if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'财务导入快照逐原分支独立复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({补齐原始分支:records.length}));
