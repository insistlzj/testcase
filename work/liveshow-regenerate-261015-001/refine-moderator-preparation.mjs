import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/refine-moderator-preparation.mjs',fixture=d+'/test-data/moderator-management-basics/dataset-template.json';
const check=await runGeneratorPreflight(process.cwd()),data=JSON.parse(await fs.readFile(fixture));
const review='前置必要性复核：撤销组的授权和关系保持仅约束本条撤销动作以外的变化，避免前置禁止本条操作。头像、标识和授权状态通过实际ID定位，不要求为其另行改为固定昵称；只有昵称字段组保留独立正常保存的具体昵称。保留原场景、步骤、结果和原始准备快照，更新数据引用及准备复核。';
const amend=(pre,n)=>pre.map(s=>s.replace('期间不取消关注或变更授权','除本条明确的取消房管动作外，期间不取消关注或变更授权').replace('期间无人撤权或失效','除本条明确的取消房管动作外，期间无人撤权或失效').replace(n.includes('列表昵称')?'__KEEP__':'，昵称已正常编辑审核保存为ManagerUser1',''));
for(const r of data.场景){r.准备分层复核??={原始准备:structuredClone(r.准备),原因:review};r.准备=amend(r.准备,r.场景);}
await fs.writeFile(fixture,JSON.stringify(data,null,2)+'\n');const digest=fingerprint(await fs.readFile(fixture));
console.log(await refineContracts('user',p=>{if(!p.准备引用?.some(e=>e.路径===fixture))return;p.准备分层复核??={原始前置:structuredClone(p.用例契约.前置条件),原因:review};p.用例契约.前置条件=amend(p.用例契约.前置条件,p.场景);for(const e of p.准备引用)if(e.路径===fixture)e.SHA256=digest;if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;},{includeUnplanned:true}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮房管管理前置与准备必要性复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);
