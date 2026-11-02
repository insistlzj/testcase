import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/guild',script=b+'/review-guild-host-entry-aliases.mjs',folder=d+'/test-data/host-management-lock',fixture=folder+'/dataset-template.json',readme=folder+'/README.md';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const check=await runGeneratorPreflight(process.cwd()),c=await read('independent-source-contracts.json'),ds=await read('source-scenario-discovery.json'),index=await read('mainbasis-page-index.json'),source='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(source),sha=fingerprint(bytes),lines=bytes.toString().split(/\r?\n/);
const proof=n=>({路径:source,SHA256:sha,位置:'MainBasis统一需求文档.md:'+n,原文:lines[n-1].replace(/^\[当前批注原文\] /u,'')});
for(const [n,word] of [[13439,'不可修改'],[13411,'不显示管理入口'],[13507,'只读'],[13519,'主播数据'],[15529,'关闭后公会不可修改']])assert(lines[n-1].includes(word));
const data={性质:'本轮正常平台权限锁定准备与空执行记录，未执行',锁定组:{正常方法:'主播H1正常申请加入启用公会G1，经公会初审、平台审核通过；平台直播权限保持开启。公会长具有G1管理权限。平台管理员在主播管理中按实际H1系统ID打开详情，仅关闭该主播的公会管理权限，正常确认保存并独立记录原操作；不封禁、不退会、不停用公会、不改库或替换接口响应。公会长随后重新打开该主播详情，观察权限锁定及开关可编辑性，不需要开播或送礼',实际G1系统ID:null,实际H1系统ID:null,正常申请及两端审核记录:[],平台权限操作原记录:[],实际提示:null,实际开关状态:null},测试结果:'未测'};
const db=JSON.stringify(data,null,2)+'\n';await fs.mkdir(folder,{recursive:true});await fs.writeFile(fixture,db,{flag:'wx'});await fs.writeFile(readme,'# 主播管理权限锁定\n\n未执行。先通过当前正常注册、入会和两段审核建立G1当前主播H1，再由平台管理员在自己的主播详情页关闭H1公会管理权限。独立保存实际账号、公会及主播系统ID、审批与权限操作原记录。准备完成后公会长只在公会端查看，不在公会步骤中扮演平台管理员。平台直播权限保持开启以隔离管理锁定，不要求直播、金币或收益。\n\n已退会分支沿用本轮member-relationship-records的退会详情组；当前批注明确不显示管理入口，因此检查无管理入口，不虚构一个可打开的只读开关。业绩导航沿用该目录的集合组当前主播H1，只打开主播数据，无需预造直播或收益。实际值执行时填写副本。\n',{flag:'wx'});
const replacements=new Map(),review='逐条回读当前主播详情的管理字段、交互与后台锁定来源。平台锁定可由正常后台操作准备；已退会无管理入口，不虚构只读开关；业绩点击后在主播数据页核对归属。原子来源保留原编号、来源和原条件快照；同义路径合并不增加业务事实，全部未执行。';
for(const id of ['SC-BB9AD3852AE8F8','SC-A83633C3DF6EFB']){
 const p=structuredClone(c.场景契约.find(p=>p.场景标识===id));assert(p?.用例契约);
 p.用例契约.前置条件=['公会长已登录当前可管理的启用公会（数据别名：G1）','目标主播账号（数据别名：H1）当前属于该公会，已独立记录实际系统ID','该主播的平台直播权限保持开启，公会管理权限已由平台关闭'];
 p.用例契约.操作步骤=['从主播列表的在会标签按实际系统ID找到该主播账号并打开详情','点击管理',id==='SC-BB9AD3852AE8F8'?'查看直播权限开关的可编辑状态':'查看直播权限说明'];
 p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(db)),位置:'锁定组',用途:'本轮正常权限状态准备及空记录，禁止定义业务规则'}];
 p.用例契约.备注=[`测试数据：正常准备与实际空记录见${fixture}的锁定组，准备方法见${readme}`];p.入口证据=[...(p.入口证据||[]),proof(15529)];replacements.set(id,p);
}
const nav=structuredClone(c.场景契约.find(p=>p.场景标识==='SC-5698785253008A'));assert(nav?.用例契约);nav.原始来源页面=nav.页面;nav.页面=['guild-host-data.html'];nav.入口=index.页面['guild-host-data.html'].file;
nav.用例契约.前置条件=['公会长已登录当前可管理的启用公会（数据别名：G1）','目标主播账号（数据别名：H1）当前属于该公会，已独立记录实际系统ID'];
nav.用例契约.操作步骤=['从主播列表的在会标签按实际系统ID找到该主播账号并打开详情','点击查看主播业绩','查看主播数据所属主播'];nav.用例契约.预期结果=['主播数据所属主播为该主播账号'];
const mp=d+'/test-data/member-relationship-records/dataset-template.json';nav.准备引用=[{路径:mp,SHA256:fingerprint(await fs.readFile(mp)),位置:'集合组',用途:'仅使用本轮当前H1关系和实际ID，禁止定义业务规则'}];nav.用例契约.备注=[`测试数据：使用${mp}集合组中的当前主播H1，不要求其他对照账号或业绩记录`];replacements.set(nav.场景标识,nav);
const pairs=[['SC-31296406B565F1','SC-BB9AD3852AE8F8'],['SC-56A8505C452CFC','SC-BB9AD3852AE8F8'],['SC-94F619D3B5D4F5','SC-8FBB6CC71F1204'],['SC-EA65DD00B2C70C','SC-5698785253008A']];
for(const [id,target]of pairs){const old=c.场景契约.find(p=>p.场景标识===id),q=replacements.get(target)||c.场景契约.find(p=>p.场景标识===target);assert(old&&!old.用例契约&&q?.用例契约);const p=structuredClone(q);Object.assign(p,{场景标识:id,规则标识:old.规则标识,来源:old.来源,源场景类型:old.源场景类型,原始来源页面:old.页面,入口证据:[...old.来源,...(q.入口证据||[])],来源解析复核:{原始契约:old,原始场景:structuredClone(ds.场景.find(s=>s.场景标识===id)),同义来源设计:target,说明:review}});replacements.set(id,p);}
console.log(await refineContracts('guild',p=>{const q=replacements.get(p.场景标识);if(q){Object.assign(p,q);return review;}},{includeUnplanned:true}));
const cs=await read('independent-source-contracts.json'),sem=await read('semantic-scenario-designs.json');
for(const p of cs.场景契约)if(replacements.has(p.场景标识)){
 const nav=p.页面[0]==='guild-host-data.html',left=p.用例契约.预期结果[0].includes('管理入口'),conditions=p.用例契约.前置条件.map((条件,i)=>({条件,用途:i?'状态隔离':'入口权限',必要性:!i?'公会长必须能查看当前公会记录才能执行本端路径':left?'原关系保留且已退会，决定只能查看历史详情而没有管理入口':nav?'当前主播关系和独立实际ID用于定位目标，并区分跳转后的主播归属':i===1?'当前关系和独立ID用于从在会列表定位目标主播':'平台直播权限开启而公会管理权限关闭，用于单独检验管理锁定',关联步骤:i?nav?[1,3]:left?[1,2]:[1,2,3]:[1]}));
 selectPreparation(p,conditions,{删去条件的影响:conditions.map(x=>x.必要性).join('；'),优先级判断:p.优先级依据});recordPreparationReview(p,review+'；'+conditions.map(x=>x.必要性).join('；'));sem.语义设计.find(s=>s.场景标识===p.场景标识).执行准备设计=structuredClone(p.执行准备设计);
}
await save('independent-source-contracts.json',cs);await save('semantic-scenario-designs.json',sem);
for(const s of ds.场景)if(replacements.has(s.场景标识)){s.来源解析复核={原始结果:s.结果,说明:review};s.结果=replacements.get(s.场景标识).用例契约.预期结果[0];}await save('source-scenario-discovery.json',ds);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const sm=new Map((row.分支基线||[]).map(p=>[p.标识,p.源场景标识]));let touch=false;for(const rr of row.结果基线||[]){const p=rr.分支标识.length===1&&replacements.get(sm.get(rr.分支标识[0]));if(p){row.分支细化记录??=[];row.分支细化记录.push({原始结果基线:structuredClone(rr),说明:review});rr.结果说明=p.用例契约.预期结果[0];touch=true;}}if(touch)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const m=await read('generation-input-manifest.json');for(const path of[fixture,readme])m.输入文件.push({路径:path,角色:'本次派生产物',内容类型:'本轮正常权限准备及空记录',允许定义业务规则:false});m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮主播锁定和业绩入口原子复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({源契约复核:replacements.size,实际业务执行:false});
