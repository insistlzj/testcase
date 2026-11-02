import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/review-guild-password-boundaries.mjs',check=await runGeneratorPreflight(process.cwd());
const [c,x,index]=await Promise.all(['independent-source-contracts.json','source-rule-extraction.json','mainbasis-page-index.json'].map(async n=>JSON.parse(await fs.readFile(d+'/'+n))));
const awaitedBytes=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md');
const seed=c.场景契约.find(p=>p.场景==='验证合法新密码A1234567修改后可登录');assert(seed);
const password='A12345678',invalid='Ab123456789012345678!';assert.equal(password.length,9);assert.equal(invalid.length,21);
console.log(await publishSourceContracts(d,r=>{
 if(r.规则标识!=='BR-B62BC230DCB61F')return[];
 assert.equal(fingerprint(awaitedBytes),r.来源[0].SHA256);
 const p=currentDesign(r,index.页面['guild-switch.html'],{description:'验证9位合法新密码修改后可登录',point:'合法密码生效边界',pre:seed.用例契约.前置条件,steps:seed.用例契约.操作步骤.map(s=>s.replaceAll('A1234567',password)),result:'当前页面为选择公会',priority:'P2',priorityReason:'密码最小长度加一的合法边界',type:'功能需求',state:seed.状态转换,proof:seed.入口证据,review:'从当前8至20位且至少两类字符的密码规则选择9位字母数字组合，与8、19、20位边界共同核对新凭证生效。只复用本轮源设计的执行准备和路径，不读取用例；当前业务规则仍逐条来自同哈希MainBasis。'});p.页面=['guild-switch.html'];p.状态转换标识=seed.状态转换标识;p.投影类型='触发动作';p.投影依据={触发操作步骤:p.用例契约.操作步骤.slice(1,5),结果观察端:['公会App']};return[p];
},script));
console.log(await refineContracts('guild',p=>{
 let reason;
 if(p.场景标识==='SC-3DC7D0B39384A6'){const old='Ab1234567890123456789!';p.场景=p.场景.replaceAll(old,invalid);p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s.replaceAll(old,invalid));reason='将长度等价类22位收紧为最大值加一的21位，明确20位上限的相邻无效边界；保留提示规则的单一断言和原场景标识。';}
 if(p.场景标识==='SC-D9D56D781839D1'){p.页面=['guild-login.html'];p.入口=index.页面['guild-login.html'].file;p.用例契约.前置条件=['平台创建的实际公会长账号已启用，当前已登录并选择可管理的启用公会；执行前记录完整登录账号，当前密码为Old1234!；期间无其他账号、密码、关系或会话变更'];p.入口证据.push(...x.规则.filter(r=>r.规则标识==='BR-FC4E573C5598AB').flatMap(r=>r.来源));reason='本条最终观察旧密码登录错误，观察位置属于公会登录页；修正页面、模块归属及实际账号准备，不改变旧密码失效预期。';}
 if(reason&&p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return reason;
}));await assertGeneratorPreflightCurrent(process.cwd(),check);
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const p=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
