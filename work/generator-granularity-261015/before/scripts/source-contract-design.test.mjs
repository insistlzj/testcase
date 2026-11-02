import test from 'node:test';
import assert from 'node:assert/strict';
import {designSourceContract, designSourceContracts, selectDesignRepresentatives} from './source-contract-design.mjs';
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

test('代表检查区分角色、正反输入和边界，选择预览不改变业务分支或正式覆盖', () => {
  const input = [0, 10, 11].map((value, i) => ({...scene(), 场景标识: `SC-LENGTH-${i}`,
    场景类型: '文本长度', 结果: value > 10 ? '无效' : '有效', 参数: {字段: '昵称', value, 最大: 10}}));
  input.push({...structuredClone(input[1]), 场景标识: 'SC-LENGTH-SAME'});
  input.push({...structuredClone(input[1]), 场景标识: 'SC-LENGTH-ROLE', 角色: '主播'});
  const representatives = selectDesignRepresentatives({场景: input}, pages);
  assert.deepEqual(representatives.map(r => r.scene.场景标识), ['SC-LENGTH-0', 'SC-LENGTH-1', 'SC-LENGTH-2', 'SC-LENGTH-ROLE']);
  assert.equal(input.length, 5);
});

test('代表草稿失败只隔离本场景，后续相同类型的有效设计保留且给出源位置', () => {
  const field = (id, name) => ({...scene(), 场景标识: id, 场景类型: '字段存在', 结果: '显示已保存昵称', 参数: {field: name}});
  const result = designSourceContracts({场景: [field('SC-BAD', '用于验证超长字段名称不可直接截断为另一个名词短语的完整业务字段名称'),
    field('SC-GOOD', '昵称'), scene()]}, pages, rules, language);
  assert.equal(result.生成前检查.代表场景.length, 2);
  assert.equal(result.生成前检查.代表场景[0].状态, '单条质量不通过，局部隔离');
  assert(result.场景契约[1].用例契约);
  assert(result.场景契约[2].用例契约);
  assert.equal(result.汇总.正式用例, 0);
  assert.deepEqual(result.生成前检查.质量问题定位.map(p => p.场景标识), ['SC-BAD']);
  assert.deepEqual(result.生成前检查.质量问题定位[0].规则标识, ['BR-NAV']);
  assert.match(result.生成前检查.质量问题定位[0].来源位置[0], /统一需求文档.md:20/);
});

const incremental = (library, p = pages, r = rules, previous, version = 'tools-v1') =>
  designSourceContracts(library, p, r, language, {previous, version});

test('同任务草稿精确复用，来源顺序、失败记录及未复核状态保留', () => {
  const library = {场景: [scene(), {...scene(), 场景标识: 'SC-UNKNOWN', 场景类型: '计算公式'}]};
  const first = incremental(library), next = incremental(library, pages, rules, first);
  assert.equal(next.增量设计.复用草稿, 2);
  assert.equal(next.增量设计.重建设计, 0);
  assert.deepEqual(next.场景契约, first.场景契约);
  assert.deepEqual(next.生成前检查, first.生成前检查);
  assert.equal(next.汇总.已语义复核, 0);
  next.场景契约[0].尚缺内容.push('不能污染缓存');
  assert(!first.场景契约[0].尚缺内容.includes('不能污染缓存'));
});

test('局部场景修改和规则修改仅重建依赖，新场景加入及删除不遗漏', () => {
  const second = {...scene(), 场景标识: 'SC-SECOND', 规则标识: ['BR-SECOND']};
  const r = new Map([...rules, ['BR-SECOND', {...rules.get('BR-NAV'), 规则标识: 'BR-SECOND'}]]);
  const library = {场景: [scene(), second]}, first = incremental(library, pages, r);
  const changed = structuredClone(library); changed.场景[0].参数.effect = '进入新的设置页';
  const next = incremental(changed, pages, r, first);
  assert.equal(next.增量设计.复用草稿, 1);
  assert.equal(next.增量设计.重建设计, 1);
  assert.deepEqual(next.场景契约, incremental(changed, pages, r).场景契约);
  const changedRules = new Map(r); changedRules.set('BR-NAV', {...r.get('BR-NAV'), 上下文: '来源更新'});
  assert.equal(incremental(library, pages, changedRules, first).增量设计.重建设计, 1);
  const added = incremental({场景: [second, {...scene(), 场景标识: 'SC-NEW'}]}, pages, r, first);
  assert.equal(added.增量设计.复用草稿, 1);
  assert.deepEqual(added.场景契约.map(p => p.场景标识), ['SC-SECOND', 'SC-NEW']);
});

