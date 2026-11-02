import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {startTask, finishTask, startStage, finishStage, skipStage, readMetrics, validateMetrics, summarizeMetrics, requiredStages} from './pipeline-metrics.mjs';

test('批次计时命令不会因交付检查循环导入而退出并遗留锁', async () => {
  const task = await fs.mkdtemp(path.join(os.tmpdir(), 'metrics-cli-'));
  try {
    await fs.writeFile(path.join(task, 'batch.json'), JSON.stringify({schemaVersion:'1.0', 项目目录:'project', 目标端:['用户App'], 交付要求:'允许部分交付', 端任务:[{端名:'用户App', 模块名称:'全部模块', 任务目录:'work/task/user'}]}));
    const output = execFileSync(process.execPath, ['scripts/pipeline-metrics.mjs', 'task-start', task], {encoding:'utf8', timeout:10000});
    assert.equal(JSON.parse(output).状态, '进行中');
    execFileSync(process.execPath, ['scripts/pipeline-metrics.mjs', 'start', task, 'generate-dedup'], {encoding:'utf8', timeout:10000});
    const finished = JSON.parse(execFileSync(process.execPath, ['scripts/pipeline-metrics.mjs', 'finish', task, 'generate-dedup'], {encoding:'utf8', timeout:10000}));
    assert.equal(finished.状态, '已完成');
    assert.equal(finished.执行衔接.允许结束任务, false);
    assert.equal((await readMetrics(task)).阶段[0].执行衔接, undefined);
    assert.equal((await readMetrics(task)).任务.状态, '进行中');
    await assert.rejects(fs.stat(path.join(task, 'pipeline-metrics.json.lock')), {code:'ENOENT'});
  } finally { await fs.rm(task, {recursive:true, force:true}); }
});

test('返工保留全部尝试；失败、中断和缺失阶段不能冒充任务完成', async () => {
  const task = await fs.mkdtemp(path.join(os.tmpdir(), 'pipeline-metrics-'));
  try {
    await startTask(task);
    await assert.rejects(startTask(task), /不得重置/);
    await startStage(task, 'semantic-read', {输入数量:2});
    await assert.rejects(startStage(task, 'semantic-read'), /仍在进行中/);
    await assert.rejects(finishStage(task, 'semantic-read', {开始时间:'伪造时间'}), /不能覆盖时间/);
    await assert.rejects(finishStage(task, 'semantic-read', {状态:'中断',原因:'仍有生成缺口等待续办'}), /生成未完成应继续/);
    await assert.rejects(finishStage(task, 'semantic-read', {状态:'中断',原因:'服务离线',中断类型:'外部阻塞'}), /中断依据/);
    assert.equal((await readMetrics(task)).阶段[0].状态, '进行中');
    await finishStage(task, 'semantic-read', {状态:'中断',原因:'恢复实际中断的尝试',中断类型:'恢复历史中断',中断依据:'测试夹具模拟上次进程退出',影响范围:'本阶段',恢复条件:'本轮立即续办'});
    await assert.rejects(finishTask(task), /阶段缺失或尚未完成/);
    await assert.rejects(startStage(task, 'semantic-read'), /返工原因/);
    await startStage(task, 'semantic-read', {原因:'修复解析后继续当前来源',输入数量:2});
    await finishStage(task, 'semantic-read', {输出数量:2});
    await assert.rejects(finishStage(task, 'semantic-read'), /已结束/);
    for (const stage of requiredStages.filter(name=>name!=='semantic-read')) {
      if (stage === 'history-compare') await skipStage(task, stage, '不适用：用户禁用');
      else { await startStage(task,stage); await finishStage(task,stage); }
    }
    const metrics = await readMetrics(task);
    assert.equal(metrics.阶段.filter(item=>item.阶段名称==='semantic-read').length,2);
    assert.equal(validateMetrics(metrics).返工次数,1);
    const summary = validateMetrics(metrics);
    assert.ok(summary.总墙钟耗时毫秒 >= 0);
    await assert.rejects(finishTask(task), /任务目录必须/);
    assert.equal((await readMetrics(task)).任务.状态,'进行中');
    assert.equal((await readMetrics(task)).任务.结束时间,undefined);
    // Closed-task behavior is independent of the business fixtures used by the batch gate.
    metrics.任务.状态 = '已结束'; metrics.任务.结束时间 = new Date().toISOString();
    await fs.writeFile(path.join(task,'pipeline-metrics.json'),JSON.stringify(metrics));
    await assert.rejects(startStage(task,'json-validate',{原因:'已交付后误重跑'}),/已结束任务/);
    await assert.rejects(finishTask(task), /禁止重置结束时间/);
    const recorded = await readMetrics(task);
    await fs.writeFile(path.join(task,'pipeline-metrics.json.lock'),'fixture');
    await assert.rejects(startTask(task), /EEXIST/);
    assert.deepEqual(await readMetrics(task),recorded);
  } finally { await fs.rm(task,{recursive:true,force:true}); }
});

