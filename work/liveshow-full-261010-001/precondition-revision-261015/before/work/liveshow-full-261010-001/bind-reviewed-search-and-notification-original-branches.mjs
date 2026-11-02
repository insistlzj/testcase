import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`,script=`${family}/bind-reviewed-search-and-notification-original-branches.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const specs=[
 ['BR-A13C7540F26078','按最近使用时间倒序、去重后最多 10 条',['最近使用时间降序','重复搜索仅移动历史条目','已有十条搜索历史全部保留','第十一条搜索淘汰最旧历史'],[['SC-088CC966266A05','已有十条搜索历史全部保留'],['SC-5CF293B7F53990','第十一条搜索淘汰最旧历史']]],
 ['BR-5E589C316381C2','提交关键词或点击历史词 -> 写入最近使用记录并进入搜索结果页',['首次提交昵称后记录本人历史','按用户昵称查找匹配账号','历史词入口去向','点击历史词更新最近顺序'],[['SC-0EB1B30F4D9EC2','首次提交昵称后记录本人历史'],['SC-7FF34E2E4BF981','历史词入口去向'],['SC-2A9286F9FBB768','点击历史词更新最近顺序']]],
 ['BR-97C18C2425575B','进入时按当前场次状态判断',['有效开播提醒进入关联H1本场直播','过期开播提醒进入原H1主页不进入新场','提醒列表打开后场次结束按点击时状态跳转'],[['SC-45B1CE89807AEC','提醒列表打开后场次结束按点击时状态跳转']]],
 ['BR-D7C7B221E9841B','主播开播时，仅向当时仍关注该主播且开启开播提醒的账号生成站内消息',['系统权限已开启仍生成站内开播提醒','提醒关闭不新增本站内记录','取关后不新增该主播开播记录','未关注且关闭提醒不生成站内记录'],[['SC-E0ABCEA87E73C4','系统权限已开启仍生成站内开播提醒']]]
];
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
for(const [rid,text,required,mappings]of specs){
 const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);const all=required.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid)));assert(all.every(Boolean));
 for(const [id,point]of mappings){
  const p=c.场景契约.find(p=>p.场景标识===id),w=all.find(p=>p.验证子项===point);assert(p&&w);if(!p.尚缺内容.length)continue;assert.deepEqual(p.规则标识,[rid]);
  const original=structuredClone(p);Object.assign(p,structuredClone(w),{场景标识:id,规则标识:[rid],源场景类型:'原占位分支对应义务逐项复核',说明:'逐一保留原场景标识，容量边界分别绑定10条与第11条；提交、历史跳转及最近使用分开观察；当前状态与生成条件另行核对全部指定路径'});
  for(const row of v.逐项){const ids=[];for(const b of row.分支基线||[])if(b.源场景标识===id){Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});ids.push(b.标识);touched.add(row.来源标识);}for(const rr of row.结果基线||[])if(rr.分支标识.some(b=>ids.includes(b)))rr.结果说明=p.用例契约.预期结果[0];}
  records.push({原分支场景:id,原始发现:original,当前条款:text,对应单结果:point,独立契约场景:[w.场景标识],条款全部义务复核:all.map(p=>({场景:p.场景标识,验证子项:p.验证子项})),复核说明:'当前条款的其他结果分别保留在对应来源分支，不把所有边界或动作绑定到同一排序用例，不读取候选或Excel反填'});
 }
}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'搜索容量与动作、开播提醒条件和点击时状态逐原分支补齐，需重新绑定渲染',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});
if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'搜索与开播提醒逐原分支独立复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({补齐原始分支:records.length}));
