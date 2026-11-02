import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {batchScope} from '../../scripts/validate-testcase-delivery.mjs';import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',batch=JSON.parse(await fs.readFile(family+'/batch.json')),metrics=JSON.parse(await fs.readFile(family+'/pipeline-metrics.json'));
assert.equal(batch.交付要求,'完整覆盖');assert.equal(fingerprint(batchScope(batch)),fingerprint(metrics.任务.交付范围));assert.notEqual(metrics.任务.状态,'已结束');
const record={时间:new Date().toISOString(),用户决定:'按当前已设计用例定稿，保留未覆盖清单，结束本轮（推荐）',原范围:batchScope(batch),原因:'用户明确接受本版部分覆盖作为最终交付；保留三端全部模块范围、需求待确认及未覆盖记录，不扩充新场景。单条用例质量门槛不变。',原始开始时间:metrics.任务.开始时间};
batch.交付要求='允许部分交付';for(const e of batch.端任务)e.工作簿='outputs/Luma Live-case/'+e.端名+'-全部模块-261014-最终版.xlsx';record.新范围=batchScope(batch);
metrics.任务.范围变更记录??=[];metrics.任务.范围变更记录.push(record);metrics.任务.交付范围=record.新范围;
await fs.writeFile(family+'/confirmed-final-edition-scope.json',JSON.stringify(record,null,2)+'\n');await fs.writeFile(family+'/batch.json',JSON.stringify(batch,null,2)+'\n');await fs.writeFile(family+'/pipeline-metrics.json',JSON.stringify(metrics,null,2)+'\n');console.log(JSON.stringify(record));
