import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { coverageCandidateView, textUnits, seedTransfer, seedCoverage as freshCoverage, seedMainBasisCoverage, reviewHash, validateTransfer, validateCoverage, validateCoverageInput, fingerprint, coverageGenerationTasks, propagateEquivalentResultBranches, requirementBranchHash, sealCoverageBranches, assertCoverageReadyForDesign } from './requirement-traceability.mjs';

// Legacy fixtures still exercise existing stage-record checks; new-contract tests follow below.
const seedCoverage = units => freshCoverage(units, {independentBranches:false});

const reviewed = report => { report.语义复核 = { 说明: '合成需求逐项复核', 内容SHA256: reviewHash(report) }; return report; };
test('来源漏项、无来源新增、图片未查看均不能被哈希或通过状态掩盖', () => {
  const sources = textUnits('source.md', '条件甲产生结果甲\n条件乙产生结果乙');
  const targets = textUnits('context.md', '甲规则\n乙规则');
  const report = seedTransfer(sources, targets);
  report.逐项.forEach((r, i) => Object.assign(r, { 去向: '已同步', 说明: '对应条件和结果保留', 目标标识: [targets[i].标识] }));
  assert.equal(validateTransfer(sources, targets, reviewed(report)).来源单元, 2);
  const missing = structuredClone(report); missing.逐项.pop();
  assert.throws(() => validateTransfer(sources, targets, reviewed(missing)), /全部来源/);
  const invented = structuredClone(report); invented.逐项[1].目标标识 = [targets[0].标识];
  assert.throws(() => validateTransfer(sources, targets, reviewed(invented)), /没有上游依据/);
  const visual = [{ 标识: 'image', 路径: 'prototype.png', 行: 0, 二进制: true }];
  const imageReport = seedTransfer(visual, targets);
  Object.assign(imageReport.逐项[0], { 去向: '已同步', 说明: '有业务信息', 目标标识: targets.map(t => t.标识) });
  assert.throws(() => validateTransfer(visual, targets, reviewed(imageReport)), /实际查看范围/);
  Object.assign(imageReport.逐项[0], { 查看范围: '整图及弹窗', 视觉解读: '两个不同条件分别进入甲乙状态' });
  assert.doesNotThrow(() => validateTransfer(visual, targets, reviewed(imageReport)));
});

test('MainBasis保留全文分母，结构行和明确属于其他端的条款有证据地排除', () => {
  const units = textUnits('project/MainBasis/统一需求文档.md', [
    '# 标题', '共享规则：主播开播前须完成认证。', '## 用户 App / 主播端需求', '模块：直播；物理页面：live.html；执行视角：用户。',
    '### 入口证据（静态控件定位，不独立定义业务规则）', '- 开播；button；#start', '### 业务规则', '[当前批注原文] 用户进入直播间后展示直播画面。',
    '## 公会 App 需求', '[当前批注原文] 公会审核入会申请。',
  ].join('\n'));
  const user = seedMainBasisCoverage(units, '用户App');
  const rows = new Map(user.逐项.map(row => [row.来源标识, row]));
  const row = text => rows.get(units.find(unit => unit.原文 === text).标识);
  assert.equal(row('# 标题').状态, '不适用');
  assert.equal(row('- 开播；button；#start').状态, '不适用');
  assert.equal(row('[当前批注原文] 公会审核入会申请。').状态, '不适用');
  assert.equal(row('[当前批注原文] 用户进入直播间后展示直播画面。').状态, '未覆盖');
  assert.equal(row('共享规则：主播开播前须完成认证。').状态, '未覆盖');
  assert.ok(row('# 标题').不适用依据.来源片段.includes('# 标题'));
});

test('按context来源重建时隔离其他端，公共来源恢复三端待核对', () => {
  const units = textUnits('project/MainBasis/统一需求文档.md', [
    '## 当前来源：project/context/01-用户主播App-项目需求清单.md',
    '[当前批注原文] 用户打开钱包。', '- 钱包；button；#wallet',
    '## 当前来源：project/context/02-公会App-项目需求清单.md',
    '[当前批注原文] 公会长审核入会申请。',
    '## 当前来源：project/context/03-管理后台-项目需求清单.md',
    '[当前批注原文] 管理员修改审核状态。',
    '## 当前来源：project/context/系统概要 .md',
    '共享规则：状态修改后通知申请人。',
  ].join('\n'));
  const rows = seedMainBasisCoverage(units, '用户App').逐项;
  assert.deepEqual(rows.map(row => row.状态), ['不适用','未覆盖','不适用','不适用','不适用','不适用','不适用','不适用','未覆盖']);
  assert.match(rows[4].说明, /公会App/u);
  assert.match(rows[6].说明, /管理后台/u);
});

