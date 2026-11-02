import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/review-application-source-scenes.mjs',check=await runGeneratorPreflight(process.cwd());
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [x,c,ds]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','source-scenario-discovery.json'].map(read));
const why='回读当前原文的并列状态及动作先后：公会审核中或平台审核中不是同时处于两阶段；公会驳回、平台驳回、平台失效是独立可重申状态；公会停用须与当时待审核阶段共同成立；失效本身不会自动跳转，须点击重新申请。保留原模型与原始场景条件，聚合原分支仍须逐结果核对，不把单一子场景代表全条件覆盖。';
const fixes=[
 ['BR-FF5D348CA0E9D1',{类型:'条件结果',条件:['公会审核中','平台审核中'],结果:'展示对应公会名称'}],
 ['BR-7F2852601A495B',{类型:'条件结果',条件:['公会驳回','平台驳回','平台失效'],结果:'显示“重新申请”'}],
 ['BR-54064B8627F4E1',{类型:'条件结果',条件:['申请公会停用且公会初审待审核申请失效','申请公会停用且平台终审待审核申请失效'],结果:'在对应节点展示“申请公会已停用”及失效时间，提示重新选择公会'}],
 ['BR-8C2CD8FCC95E6F',{类型:'条件结果',条件:['申请公会停用且申请处于公会初审待审核','申请公会停用且申请处于平台终审待审核'],结果:'本次申请已失效，不再审核'}],
 ['BR-AE67AFA227BAE5',{类型:'状态转换',触发:['未提交时点击去加入','驳回后点击重新申请','已失效后点击重新申请'],结果:['进入公会选择页'],显式因果:true,后续约束:'后续新申请正常提交后重新由公会审核，进入选择页本身不生成新单'}]
];
for(const[id,model]of fixes){const r=x.规则.find(r=>r.规则标识===id);assert(r&&!r.申请阶段建模复核);const e=r.来源[0],bytes=await fs.readFile(e.路径);assert.equal(fingerprint(bytes),e.SHA256);assert.equal(bytes.toString().split(/\r?\n/)[Number(e.位置.split(':').at(-1))-1].replace(/^\[当前批注原文\] /u,''),e.原文);r.申请阶段建模复核={原始模型:structuredClone(r.模型),依据:structuredClone(r.来源),说明:why};r.模型=model;r.建模状态='已结构化';r.建模说明='本轮按当前完整原文纠正阶段和触发条件，仅证明结构化语义；原聚合与新增具体场景的覆盖分别核对，不代表完整覆盖。';}
const conditions=new Map([
 ['SC-EC7BCEC337D39B',{条件:'公会审核中或平台审核中'}],
 ['SC-35C2B8B08BFCC7',{条件:'公会驳回或平台失效'}],['SC-6D6320F8E530C7',{条件:'平台驳回或平台失效'}],
 ['SC-26AA6F42858A42',{条件:'申请公会停用且公会初审待审核申请失效'}],['SC-2A99B3816A05DE',{条件:'申请公会停用且公会初审待审核申请失效'}],
 ['SC-C38A9A09B96362',{条件:'申请公会停用且平台终审待审核申请失效'}],['SC-1F2EF9A23445CE',{条件:'申请公会停用且平台终审待审核申请失效'}],
 ['SC-71CB5BCE1559C4',{条件:'申请公会停用且申请处于公会初审待审核'}],['SC-A761C73C763CF0',{条件:'申请公会停用且申请处于平台终审待审核'}],
 ['SC-9DB8C8059CEA5D',{触发:'未提交时点击去加入或驳回后点击重新申请'}],['SC-F9E69F3D1F46BD',{触发:'已失效后点击重新申请'}]
]);
for(const s of ds.场景){const condition=conditions.get(s.场景标识);if(!condition)continue;const p=c.场景契约.find(p=>p.场景标识===s.场景标识);assert(p&&!p.用例契约);s.申请阶段解析复核={原始条件:structuredClone(s.条件),原始参数:structuredClone(s.参数),原始结果:s.结果,说明:why};s.条件=condition;if(condition.条件&&s.参数)s.参数.condition=condition.条件;if(condition.触发&&s.参数)s.参数.trigger=condition.触发;s.聚合处理说明='当前原始分支的全部结果仍需按具体设计核对；不按单条部分观察清除缺口，不作为业务决定缺失。';}
const pick=description=>{const a=c.场景契约.filter(p=>p.场景===description&&p.准备引用?.some(e=>e.路径.includes('host-application-progress')));assert.equal(a.length,1);assert.equal(a[0].尚缺内容.length,0);return a[0];};
const pairs=[
 ...['SC-CEAFB106BFAA5A','SC-EA3E783724597E','SC-B7700792EB296E','SC-D5B68C40A37F73'].map(id=>[id,'验证未申请时按业务顺序展示成为主播流程']),
 ['SC-1AA03216F2EF72','验证未提交申请时提供加入入口'],
 ['SC-824658587A4B34','验证初审驳回后显示该次处理状态'],['SC-AD28F2D6FF20C8','验证初审驳回理由来自本次正常处理'],
 ['SC-7259444C3355AD','验证初审正常通过后自动进入平台审核'],['SC-281F96A0E66037','验证初审正常通过后自动进入平台审核'],
 ['SC-2B5FEFF16293C2','验证进入终审后保留公会通过状态'],['SC-BE46973CF8AD98','验证初审正常通过后自动进入平台审核']
];
const review='十一条原始原子结果逐条回读：四个步骤名称由同一次完整有序时间线观察覆盖；未提交加入入口、初审驳回状态与原因、初审通过后的两阶段状态分别绑定同一当前证据设计。3939与3951同义初审通过规则及3951两个节点结果允许关联同一完整结果观察，原规则和SC保留并补入自己的直接证据。没有将聚合时间、停止审核、重复提交和开播的组合限制、复合失效提示或多个重新申请条件归给单一子场景；这些原聚合继续保留，不冒充已完整处理。';
const replacements=new Map();for(const[id,description]of pairs){const old=c.场景契约.find(p=>p.场景标识===id),q=pick(description),scene=ds.场景.find(s=>s.场景标识===id);assert(old&&!old.用例契约&&scene);const p=structuredClone(q);Object.assign(p,{场景标识:id,规则标识:old.规则标识,来源:old.来源,页面:old.页面,源场景类型:old.源场景类型,入口证据:[...old.来源,...q.入口证据],来源解析复核:{原始契约:structuredClone(old),原始场景:structuredClone(scene),同义来源设计:q.场景标识,原因:review}});delete p.字段设计复核;replacements.set(id,p);}
await save('source-rule-extraction.json',x);console.log(await refineContracts('user',p=>{const q=replacements.get(p.场景标识);if(!q)return;Object.assign(p,q);return review;},{includeUnplanned:true}));
for(const s of ds.场景){const p=replacements.get(s.场景标识);if(!p)continue;s.来源解析复核={原始条件:structuredClone(s.条件),原始结果:s.结果,原因:review};s.结果=p.用例契约.预期结果[0];}await save('source-scenario-discovery.json',ds);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const map=new Map((row.分支基线||[]).map(p=>[p.标识,p.源场景标识]));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const p=replacements.get(map.get(rr.分支标识[0]));if(!p)continue;row.分支细化记录??=[];row.分支细化记录.push({原始结果基线:structuredClone(rr),原因:review});rr.结果说明=p.用例契约.预期结果[0];changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const rootPath=b+'/reviewed-state-transitions.json',root=JSON.parse(await fs.readFile(rootPath));for(const p of replacements.values()){if(!p.状态转换标识)continue;const s=root.状态转换.find(s=>s.状态转换标识===p.状态转换标识);assert(s);s.关联场景=[...new Set([...s.关联场景,p.场景标识])];for(const e of p.来源)if(!s.证据.some(v=>fingerprint(v)===fingerprint(e)))s.证据.push(e);}await fs.writeFile(rootPath,JSON.stringify(root,null,2)+'\n');
for(const end of['user','guild','admin']){const dir=b+'/'+end,sp=dir+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=root.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(end==='user'&&!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮申请阶段并列解析及当前原子场景关联复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({修正阶段模型:fixes.length,补足原始条件:conditions.size,绑定原始原子场景:pairs.length,删除场景:0});
