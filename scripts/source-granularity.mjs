import {hash} from './evidence-discovery.mjs';
import {buildExecutionScenarios} from './execution-scenarios.mjs';

const ignored = new Set(['场景标识', '处理状态', '生成状态', '设计', '覆盖契约', '语义设计', '执行准备设计', '设计处理']);
const stable = value => Array.isArray(value) ? value.map(stable) : value && typeof value === 'object'
  ? Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])])) : value;
export const separateSourceExecution = scene => Boolean(scene.实现变体 || scene.用户指定覆盖
  || /实现变体|用户指定覆盖/u.test(JSON.stringify([scene.覆盖类型, scene.备注])));

// Keep literal inputs, paths, evidence text/types and unknown fields. Similar
// titles or identical error messages cannot establish equivalence.
export function sourceDesignKey(scene, interior = false) {
  const value = structuredClone(scene);
  for (const key of ignored) delete value[key];
  if (separateSourceExecution(scene)) value.场景标识 = scene.场景标识;
  if (interior) {
    delete value.参数.value;
    if (scene.场景类型 === '文本长度') delete value.条件.长度;
    else delete value.条件.值;
  }
  return hash(stable(value));
}

function ordinaryInput(scene) {
  const p = scene.参数 || {};
  // Only reviewed integer interiors are supported. Boundaries and their
  // neighbours, empty/zero, invalid data and compound format rules stay separate.
  return ['输入范围', '文本长度'].includes(scene.场景类型)
    && ['范围内', '有效'].includes(scene.结果)
    && [p.value, p.最小, p.最大].every(Number.isSafeInteger)
    && p.value !== 0 && p.value > p.最小 + 1 && p.value < p.最大 - 1
    && Boolean(p.字段)
    && (scene.场景类型 === '文本长度' ? scene.条件?.长度 : scene.条件?.值) === p.value;
}

export function granularityReviewHash(review, scene, target, pages, rules) {
  const {绑定SHA256, ...content} = review;
  return hash([content, scene, target, pages, [...rules]]);
}

export function planSourceGranularity(library, pages, rules, reviews = [], task) {
  if (!Array.isArray(reviews)) throw new Error('粒度复核必须为数组');
  const scenes = new Map(library.场景.map(scene => [scene.场景标识, scene]));
  const groups = new Map(), targets = new Map(), records = new Map(), bindings = new Map();
  for (const scene of [...library.场景].sort((a, b) => a.场景标识.localeCompare(b.场景标识))) {
    const key = sourceDesignKey(scene), target = groups.get(key);
    if (!target) groups.set(key, scene);
    const id = target?.场景标识 || scene.场景标识;
    targets.set(scene.场景标识, id);
    records.set(scene.场景标识, {场景标识: scene.场景标识, 规则标识: scene.规则标识,
      来源: scene.证据, 共用设计场景: id, 判定: target ? '合并' : '保留',
      判定理由: target ? '同一当前规则、页面及完整来源语义相同，仅场景编号不同；只复用草稿设计' : '未证明与其他来源场景等价，独立保留'});
  }
  const counts = new Map();
  for (const review of reviews) counts.set(review?.场景标识, (counts.get(review?.场景标识) || 0) + 1);
  const requested = new Set(reviews.map(r => r?.场景标识));
  const issues = [];
  for (const review of reviews) {
    const scene = scenes.get(review?.场景标识), target = scenes.get(review?.共用设计场景);
    let reason;
    if (!scene || !target || scene === target) reason = '复核必须指向两个实际存在的不同来源场景';
    else if (task && review.任务目录 !== task) reason = '粒度复核不属于当前任务，不能跨任务沿用';
    else if (counts.get(scene.场景标识) !== 1 || requested.has(target.场景标识)
      || targets.get(target.场景标识) !== target.场景标识) reason = '重复决定、链式合并或非独立目标不允许复用';
    else if (review.状态 !== '已复核' || review.判定 !== '合并' || review.输入等价类 !== '普通有效值'
      || !String(review.判定理由 || '').trim() || !Array.isArray(review.证据) || !review.证据.length) reason = '缺少明确的等价类、语义复核理由或当前证据';
    else if (!review.证据.every(e => [scene, target].every(s => s.证据?.some(source =>
      source.路径 === e.路径 && source.SHA256 === e.SHA256 && source.原文 === e.原文)))) reason = '复核证据不属于双方当前规则来源';
    else if (review.绑定SHA256 !== granularityReviewHash(review, scene, target, pages, rules)) reason = '粒度复核绑定已失效';
    else if (separateSourceExecution(scene) || separateSourceExecution(target) || !ordinaryInput(scene) || !ordinaryInput(target)
      || sourceDesignKey(scene, true) !== sourceDesignKey(target, true)) reason = '边界、角色、字段、条件、路径或结果存在独立差异；不能按普通有效值合并';
    if (reason) {
      issues.push({场景标识: review?.场景标识, 共用设计场景: review?.共用设计场景, 原因: reason,
        处理: '不执行本次合并，按原来源独立设计；继续复核，不转产品待确认'});
      if (scene) {
        targets.set(scene.场景标识, scene.场景标识);
        Object.assign(records.get(scene.场景标识), {共用设计场景: scene.场景标识, 判定: '待人工复核', 判定理由: reason});
      }
      continue;
    }
    targets.set(scene.场景标识, target.场景标识);
    bindings.set(scene.场景标识, review.绑定SHA256);
    Object.assign(records.get(scene.场景标识), {共用设计场景: target.场景标识, 判定: '合并',
      判定理由: review.判定理由, 输入等价类: review.输入等价类, 代表输入: target.参数.value,
      原输入: scene.参数.value, 复核绑定SHA256: review.绑定SHA256});
  }
  // Bind exact aliases to the target bytes too. A changed or deleted target
  // must invalidate its aliases even when their own source has not changed.
  for (const [id, target] of targets) bindings.set(id, hash([bindings.get(id), scenes.get(target)]));
  return {targets, records, bindings, issues};
}

// Reuse the workbook grouping implementation now, before semantic approval.
// Identity buckets prevent cross-role/endpoint/view sharing; preparation and
// literal input comparisons remain the same as the final execution view.
export function draftExecutionScenarios(plans, pages) {
  const buckets = new Map();
  for (const plan of plans.filter(p => p.用例契约)) {
    const page = pages[plan.页面[0]], identity = [plan.目标端, plan.执行角色, plan.查看视角 || plan.执行角色, plan.入口];
    const key = JSON.stringify(identity);
    if (!buckets.has(key)) buckets.set(key, {identity, cases: []});
    buckets.get(key).cases.push({...plan.用例契约,
      备注: [...plan.用例契约.备注, ...(plan.独立执行 ? ['用户指定覆盖：本来源要求独立执行'] : [])], 用例编号: plan.场景标识,
      功能模块: page.module, 功能结构: page.name, 流程编号: plan.流程编号,
      优先级: plan.优先级建议, 验证用例子项: plan.验证子项});
  }
  return [...buckets.values()].flatMap(({identity, cases}) => buildExecutionScenarios(cases).map(group => ({
    ...group, 场景编号: `DRAFT-EXEC-${hash([identity, group.场景编号]).slice(0, 16).toUpperCase()}`,
    目标端: identity[0], 执行角色: identity[1], 查看视角: identity[2], 入口: identity[3],
    状态: '共享执行草稿，准备必要性及逐点业务语义仍待复核'})));
}