test('批注表头及原型目录只作结构定位，批注业务行仍待覆盖', () => {
  const units = textUnits('project/MainBasis/统一需求文档.md', [
    '## 用户 App / 主播端需求',
    '[当前批注原文] | 字段 | 规则 |',
    '来源：当前批注字段第1项。',
    '[当前批注原文] | --- | --- |',
    '[当前批注原文] | 金币余额 | 展示当前账号可用金币。 |',
    '<!-- prototype-modules:v1:start -->',
    '| 页面名称 | 页面路径 | 登记方式 |',
    '| 钱包 | prototype/pages/user/wallet.html | 直接页面 |',
    '<!-- prototype-modules:v1:end -->',
  ].join('\n'));
  const rows = seedMainBasisCoverage(units, '用户App').逐项;
  assert.deepEqual(rows.map(row => row.状态), [
    '不适用', '不适用', '不适用', '不适用', '未覆盖', '不适用', '不适用', '不适用', '不适用',
  ]);
});

test('版本说明和通用表头不冒充业务缺口，表格内容仍保留', () => {
  const units = textUnits('project/MainBasis/统一需求文档.md', [
    '本版从当前已回读并完成来源去向核对的五份 context 文件独立生成；不读取历史用例。',
    'context checkpoint：work/current/context-checkpoint.json。',
    '📌 原型地址：当前原型',
    '|状态|说明|',
    '|---|---|',
    '|停用|账号不能登录|',
  ].join('\n'));
  assert.deepEqual(seedMainBasisCoverage(units, '用户App').逐项.map(row => row.状态),
    ['不适用', '不适用', '不适用', '不适用', '不适用', '未覆盖']);
});

test('待确认问题按清单的影响端归属，不依赖问题编号', () => {
  const formal = textUnits('project/MainBasis/统一需求文档.md', [
    '## 管理后台需求', '[当前批注原文] 平台管理员审核主播认证。',
  ].join('\n'));
  const risks = textUnits('project/MainBasis/需求待确认清单.md', [
    '## Q-008 主播认证年龄门槛',
    '- 影响端：用户App、管理后台',
    '- 已知依据：当前实现有年龄拦截，需求尚未确认。',
    '- 待决策问题：是否限制未满 18 岁的账号提交主播认证？',
  ].join('\n'));
  const units = [...formal, ...risks];
  const guild = seedMainBasisCoverage(units, '公会App');
  assert.equal(guild.逐项[4].状态, '不适用');
  const user = seedMainBasisCoverage(units, '用户App').逐项[4];
  const admin = seedMainBasisCoverage(units, '管理后台').逐项[4];
  assert.equal(user.状态, '待确认');
  assert.equal(admin.状态, '待确认');
  assert.equal(user.问题编号, 'Q-008');
  assert.ok(user.缺失复核.缺少业务决定.includes('未满 18 岁'));
});

