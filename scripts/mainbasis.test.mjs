import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import test from 'node:test';
import { startMainBasis, sealMainBasis, verifyMainBasis, validateMainBasisInput, prepareContext, reviewContext, prepareBasis, prepareCoverage, sealRequirementBranches } from './mainbasis.mjs';
import { reviewHash, requirementBranchHash } from './requirement-traceability.mjs';
import { validateGenerationInput } from './validate-generation-input.mjs';
import { validateTestcaseDelivery, inspectBatchNextAction } from './validate-testcase-delivery.mjs';
import { startTask } from './pipeline-metrics.mjs';

test('MainBasis 同步发布、版本漂移及共用入口隔离', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'mainbasis-check-'));
  const hash = data => crypto.createHash('sha256').update(data).digest('hex');
  const save = async (file, data) => { await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true }); await fs.writeFile(path.join(root, file), data); };
  const json = async (file, data) => save(file, JSON.stringify(data));
  const read = async file => JSON.parse(await fs.readFile(path.join(root, file), 'utf8'));
  try {
    for (const file of ['AGENTS.md', 'Cem Kaner.txt', '全局证据扫描指令.md', '原型与需求清单同步指令.md', '流程追溯文件说明.md', 'scripts/mainbasis.mjs', 'scripts/requirement-traceability.mjs']) await save(file, 'workflow-v1');
    await json('project/需求来源策略.json', { 来源策略: 'prototype-primary', 生成前同步: true, 用例生成模式: '全新生成', 历史比较: false, 派生需求清单: ['context/用户.md'], MainBasis: { 生成前更新: true, 正式需求: 'MainBasis/统一需求文档.md', 风险清单: 'MainBasis/需求待确认清单.md' } });
    await save('project/context/概要.md', '账号启用后可登录');
    await save('project/context/用户.md', '账号启用后可登录；重试时限待确认');
    await save('project/MainBasis/统一需求文档.md', '账号启用后可登录');
    await save('project/MainBasis/需求待确认清单.md', 'Q001 重试时限待确认');
    await assert.rejects(verifyMainBasis(root, 'project'), /缺少同步基线/);
    await fs.mkdir(path.join(root, 'work/reused-task'), { recursive: true });
    await assert.rejects(startMainBasis(root, 'project', 'work/reused-task'), /任务目录已存在/);
    await fs.rmdir(path.join(root, 'work/reused-task'));
    await startMainBasis(root, 'project', 'work/task');
    await assert.rejects(startMainBasis(root, 'project', 'work/task'), /EEXIST/);
    const start = await read('work/task/mainbasis-start.json');
    await assert.rejects(sealMainBasis(root, 'project', 'work/task'), /ENOENT/);
    const sync = {
      同步状态: '有非阻塞待确认', 阻塞异常: [],
      文件核对: [...start.上游.filter(file => file.路径 === 'project/context/用户.md'), ...start.文档].map(file => ({ 路径: file.路径, 修改前SHA256: file['SHA-256'], 修改后SHA256: file['SHA-256'], 核对说明: '当前输入与两份输出逐条核对，登录规则一致，重试边界仍保留为风险' })),
      MainBasis复核: { 业务优先级: '系统概要优先，原型和批注补充', 上游指纹: hash(JSON.stringify(start.上游)), 复核说明: '登录规则按概要保留；未定义重试时限，保持 Q001 隔离', 待确认问题: ['Q001'], 来源映射: [
        { 来源路径: 'project/context/概要.md', 来源SHA256: hash('账号启用后可登录'), 来源位置: '第 1 行', 来源行: 1, 来源原文: '账号启用后可登录', 目标路径: 'project/MainBasis/统一需求文档.md', 目标行: 1, 目标原文: '账号启用后可登录' },
        { 来源路径: 'project/context/用户.md', 来源SHA256: hash('账号启用后可登录；重试时限待确认'), 来源位置: '第 1 行', 来源行: 1, 来源原文: '重试时限待确认', 目标路径: 'project/MainBasis/需求待确认清单.md', 目标行: 1, 目标原文: 'Q001 重试时限待确认' },
      ] },
    };
    const bindReview = review => ({ ...review, 内容SHA256: hash(JSON.stringify(review)) });
    sync.MainBasis复核 = bindReview(sync.MainBasis复核);
    await json('work/task/prototype-context-sync-result.json', sync);
    await json('work/task/global-evidence-scan-result.json', { 扫描状态: '通过', 阻塞项: [], 文件清单: start.上游 });
    await assert.rejects(sealMainBasis(root, 'project', 'work/task'), /context-checkpoint/);
    async function completeTransfer(name, unitsFile) {
      const report = await read(`work/task/${name}`), units = await read(`work/task/${unitsFile}`);
      for (const row of report.逐项) Object.assign(row, { 去向: '已同步', 说明: '合成测试夹具的传递映射', 目标标识: units.目标.map(unit => unit.标识) });
      report.语义复核 = { 说明: '仅供自动化回归的合成记录', 内容SHA256: reviewHash(report) };
      await json(`work/task/${name}`, report);
    }
    await prepareContext(root, 'project', 'work/task');
    await assert.rejects(reviewContext(root, 'project', 'work/task'), /未完成处理/);
    await completeTransfer('context-transfer.json', 'context-units.json');
    await reviewContext(root, 'project', 'work/task');
    await prepareBasis(root, 'project', 'work/task');
    await completeTransfer('mainbasis-transfer.json', 'mainbasis-units.json');
    sync.MainBasis复核.来源映射 = Array.from({length: 300}, () => ({...sync.MainBasis复核.来源映射[0]}));
    sync.MainBasis复核 = bindReview(Object.fromEntries(Object.entries(sync.MainBasis复核).filter(([key]) => key !== '内容SHA256')));
    await json('work/task/prototype-context-sync-result.json', sync);
    await assert.rejects(sealMainBasis(root, 'project', 'work/task'), /重复项/);
    sync.MainBasis复核.来源映射 = [sync.MainBasis复核.来源映射[0]];
    sync.MainBasis复核 = bindReview(Object.fromEntries(Object.entries(sync.MainBasis复核).filter(([key]) => key !== '内容SHA256')));
    await json('work/task/prototype-context-sync-result.json', sync);
    await assert.rejects(sealMainBasis(root, 'project', 'work/task'), /遗漏 context 文件/);
    sync.MainBasis复核.来源映射 = [
      { 来源路径: 'project/context/概要.md', 来源SHA256: hash('账号启用后可登录'), 来源位置: '第 1 行', 来源行: 1, 来源原文: '账号启用后可登录', 目标路径: 'project/MainBasis/统一需求文档.md', 目标行: 1, 目标原文: '账号启用后可登录' },
      { 来源路径: 'project/context/用户.md', 来源SHA256: hash('账号启用后可登录；重试时限待确认'), 来源位置: '第 1 行', 来源行: 1, 来源原文: '重试时限待确认', 目标路径: 'project/MainBasis/需求待确认清单.md', 目标行: 1, 目标原文: 'Q001 重试时限待确认' },
    ];
    sync.MainBasis复核 = bindReview(Object.fromEntries(Object.entries(sync.MainBasis复核).filter(([key]) => key !== '内容SHA256')));
    await json('work/task/prototype-context-sync-result.json', sync);
    const originalRead = fs.readFile; let reads = 0;
    fs.readFile = async (...args) => { if (String(args[0]).endsWith('/MainBasis/统一需求文档.md')) reads++; return originalRead(...args); };
    try { await sealMainBasis(root, 'project', 'work/task'); }
    finally { fs.readFile = originalRead; }
    assert.ok(reads < 10, `300 条映射不应重复读取目标全文：${reads}`);
    const valid = await verifyMainBasis(root, 'project');
    const batch = {schemaVersion:'1.0',项目目录:'project',目标端:['用户App','公会App','管理后台'],交付要求:'完整覆盖',
      端任务:['user','guild','admin'].map((name,index)=>({端名:['用户App','公会App','管理后台'][index],任务目录:`work/task/${name}`}))};
    await json('work/task/batch.json', batch);
    await startTask(path.join(root, 'work/task'));
    await prepareCoverage(root, 'project', batch.端任务.map(item => item.任务目录));
    await json('work/task/user/current-testcase-candidate.json', {测试用例:[{用例编号:'C1'}]});
    const next = await inspectBatchNextAction(path.join(root, 'work/task/batch.json'), root);
    assert.equal(next.允许结束任务, false);
    assert.equal(next.后续动作, '补齐并锁定独立需求分支');
    assert.equal(next.待处理.filter(item => item.后续动作 === '建立或修正生成输入清单').length, 3);
    assert.equal(next.待处理.filter(item => item.后续动作 === '补齐并锁定独立需求分支').length, 3);
    await save('AGENTS.md', 'workflow-v2');
    await verifyMainBasis(root, 'project');
    await prepareCoverage(root, 'project', ['work/batch/user', 'work/batch/guild', 'work/batch/admin']);
    const coverages = await Promise.all(['user','guild','admin'].map(end => read(`work/batch/${end}/requirement-coverage.json`)));
    assert.deepEqual(coverages[0], coverages[1]); assert.deepEqual(coverages[0], coverages[2]);
    assert.equal(coverages[0].分支核销版本,'1.0');
    const units=await read('work/batch/user/requirement-units.json'),row=coverages[0].逐项[0];
    row.分支基线=[{标识:'LOGIN',来源片段:units[0].原文,执行角色:'用户',目标端:'用户App',入口:'登录页',用例契约:{前置条件:['账号启用'],操作步骤:['提交登录'],预期结果:['登录成功']}}];
    row.结果基线=[{标识:'LOGIN-RESULT',来源片段:units[0].原文,结果说明:'启用账号可登录',分支标识:['LOGIN']}];
    row.分支=[{标识:'LOGIN',状态:'未覆盖',说明:'尚未设计'}];
    row.分支基线复核={说明:'合成来源的登录前提及结果拆分',内容SHA256:requirementBranchHash(units[0],row)};
    await json('work/batch/user/requirement-coverage.json',coverages[0]);
    assert.equal((await sealRequirementBranches(root,'project','work/batch/user')).锁定条款数,1);
    assert.equal((await read('work/batch/user/requirement-coverage.json')).逐项[0].分支基线锁定SHA256,row.分支基线复核.内容SHA256);
    assert.equal(coverages[0].逐项[0].状态, '未覆盖');
    assert.equal(coverages[0].逐项[1].状态, '不适用');
    await assert.rejects(prepareCoverage(root, 'project', ['work/untouched/user', 'work/batch/user']), /禁止覆盖/);
    await assert.rejects(fs.stat(path.join(root, 'work/untouched/user/requirement-coverage.json')), /ENOENT/);
    const manifest = { 项目目录: 'project', 历史策略: '不读取不比较', 任务工作目录: 'work/task/user', MainBasis需求更新任务目录: 'work/task', MainBasis基线: { 路径: valid.config.baseline, 'SHA-256': valid.基线SHA256 }, 输入文件: valid.baseline.文档.map((file, index) => ({ ...file, 角色: index ? '风险与缺口' : '当前业务证据', 允许定义业务规则: !index })) };
    await validateMainBasisInput(root, manifest);
    await assert.rejects(validateMainBasisInput(root, { ...manifest, MainBasis需求更新任务目录: 'work/previous' }), /未绑定同批次重新同步/);
    await assert.rejects(validateMainBasisInput(root, { ...manifest, 历史用例比较结果: 'work/old.json' }), /不得指定历史比较/);
    await assert.rejects(validateMainBasisInput(root, { ...manifest, 输入文件: [...manifest.输入文件, { 路径: 'archive/old.json', 角色: '执行工具' }] }), /禁止历史或归档/);
    await json('work/task/generation-input-manifest.json', { ...manifest, schemaVersion: '1.0', 任务工作目录: 'work/task/user', 输入文件: [...manifest.输入文件, { 路径: 'work/previous/design.mjs', 角色: '执行工具' }] });
    await assert.rejects(validateGenerationInput(path.join(root, 'work/task/generation-input-manifest.json'), root, 'pre-generate'), /不得读取旧任务脚本/);
    await save('project/context/概要.md', '账号启用后仍不可登录');
    await assert.rejects(validateMainBasisInput(root, manifest), /上游文件/);
    await save('project/context/概要.md', '账号启用后可登录');
    await save('project/prototype/new.html', '<p>新入口</p>');
    await assert.rejects(verifyMainBasis(root, 'project'), /上游文件/);
    await fs.unlink(path.join(root, 'project/prototype/new.html'));
    await fs.rename(path.join(root, 'project/context/概要.md'), path.join(root, 'project/context/概要-new.md'));
    await assert.rejects(verifyMainBasis(root, 'project'), /上游文件/);
    await fs.rename(path.join(root, 'project/context/概要-new.md'), path.join(root, 'project/context/概要.md'));
    await save('project/MainBasis/需求待确认清单.md', 'Q001 已修改');
    await assert.rejects(verifyMainBasis(root, 'project'), /文档已变化/);
    await save('project/MainBasis/需求待确认清单.md', 'Q001 重试时限待确认');
    const stale = structuredClone(manifest); stale.MainBasis基线['SHA-256'] = '0'.repeat(64);
    await assert.rejects(validateMainBasisInput(root, stale), /未绑定当前/);
    const unsafe = structuredClone(manifest); unsafe.输入文件[1].角色 = '当前业务证据'; unsafe.输入文件[1].允许定义业务规则 = true;
    await assert.rejects(validateMainBasisInput(root, unsafe), /输入角色或版本/);
    const raw = structuredClone(manifest); raw.输入文件.push({ 路径: 'project/context/概要.md', 角色: '当前业务证据', 允许定义业务规则: true });
    await json('work/task/generation-input-manifest.json', { ...raw, schemaVersion: '3.1' });
    await assert.rejects(validateGenerationInput(path.join(root, 'work/task/generation-input-manifest.json'), root, 'pre-generate'), /只能是 MainBasis/);
    await assert.rejects(validateTestcaseDelivery(path.join(root, 'work/task'), root), /只能是 MainBasis/);
    await save('work/task/prototype-context-sync-result.json', '{}');
    await assert.rejects(verifyMainBasis(root, 'project'), /同步记录缺失或已变化/);
    await json('work/task/prototype-context-sync-result.json', sync);
    await startMainBasis(root, 'project', 'work/interrupted');
    await save('project/context/概要.md', '同步中途改变业务规则');
    await assert.rejects(sealMainBasis(root, 'project', 'work/interrupted'), /同步期间上游变化/);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
