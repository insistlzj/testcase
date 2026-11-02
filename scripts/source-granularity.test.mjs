import test from 'node:test';
import assert from 'node:assert/strict';
import {designSourceContracts} from './source-contract-design.mjs';
import {loadTestcaseLanguageRules} from './validate-testcase-json.mjs';
import {planSourceGranularity, granularityReviewHash, draftExecutionScenarios} from './source-granularity.mjs';

const language = await loadTestcaseLanguageRules();
const evidence = {路径: 'project/MainBasis/统一需求文档.md', SHA256: 'a'.repeat(64),
  位置: '需求:20', 原文: '昵称长度为2-20个字符', 证据类型: 'MainBasis当前批注'};
const pages = {'profile.html': {name: '个人资料', module: '个人资料', role: '用户', endName: '用户App',
  file: 'project/prototype/pages/user/profile.html', steps: ['进入个人资料'], preconditions: ['用户已登录']}};
const rules = new Map([['BR-LENGTH', {规则标识: 'BR-LENGTH', 字段: '昵称', 章节: '字段', 来源: [evidence], 上下文: evidence.原文}]]);
const input = (id, value) => ({场景标识: id, 规则标识: ['BR-LENGTH'], 角色: '用户', 页面: ['profile.html'],
  业务对象: '个人资料', 场景类型: '文本长度', 条件: {字段: '昵称', 长度: value}, 结果: '有效',
  维度: ['输入边界', '可观察结果'], 参数: {字段: '昵称', 最小: 2, 最大: 20, value}, 证据: [evidence]});
function review(scene, target, p = pages, r = rules) {
  const result = {场景标识: scene.场景标识, 共用设计场景: target.场景标识, 状态: '已复核', 判定: '合并',
    输入等价类: '普通有效值', 判定理由: '同一昵称长度规则的两个区间内部值；已核对相同角色、入口和校验路径，无独立边界与格式差异', 证据: [evidence]};
  result.绑定SHA256 = granularityReviewHash(result, scene, target, p, r);
  return result;
}
const design = (scenes, options = {}) => designSourceContracts({场景: scenes}, pages, rules, language, {version: 'current-v1', ...options});

test('完全等价的当前来源共用一次设计，保留每个来源、单结果和未批准状态', () => {
  const a = input('SC-A', 8), b = {...input('SC-B', 8)}, source = JSON.stringify([a, b, pages, [...rules]]);
  const result = design([b, a]);
  assert.equal(result.粒度设计.实际调用设计器, 1);
  assert.equal(result.粒度设计.共用设计来源数, 1);
  assert.deepEqual(result.场景契约.map(p => p.场景标识), ['SC-B', 'SC-A']);
  assert(result.场景契约.every(p => p.用例契约.预期结果.length === 1 && p.可生成正式用例 === false));
  assert(result.场景契约[0].用例契约.备注.includes('场景：SC-B'));
  assert(!result.场景契约[0].用例契约.备注.includes('场景：SC-A'));
  assert.equal(result.汇总.已语义复核, 0);
  assert.equal(result.粒度设计.来源承接.length, 2);
  assert.equal(JSON.stringify([a, b, pages, [...rules]]), source);
});

test('普通有效样本无复核不压缩，复核后选代表数据且原输入仍可追溯', () => {
  const a = input('SC-A', 8), b = input('SC-B', 10);
  assert.equal(design([a, b]).粒度设计.共用设计来源数, 0);
  const result = design([a, b], {granularityReviews: [review(b, a)]});
  assert.equal(result.粒度设计.实际调用设计器, 1);
  assert.equal(result.粒度设计.共用设计来源数, 1);
  assert.deepEqual(result.场景契约[1].用例契约.操作步骤, result.场景契约[0].用例契约.操作步骤);
  assert.deepEqual(result.粒度设计.来源承接[1].代表输入, 8);
  assert.deepEqual(result.粒度设计.来源承接[1].原输入, 10);
  assert.equal(result.粒度设计.待复核.length, 0);
});

test('边界及相邻值、空零、非法输入、不同角色字段状态路径和用户指定覆盖不得按结果相同合并', () => {
  const a = input('SC-A', 8);
  const variants = [0, 1, 2, 3, 19, 20, 21].map(v => input('SC-B', v));
  variants.push({...input('SC-B', 10), 结果: '无效'}, {...input('SC-B', 10), 角色: '主播'},
    {...input('SC-B', 10), 查看视角: '查看他人'}, {...input('SC-B', 10), 来源状态: '冻结'},
    {...input('SC-B', 10), 流程编号: 'FLOW-OTHER'}, {...input('SC-B', 10), 页面: ['other.html']},
    {...input('SC-B', 10), 参数: {...a.参数, 字段: '简介', value: 10}},
    {...input('SC-B', 10), 实现变体: true}, {...input('SC-B', 10), 用户指定覆盖: true});
  for (const b of variants) {
    const result = planSourceGranularity({场景: [a, b]}, pages, rules, [review(b, a)]);
    assert.equal(result.targets.get('SC-B'), 'SC-B');
    assert.equal(result.issues.length, 1);
  }
  const b = {...input('SC-B', 8), 实现变体: true};
  assert.equal(planSourceGranularity({场景: [a, b]}, pages, rules).targets.get('SC-B'), 'SC-B');
});