test('覆盖入口核对场景契约、状态转换投影及真实候选', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'trace-input-'));
  const source = '允许用户提交申请', sourceFile = 'project/MainBasis/需求.md', task = 'work/new/user';
  const units = textUnits(sourceFile, source), report = freshCoverage(units);
  const contract = { 前置条件: ['用户尚未申请'], 操作步骤: ['点击提交'], 预期结果: ['生成待审核申请'] };
  const scene = { 场景标识: 'S1', 执行角色: '用户', 目标端: '用户App', 入口: '申请页', 用例契约: contract, 状态转换标识: 'T1' };
  Object.assign(report.逐项[0], { 分支基线:[{标识:'B1',来源片段:source,执行角色:'用户',目标端:'用户App',入口:'申请页',用例契约:contract}], 结果基线:[{标识:'R1',来源片段:source,结果说明:'生成待审核申请',分支标识:['B1']}] });
  report.逐项[0].分支基线复核={说明:'从合成申请需求先拆分角色、提交动作和目标状态',内容SHA256:requirementBranchHash(units[0],report.逐项[0])};
  sealCoverageBranches(units,report);
  Object.assign(report.逐项[0], { 状态: '已覆盖', 说明: '申请进入待审核', 分支: [{ ...scene, 标识: 'B1', 状态: '已设计', 说明: '提交分支', 来源片段: source, 用例编号: 'C1' }], 结果基线:[{标识:'R1',来源片段:source,结果说明:'生成待审核申请',分支标识:['B1']}] });
  report.状态转换处理 = [{ 状态转换标识: 'T1', 状态: '已映射', 说明: '本端提交结果', 场景标识: ['S1'] }];
  report.交付性质 = '完整覆盖';
  const manifest = { 任务工作目录: task, 目标范围: { 端名: '用户App' }, 需求覆盖清单: `${task}/coverage.json`, 独立场景库: `${task}/scenes.json`, 状态转换基线: `${task}/states.json`, 当前候选用例: `${task}/candidate.json`, 输入文件: [] };
  const save = async (file, value, role = '本次派生产物') => {
    const text = typeof value === 'string' ? value : JSON.stringify(value);
    await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true }); await fs.writeFile(path.join(root, file), text);
    manifest.输入文件 = manifest.输入文件.filter(e => e.路径 !== file);
    manifest.输入文件.push({ 路径: file, 角色: role, 'SHA-256': fingerprint(text) });
  };
  try {
    await save(sourceFile, source, '当前业务证据');
    await save(manifest.需求覆盖清单, reviewed(report));
    await save(manifest.独立场景库, { 场景: [scene] });
    await save(manifest.状态转换基线, { 状态转换: [{ 状态转换标识: 'T1', 共同业务对象: '申请', 来源状态: '未申请', 触发动作: '提交', 执行角色: '用户', 操作端: '用户App', 目标状态: '待审核', 观察端: ['用户App'] }] });
    await save(manifest.当前候选用例, { 测试用例: [{ 用例编号: 'C1', ...contract }], 需求待确认: [] });
    const unlocked = structuredClone(report);
    delete unlocked.逐项[0].分支基线锁定SHA256;
    await save(manifest.需求覆盖清单, reviewed(unlocked));
    await assert.rejects(validateCoverageInput(root, manifest, 'pre-generate'), /仍有未拆分来源，禁止声明完整覆盖/);
    await save(manifest.需求覆盖清单, reviewed(report));
    assert.equal((await validateCoverageInput(root, manifest, 'final')).交付性质, '完整覆盖');
    const backlogPath=`${task}/generation-backlog.json`;
    await save(backlogPath,{来源指纹:report.来源指纹,生成任务:[{任务:'伪造缺口'}]});
    manifest.输入文件.find(e=>e.路径===backlogPath).内容类型='生成缺口派生视图';
    await assert.rejects(validateCoverageInput(root,manifest,'final'),/派生视图与当前覆盖/);
    await save(backlogPath,{来源指纹:report.来源指纹,生成任务:[]});
    manifest.输入文件.find(e=>e.路径===backlogPath).内容类型='生成缺口派生视图';
    assert.equal((await validateCoverageInput(root,manifest,'final')).候选视图.记录.length,0);
    manifest.输入文件=manifest.输入文件.filter(e=>e.路径!==backlogPath);
    const referenced = structuredClone(report);
    referenced.契约模式 = '场景引用'; referenced.场景库SHA256 = fingerprint({场景:[scene]});
    for (const key of ['执行角色','目标端','入口','用例契约']) delete referenced.逐项[0].分支[0][key];
    await save(manifest.需求覆盖清单, reviewed(referenced));
    assert.equal((await validateCoverageInput(root, manifest, 'final')).交付性质, '完整覆盖');
    const beforeDedup = structuredClone(referenced);
    beforeDedup.逐项[0].分支.push({标识:'B2', 状态:'已设计', 说明:'另一个独立输入', 来源片段:source, 场景标识:'S2', 用例编号:'C1'});
    await save(manifest.需求覆盖清单, reviewed(beforeDedup));
    await assert.rejects(validateCoverageInput(root, manifest, 'final'), /不存在的独立场景/);
    await save(manifest.需求覆盖清单, reviewed(referenced));
    await save(manifest.独立场景库, {场景:[{...scene, 用例契约:{...contract,预期结果:['申请已通过']}}]});
    await assert.rejects(validateCoverageInput(root, manifest, 'final'), /当前完整场景库/);
    await save(manifest.独立场景库, {场景:[scene]});
    await save(manifest.当前候选用例, { 测试用例: [{ 用例编号:'C1', ...contract, 预期结果:['申请已通过'] }], 需求待确认:[] });
    await assert.rejects(validateCoverageInput(root, manifest, 'final'), /实际条件、步骤与结果/);
    await save(manifest.当前候选用例, { 测试用例: [{ 用例编号:'C1', ...contract }], 需求待确认:[] });
    await save(manifest.需求覆盖清单, reviewed(report));
    await save(manifest.独立场景库, { 场景: [{ ...scene, 入口: '另一个入口' }] });
    await assert.rejects(validateCoverageInput(root, manifest, 'pre-generate'), /独立场景/);
    await save(manifest.独立场景库, { 场景: [scene] });
    const pendingTransition = structuredClone(report);
    pendingTransition.交付性质='部分覆盖';
    pendingTransition.状态转换处理=[{状态转换标识:'T1',状态:'待确认',说明:'观察范围缺少业务决定'}];
    await save(manifest.需求覆盖清单, reviewed(pendingTransition));
    await assert.rejects(validateCoverageInput(root,manifest,'final'),/状态转换待确认缺少问题编号/);
    pendingTransition.状态转换处理[0].问题编号='Q1';
    await save(manifest.需求覆盖清单, reviewed(pendingTransition));
    await assert.rejects(validateCoverageInput(root,manifest,'final'),/状态转换问题未进入最终/);
    await save(manifest.当前候选用例,{测试用例:[{用例编号:'C1',...contract}],需求待确认:[{问题编号:'Q1'}]});
    assert.equal((await validateCoverageInput(root,manifest,'final')).未完成项[0].状态转换标识,'T1');
    const omitted = structuredClone(report); omitted.状态转换处理 = [];
    await save(manifest.需求覆盖清单, reviewed(omitted));
    await assert.rejects(validateCoverageInput(root, manifest, 'pre-generate'), /全部来源/);
    await save(manifest.需求覆盖清单, reviewed(report));
    await save(manifest.当前候选用例, { 测试用例: [{ 用例编号: 'C1', ...contract, 预期结果: ['申请已通过'] }], 需求待确认: [] });
    await assert.rejects(validateCoverageInput(root, manifest, 'final'), /实际条件、步骤与结果/);
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});