test('页面依赖局部失效，缺失页面新增后不能继续复用旧失败', () => {
  const library = {场景: [scene(), {...scene(), 场景标识: 'SC-MISSING', 页面: ['new.html']}]};
  const first = incremental(library);
  const p = {...pages, 'new.html': {...pages['home.html'], name: '新页面'}};
  const next = incremental(library, p, rules, first);
  assert.equal(next.增量设计.复用草稿, 1);
  assert.equal(next.增量设计.重建设计, 1);
  assert(next.场景契约[1].用例契约);
  assert.equal(incremental(library, {...p, 'home.html': {...p['home.html'], name: '新版首页'}}, rules, next).增量设计.重建设计, 1);
});

test('跨页面检索绑定枚举键，新增查找目标或改变其他页面使相应设计失效', () => {
  const s = {...scene(), 场景标识: 'SC-SORT', 页面: ['audience-viewers.html'], 场景类型: '排序优先级',
    参数: {keys: [{字段: '贡献', 方向: 'desc'}], index: 0}};
  // contribution-rank uses a cross-page search in the renderer.
  s.页面 = ['contribution-rank.html'];
  const p = {...pages, 'contribution-rank.html': pages['home.html']};
  const first = incremental({场景: [s, scene()]}, p);
  assert.equal(first.设计缓存.条目[0].遍历页面, true);
  const next = incremental({场景: [s, scene()]}, {...p, 'another.html': pages['home.html']}, rules, first);
  assert.equal(next.增量设计.重建设计, 1);
  assert.equal(next.增量设计.复用草稿, 1);
  assert.deepEqual(next.场景契约, incremental({场景: [s, scene()]}, {...p, 'another.html': pages['home.html']}).场景契约);
});

test('工具规则版本变化全量失效，损坏或被改为已批准的草稿逐项重建', () => {
  const library = {场景: [scene(), {...scene(), 场景标识: 'SC-SECOND'}]}, first = incremental(library);
  assert.equal(incremental(library, pages, rules, first, 'tools-v2').增量设计.重建设计, 2);
  const corrupt = structuredClone(first); corrupt.场景契约[0].用例契约.预期结果 = ['损坏结果'];
  const repaired = incremental(library, pages, rules, corrupt);
  assert.equal(repaired.增量设计.重建设计, 1);
  assert.deepEqual(repaired.场景契约, first.场景契约);
  corrupt.场景契约[1].可生成正式用例 = true;
  assert.equal(incremental(library, pages, rules, corrupt).增量设计.重建设计, 2);
  assert.equal(incremental(library, pages, rules, {设计缓存: {schemaVersion: '1.0', 版本: 'tools-v1'}}).增量设计.重建设计, 2);
});

test('遍历同页规则的设计依赖关联规则库，新增未直接绑定规则不能漏失效', () => {
  const s = {...scene(), 场景类型: '输入范围', 结果: '范围外', 参数: {单位: '位数字', value: 2}};
  const r = new Map([['BR-NAV', {...rules.get('BR-NAV'), 页面: ['home.html'], 条款: '密码应为6位数字'}]]);
  const library = {场景: [s, {...scene(), 场景标识: 'SC-OTHER'}]}, first = incremental(library, pages, r);
  assert.equal(first.设计缓存.条目[0].遍历规则, true);
  const changed = new Map([...r, ['BR-PROMPT', {规则标识: 'BR-PROMPT', 页面: ['home.html'], 条款: '提示“密码位数不足”'}]]);
  const next = incremental(library, pages, changed, first);
  assert.equal(next.增量设计.重建设计, 1);
  assert.equal(next.增量设计.复用草稿, 1);
  assert.deepEqual(next.场景契约, incremental(library, pages, changed).场景契约);
});

test('复用入口在读取业务前拒绝跨任务、历史或非自动草稿输入', async () => {
  for (const reuse of ['work/other/auto-source-contracts.json', 'archive/auto-source-contracts.json', 'work/test/candidate-testcases.json'])
    await assert.rejects(designCurrentSourceContracts(process.cwd(), 'work/test', 'work/test/new/auto-source-contracts.json', {reuse}), /同一任务|work目录/);
});
