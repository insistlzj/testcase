import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';

const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/repair-guild-navigation-source-scenes.mjs';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [contracts,discovery,extraction,index]=await Promise.all(['independent-source-contracts.json','source-scenario-discovery.json','source-rule-extraction.json','mainbasis-page-index.json'].map(read));
const raw=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md'),lines=raw.toString().split(/\r?\n/),digest=fingerprint(raw);
assert(lines[12456].includes('账号或密码错误'));assert(lines[14388].includes('保留输入'));
const review='逐条回读当前公会登录、选会、设置和改密来源，保留原始SC及原解析快照。只将相同角色、条件和单一结果的本轮独立设计回绑；账号错误明确采用实际不存在账号，密码错误采用已启用且有启用公会的账号，二者不混用。原始解析把“账号或密码错误”的账号截断时按原文纠正，不创建“账号”这一独立触发事件。保持登录页、错误提示和输入保留仍是各自单一结果。新设备会话立即失效、多结果父场景、失败请求准备及切换前已受理发币未由本批简单别名消除。登出用正常二次确认及原首页再访问观察会话清除，不宣称查看本地存储。未实际执行任何登录或密码修改。';
const pairs=[
 ['SC-EC371EFC5CBF35','SC-071596FAFD7FC9'],
 ['SC-D0A72458E805DE','SC-6ED7ECD21AFA81'],
 ['SC-27D6B74FD2C5EF','SC-8C197B5C5503BB'],
 ['SC-7765755D6DA87F','SC-BD11AB6E55D68F'],
 ['SC-EB1B09DDC81C2A','SC-6D944971014BFE'],
 ['SC-881FB98D23C1CE','SC-72AD603950C267'],
 ['SC-D1DDF5C4BB1DE6','SC-B61A5BC3B3295B'],
 ['SC-5F5F72CC5EF88A','SC-2C2175E5C7F60A'],
 ['SC-E78DD0FEB524CA','SC-3F1A0B58FA4C47'],
 ['SC-F16A4D0169A36A','SC-6A31B913EE91BF'],
 ['SC-A2498A60F47A7D','SC-70906A82D44AEE'],
 ['SC-5AE4A40FC6CC37','SC-94F33DFC316A8C'],
 ['SC-8BB35F59D20669','SC-0325A4F408FB82'],
 ['SC-83B89C402253CA','SC-3FB6CE2A397DC5'],
 ['SC-02151F6E5F0853','SC-EFA76C6A7B28F1'],
 ['SC-520D18D22730D4','SC-93658BC0082F82'],
 ['SC-50294133F23DB5','SC-F8CFA58A29D9DD'],
 ['SC-D17123741C18B9','SC-C6445DC589833C'],
 ['SC-0359E37BDFE1FA','SC-0995D38ADD49D7'],
 ['SC-C0BD7C272F48D9','SC-81C008F7EF042F'],
 ['SC-C36A6FB4C6B3C4','SC-393003407226FC'],
 ['SC-B33ADCD3982081','SC-00D4D6A5358EDA'],
 ['SC-01EE0119D5B0EA','SC-00752E83BA6293'],
 ['SC-6A182F62CCBAFB','SC-E4303DEC59C831'],
];
const replacements=new Map();
for(const [oldId,childId]of pairs){
 const old=contracts.场景契约.find(p=>p.场景标识===oldId),child=contracts.场景契约.find(p=>p.场景标识===childId),scene=discovery.场景.find(s=>s.场景标识===oldId);
 assert(old&&child&&scene&&!child.尚缺内容.length);assert.deepEqual(old.规则标识,child.规则标识);
 const p=structuredClone(child);
 if(p.页面?.includes('guild-login.html')&&!p.用例契约.前置条件.some(t=>/设备A|设备B|当前未登录|当前公会端未登录/.test(t)))p.用例契约.前置条件.unshift('当前公会端未登录任何账号');
 if(childId==='SC-BD11AB6E55D68F')p.用例契约.前置条件.push('该账号至少可管理一个启用公会，排除无可管理公会的准入干扰');
 if(childId==='SC-F8CFA58A29D9DD')p.用例契约.操作步骤=['进入账号设置','点击退出登录','点击二次确认弹窗的退出登录','重新打开公会首页入口'];
 // Keep the reviewed current child and its source alias identical for semantic deduplication.
 const revised=structuredClone(p);revised.来源解析复核??={原始契约:structuredClone(child),原因:review};replacements.set(childId,revised);
 Object.assign(p,{场景标识:oldId,来源:old.来源,源场景类型:old.源场景类型,来源解析复核:old.来源解析复核||{原始契约:structuredClone(old),原始场景:structuredClone(scene),同义来源设计:childId,原因:review}});
 replacements.set(oldId,p);
}
const newRows=[
 {id:'SC-CFF794C29A9815',template:'SC-8C197B5C5503BB',description:'验证不存在账号登录失败后停留登录页',point:'未知账号失败后的页面保持',result:'保持在公会登录页'},
 {id:'SC-D6A9645994E952',template:'SC-BD11AB6E55D68F',description:'验证错误密码登录失败后停留登录页',point:'密码错误后的页面保持',result:'保持在公会登录页'},
 {id:'SC-5E34EA6226E6BF',template:'SC-393003407226FC',description:'验证新密码格式错误后保留本次输入',point:'密码格式失败后的输入保留',steps:['进入修改密码页','输入当前密码Old1234!','输入新密码Ab1234!','输入确认新密码Ab1234!','点击确认修改','查看三个密码输入框'],result:'当前密码、新密码和确认新密码输入均保留'},
 {id:'SC-85B22474E70ED2',template:'SC-00D4D6A5358EDA',description:'验证新旧密码相同后保留本次输入',point:'密码重复失败后的输入保留',steps:['进入修改密码页','输入当前密码Old1234!','输入新密码Old1234!','输入确认新密码Old1234!','点击确认修改','查看三个密码输入框'],result:'当前密码、新密码和确认新密码输入均保留'},
];
for(const row of newRows){
 const old=contracts.场景契约.find(p=>p.场景标识===row.id),template=replacements.get(row.template)||contracts.场景契约.find(p=>p.场景标识===row.template),rule=extraction.规则.find(r=>r.规则标识===old.规则标识[0]);assert(old&&template&&rule);
 assert.deepEqual(old.规则标识,template.规则标识);
 const p=currentDesign(rule,index.页面[old.页面[0]],{description:row.description,point:row.point,pre:template.用例契约.前置条件,steps:row.steps||[...template.用例契约.操作步骤,'查看当前页面'],result:row.result,data:template.用例契约.备注,role:'公会长',priority:'P1',priorityReason:'认证失败不应进入受保护页面或丢弃待修正输入',type:'功能需求',review});
 Object.assign(p,{场景标识:row.id,来源:old.来源,源场景类型:old.源场景类型,来源解析复核:old.来源解析复核||{原始契约:structuredClone(old),原始场景:structuredClone(discovery.场景.find(s=>s.场景标识===row.id)),原因:review}});replacements.set(row.id,p);
}
assert.equal(pairs.length,24);assert.equal(newRows.length,4);
console.log(await refineContracts('guild',p=>{const next=replacements.get(p.场景标识);if(!next)return;Object.assign(p,next);if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;},{includeUnplanned:true}));
for(const scene of discovery.场景){const p=replacements.get(scene.场景标识);if(!p)continue;scene.来源解析复核??={原始条件:structuredClone(scene.条件),原始结果:scene.结果,原始参数:structuredClone(scene.参数),原因:review};scene.结果=p.用例契约.预期结果[0];}
await save('source-scenario-discovery.json',discovery);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');
for(const row of cov.逐项){const branches=new Map((row.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const p=replacements.get(branches.get(rr.分支标识[0]));if(!p||rr.结果说明===p.用例契约.预期结果[0])continue;row.分支细化记录??=[];row.分支细化记录.push({原因:review,原始结果基线:structuredClone(rr)});rr.结果说明=p.用例契约.预期结果[0];changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const rootPath=base+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath));
for(const [oldId,childId]of pairs){const p=replacements.get(oldId);if(!p.状态转换标识)continue;const state=root.状态转换.find(s=>s.状态转换标识===p.状态转换标识);assert(state?.关联场景.includes(childId));state.关联场景=[...new Set([...state.关联场景,oldId])];}
await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of ['user','guild','admin']){const dir=base+'/'+end,sp=dir+'/state-transition-baseline.json',state=JSON.parse(await fs.readFile(sp));state.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(state,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='guild'&&!m.输入文件.some(x=>x.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'公会原始来源场景逐条语义绑定与单结果设计',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({原场景补齐:pairs.length+newRows.length,新增单结果设计:newRows.length,删除场景:0});
