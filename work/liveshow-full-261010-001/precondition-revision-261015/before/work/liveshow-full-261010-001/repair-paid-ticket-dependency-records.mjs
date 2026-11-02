import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=family+'/user',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,x)=>fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const [c,v,u]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(task+'/'+n)));
const corrected=new Map();
for(const p of c.场景契约.filter(x=>x.验证子项?.startsWith('已购票观众被踢出')||['已购票场次结束显示本场关闭状态','本场结束旧门票不提供新场次准入'].includes(x.验证子项))){
 p.原依赖记录??=structuredClone({用例类型:p.用例类型,用例契约:p.用例契约,外部配合:p.外部配合});
 p.场景=p.验证子项.startsWith('已购票观众被踢出')?'验证已购票观众在本场踢出后的观看资格和准入变化':'验证本场结束后已购门票的观看资格及下一场准入';
 p.用例类型='业务流程';const ext=p.外部配合[0];
 if(p.验证子项.startsWith('已购票观众被踢出'))p.用例契约.前置条件[2]='外部配合：所属主播H1'+ext.动作+'，处置已成功同步，S1继续直播；U1客户端保持原在线会话接收该处置，尚未执行其他操作';
 const evidence=[...p.来源,...p.入口证据];ext.证据=evidence.map((e,i)=>e.页面==='live-room-host.html'&&e.原文.includes('二次确认后执行')?i:-1).filter(i=>i>=0);assert.ok(ext.证据.length);corrected.set(p.场景标识,p);
}
assert.equal(corrected.size,29);
for(const row of v.逐项){let changed=false;for(const b of row.分支基线||[]){const p=corrected.get(b.源场景标识);if(!p)continue;b.用例契约=structuredClone(p.用例契约);changed=true;}if(changed){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'修正本轮新门票踢出设计的合法类型、外部动作前置及来源索引；保持原SCID和原依赖记录，不改变业务预期',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}}
sealCoverageBranches(u,v);await save(task+'/independent-source-contracts.json',c);await save(task+'/requirement-coverage.json',v);
for(const end of ['user','guild','admin']){const path=family+'/'+end+'/generation-input-manifest.json',m=await read(path),script=family+'/repair-paid-ticket-dependency-records.mjs';if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮门票踢出设计依赖格式修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(path,m);}
console.log(JSON.stringify({修正契约:corrected.size}));
