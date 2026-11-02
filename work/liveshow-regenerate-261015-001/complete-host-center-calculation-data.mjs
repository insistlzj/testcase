import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/user',script=b+'/complete-host-center-calculation-data.mjs',check=await runGeneratorPreflight(process.cwd());
const review='保留已经逐人独立准备的正常关注和取关数据，并把同一公式输入的明确人数及单位补回具体测试数据。别名不能代替数学变量取值；每条分别写明今日新增关注和取关人数，公式、实际账号映射、步骤和最终值均不变。';let n=0;
console.log(await refineContracts('user',p=>{if(!['SC-632EB5CC8B3933','SC-AD1FE5FFA05B89','SC-A82CBA9C855385'].includes(p.场景标识))return;assert.equal(p.计算.变量.length,2);const [a,z]=p.计算.变量;assert.equal(a.名称,'follow');assert.equal(z.名称,'unfollow');p.具体数据补充复核={原备注:structuredClone(p.用例契约.备注),原因:review};p.用例契约.备注.push(`测试数据：所选今日新增关注${a.数值}人，取关${z.数值}人；均为不同普通用户的独立正常事件，无重复或其他关系变动`);if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});n++;return review;}));assert.equal(n,3);
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮涨粉独立输入人数及单位补充',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);
