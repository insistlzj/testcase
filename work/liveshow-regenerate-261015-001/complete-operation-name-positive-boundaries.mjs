import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',script=base+'/complete-operation-name-positive-boundaries.mjs';
const check=await runGeneratorPreflight(process.cwd()),read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [extraction,index]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json'].map(read)),rule=extraction.规则.find(r=>r.规则标识==='BR-ED5D869CEA5DFC');
assert.equal(rule.条款,'必填，最多 30 字符');
const source=await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md');assert.equal(fingerprint(source),rule.来源[0].SHA256);
const proof=extraction.规则.filter(r=>['BR-B95F9761CF2DB6','BR-B1E43016E5C518','BR-2B9C65A64C30D9'].includes(r.规则标识)).flatMap(r=>r.来源);
const review='直接从当前名称必填及最多30字符条款设计1、29、30字符合法输入；每条使用完整合法创建资料及已核对唯一的登录账号，提交后在列表核对新账号完整名称，而非仅证明输入框接收文本。原有两账号名称与目标名称不同，排除误读已有记录；期间无其他创建删除或改名。各输入独立执行，数字只为本次边界测试数据，不新增业务阈值。名称的最小非空等价类与上限相邻及上限分别观察，不读取已有用例反推预期。';
function design(n){const name='甲'.repeat(n);const p=currentDesign(rule,index.页面['guild-operation-accounts.html'],{
 description:`验证${n}字符运营名称创建后完整保存`,point:'合法名称保存边界',
 pre:['公会长已登录当前可管理公会并有创建权限','当前公会仅有名称为运营甲、运营乙的两名运营账号，已记录其实际ID；期间没有其他创建、删除或名称修改','执行前生成并记录账号输入部分：Op加当前UTC时间的14位年月日时分秒，合计16位英文字母数字；准备人员已核对拼接固定后缀@op.test后的完整账号全平台未被使用',`已准备本轮有效PNG头像${d}/test-data/image-A.png`],
 steps:['进入创建运营账号','选择已准备的PNG头像',`输入名称${name}`,'输入已记录的账号输入部分','输入初始密码123456//','输入初始虚拟金币0','点击确认创建','进入运营账号列表',`查看名称为${name}的新账号完整名称`],
 result:`新增运营账号的完整名称为${name}`,data:[`名称为${n}个汉字甲组成的${name}；旧账号名称均不同于该测试名称`,'输入部分Op加14位UTC时间；固定后缀@op.test；初始密码123456//；初始虚拟金币0；每条独立准备唯一账号'],priority:'P2',priorityReason:'运营账号必填名称的合法边界与持久化结果',type:'功能需求',proof,review
 });p.页面=['guild-operation-accounts.html'];return p;}
const ids=new Map([['SC-4C3C4003C746DA',29],['SC-00971058BD0149',30]]);
console.log(await refineContracts('guild',p=>{const n=ids.get(p.场景标识);if(!n)return;const next=design(n);for(const key of ['页面','入口','入口证据','验证子项','场景','用例类型','优先级','优先级依据','用例契约'])p[key]=next[key];if(p.字段设计复核){p.字段设计复核.说明=review;p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});}return review;}));
console.log(await publishSourceContracts(d,r=>r.规则标识===rule.规则标识?[design(1)]:[],script));
console.log(await refineContracts('guild',()=>undefined));
const [contracts,cov,units]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(read));
for(const row of cov.逐项){const branches=(row.分支基线||[]).filter(b=>ids.has(b.源场景标识));if(!branches.length)continue;for(const branch of branches){const p=contracts.场景契约.find(p=>p.场景标识===branch.源场景标识);for(const r of row.结果基线)if(r.分支标识.includes(branch.标识))r.结果说明=p.用例契约.预期结果[0];}row.分支基线复核={说明:review,内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,cov);cov.语义复核={说明:'名称合法边界已补齐提交及保存观察；其他未设计来源继续保留',内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
await assertGeneratorPreflightCurrent(process.cwd(),check);
const m=await read('generation-input-manifest.json');for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save('generation-input-manifest.json',m);