test('全部需求作为分母；不相同的状态分支、条件和断言不能互相冒充', () => {
  const units = textUnits('MainBasis/需求.md', '到期后不能新佩戴\n已佩戴装扮到期自动解除');
  const report = seedCoverage(units);
  const cases = units.map((u, i) => ({ 用例编号: `C${i}`, 前置条件: [i ? '装扮正在佩戴且随后到期' : '装扮已到期且未佩戴'], 操作步骤: [i ? '查看已佩戴装扮' : '点击佩戴'], 预期结果: [i ? '已解除佩戴' : '拒绝佩戴'] }));
  report.逐项.forEach((row, i) => Object.assign(row, { 状态: '已覆盖', 说明: '条件与结果分支已拆分', 分支: [{ 标识: `B${i}`, 状态: '已设计', 说明: units[i].原文, 来源片段: units[i].原文, 执行角色: '用户', 目标端: '用户App', 入口: '装扮页', 场景标识: `S${i}`, 用例编号: `C${i}`, 用例契约: { 前置条件: cases[i].前置条件, 操作步骤: cases[i].操作步骤, 预期结果: cases[i].预期结果 } }], 结果基线:[{标识:`R${i}`,来源片段:units[i].原文,结果说明:cases[i].预期结果[0],分支标识:[`B${i}`]}] }));
  report.交付性质 = '完整覆盖';
  assert.equal(validateCoverage(units, reviewed(report), { phase: 'final', cases }).交付性质, '完整覆盖');
  const missing = structuredClone(report); missing.逐项.pop();
  assert.throws(() => validateCoverage(units, reviewed(missing)), /全部来源/);
  const wrong = structuredClone(report); wrong.逐项[1].分支[0].用例编号 = 'C0';
  assert.throws(() => validateCoverage(units, reviewed(wrong), { phase: 'final', cases }), /实际条件、步骤与结果/);
  const partial = structuredClone(report); Object.assign(partial.逐项[1], { 状态: '未覆盖', 说明: '尚未设计到期状态转换', 分支: [{标识:'G1',状态:'未覆盖',说明:'待生成到期转换'}], 结果基线:[{标识:'R1',来源片段:units[1].原文,结果说明:'已解除佩戴',分支标识:['G1']}] });
  assert.throws(() => validateCoverage(units, reviewed(partial)), /禁止声明完整/);
  partial.交付性质 = '部分覆盖';
  assert.equal(validateCoverage(units, reviewed(partial), { phase: 'final', cases: [cases[0]] }).条款处理统计.未覆盖, 1);
  const hidden = structuredClone(report); hidden.逐项[0].分支.push({ 标识: 'missing-branch', 状态: '未覆盖', 说明: '另一个分支' });
  assert.throws(() => validateCoverage(units, reviewed(hidden)), /隐藏了未覆盖分支/);
  const inventory = structuredClone(report);
  inventory.逐项[0].结果基线 = [{标识:'RESULT-1', 来源片段:'到期后不能新佩戴', 结果说明:'拒绝已到期装扮的新佩戴', 分支标识:['B0']}];
  assert.equal(validateCoverage(units, reviewed(inventory), {phase:'final',cases}).交付性质,'完整覆盖');
  inventory.逐项[0].结果基线[0].分支标识.push('lost-result');
  assert.throws(() => validateCoverage(units, reviewed(inventory)), /不存在的分支/);
  const risk = units.map(u => ({ ...u, 风险: true })), unsafe = structuredClone(report);
  unsafe.来源指纹 = seedCoverage(risk).来源指纹;
  assert.throws(() => validateCoverage(risk, reviewed(unsafe)), /风险清单/);
  const modified = structuredClone(report); modified.逐项[0].说明 = '已改动未复核';
  assert.throws(() => validateCoverage(units, modified), /内容已变化/);
});