test('证据、输入、页面、规则及复核说明变化均使决定失效，只放弃本次合并', () => {
  const a = input('SC-A', 8), b = input('SC-B', 10), approved = review(b, a);
  for (const [scenes, p, r, reviews] of [
    [[a, input('SC-B', 11)], pages, rules, [approved]],
    [[a, b], {...pages, extra: {name: '新入口'}}, rules, [approved]],
    [[a, b], pages, new Map([...rules, ['BR-EXTRA', {规则标识: 'BR-EXTRA'}]]), [approved]],
    [[a, b], pages, rules, [{...approved, 判定理由: '改过的理由'}]],
    [[a, b], pages, rules, [{...approved, 证据: [{...evidence, 原文: '旧原文'}]}]],
    [[a, b], pages, rules, [{...approved, 状态: '待复核'}]]]) {
    const result = planSourceGranularity({场景: scenes}, p, r, reviews);
    assert.equal(result.targets.get('SC-B'), 'SC-B');
    assert.equal(result.records.size, 2);
    assert.equal(result.issues.length, 1);
  }
  const result = design([a, b], {granularityReviews: [{...approved, 绑定SHA256: 'outdated'}]});
  assert.equal(result.粒度设计.实际调用设计器, 2);
  assert.equal(result.汇总.契约草稿, 2);
});

test('链式、循环、重复或不存在的承接目标不改变覆盖分母', () => {
  const a = input('SC-A', 8), b = input('SC-B', 10), c = input('SC-C', 12);
  for (const reviews of [[review(a, b), review(b, a)], [review(c, b), review(b, a)],
    [review(b, a), review(b, a)], [{...review(b, a), 共用设计场景: 'SC-MISSING'}]]) {
    const result = planSourceGranularity({场景: [a, b, c]}, pages, rules, reviews);
    assert(result.issues.length);
    assert.equal(result.records.size, 3);
    for (const [id, target] of result.targets) assert.equal(result.targets.get(target), target, id);
  }
});

test('跨任务决定及损坏证据记录局部拒绝，不成为另一任务的语义审批', () => {
  const a = input('SC-A', 8), b = input('SC-B', 10);
  const decision = {...review(b, a), 任务目录: 'work/old/user'};
  decision.绑定SHA256 = granularityReviewHash(decision, b, a, pages, rules);
  const result = planSourceGranularity({场景: [a, b]}, pages, rules, [decision], 'work/current/user');
  assert.match(result.issues[0].原因, /跨任务/);
  assert.equal(result.targets.get('SC-B'), 'SC-B');
  const malformed = planSourceGranularity({场景: [a, b]}, pages, rules, [{...review(b, a), 证据: '损坏记录'}]);
  assert.equal(malformed.issues.length, 1);
});

test('复核变化只使相关来源失效，增量复用结果与完整重建一致', () => {
  const a = input('SC-A', 8), b = input('SC-B', 10), reviews = [review(b, a)];
  const first = design([a, b], {granularityReviews: reviews});
  const next = design([a, b], {granularityReviews: reviews, previous: first});
  assert.equal(next.增量设计.复用草稿, 2);
  assert.deepEqual(next.场景契约, first.场景契约);
  const changed = design([a, b], {previous: first});
  assert.equal(changed.增量设计.重建设计, 1);
  assert.deepEqual(changed.场景契约, design([a, b]).场景契约);
  const unsupported = {...a, 场景类型: '计算公式'};
  const failures = design([unsupported, {...unsupported, 场景标识: 'SC-OTHER'}]);
  assert.equal(failures.粒度设计.共用设计来源数, 0);
  assert.equal(failures.汇总.待补设计, 2);
});

const draft = (id, field) => ({场景标识: id, 页面: ['profile.html'], 目标端: '用户App', 执行角色: '用户',
  入口: pages['profile.html'].file, 验证子项: `${field}回显`, 优先级建议: 'P2',
  用例契约: {前置条件: ['用户已登录'], 操作步骤: ['进入个人资料', `查看${field}`], 预期结果: [`${field}显示已保存内容`], 备注: []}});
test('源设计阶段共享一次操作并保留不同检查点，不把动作步骤当观察步骤删除', () => {
  const a = draft('SC-A', '昵称'), b = draft('SC-B', '简介');
  const groups = draftExecutionScenarios([a, b], pages);
  assert.equal(groups.length, 1);
  assert.deepEqual(groups[0].操作步骤, ['进入个人资料']);
  assert.deepEqual(groups[0].检查点.map(p => p.用例编号), ['SC-A', 'SC-B']);
  assert.deepEqual(groups[0].检查点[1].观察步骤, ['查看简介']);
  assert.equal(draftExecutionScenarios([a, {...b, 用例契约: {...b.用例契约, 操作步骤: ['进入个人资料', '点击查询', '查看简介']}}], pages).length, 2);
});

test('共享执行不得混合角色、端、视角、入口、流程、准备数据或输入字面差异', () => {
  const a = draft('SC-A', '昵称'), b = draft('SC-B', '简介');
  for (const change of [{执行角色: '主播'}, {目标端: '管理后台'}, {查看视角: '查看他人'}, {入口: 'another.html'},
    {流程编号: 'FLOW-OTHER'}, {独立执行: true},
    {用例契约: {...b.用例契约, 备注: ['测试数据：昵称A']}},
    {用例契约: {...b.用例契约, 前置条件: ['用户已登录', '昵称为“A  B”']}}])
    assert.equal(draftExecutionScenarios([a, {...b, ...change}], pages).length, 2);
  const withName = (p, name) => ({...p, 用例契约: {...p.用例契约, 前置条件: [`昵称为“${name}”`]}});
  assert.equal(draftExecutionScenarios([withName(a, 'A B'), withName(b, 'A  B')], pages).length, 2);
  assert.equal(draftExecutionScenarios([withName(a, '１'), withName(b, '1')], pages).length, 2);
  assert.equal(draftExecutionScenarios([{...a, 流程编号: 'FLOW-１'}, {...b, 流程编号: 'FLOW-1'}], pages).length, 2);
});
