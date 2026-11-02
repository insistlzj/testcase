import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {validateTestcaseBatch,requireDeliverySatisfied,validateWorkbookExportPaths} from '../../../scripts/validate-testcase-delivery.mjs';
const f='work/liveshow-full-261010-001',r=f+'/execution-readiness-261015';
const batch=JSON.parse(await fs.readFile(f+'/batch.json')),before=JSON.parse(await fs.readFile(r+'/before/'+f+'/batch.json'));
assert.deepEqual(batch.目标端,before.目标端);assert.equal(batch.交付要求,before.交付要求);
for(const end of batch.端任务){end.工作簿=`outputs/Luma Live-case/${end.端名}-全部模块-261015-002.xlsx`;await validateWorkbookExportPaths(path.resolve(end.任务目录),process.cwd(),path.resolve(end.任务目录,'final-testcases.json'),path.resolve(end.工作簿));}
await fs.writeFile(f+'/batch.json',JSON.stringify(batch,null,2)+'\n');
const checked=await validateTestcaseBatch(path.resolve(f,'batch.json'));requireDeliverySatisfied(checked);
await fs.writeFile(r+'/publication-authorization.json',JSON.stringify(checked,null,2)+'\n');
console.log(JSON.stringify({交付要求满足:checked.交付要求满足,交付性质:checked.交付性质}));