test('生成任务来自需求结果基线，明确同义结果共享正式用例追溯', () => {
  const units=textUnits('MainBasis/需求.md','门票同场重复进入不收费\n已购本场门票可重复进入');
  const report=seedCoverage(units), contract='CONTRACT-TICKET-REENTRY';
  Object.assign(report.逐项[0],{状态:'已覆盖',说明:'已设计',分支:[{标识:'B1',状态:'已设计',说明:'重复进入',来源片段:units[0].原文,场景标识:'S1',用例编号:'C1'}],结果基线:[{标识:'R1',结果契约标识:contract,来源片段:units[0].原文,结果说明:'同场不重复收费',分支标识:['B1']}]});
  Object.assign(report.逐项[1],{状态:'未覆盖',说明:'待绑定',分支:[{标识:'G1',状态:'未覆盖',说明:'待绑定同义结果'}],结果基线:[{标识:'R2',结果契约标识:contract,来源片段:units[1].原文,结果说明:'同场不重复收费',分支标识:['G1']}]});
  assert.equal(coverageGenerationTasks(units,report).length,1);
  propagateEquivalentResultBranches(report);
  assert.equal(report.逐项[1].状态,'未覆盖'); // Outcome identity alone cannot replace a branch.
  const demand={执行角色:'观众',目标端:'用户App',入口:'门票房',用例契约:{前置条件:['已购本场门票'],操作步骤:['重新进入本场'],预期结果:['同场不重复收费']}};
  Object.assign(report.逐项[0].分支[0],demand,{分支契约标识:'BRANCH-REENTRY'});
  report.逐项[1].分支[0].分支契约标识='BRANCH-REENTRY';
  report.逐项[1].分支基线=[{标识:'G1',...demand}];
  propagateEquivalentResultBranches(report);
  assert.equal(report.逐项[1].状态,'已覆盖');
  assert.equal(report.逐项[1].分支[0].标识,'G1');
  assert.equal(report.逐项[1].分支[0].用例编号,'C1');
  assert.equal(coverageGenerationTasks(units,report).length,0);
  const invalid=structuredClone(report);invalid.逐项[1].结果基线[0].结果说明='重复进入重新收费';
  assert.throws(()=>propagateEquivalentResultBranches(invalid),/同义结果契约说明不一致/);
});

