import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/repair-settings-source-scenes.mjs';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [contracts,discovery,extraction,index]=await Promise.all(['independent-source-contracts.json','source-scenario-discovery.json','source-rule-extraction.json','mainbasis-page-index.json'].map(read));
const review='回读当前设置页原文，逐条绑定角色、账号状态、入口和单一观察结果相同的本轮设计。密码手机号、邮箱各自独立准备，第三方限制只采用两者均未绑定，不把解析截断的“邮箱”误作禁止设置密码的独立条件。隐私政策入口是固定页面功能，不要求先准备“包含隐私政策的记录”。倒计时起始值与唯一取消按钮拆开观察，保留原始复合设计快照及全部来源SC。正常注销流程只沿原需求描述的余额、确认、十秒倒计时执行，未实际申请删除；不将演示交替状态、后台账本观察、通知缺少观察窗口或实际删除结果强行填成已覆盖。';
const pairs=[
 ['SC-4873BD20BBDEA4','SC-3C3E9AC9CD9E2A'],
 ['SC-D64B68936F0720','SC-870E7144941734'],
 ['SC-DBC524BE334845','SC-963BEFE0C1240B'],
 ['SC-0A34254B017A22','SC-122371F90F669F'],
 ['SC-47CE6209124A21','SC-2F19086DF1065B'],
 ['SC-1BF8B1CB2EB0F3','SC-13EE756B6ABE6A'],
 ['SC-CFE70F744A8287','SC-8596A2956A4E25'],
 ['SC-D8E1DA65DB6B7C','SC-A42FC2E5FD2115'],
 ['SC-EA34D9C9FF34CA','SC-9C1F62E1D5E96A'],
 ['SC-64FC6C0134A547','SC-BE4712E262FFA9'],
 ['SC-0D99C45D3A4A83','SC-1D631A4488013A'],
 ['SC-EFAC27B732C3B9','SC-00D102415AF32E'],
 ['SC-B9B84AF2D92996','SC-A4E9D3F4EC9DD3'],
];
const replacements=new Map();
for(const [oldId,childId]of pairs){
 const old=contracts.场景契约.find(p=>p.场景标识===oldId),child=contracts.场景契约.find(p=>p.场景标识===childId),scene=discovery.场景.find(s=>s.场景标识===oldId);assert(old&&child&&scene&&(!child.尚缺内容.length||childId==='SC-A4E9D3F4EC9DD3'));assert.deepEqual(old.规则标识,child.规则标识);
 const p=structuredClone(child);
 if(childId==='SC-A4E9D3F4EC9DD3'){assert(child.尚缺内容.every(s=>s==='目标对象数据与实际进入路径尚待具体化；字段存在草稿不得替代可执行准备'));p.用例契约.前置条件=['普通用户已登录当前正常账号，可正常打开设置'];p.场景='验证用户可在设置中找到隐私政策入口';p.验证子项='协议入口的政策类型';p.尚缺内容=[];}
 if(childId==='SC-122371F90F669F')p.用例契约.前置条件=['普通用户已通过原第三方账号正常登录','当前账号未绑定手机号且未绑定邮箱，尚未设置登录密码'];
 const revised=structuredClone(p);revised.来源解析复核??={原始契约:structuredClone(child),原因:review};replacements.set(childId,revised);
 Object.assign(p,{场景标识:oldId,来源:old.来源,源场景类型:old.源场景类型,来源解析复核:old.来源解析复核||{原始契约:structuredClone(old),原始场景:structuredClone(scene),同义来源设计:childId,原因:review}});replacements.set(oldId,p);
}
const originalCountdown=contracts.场景契约.find(p=>p.场景标识==='SC-E240F206F3DBB5');assert(originalCountdown&&!originalCountdown.尚缺内容.length);
const rows=[
 {id:'SC-1058A50CDD4079',description:'验证注销二次确认后倒计时从十秒开始',point:'注销等待时间的起始值',steps:['进入设置页','点击注销账号','点击确认注销','查看新弹窗倒计时的起始值'],result:'倒计时起始值为10秒'},
 {id:'SC-BC145AF5956E3C',description:'验证注销倒计时期间仅提供取消操作',point:'倒计时内的可操作按钮集合',steps:['进入设置页','点击注销账号','点击确认注销','查看新弹窗可操作按钮'],result:'新弹窗可操作按钮集合仅为[取消]'},
];
for(const row of rows){const old=contracts.场景契约.find(p=>p.场景标识===row.id),rule=extraction.规则.find(r=>r.规则标识===old.规则标识[0]);assert.deepEqual(old.规则标识,originalCountdown.规则标识);const p=currentDesign(rule,index.页面['settings.html'],{description:row.description,point:row.point,pre:['普通用户已正常登录，当前账号尚未申请注销','本条开始前金币余额为0，执行期间无余额或注销状态并发变更'],steps:row.steps,result:row.result,role:'用户',priority:'P1',priorityReason:'注销提交前必须提供规定等待和取消机会',type:'功能需求',review});Object.assign(p,{场景标识:row.id,源场景类型:old.源场景类型,来源解析复核:old.来源解析复核||{原始契约:structuredClone(old),原始场景:structuredClone(discovery.场景.find(s=>s.场景标识===row.id)),原因:review}});replacements.set(row.id,p);}
const countdown=structuredClone(replacements.get(rows[0].id));Object.assign(countdown,{场景标识:originalCountdown.场景标识,源场景类型:originalCountdown.源场景类型,来源:originalCountdown.来源,来源解析复核:originalCountdown.来源解析复核||{原始契约:structuredClone(originalCountdown),原因:review,拆分结果场景:rows.map(r=>r.id)}});replacements.set(countdown.场景标识,countdown);
console.log(await refineContracts('user',p=>{const next=replacements.get(p.场景标识);if(!next)return;Object.assign(p,next);if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;},{includeUnplanned:true}));
for(const scene of discovery.场景){const p=replacements.get(scene.场景标识);if(!p)continue;scene.来源解析复核??={原始条件:structuredClone(scene.条件),原始结果:scene.结果,原始参数:structuredClone(scene.参数),原因:review};scene.结果=p.用例契约.预期结果[0];}await save('source-scenario-discovery.json',discovery);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');
for(const row of cov.逐项){const byBranch=new Map((row.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const p=replacements.get(byBranch.get(rr.分支标识[0]));if(!p||rr.结果说明===p.用例契约.预期结果[0])continue;row.分支细化记录??=[];row.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=p.用例契约.预期结果[0];changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const rootPath=base+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath));for(const [oldId,childId]of pairs){const p=replacements.get(oldId);if(!p.状态转换标识)continue;const state=root.状态转换.find(s=>s.状态转换标识===p.状态转换标识);assert(state?.关联场景.includes(childId));state.关联场景=[...new Set([...state.关联场景,oldId])];}await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of ['user','guild','admin']){const dir=base+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='user'&&!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'设置页原始场景语义绑定与注销复合结果拆分',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({原场景补齐:pairs.length+rows.length,拆分复合设计:1,删除场景:0});
