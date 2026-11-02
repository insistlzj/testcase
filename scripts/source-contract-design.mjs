import {hash} from './evidence-discovery.mjs';
import {designScenario, groupSources} from './scenario-design.mjs';
import {designScopeScenario} from './scope-scenario-design.mjs';
import {validateTestcaseRecords} from './validate-testcase-json.mjs';
import {planSourceGranularity, draftExecutionScenarios, separateSourceExecution} from './source-granularity.mjs';

function bindDraft(design, scene, pages, rules) {
  design.自动设计绑定 = {输入SHA256: hash([scene, pages[scene.页面?.[0]], scene.规则标识.map(id => rules.get(id))]),
    契约SHA256: hash([design.执行角色, design.目标端, design.入口, design.场景, design.验证子项, design.用例契约])};
  return design;
}

// Draft authoring and semantic approval are separate. Never read rendered or
// historical cases to manufacture a source contract.
export function designSourceContract(sourceScene, pages, rules, language) {
  const scene = structuredClone(sourceScene);
  for (const key of ['设计', '覆盖契约', '语义设计', '执行准备设计', '设计处理']) delete scene[key];
  const page = pages[scene.页面?.[0]];
  const plan = {场景标识: scene.场景标识, 规则标识: scene.规则标识,
    源场景类型: scene.场景类型, 来源: scene.证据, 页面: scene.页面,
    ...Object.fromEntries(['流程编号', '查看视角'].filter(key => scene[key] !== undefined).map(key => [key, scene[key]])),
    ...(separateSourceExecution(scene) ? {独立执行: true} : {}),
    尚缺内容: [], 可生成正式用例: false};
  const reject = (reason, missing = ['依据当前来源补齐语义设计']) => ({...plan,
    自动设计状态: '生成待复核', 尚缺内容: missing, 说明: reason,
    设计处理: scene.设计处理 || []});
  if (!page?.file || !page.endName || !scene.角色) return reject('缺少目标端、执行角色或页面入口', ['执行角色与目标端入口']);
  if (!scene.证据?.length || scene.证据.some(e => !e.路径 || !e.原文 || !/^[a-f0-9]{64}$/u.test(e.SHA256 || '')))
    return reject('来源缺少当前原文或版本哈希', ['当前证据原文和SHA256']);
  const related = scene.规则标识?.map(id => rules.get(id));
  if (!related?.length || related.some(r => !r)) return reject('场景未绑定当前规则', ['当前规则映射']);
  if (scene.证据.some(e => !related.some(r => r.来源?.some(s => s.路径 === e.路径 && s.SHA256 === e.SHA256 && s.原文 === e.原文))))
    return reject('场景证据与当前规则来源不一致', ['当前场景与规则来源映射']);
  // A shared renderer must not turn a backend ranking into a live contribution
  // board merely because both happen to have sort keys.
  const liveSorting = /排序|排名/u.test(scene.场景类型)
    && !/audience-viewers|contribution-rank/u.test(scene.页面[0]);
  try {
    if (!liveSorting) designScenario(scene, pages, rules);
    if (!scene.设计) designScopeScenario(scene, pages);
  } catch (error) { return reject(error.message); }
  const draft = scene.设计;
  if (!draft) return reject(scene.设计处理?.at(-1)?.原因 || '该类型尚无可执行设计',
    scene.设计处理?.at(-1)?.尚缺内容);
  // Field presence is a read-back observation, not the act of creating data.
  // This wording expresses the scenario independently from its noun label.
  if (scene.场景类型 === '字段存在') {
    const field = scene.参数.field;
    if (!field) return reject('缺少待观察字段', ['字段名称']);
    draft.用例描述 = `验证打开${page.name}后可查看${field}的已保存内容`;
    draft.验证用例子项 = `${field}回显`;
  }
  const checked = validateTestcaseRecords({测试用例: [{...draft, 序号: 1, 用例编号: 'AUTO-0001'}], 需求待确认: []}, language);
  if (checked.状态 !== '通过') {
    const issues = checked.问题.map(issue => issue.replaceAll('AUTO-0001', scene.场景标识));
    return {...reject('自动草稿未通过单条质量检查', issues), 质量问题: issues};
  }
  const contract = {前置条件: draft.前置条件, 操作步骤: draft.操作步骤,
    预期结果: draft.预期结果, 备注: draft.备注.filter(n => !/^优先级(?:依据|建议)：/u.test(n))};
  const design = {...plan, 执行角色: scene.角色, 目标端: page.endName, 入口: page.file,
    场景: draft.用例描述, 验证子项: draft.验证用例子项, 用例类型: draft.用例类型,
    用例契约: contract, 优先级建议: draft.优先级,
    自动设计状态: '草稿已形成，待语义复核',
    尚缺内容: ['执行准备必要性及业务预期语义复核', '本条优先级及依据复核'],
    说明: '共用设计器已生成数据、动作和单一结果草稿；不得视为已复核或正式覆盖',
    设计处理: scene.设计处理};
  return bindDraft(design, sourceScene, pages, rules);
}

