import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/correct-host-confirmation-extraction.mjs',p=d+'/source-rule-extraction.json',check=await runGeneratorPreflight(process.cwd());
const x=JSON.parse(await fs.readFile(p)),r=x.规则.find(v=>v.规则标识==='BR-2251A4D4F790C2');assert(r);assert.equal(r.条款,'设置或取消房管、禁言或恢复发言、踢出 -> 使用同一确认弹窗');assert.deepEqual(r.模型.触发,['设置','取消房管','取消禁言','恢复发言','恢复踢出']);
const source=r.来源[0],bytes=await fs.readFile(source.路径);assert.equal(fingerprint(bytes),source.SHA256);assert.equal(bytes.toString().split(/\r?\n/)[Number(source.位置.split(':').at(-1))-1].replace(/^\[当前批注原文\] /,''),source.原文);
r.并列动作建模复核={原始模型:structuredClone(r.模型),依据:structuredClone(r.来源),说明:'按当前明确原文纠正并列动作词组：设置只补足房管宾语，不将取消或恢复跨越顿号传播；本轮语义设计已独立采用五个真实动作，不以自动解析错误新增业务。保留原始模型作回退。'};r.模型.触发=['设置房管','取消房管','禁言','恢复发言','踢出'];r.建模说明+='；本轮逐条语义复核已纠正并列动作词误展开，详见并列动作建模复核。';await fs.writeFile(p,JSON.stringify(x,null,2)+'\n');
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前正式原文的并列处置动作提取纠错，保留原模型',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({规则:r.规则标识,当前动作:r.模型.触发,业务需求正文变更:false});
