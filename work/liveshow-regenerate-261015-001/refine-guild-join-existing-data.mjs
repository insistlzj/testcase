import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/guild',script=b+'/refine-guild-join-existing-data.mjs',folder=d+'/test-data/join-existing-records',fixture=folder+'/dataset-template.json',readme=folder+'/README.md';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const base='执行公会长L1已正常登录并选中有权管理的启用公会G1，具有入会申请查看权限；独立记录实际公会ID、申请人U1实际用户ID、本次申请A1及实际提交记录，进入入会申请列表按本次U1和A1提交时间打开目标详情，不要求系统生成指定ID1001';
const stable='本次申请由U1经正常申请流程提交，独立保存原始材料和提交记录；本条观察期间无其他审核、重新申请、公会停用、账号或关系变化';
const pending='A1尚待公会初审，公会及平台均未审核；L1具有实际初审权限，本条从正常待审核申请开始，不能复用已经处理的申请再次审核';
const groups={
 guild:[base,stable,'独立保存A1正常提交的目标G1实际公会名称，与申请人昵称不同；不要求公会改名为GuildOne，也不以其他历史申请公会作为当前目标'],
 realname:[base,stable,'独立保存U1在本次A1原始材料中提交的姓名，该姓名与U1账号昵称不同；使用获准的正常测试资料，不将账号昵称当姓名'],
 phone:[base,stable,'独立保存U1在本次A1中正常提交的完整联系电话，该号码与账号绑定号码不同；采用获准测试号码，不强制使用示例国际号码或从详情页抄取预期'],
 pending:[base,stable,pending],
 passed:[base,stable,'A1已由有权限公会长正常初审通过，平台尚未终审，已独立保存成功记录；L1仍具有本公会初审权限，审核入口只读不能用缺少权限解释'],
 rejected:[base,stable,'A1已由有权限公会长正常初审驳回，已独立保存成功记录；L1仍具有本公会初审权限，审核入口只读不能用缺少权限解释'],
 noReason:[base,stable,'A1此前由有权限公会长正常点击驳回，清空理由后点击确认驳回成功；已独立保存该次无理由驳回记录，没有再次提交或从其他申请读取理由']
};
const map=new Map([
 ['SC-A04784B1AAA65F','guild'],['SC-57B98969C8FEE8','realname'],['SC-6E1FDD217D5527','realname'],['SC-582CEAD365719C','phone'],
 ['SC-F23615A1AB1189','pending'],['SC-A9A832EF7F3E21','pending'],
 ['SC-3C0F6A62226E72','passed'],['SC-57CFC22D1A93D7','passed'],['SC-1C81E699988B5D','rejected'],['SC-8AC8F81B086CA9','rejected'],
 ['SC-705E675AEBEB5D','noReason'],['SC-636A985B24E049','noReason'],
 ['SC-0DEB8EBCB8DA0A','pending'],['SC-4047FA9364B521','pending'],['SC-F75369281040EB','pending'],['SC-4D10E4A7CD566A','pending'],
 ['SC-377D61A44EFFDE','pending'],['SC-B5FB5D38C1619B','pending'],['SC-2D152C9DB168D3','pending'],['SC-416AE42663F16F','pending']
]);assert.equal(map.size,20);const c=await read('independent-source-contracts.json');for(const id of map.keys())assert(c.场景契约.find(p=>p.场景标识===id)?.用例契约);
const results=new Map([
 ['SC-A04784B1AAA65F','申请公会为独立提交记录中A1的目标G1实际名称'],
 ['SC-57B98969C8FEE8','姓名为独立原始材料中A1提交的姓名'],['SC-6E1FDD217D5527','姓名为独立原始材料中A1提交的姓名'],
 ['SC-582CEAD365719C','联系电话对应独立原始材料中A1提交的联系电话']
]);
const review='从当前MainBasis核对已有入会详情设计，保留原字段及状态覆盖，仅把系统ID1001、示例公会名称、姓名和电话换成正常流程独立留存的实际提交记录。姓名与昵称、材料电话与绑定电话分别准备可区分值，不把当前页面显示值反抄为预期。初审操作使用仍待初审且有真实初审权限的申请；已处理只读也保留初审权限，避免权限不足伪通过。无理由记录由正常空理由驳回形成，不改存储。所有实际身份、原始记录和执行结果留空；本轮没有实际申请或审核。原源场景和分支保留，同路径别名是否归并由原渲染门禁判断，不把字段检查当完整流程覆盖。';
const check=await runGeneratorPreflight(process.cwd()),data={性质:'本轮已有公会入会详情场景的正常记录准备，未执行',状态组:Object.entries(groups).map(([key,pre])=>({数据组:key,前置条件:pre,实际L1:null,实际G1:null,实际U1:null,实际A1:null,本次目标公会名称:null,本次材料姓名:null,本次材料电话:null,账号昵称:null,账号绑定电话:null,原始提交及审核记录:[],实际结果:null,测试结果:'未测'})),场景关联:[...map].map(([id,key])=>({场景标识:id,数据组:key,实际结果:null,测试结果:'未测'}))};
const db=JSON.stringify(data,null,2)+'\n';await fs.mkdir(folder,{recursive:true});await fs.writeFile(fixture,db,{flag:'wx'});await fs.writeFile(readme,'# 已有入会详情场景的正常数据\n\n二十条源场景保留编号。系统生成实际ID不强制为1001；目标公会名、姓名和联系电话均从本次申请的原始正常提交记录独立保存，而非复制待测详情页。姓名不同于账号昵称，材料电话不同于绑定号码；使用获准测试资料和号码。\n\n初审通过、驳回及未填理由均由正常审核操作形成，保留独立成功记录。用于只读验证时L1仍有初审权限；用于提交审核时每条准备新的待初审申请，不能连续重复审核同一已处理单。无理由使用正常清空输入并确认驳回。真实账号、申请、原始资料和执行结果留空，未执行业务。\n',{flag:'wx'});
console.log(await refineContracts('guild',p=>{const key=map.get(p.场景标识);if(!key)return;p.正常申请准备复核={原前置:structuredClone(p.用例契约.前置条件),原结果:structuredClone(p.用例契约.预期结果),原备注:structuredClone(p.用例契约.备注),说明:review};p.用例契约.前置条件=structuredClone(groups[key]);p.用例契约.备注=[`测试数据：正常数据组${key}见${fixture}；执行边界见${readme}`];p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(db)),位置:key,用途:'本轮正常原始申请和审核记录的独立准备，禁止定义业务规则'}];if(results.has(p.场景标识))p.用例契约.预期结果=[results.get(p.场景标识)];if(['SC-2D152C9DB168D3','SC-416AE42663F16F'].includes(p.场景标识))p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='点击确认'?'点击确认驳回':s);delete p.字段设计复核;return review;}));
const ds=await read('source-scenario-discovery.json');for(const p of ds.场景)if(results.has(p.场景标识)){p.正常材料准备复核={原结果:p.结果,说明:review};p.结果=results.get(p.场景标识);}await save('source-scenario-discovery.json',ds);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');for(const row of cov.逐项){const ids=new Map((row.分支基线||[]).map(p=>[p.标识,p.源场景标识]));let changed=false;for(const rr of row.结果基线||[]){if(rr.分支标识.length!==1)continue;const result=results.get(ids.get(rr.分支标识[0]));if(result){row.分支细化记录??=[];row.分支细化记录.push({原始结果基线:structuredClone(rr),原因:review});rr.结果说明=result;changed=true;}}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const mp=d+'/generation-input-manifest.json',m=await read('generation-input-manifest.json');for(const[path,role]of[[script,'执行工具'],[fixture,'本次派生产物'],[readme,'本次派生产物']])m.输入文件.push({路径:path,角色:role,内容类型:'本轮已有入会详情场景的正常申请记录复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({复核已有场景:20,实际执行业务:false});
