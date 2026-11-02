import test from 'node:test';
import assert from 'node:assert/strict';
import {designSourceContract, designSourceContracts} from './source-contract-design.mjs';
import {loadTestcaseLanguageRules} from './validate-testcase-json.mjs';
import {assertPreparation} from './execution-preparation.mjs';
import {designCurrentSourceContracts} from './design-source-contracts.mjs';

const language = await loadTestcaseLanguageRules();
const evidence = {路径: 'project/MainBasis/统一需求文档.md', SHA256: 'a'.repeat(64),
  位置: '统一需求文档.md:20', 原文: '点击设置进入设置页', 证据类型: 'MainBasis当前批注'};
const pages = {'home.html': {name: '首页', module: '首页', role: '用户', endName: '用户App',
  file: 'project/prototype/pages/user/home.html', steps: ['进入首页'], preconditions: ['用户已登录'], actionLabels: ['设置']}};
const rules = new Map([['BR-NAV', {规则标识: 'BR-NAV', 章节: '交互', 来源: [evidence], 上下文: evidence.原文}]]);
const scene = () => ({场景标识: 'SC-NAV', 规则标识: ['BR-NAV'], 角色: '用户', 页面: ['home.html'],
  业务对象: '首页', 场景类型: '状态转换', 条件: {}, 结果: '进入设置页', 维度: ['状态切换'], 参数: {trigger: '点击设置', effect: '进入设置页'}, 证据: [evidence]});

test('当前来源直接形成独立契约草稿，不再需要重写已有导航设计', () => {
  const input = scene(), before = JSON.stringify([input, pages]);
  const plan = designSourceContract(input, pages, rules, language);
  assert.deepEqual(plan.用例契约.预期结果, ['进入设置页']);
  assert(plan.用例契约.操作步骤.includes('点击设置'));
  assert.equal(plan.目标端, '用户App');
  assert.equal(JSON.stringify([input, pages]), before);
  assert.equal(plan.可生成正式用例, false);
  assert.equal(plan.优先级, undefined);
  assert(plan.尚缺内容.length);
  assert.throws(() => assertPreparation(plan), /缺少执行准备设计/);
});

test('结果数据不能从旧设计或未绑定语义设计偷渡，输入变化使草稿绑定变化', () => {
  const a = designSourceContract({...scene(), 设计: {预期结果: ['旧预期']},
    语义设计: {预期结果: ['无来源预期']}}, pages, rules, language);
  assert.deepEqual(a.用例契约.预期结果, ['进入设置页']);
  const changed = scene(); changed.证据[0] = {...evidence, SHA256: 'b'.repeat(64)};
  const changedRules = new Map([['BR-NAV', {...rules.get('BR-NAV'), 来源: changed.证据}]]);
  const b = designSourceContract(changed, pages, changedRules, language);
  assert.notEqual(a.自动设计绑定.输入SHA256, b.自动设计绑定.输入SHA256);
});

test('不支持与质量失败逐项保留，不抛弃覆盖点，也不阻断有效导航', () => {
  const unsupported = {...scene(), 场景标识: 'SC-FORMULA', 场景类型: '计算公式', 结果: '收益=金额×比例'};
  const result = designSourceContracts({场景: [scene(), unsupported]}, pages, rules, language);
  assert.equal(result.场景契约.length, 2);
  assert.deepEqual(result.汇总, {来源场景: 2, 契约草稿: 1, 待补设计: 1, 已语义复核: 0, 正式用例: 0});
  assert.match(result.场景契约[1].说明, /公式/);
  assert.equal(result.场景契约[1].用例契约, undefined);
  assert.throws(() => designSourceContracts({场景: [scene(), scene()]}, pages, rules, language), /重复/);
});

test('页面、角色、当前规则和原文版本缺失不生成可执行契约', () => {
  for (const missing of [{...scene(), 角色: ''}, {...scene(), 页面: ['missing.html']},
    {...scene(), 规则标识: ['BR-MISSING']}, {...scene(), 证据: [{...evidence, SHA256: ''}]}]) {
    const plan = designSourceContract(missing, pages, rules, language);
    assert.equal(plan.用例契约, undefined);
    assert(plan.说明 && plan.尚缺内容.length);
  }
  const unbound = designSourceContract({...scene(), 证据: [{...evidence, 原文: '另一条未绑定的原文'}]}, pages, rules, language);
  assert.match(unbound.说明, /来源不一致/);
});

test('后台排序不套用直播贡献榜的数据和观察位置', () => {
  const s = {...scene(), 场景类型: '排序优先级', 结果: 'desc', 参数: {keys: [{字段: '金额', 方向: 'desc'}], index: 0}};
  const p = designSourceContract(s, pages, rules, language);
  assert.equal(p.用例契约, undefined);
  assert(!JSON.stringify(p).includes('本场贡献榜'));
});

test('字段草稿直接承接为独立契约，描述与名词子项分开，语言失败不进入契约', () => {
  const s = {...scene(), 场景类型: '字段存在', 结果: '显示已保存昵称', 参数: {field: '昵称'}};
  const plan = designSourceContract(s, pages, rules, language);
  assert.equal(plan.验证子项, '昵称回显');
  assert.match(plan.场景, /打开首页后可查看昵称的已保存内容/);
  const invalid = designSourceContract({...s, 参数: {field: '用于验证超长字段名称不可直接截断为另一个名词短语的完整业务字段名称'}}, pages, rules, language);
  assert.equal(invalid.用例契约, undefined);
  assert(invalid.质量问题.length);
});

test('入口限制输出路径，不能覆盖正式JSON或绕出work目录', async () => {
  await assert.rejects(designCurrentSourceContracts(process.cwd(), 'work/test', 'outputs/final-testcases.json'), /work目录/);
  await assert.rejects(designCurrentSourceContracts(process.cwd(), 'work/test', 'work/test/final-testcases.json'), /草稿输出/);
  await assert.rejects(designCurrentSourceContracts(process.cwd(), 'work/../../outside', 'work/test/auto-source-contracts.json'), /work目录/);
  await assert.rejects(designCurrentSourceContracts(process.cwd(), 'work/../scripts', 'work/test/auto-source-contracts.json'), /work目录/);
});