test('阶段失败可继续其他阶段，外部中断须说明替代路径且不能结束任务', async () => {
  const task = await fs.mkdtemp(path.join(os.tmpdir(), 'pipeline-continue-'));
  try {
    await startTask(task);
    await startStage(task, 'generate-dedup');
    await finishStage(task, 'generate-dedup', {状态:'失败', 原因:'单条用例契约不一致，隔离后继续其他内容'});
    await startStage(task, 'json-validate');
    await finishStage(task, 'json-validate');
    await startStage(task, 'semantic-read');
    const interrupted = {状态:'中断', 原因:'输入存储不可读', 中断类型:'外部阻塞', 中断依据:'所有输入读取返回EIO', 影响范围:'公共证据不可读，其他端同样受影响', 恢复条件:'恢复输入存储'};
    await assert.rejects(finishStage(task, 'semantic-read', interrupted), /已尝试替代/);
    await finishStage(task, 'semantic-read', {...interrupted, 已尝试替代:'重新读取失败，无同版本可用副本'});
    assert.equal((await readMetrics(task)).任务.状态, '进行中');
    await assert.rejects(finishTask(task), /阶段缺失或尚未完成/);
  } finally { await fs.rm(task, {recursive:true, force:true}); }
});

test('JSON校验阶段允许记录问题数量并拒绝非法数值', async () => {
  const task = await fs.mkdtemp(path.join(os.tmpdir(), 'pipeline-metrics-json-'));
  try {
    await startTask(task);
    await startStage(task, 'json-validate', { 输入数量: 1 });
    await assert.rejects(finishStage(task, 'json-validate', { 问题数量: -1 }), /问题数量须为非负整数/);
    await finishStage(task, 'json-validate', { 输出数量: 10, 问题数量: 0 });
    assert.equal((await readMetrics(task)).阶段[0].问题数量, 0);
  } finally { await fs.rm(task, { recursive: true, force: true }); }
});

test('整轮墙钟不等于阶段相加；重叠、返工与未记录时段分别统计', () => {
  const time = seconds => new Date(Date.UTC(2026,8,14,0,0,seconds)).toISOString();
  const summary = summarizeMetrics({任务:{开始时间:time(0),结束时间:time(20)},阶段:[
    {阶段名称:'语义读取',尝试:1,开始时间:time(2),结束时间:time(8),耗时毫秒:6000},
    {阶段名称:'生成',尝试:1,开始时间:time(4),结束时间:time(12),耗时毫秒:8000},
    {阶段名称:'生成',尝试:2,开始时间:time(14),结束时间:time(18),耗时毫秒:4000},
  ]});
  assert.deepEqual(summary,{耗时最长阶段:'生成',阶段累计耗时毫秒:18000,总墙钟耗时毫秒:20000,未归属耗时毫秒:6000,返工次数:1});
  assert.equal(summarizeMetrics({阶段:[]}).总墙钟耗时毫秒,null);
});
