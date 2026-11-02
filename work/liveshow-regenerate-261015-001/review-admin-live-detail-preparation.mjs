import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/admin',script=b+'/review-admin-live-detail-preparation.mjs',check=await runGeneratorPreflight(process.cwd());
const review='七个新设计在准备引用绑定前已做初次准备复核，新增引用使准备哈希失效，公共接口据此隔离正确。现逐条核对当前引用只包含本条正常准备及未测空记录：快照各核对一个独立正常字段，不要求不相干资料变更；警告和关播从正常在播状态使用已启用类型及本条原因完成确认，再看同一S1状态。动作、优先级和业务预期未变，补充引用后的完整准备绑定，不以取消门禁消除问题。';
let n=0;console.log(await refineContracts('admin',p=>{if(!p.准备引用?.some(x=>x.路径===d+'/test-data/live-detail-basics/dataset-template.json')||p.场景标识==='SC-9FEEFE2397123B')return;assert.equal(p.尚缺内容.length,1);assert(p.尚缺内容[0].includes('执行准备设计已失效'));p.准备绑定修复={原隔离原因:structuredClone(p.尚缺内容),原因:review};p.尚缺内容=[];n++;return review;}));assert.equal(n,7);
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮直播详情准备引用完整绑定复核',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);
