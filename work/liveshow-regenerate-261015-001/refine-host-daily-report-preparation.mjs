import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const check=await runGeneratorPreflight(process.cwd()),base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/refine-host-daily-report-preparation.mjs',fixture=d+'/test-data/host-daily-events/dataset-template.json';
const from='已在后台选择启用违规类型、正常警告并填写原因后确认',to='已由用户在举报时选择当前启用违规类型，后台在对应工单详情选择警告并填写原因后确认';
const oldOrigin='所有工单均由不同普通测试账号在目标直播中通过正常举报提交',accountOrigin='本条直播工单R1由普通测试账号在目标直播中正常举报，账号工单R2由另一普通账号在H2公开主页正常举报';
const data=JSON.parse(await fs.readFile(fixture));let rows=0;
for(const row of data.场景){if(!row.准备要求.some(s=>s.includes(from)||s.includes(to)))continue;row.准备要求=row.准备要求.map(s=>{s=s.replace(from,to);return row.场景==='验证无直播关联的账号违规不增加违规场次'?s.replace(oldOrigin,accountOrigin):s;});rows++;}
assert.equal(rows,11);await fs.writeFile(fixture,JSON.stringify(data,null,2)+'\n');const sha=fingerprint(await fs.readFile(fixture));let contracts=0;
const review='复核举报详情实际字段后纠正准备中的动作归属：启用违规类型由普通用户提交举报时选择；管理员在对应工单详情选择警告并填原因确认，不增加后台再次选择违规类型的未证明控件。账号排除组的R2从公开主页正常账号举报产生，与直播中提交的R1区分，不把账号举报伪装成直播举报。实际工单、提交日、确认日和独立违规记录的统计数据及单一预期均不变，保留SC编号和原准备快照。';
console.log(await refineContracts('admin',p=>{if(!p.准备引用?.some(r=>r.路径===fixture))return;contracts++;p.举报准备复核??={原前置条件:structuredClone(p.用例契约.前置条件),原因:review};p.用例契约.前置条件=p.用例契约.前置条件.map(s=>{s=s.replace(from,to);return p.规则标识.includes('BR-C8A700733DD5CB')?s.replace(oldOrigin,accountOrigin):s;});for(const ref of p.准备引用)if(ref.路径===fixture)ref.SHA256=sha;if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});return review;}));assert.equal(contracts,18);
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'举报准备动作角色及实际字段修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({举报准备修正:rows,素材版本绑定:contracts});
