import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/repair-guild-login-source-scenes.mjs';
const read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const discovery=await read('source-scenario-discovery.json'),longScene=discovery.场景.find(s=>s.场景标识==='SC-6E0D13752E20FA'),longValue=longScene.参数.输入值;assert.equal(longValue.length,21);assert(/[A-Za-z]/u.test(longValue)&&/\d/u.test(longValue));
const pairs=[['SC-46CD6CDB55A51A','SC-E8C08801CC9773','最小长度下界外7位'],['SC-6E0D13752E20FA','SC-345BE0A9F7CCB6','最大长度上界外21位'],['SC-5491013175A2D8','SC-9DF81789A36CD0','8位仅字母'],['SC-7A61EB176C072A','SC-B024752C717F0F','8位有效两类字符'],['SC-57A86022AAA08C','SC-142B66C0BCD991','20位有效两类字符']];
const readyIds=new Set(pairs.map(x=>x[1])),review='逐当前MainBasis12437、12441及12457行核对公会登录：保留有效启用账号及可管理公会，登录前明确未登录；错误输入只改变密码。7、8、20位及单一字符类型按同等价类代表绑定原场景，原参数和契约保留快照；最大无效边界用21位替代先前22位代表，保持字符类型有效，避免将格式错误混入长度测试。正向边界必须预先正常保存为当前实际密码，不能仅输入任意符合格式字符串就声称登录成功。原空密码场景补独立清空操作，不把账号留空。仅修复本轮独立来源设计，不读取候选或历史Excel，不增加业务规则，均未测。';
console.log(await refineContracts('guild',p=>{
 if(!readyIds.has(p.场景标识))return;
 p.登录准备复核??={原始契约:structuredClone(p.用例契约),原因:review};
 if(!p.用例契约.前置条件.includes('当前公会端未登录任何账号'))p.用例契约.前置条件.unshift('当前公会端未登录任何账号');
 if(p.场景标识==='SC-345BE0A9F7CCB6'){p.场景='验证输入21位密码登录公会端时返回凭证错误';p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.startsWith('输入密码')?'输入密码'+longValue:s);}
 if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;
}));
const contracts=await read('independent-source-contracts.json'),index=await read('mainbasis-page-index.json'),extraction=await read('source-rule-extraction.json'),oldIds=new Set(['SC-AEC6B373DA8668',...pairs.map(x=>x[0])]),replacements=new Map();
for(const [oldId,childId,dimension]of pairs){
 const old=contracts.场景契约.find(p=>p.场景标识===oldId),child=contracts.场景契约.find(p=>p.场景标识===childId),source=discovery.场景.find(s=>s.场景标识===oldId);assert(old&&child&&source);assert.equal(child.尚缺内容.length,0);
 const replacement=structuredClone(child);Object.assign(replacement,{场景标识:oldId,规则标识:old.规则标识,来源:old.来源,源场景类型:old.源场景类型,尚缺内容:[],来源解析复核:{原始场景:structuredClone(source),原始契约:structuredClone(old),同义来源设计:childId,维度:dimension,原因:review}});
 if(replacement.字段设计复核)replacement.字段设计复核.绑定SHA256=fingerprint({来源:replacement.来源,用例契约:replacement.用例契约,场景:replacement.场景,验证子项:replacement.验证子项});replacements.set(oldId,replacement);
}
const emptyId='SC-AEC6B373DA8668',oldEmpty=contracts.场景契约.find(p=>p.场景标识===emptyId),sourceEmpty=discovery.场景.find(s=>s.场景标识===emptyId),rule=extraction.规则.find(r=>r.规则标识==='BR-80533CDB022C16');
assert(oldEmpty&&sourceEmpty&&rule);const empty=currentDesign(rule,index.页面['guild-login.html'],{description:'验证公会长账号有效但密码为空时返回统一错误',point:'登录密码必填校验',pre:['当前公会端未登录任何账号','已通过正常管理流程创建并启用公会长C1，至少可管理一个启用公会；已独立记录C1实际登录账号，其他账号状态不变'],steps:['进入公会登录页','输入C1实际登录账号','清空密码','点击登录','查看登录提示'],result:'提示“账号或密码错误”',role:'公会长',priority:'P1',priorityReason:'公会身份认证不得接受缺少密码的凭证',type:'异常用例',proof:oldEmpty.来源,review});
Object.assign(empty,{场景标识:emptyId,规则标识:oldEmpty.规则标识,来源:oldEmpty.来源,源场景类型:oldEmpty.源场景类型,来源解析复核:{原始场景:structuredClone(sourceEmpty),原始契约:structuredClone(oldEmpty),维度:'空密码必填',原因:review}});replacements.set(emptyId,empty);
console.log(await refineContracts('guild',p=>{const replacement=replacements.get(p.场景标识);if(!replacement)return;Object.assign(p,replacement);return review;},{includeUnplanned:true}));
for(const scene of discovery.场景.filter(s=>oldIds.has(s.场景标识))){const p=replacements.get(scene.场景标识);scene.来源解析复核={原始条件:structuredClone(scene.条件),原始参数:structuredClone(scene.参数),原始结果:scene.结果,原因:review};const step=p.用例契约.操作步骤.find(s=>s.startsWith('输入密码')),value=step?step.slice('输入密码'.length):'';scene.条件={...scene.条件,输入值:value};scene.参数={...scene.参数,输入值:value,值:value};scene.结果=p.用例契约.预期结果[0];}
await save('source-scenario-discovery.json',discovery);
const cov=await read('requirement-coverage.json'),units=await read('requirement-units.json');
for(const row of cov.逐项){const ids=new Map((row.分支基线||[]).map(b=>[b.标识,b.源场景标识]));let changed=false;for(const result of row.结果基线||[]){if(result.分支标识.length!==1)continue;const p=replacements.get(ids.get(result.分支标识[0]));if(!p||result.结果说明===p.用例契约.预期结果[0])continue;row.分支细化记录??=[];row.分支细化记录.push({原因:review,原始结果基线:structuredClone(result)});result.结果说明=p.用例契约.预期结果[0];changed=true;}if(changed)row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:review,内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const m=await read('generation-input-manifest.json');if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮公会登录六条原始来源场景独立设计及同义绑定修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({原始场景补齐:6,删除场景:0});