test('同一结果下有已设计分支仍逐项产生剩余任务，业务待确认单独保留', () => {
  const units=textUnits('MainBasis/需求.md','短密码和超长密码均拒绝提交');
  const report=seedCoverage(units),row=report.逐项[0];
  Object.assign(row,{状态:'部分覆盖',说明:'边界待补',结果基线:[{标识:'R',来源片段:units[0].原文,结果说明:'拒绝提交',分支标识:['SHORT','LONG','UNKNOWN']}],
    分支:[{标识:'SHORT',状态:'已设计'},{标识:'LONG',状态:'未覆盖',说明:'超长输入待设计'},{标识:'UNKNOWN',状态:'待确认',问题编号:'Q1'}]});
  assert.deepEqual(coverageGenerationTasks(units,report).map(item=>item.分支标识),['LONG']);
  row.分支.pop();
  assert.throws(()=>coverageGenerationTasks(units,report),/需求分支已丢失/);
});

test('先锁定独立需求分支再设计；候选与场景一起改错也不能自证覆盖', () => {
  const units=textUnits('MainBasis/需求.md','公会审核通过后申请进入待平台审核');
  const report=freshCoverage(units),row=report.逐项[0];
  const contract={前置条件:['申请待公会审核'],操作步骤:['点击审核通过'],预期结果:['申请状态为待平台审核']};
  const baseline={标识:'APPROVE',来源片段:units[0].原文,执行角色:'公会长',目标端:'公会App',入口:'入会申请详情',用例契约:contract};
  Object.assign(row,{说明:'从需求先拆出审核分支',分支基线:[baseline],结果基线:[{标识:'RESULT',来源片段:units[0].原文,结果说明:'申请进入待平台审核',分支标识:['APPROVE']}],分支:[{标识:'APPROVE',状态:'未覆盖',说明:'等待设计'}]});
  row.分支基线复核={说明:'核对公会长、待公会审核条件及待平台审核结果',内容SHA256:requirementBranchHash(units[0],row)};
  sealCoverageBranches(units,report);
  row.分支=[{...structuredClone(baseline),状态:'已设计',说明:'完成审核结果设计',场景标识:'SC',用例编号:'GUILD-1'}];
  row.状态='已覆盖';report.交付性质='完整覆盖';
  const cases=[{用例编号:'GUILD-1',...structuredClone(contract)}];
  assert.equal(validateCoverage(units,reviewed(report),{phase:'final',cases}).交付性质,'完整覆盖');
  const wrong=structuredClone(report),badCases=structuredClone(cases);
  wrong.逐项[0].分支[0].用例契约.预期结果=['提示操作成功'];badCases[0].预期结果=['提示操作成功'];
  assert.throws(()=>validateCoverage(units,reviewed(wrong),{phase:'final',cases:badCases}),/独立需求分支/);
  wrong.逐项[0].分支基线[0].用例契约.预期结果=['提示操作成功'];
  assert.throws(()=>validateCoverage(units,reviewed(wrong)),/语义复核缺失或失效/);
  wrong.逐项[0].分支基线复核.内容SHA256=requirementBranchHash(units[0],wrong.逐项[0]);
  assert.throws(()=>sealCoverageBranches(units,wrong),/禁止从已有设计反推/);
  const omitted=structuredClone(report);omitted.逐项[0].分支=[];
  assert.throws(()=>validateCoverage(units,reviewed(omitted)),/需求分支被删除/);
});

test('经缺失复核的业务待确认不误报为尚未拆分，缺证据或普通未覆盖仍保留生成缺口', () => {
  const units=textUnits('MainBasis/需求.md','历史数据保留，但前台查看入口尚未决定');
  const report=freshCoverage(units),row=report.逐项[0],source=units[0].原文;
  row.状态='部分覆盖';
  row.分支基线=[{标识:'B1',来源片段:source,执行角色:'用户',目标端:'用户App',用例契约:{前置条件:['已保留历史数据'],预期结果:['是否提供前台查看由产品决定']},尚缺内容:['入口','操作步骤']}];
  row.结果基线=[{标识:'R1',来源片段:source,结果说明:'前台入口待决定',分支标识:['B1']}];
  row.分支=[{标识:'B1',状态:'待确认',问题编号:'Q1',缺失复核:{已查范围:['当前概要和全部相关页面'],已知依据:source,缺少业务决定:'是否提供前台入口'}}];
  row.分支基线复核={说明:'原文及全部入口已复核',内容SHA256:requirementBranchHash(units[0],row)};
  sealCoverageBranches(units,report);
  assert.equal(assertCoverageReadyForDesign(units,report).待拆分来源.length,0);
  for(const change of [b=>delete b.问题编号,b=>delete b.缺失复核,b=>b.缺失复核.已查范围=[],b=>b.状态='未覆盖']) {
    const invalid=structuredClone(report);change(invalid.逐项[0].分支[0]);
    assert.equal(assertCoverageReadyForDesign(units,invalid).待拆分来源.length,1);
  }
});

