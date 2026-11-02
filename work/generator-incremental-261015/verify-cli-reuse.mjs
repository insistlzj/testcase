import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {designCurrentSourceContracts} from '../../scripts/design-source-contracts.mjs';
const root=await fs.mkdtemp(path.join(os.tmpdir(),'source-draft-incremental-'));
const task='work/liveshow-regenerate-261015-001/guild';
const manifestPath=`${task}/generation-input-manifest.json`;
const firstFile=`${task}/trial-one/auto-source-contracts.json`;
const save=async(file,data)=>{await fs.mkdir(path.dirname(path.join(root,file)),{recursive:true});await fs.writeFile(path.join(root,file),JSON.stringify(data,null,2)+'\n');};
try {
 const manifest=JSON.parse(await fs.readFile(manifestPath));
 const baseline=JSON.parse(await fs.readFile(manifest.MainBasis基线.路径));
 const files=new Set([manifestPath,manifest.MainBasis基线.路径,
  `${baseline.需求更新任务目录}/mainbasis-start.json`,...manifest.输入文件.map(e=>e.路径),
  ...baseline.上游.map(e=>e.路径),...baseline.同步记录.map(e=>e.路径)]);
 // Copy immutable fixtures, never edit or register anything in the paused task.
 for(const file of files){await fs.mkdir(path.dirname(path.join(root,file)),{recursive:true});await fs.copyFile(file,path.join(root,file));}
 await fs.cp('scripts',path.join(root,'scripts'),{recursive:true});
 const first=await designCurrentSourceContracts(root,task,firstFile);
 const entry={路径:firstFile,'SHA-256':hash(await fs.readFile(path.join(root,firstFile))),角色:'本次派生产物',内容类型:'自动草稿缓存',允许定义业务规则:false};
 manifest.输入文件.push(entry);await save(manifestPath,manifest);
 const next=await designCurrentSourceContracts(root,task,`${task}/trial-two/auto-source-contracts.json`,{reuse:firstFile});
 assert.equal(next.增量设计.复用草稿,263);assert.equal(next.增量设计.重建设计,0);
 assert.deepEqual(next.场景契约,first.场景契约);
 assert.equal(next.汇总.已语义复核,0);assert.equal(next.汇总.正式用例,0);
 await fs.appendFile(path.join(root,firstFile),' ');
 await assert.rejects(designCurrentSourceContracts(root,task,`${task}/corrupt/auto-source-contracts.json`,{reuse:firstFile}),/输入文件哈希不一致/);
 await fs.writeFile(path.join(root,firstFile),JSON.stringify(first,null,2)+'\n');
 manifest.输入文件.pop();await save(manifestPath,manifest);
 await assert.rejects(designCurrentSourceContracts(root,task,`${task}/unregistered/auto-source-contracts.json`,{reuse:firstFile}),/设计输入未正确登记/);
 await assert.rejects(fs.access(path.join(root,task,'corrupt/auto-source-contracts.json')));
 await assert.rejects(fs.access(path.join(root,task,'unregistered/auto-source-contracts.json')));
 const report={说明:'临时独立根目录复制当前公会端及MainBasis证据，实际调用完整入口及pre-generate；测试结束删除临时副本，原任务不修改。',复用结果:next.增量设计,公共测试数:next.生成前检查.公共反例检查.测试数,全部草稿一致:true,登记哈希损坏拒绝:true,未登记拒绝:true,失败不保存文件:true};
 await fs.writeFile('work/generator-incremental-261015/cli-reuse-verification.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}finally{await fs.rm(root,{recursive:true,force:true});}