export function designSourceContracts(library, pages, rules, language, {previous, version, granularityReviews = [], task} = {}) {
  const ids = new Set();
  // Check the identity baseline before rendering even a representative.
  for (const scene of library.场景) {
    if (!scene.场景标识 || ids.has(scene.场景标识)) throw new Error('来源场景标识为空或重复');
    ids.add(scene.场景标识);
  }
  const granularity = planSourceGranularity(library, pages, rules, granularityReviews, task);
  const scenes = new Map(library.场景.map(scene => [scene.场景标识, scene]));
  const completed = new Map();
  let rendered = 0;
  const old = previous?.设计缓存;
  const reusable = version && old?.schemaVersion === '1.1' && old.版本 === version
    && Array.isArray(old.条目) && Array.isArray(previous.场景契约);
  const cached = new Map(reusable ? old.条目.map(entry => [entry.场景标识, entry]) : []);
  const oldPlans = new Map(reusable ? previous.场景契约.map(plan => [plan.场景标识, plan]) : []);
  const next = new Map();
  let reused = 0;
  // Shared dependencies can be large. Hash each value once per invocation,
  // rather than serializing the entire rule library for every cross-rule scene.
  const pageHashes = new Map(), ruleHashes = new Map([...rules].map(([id, rule]) => [id, hash(rule)]));
  let allRuleHash, pageKeyHash;
  const binding = (scene, keys, enumeration, allRules) => hash([scene, granularity.bindings.get(scene.场景标识), scene.规则标识?.map(id => ruleHashes.get(id)),
    keys.map(key => {
      if (!pageHashes.has(key)) pageHashes.set(key, hash(pages[key] ?? null));
      return [key, pageHashes.get(key)];
    }), enumeration ? (pageKeyHash ??= hash(Object.keys(pages))) : null,
    allRules ? (allRuleHash ??= hash([...ruleHashes])) : null]);
  const design = scene => {
    if (completed.has(scene.场景标识)) return completed.get(scene.场景标识);
    const entry = cached.get(scene.场景标识), plan = oldPlans.get(scene.场景标识);
    if (entry && plan && Array.isArray(entry.页面依赖) && typeof entry.遍历页面 === 'boolean'
      && typeof entry.遍历规则 === 'boolean' && plan.可生成正式用例 === false
      && !plan.优先级 && entry.草稿SHA256 === hash(plan)
      && entry.输入SHA256 === binding(scene, entry.页面依赖, entry.遍历页面, entry.遍历规则)) {
      next.set(scene.场景标识, entry);
      reused++;
      const current = structuredClone(plan);
      completed.set(scene.场景标识, current);
      return current;
    }
    const target = granularity.targets.get(scene.场景标识);
    if (target !== scene.场景标识) {
      const base = design(scenes.get(target));
      // Failed drafts are local: an unsupported representative cannot silence
      // another source. Exact evidence/semantics or a current review is required.
      if (base.用例契约) {
        const current = structuredClone(base);
        Object.assign(current, {场景标识: scene.场景标识, 规则标识: scene.规则标识, 来源: scene.证据, 页面: scene.页面});
        current.用例契约.备注 = [...groupSources(scene.证据), `规则：${scene.规则标识.join('、')}`, `场景：${scene.场景标识}`,
          ...current.用例契约.备注.filter(note => !/^来源（|^规则：|^场景：/u.test(note))];
        bindDraft(current, scene, pages, rules);
        const dependency = next.get(target);
        next.set(scene.场景标识, {...dependency, 场景标识: scene.场景标识,
          输入SHA256: binding(scene, dependency.页面依赖, dependency.遍历页面, dependency.遍历规则), 草稿SHA256: hash(current)});
        completed.set(scene.场景标识, current);
        return current;
      }
      Object.assign(granularity.records.get(scene.场景标识), {共用设计场景: scene.场景标识,
        判定: '保留', 判定理由: '代表草稿未形成有效契约，本来源继续独立设计'});
    }
    // Record actual page reads, including cross-page lookups. Enumeration also
    // binds the key list so adding a previously absent lookup target invalidates it.
    const keys = new Set();
    let enumeration = false;
    const tracked = new Proxy(pages, {
      get(target, key) { if (typeof key === 'string') keys.add(key); return target[key]; },
      ownKeys(target) { enumeration = true; return Reflect.ownKeys(target); },
    });
    let allRules = false;
    const trackedRules = new Proxy(rules, {get(target, key) {
      const value = Reflect.get(target, key, target);
      if (key !== 'get') allRules = true;
      return typeof value === 'function' ? value.bind(target) : value;
    }});
    rendered++;
    const current = designSourceContract(scene, tracked, trackedRules, language);
    const dependencies = [...keys].sort();
    next.set(scene.场景标识, {场景标识: scene.场景标识, 页面依赖: dependencies, 遍历页面: enumeration, 遍历规则: allRules,
      输入SHA256: binding(scene, dependencies, enumeration, allRules), 草稿SHA256: hash(current)});
    completed.set(scene.场景标识, current);
    return current;
  };
  const representatives = selectDesignRepresentatives(library, pages);
  const checked = new Map(representatives.map(({scene}) => [scene.场景标识, design(scene)]));
  const preflight = {说明: '代表场景在其余草稿生成前完成结构及语言检查；不代表模板或逐条业务语义已复核',
    代表场景: representatives.map(({scene, key}) => {
      const plan = checked.get(scene.场景标识);
      return {分组: key, 场景标识: scene.场景标识, 规则标识: scene.规则标识,
        来源位置: (scene.证据 || []).map(e => `${e.路径}；${e.位置 || e.页面 || ''}`),
        状态: plan.用例契约 ? '草稿结构通过，待语义复核' : plan.质量问题 ? '单条质量不通过，局部隔离' : '设计待补充',
        问题: plan.用例契约 ? [] : plan.尚缺内容};
    })};
  const plans = library.场景.map(scene => checked.get(scene.场景标识) || design(scene));
  const execution = draftExecutionScenarios(plans, pages);
  for (const scene of library.场景) {
    const target = granularity.targets.get(scene.场景标识);
    if (target !== scene.场景标识 && !completed.get(target)?.用例契约)
      Object.assign(granularity.records.get(scene.场景标识), {共用设计场景: scene.场景标识,
        判定: '保留', 判定理由: '代表草稿未形成有效契约，本来源继续独立设计'});
  }
  const records = library.场景.map(scene => granularity.records.get(scene.场景标识));
  preflight.质量问题定位 = plans.filter(p => p.质量问题).map(p => ({场景标识: p.场景标识,
    规则标识: p.规则标识, 来源位置: p.来源.map(e => `${e.路径}；${e.位置 || e.页面 || ''}`),
    问题: p.质量问题, 处理: '修正本场景源设计及直接依赖；其他有效场景继续，不重建全部用例'}));
  return {schemaVersion: '1.0', 设计顺序: '只从当前来源场景及规则自动设计，不读取候选或历史用例',
    生成前检查: preflight, 场景契约: plans,
    粒度设计: {说明: '保留全部来源场景及独立分支；复用设计与共享执行不表示正式覆盖或语义批准',
      实际调用设计器: rendered, 共用设计来源数: records.filter(r => r.判定 === '合并').length,
      独立设计场景: [...new Set(records.map(r => r.共用设计场景))], 来源承接: records, 待复核: granularity.issues,
      共享执行草稿: execution, 执行场景数: execution.length,
      验证点数: execution.reduce((sum, group) => sum + group.检查点.length, 0)},
    设计缓存: {schemaVersion: '1.1', 版本: version || null, 条目: library.场景.map(s => next.get(s.场景标识))},
    增量设计: {复用草稿: reused, 重建设计: plans.length - reused,
      失效原因: !previous ? '未指定本任务草稿' : !reusable ? '缓存格式或规则工具版本变化' : '按场景、关联规则及实际页面依赖核对'},
    汇总: {来源场景: plans.length, 契约草稿: plans.filter(p => p.用例契约).length,
      待补设计: plans.filter(p => !p.用例契约).length, 已语义复核: 0, 正式用例: 0}};
}

export function selectDesignRepresentatives(library, pages) {
  const groups = new Map();
  for (const scene of library.场景) {
    const p = scene.参数 || {};
    const validity = ['有效', '无效', '范围内', '范围外'].includes(scene.结果) ? scene.结果 : '';
    const boundary = !Number.isFinite(p.value) ? '' : p.value === 0 ? '零值'
      : p.value === p.最小 ? '下界' : p.value === p.最大 || p.value === p.上限 ? '上界' : '其他取值';
    const sort = scene.场景类型 === '排序优先级' ? p.index === 0 ? '首排序键' : '次排序键' : '';
    // These keys select previews only, never infer business rules or coverage.
    const key = JSON.stringify([pages[scene.页面?.[0]]?.endName || '', scene.角色, scene.场景类型, validity, boundary, sort]);
    if (!groups.has(key)) groups.set(key, {scene, key});
  }
  return [...groups.values()];
}