test('场景生成只使用已锁定分支，未拆分来源保留为生成缺口', () => {
  const units=textUnits('MainBasis/需求.md','用户点击提交后申请进入待审核\n订单退款后增加退款流水');
  const report=freshCoverage(units);
  assert.equal(assertCoverageReadyForDesign(units,report).待拆分来源.length,2);
  const row=report.逐项[0],source=units[0].原文;
  row.分支基线=[{标识:'B1',来源片段:source,执行角色:'用户',目标端:'用户App',入口:'申请页',用例契约:{前置条件:['尚未提交'],操作步骤:['点击提交'],预期结果:['申请进入待审核']}}];
  row.结果基线=[{标识:'R1',来源片段:source,结果说明:'申请进入待审核',分支标识:['B1']}];
  row.分支基线复核={说明:'已按本条原文复核角色、条件、动作和结果',内容SHA256:requirementBranchHash(units[0],row)};
  assert.equal(assertCoverageReadyForDesign(units,report).待拆分来源.length,2);
  const second=report.逐项[1],secondSource=units[1].原文;
  second.分支基线=[{标识:'B2',来源片段:secondSource,执行角色:'用户',目标端:'用户App',入口:'账单页',用例契约:{前置条件:['退款已完成'],操作步骤:['查看退款流水'],预期结果:['增加退款流水']}}];
  second.结果基线=[{标识:'R2',来源片段:secondSource,结果说明:'增加退款流水',分支标识:['B2']}];
  second.分支基线复核={说明:'已按本条原文复核退款状态和流水结果',内容SHA256:requirementBranchHash(units[1],second)};
  sealCoverageBranches(units,report);
  assert.equal(assertCoverageReadyForDesign(units,report).可设计来源数,2);
  const incomplete=structuredClone(report);
  incomplete.逐项[0].分支基线[0].尚缺内容=['可准备的前置条件'];
  incomplete.逐项[0].分支基线复核.内容SHA256=requirementBranchHash(units[0],incomplete.逐项[0]);
  sealCoverageBranches(units,incomplete);
  assert.equal(assertCoverageReadyForDesign(units,incomplete).待拆分来源[0].说明,'需求分支尚缺内容未核销');
  const tampered=structuredClone(report);delete tampered.逐项[1].分支基线锁定SHA256;
  assert.equal(assertCoverageReadyForDesign(units,tampered).待拆分来源.length,1);
  tampered.交付性质='完整覆盖';
  assert.throws(()=>assertCoverageReadyForDesign(units,tampered),/仍有未拆分来源/);
});


test('待准备结果保留具体环境缺口和模块，且不会晋升为正式覆盖', () => {
  const units=textUnits('MainBasis/需求.md','原发币请求超时重试不得重复入账');
  const report=freshCoverage(units),row=report.逐项[0];
  row.分支=[{标识:'RETRY',状态:'未覆盖',生成状态:'生成待准备',功能模块:'运营账号',功能结构:'账号主页',说明:'需先提供已受理后延迟回包及按原操作编号查询的准备方法'}];
  row.结果基线=[{标识:'R',结果说明:'原操作只入账一次',分支标识:['RETRY']}];
  const before=structuredClone(report),view=coverageCandidateView(units,report,{端名:'公会App'});
  assert.equal(view.记录[0].当前状态,'生成待准备');
  assert.equal(view.记录[0].记录类型,'结果候选（环境待准备）');
  assert.equal(view.记录[0].功能模块,'运营账号');
  assert.match(view.记录[0].缺口与下一步,/已受理后延迟回包/);
  assert.equal(view.结果候选数,1);
  assert.deepEqual(report,before);
});
