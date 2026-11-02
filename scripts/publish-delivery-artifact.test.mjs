import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {publishArtifact, publishDeliveryFile, assertStableDeliveryName} from './publish-delivery-artifact.mjs';
import {saveNewWorkbook, validateWorkbookExportPaths} from './validate-testcase-delivery.mjs';

test('Luma 覆盖工作簿和检查日志，不累加；检查失败保留旧版并清除临时产物', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(),'luma-overwrite-'));
  try {
    const output = path.join(root,'outputs/Luma Live-case/阶段性-用户App-全部模块.xlsx');
    const artifact = value => ({save:async file => {
      await fs.writeFile(file,value);
      await fs.writeFile(`${file}.inspect.ndjson`,value+' log');
    }});
    await saveNewWorkbook(artifact('old'),output);
    await saveNewWorkbook(artifact('new'),output);
    assert.equal(await fs.readFile(output,'utf8'),'new');
    assert.equal(await fs.readFile(`${output}.inspect.ndjson`,'utf8'),'new log');
    await assert.rejects(saveNewWorkbook(artifact('bad'),output,async()=>{throw new Error('输入变化');}),/输入变化/);
    assert.equal(await fs.readFile(output,'utf8'),'new');
    assert.equal(await fs.readFile(`${output}.inspect.ndjson`,'utf8'),'new log');
    assert.equal((await fs.readdir(path.dirname(output))).length,2);
    await publishArtifact(output,async file=>{
      await fs.writeFile(file,'pending');
      await assert.rejects(saveNewWorkbook(artifact('race'),output),/EEXIST/);
    });
    const task=path.join(root,'work/current/user');
    await fs.mkdir(task,{recursive:true});
    await fs.writeFile(path.join(root,'work/current/batch.json'),JSON.stringify({端任务:[{端名:'用户App',模块名称:'全部模块',任务目录:'work/current/user'}]}));
    await fs.writeFile(path.join(task,'generation-input-manifest.json'),JSON.stringify({项目名称:'Luma Live',最终用例JSON:'work/current/user/final.json'}));
    await validateWorkbookExportPaths(task,root,path.join(task,'final.json'),output,{stage:true});
    await assert.rejects(validateWorkbookExportPaths(task,root,path.join(task,'final.json'),output.replace('用户App','公会App'),{stage:true}),/固定文件名/);
    await assert.rejects(validateWorkbookExportPaths(task,root,path.join(task,'final.json'),output.replace('.xlsx','-261016-001.xlsx'),{stage:true}),/固定名称/);
  } finally {await fs.rm(root,{recursive:true,force:true});}
});

test('ZIP 和说明固定名称重复发布；损坏 ZIP 不替换原文件', async()=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'luma-package-'));
  try {
    const source=path.join(root,'source.md');
    await fs.writeFile(source,'old');
    const output=await publishDeliveryFile(root,'本轮交付说明.md',source);
    await fs.writeFile(source,'new');
    await publishDeliveryFile(root,'本轮交付说明.md',source);
    assert.equal(await fs.readFile(output,'utf8'),'new');
    const zip=path.join(root,'data.zip');
    execFileSync('python3',['-m','zipfile','-c',zip,source]);
    const destination=await publishDeliveryFile(root,'业务数据与准备文件-三端.zip',zip);
    const original=await fs.readFile(destination);
    await publishDeliveryFile(root,'业务数据与准备文件-三端.zip',zip);
    await fs.writeFile(zip,'broken');
    await assert.rejects(publishDeliveryFile(root,'业务数据与准备文件-三端.zip',zip));
    assert.deepEqual(await fs.readFile(destination),original);
    assert.equal((await fs.readdir(path.dirname(output))).length,2);
    for (const name of ['业务数据与准备文件-三端-261016-005.zip','本轮交付说明-261016-001.md','阶段性-用户App-全部模块-261016-001.xlsx','x.tmp.xlsx.inspect.ndjson']) assert.throws(()=>assertStableDeliveryName(name),/固定名称/);
    await assert.rejects(publishDeliveryFile(root,'../escape.md',source),/固定名称/);
  } finally {await fs.rm(root,{recursive:true,force:true});}
});
