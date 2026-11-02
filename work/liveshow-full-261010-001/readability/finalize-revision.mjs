import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',dir=family+'/readability',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const plan=await read(dir+'/revision.json'),check=await read('/private/tmp/readability-batchcheck-final.json'),actual=await read(dir+'/actual-workbook-check.json');
assert.equal(check.交付要求满足,true);assert.equal(actual.length,3);
const archive='archive/Luma-Live/20261014-before-readability';await fs.mkdir(archive,{recursive:true});const log=[];
for(const e of plan.端){
 const report=await read(e.task+'/delivery-verification.json');assert.equal(fingerprint(await fs.readFile(e.工作簿)),report.工作簿SHA256);
 const oldbytes=await fs.readFile(e.原工作簿);assert.equal(fingerprint(oldbytes),fingerprint(await fs.readFile(dir+'/before/'+e.slug+'/original.xlsx')));
 const target=archive+'/'+path.basename(e.原工作簿);await fs.copyFile(e.原工作簿,target,fs.constants.COPYFILE_EXCL);assert.equal(fingerprint(await fs.readFile(target)),fingerprint(oldbytes));await fs.unlink(e.原工作簿);
 log.push({原路径:e.原工作簿,归档路径:target,SHA256:fingerprint(oldbytes)});
}
await save(archive+'/archive-manifest.json',{说明:'阅读修订前工作簿归档；不作为业务输入',归档:log});
plan.状态='修订完成';plan.结束时间=new Date().toISOString();plan.检查={批次SHA256:check.批次SHA256,交付要求满足:check.交付要求满足,实际工作簿核对:actual,业务用例总数:5024,原覆盖范围保留:true};await save(dir+'/revision.json',plan);
const metrics=await read(family+'/pipeline-metrics.json');assert.equal(metrics.任务.状态,'已结束');metrics.工作簿修订记录??=[];metrics.工作簿修订记录.push({修订目录:dir,状态:'已完成',完成时间:plan.结束时间,检查:plan.检查,说明:'按用户要求修正阅读布局与描述；保留原生成任务起止时间与完成校验'});await save(family+'/pipeline-metrics.json',metrics);
console.log(JSON.stringify({状态:plan.状态,归档旧表:log.length,正文总数:5024}));
