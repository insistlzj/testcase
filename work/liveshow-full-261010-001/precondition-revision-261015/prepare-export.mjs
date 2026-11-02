import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
import {validateTestcaseBatch,requireDeliverySatisfied,validateWorkbookExportPaths} from '../../../scripts/validate-testcase-delivery.mjs';
const family='work/liveshow-full-261010-001',dir=family+'/precondition-revision-261015';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const batch=await read(family+'/batch.json');
const original=await read(dir+'/before/'+family+'/batch.json');
assert.deepEqual(batch.目标端,original.目标端);assert.equal(batch.交付要求,original.交付要求);
for(const item of batch.端任务){
  item.工作簿=`outputs/Luma Live-case/${item.端名}-全部模块-261015-001.xlsx`;
  const file=item.任务目录+'/generation-input-manifest.json',m=await read(file);
  for(const p of ['scripts/precondition-quality.mjs',family+'/reviewed-preconditions.mjs',dir+'/build-workbook-overlay.mjs',dir+'/publish-workbooks.py',dir+'/prepare-export.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'本轮前置条件修订及保留原生结构的导出工具',允许定义业务规则:false});
  for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(file,m);
  await validateWorkbookExportPaths(path.resolve(item.任务目录),process.cwd(),path.resolve(item.任务目录,'final-testcases.json'),path.resolve(item.工作簿));
}
await save(family+'/batch.json',batch);
const result=await validateTestcaseBatch(path.resolve(family,'batch.json'),process.cwd());
requireDeliverySatisfied(result);
await save(dir+'/export-authorization.json',result);
console.log(JSON.stringify({状态:'导出前批次校验通过',交付性质:result.交付性质,交付要求满足:result.交付要求满足}));
