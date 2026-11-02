import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const [c,v,u]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(task+'/'+n))),updated=new Map();
for(const p of c.场景契约.filter(x=>/^(群主公告|群主编辑公告|群主有效公告|群主更新公告后F1成员)/.test(x.验证子项))){
 p.原公告入口设计??=structuredClone(p.用例契约);
 if(p.执行角色.startsWith('主播H1')){
  p.用例契约.前置条件.push('触发前H1本人已经处于F1群主群管理页，当前公告为旧公告甲，当前可见编辑公告入口；不假定粉丝团设置页存在群聊跳转');
  p.用例契约.操作步骤=p.用例契约.操作步骤.filter(s=>!['进入H1本人主播中心','点击粉丝团管理入口','进入F1群聊','点击群管理入口'].includes(s)).map(s=>s==='点击公告编辑弹窗关闭按钮'?'关闭当前公告编辑弹窗':s);
 }else p.用例契约.操作步骤=['查看U1本人当前F1成员群管理页公告'];
 updated.set(p.场景标识,p);
}
assert.equal(updated.size,13);
for(const row of v.逐项){let changed=false;for(const b of row.分支基线||[]){const p=updated.get(b.源场景标识);if(p){b.用例契约=structuredClone(p.用例契约);changed=true;}}if(changed){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'限定当前已具有明确所属群角色的实际群管理页面，不编写未经确认的粉丝团设置到群聊跳转或关闭按钮；保留原设计及场景标识',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}}
sealCoverageBranches(u,v);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',v);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path),script=family+'/refine-announcement-current-entry-contracts.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前公告页面可执行入口复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({复核新公告契约:updated.size}));
