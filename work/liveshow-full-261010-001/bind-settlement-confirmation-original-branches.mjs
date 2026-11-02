import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/admin`,script=`${family}/bind-settlement-confirmation-original-branches.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
const [rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),records=[];
// G8/G9 were specimen aliases. Use numeric specimen IDs so the test exercises
// absent account lookup rather than accidentally exercising ID input format.
for(const p of c.场景契约.filter(p=>['公会分成失败第8行配对ID与原因','公会分成失败第9行配对ID与原因','公会分成全部错误数据可复制'].includes(p.验证子项)))for(const key of ['前置条件','操作步骤','预期结果'])p.用例契约[key]=p.用例契约[key].map(s=>s.replaceAll('G8','80008').replaceAll('G9','80009'));
const validationRid='BR-AF309919DB04FE',validation=rules.规则.find(r=>r.规则标识===validationRid),negative=c.场景契约.find(p=>p.验证子项==='确认上传展示全部公会失败行号ID原因'&&!p.尚缺内容.length);assert.equal(validation.条款,'确认上传 -> 逐行校验公会 ID，不经过数据预览');assert(negative&&negative.规则标识.includes('BR-0F728D5E2D78BB'));
if(!negative.规则标识.includes(validationRid))negative.规则标识.push(validationRid);for(const e of validation.来源)if(!negative.来源.some(x=>fingerprint(x)===fingerprint(e)))negative.来源.push(e);
for(const e of validation.来源){const unit=u.find(x=>!x.风险&&x.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,validationRid,negative.场景标识,'confirmation-validation']).slice(0,16).toUpperCase()}`;if(row.分支基线?.some(b=>b.标识===id))continue;
 row.分支基线??=[];row.结果基线??=[];row.分支基线.push({标识:id,来源片段:validation.条款,执行角色:negative.执行角色,目标端:negative.目标端,入口:negative.入口,用例契约:negative.用例契约,尚缺内容:[],源场景标识:negative.场景标识,源规则标识:validationRid});row.分支.push({标识:id,来源片段:validation.条款,状态:'未覆盖',说明:'实际确认上传触发两行不存在公会ID的校验，分别保留每行失败信息'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:validation.条款,结果说明:negative.用例契约.预期结果[0],分支标识:[id]});touched.add(row.来源标识);
}
const specs=[
 ['BR-F3A01D28F3DB55','确认上传 -> 解析文件并校验全部主播 ID，不经过数据预览',['主播有效文件确认后不经过数据预览','确认上传反馈全部主播失败行号ID'],[['SC-96E78CCC216708','确认上传反馈全部主播失败行号ID'],['SC-7A0D592BCC9CFD','主播有效文件确认后不经过数据预览']]],
 [validationRid,validation.条款,['公会有效文件确认后不经过数据预览','确认上传展示全部公会失败行号ID原因'],[['SC-A0FC8C07FB71FB','确认上传展示全部公会失败行号ID原因'],['SC-7E42C2D8DFBE8A','公会有效文件确认后不经过数据预览']]],
 ['BR-0F728D5E2D78BB','失败 -> 显示行号、ID 和原因，支持复制',['公会分成失败第8行配对ID与原因','公会分成失败第9行配对ID与原因','公会分成全部错误数据可复制','确认上传展示全部公会失败行号ID原因'],[['SC-3055A093121A0A','公会分成失败第8行配对ID与原因'],['SC-61A4A572662567','公会分成失败第9行配对ID与原因'],['SC-9F0C886F47D003','公会分成全部错误数据可复制'],['SC-B7C4A89CC248ED','确认上传展示全部公会失败行号ID原因']]]
];
for(const [rid,text,points,mappings]of specs){assert.equal(rules.规则.find(r=>r.规则标识===rid).条款,text);const all=points.map(point=>c.场景契约.find(p=>p.验证子项===point&&!p.尚缺内容.length&&p.规则标识.includes(rid)));assert(all.every(Boolean));for(const [id,point]of mappings){const p=c.场景契约.find(p=>p.场景标识===id),w=all.find(p=>p.验证子项===point);assert(p&&w);if(!p.尚缺内容.length)continue;const original=structuredClone(p);Object.assign(p,structuredClone(w),{场景标识:id,规则标识:[rid],源场景类型:'分成确认上传与错误反馈原分支独立复核',说明:'实际确认上传、无数据预览、各失败行的ID及原因和复制分别保留单结果；不同合法与失败文件不拼接为一次执行'});records.push({原分支场景:id,原始发现:original,对应单结果:point,条款全部义务复核:all.map(p=>({场景:p.场景标识,验证子项:p.验证子项}))});}}
const affected=new Set([...specs.map(s=>s[0]),'BR-F74CAAE84AF03D']);
for(const row of v.逐项){let changed=false;for(const b of row.分支基线||[]){const p=c.场景契约.find(p=>p.场景标识===b.源场景标识);if(!p||p.尚缺内容.length||!p.规则标识.some(r=>affected.has(r)))continue;Object.assign(b,{执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]});changed=true;for(const rr of row.结果基线||[])if(rr.分支标识.includes(b.标识))rr.结果说明=p.用例契约.预期结果[0];}if(changed)touched.add(row.来源标识);}
for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'确认上传的ID校验、无预览和错误数据各结果按当前原文分别复核',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/source-only-branch-completion.json`,prior=await read(report);await save(report,{...prior,复核:[...prior.复核,...records]});if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'分成确认上传与反馈逐原分支复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({补齐原始确认上传分支:records.length}));
