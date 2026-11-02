import {priorityIssues} from './priority-review.mjs';
import crypto from 'node:crypto';
import {executionInputs,executionDesignNotes} from './execution-inputs.mjs';
import {preconditionIssues} from './precondition-quality.mjs';

const hash = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const text = value => typeof value === 'string' && value.trim().length > 0;
const specificReason = value => text(value) && !/^(?:保证|确保|需要|用于)?(?:可执行|可复现|完整数据|正常测试|需要测试)[。！!]?$/u.test(value.trim());

// Bind the review to the source scenario, not the rendered case or its title.
export function preparationHash(plan) {
  return hash([plan.执行角色, plan.目标端, plan.入口, plan.来源, plan.入口证据,
    plan.用例契约, plan.准备设计标识, plan.准备引用, plan.环境准备, plan.优先级, plan.优先级依据, plan.优先级评估, plan.计算, plan.外部配合]);
}

export function preparationIssues(plan) {
  const review = plan.执行准备设计, issues = [];
  issues.push(...priorityIssues(plan));
  if (!review) return ['缺少执行准备设计；不得由渲染器自动宣告语义复核通过'];
  if (review.契约SHA256 !== preparationHash(plan)) issues.push('执行准备设计已失效，条件、动作、结果或优先级变化后须重新复核');
  const conditions = plan.用例契约?.前置条件 || [], uses = review.条件用途 || [];
  if (conditions.length !== uses.length) issues.push('前置条件与逐项用途数量不一致');
  for (const [index, condition] of conditions.entries()) {
    const use = uses[index];
    if (use?.条件 !== condition || !specificReason(use?.必要性)) issues.push(`前置条件${index + 1}缺少对应的必要性说明`);
    if (!['入口权限', '操作输入', '结果计算', '范围对照', '状态隔离', '环境能力'].includes(use?.用途)) issues.push(`前置条件${index + 1}用途不明确`);
    const links = use?.关联步骤;
    if (!Array.isArray(links) || !links.length || links.some(n => !Number.isInteger(n) || n < 1 || n > plan.用例契约.操作步骤.length)) issues.push(`前置条件${index + 1}没有关联实际步骤`);
  }
  if (!specificReason(review.删去条件的影响) || !specificReason(review.优先级判断)) issues.push('缺少条件删减反例或优先级的实际影响判断');
  if (!['不依赖受控服务', '依赖受控服务'].includes(review.依赖类型)) issues.push('未明确是否依赖受控服务');
  if (review.依赖类型 === '依赖受控服务') {
    const fault = review.受控准备;
    for (const field of ['对象', '触发时点', '模拟方式', '恢复方式']) if (!text(fault?.[field])) issues.push(`受控准备缺少${field}`);
    if (!text(fault?.准备依据?.路径) || !/^[a-f0-9]{64}$/.test(fault?.准备依据?.SHA256 || '')) issues.push('受控准备缺少可核对路径和哈希的环境验收依据');
    if (fault?.环境状态 !== '已具备') issues.push('受控环境尚未具备，只能保留生成待准备，不得作为可执行正式用例');
  }
  return issues;
}

// Select data explicitly at authoring time. Never infer necessity from length,
// keyword overlap, page names or a fixed number of conditions.
export function selectPreparation(plan, selections, {删去条件的影响, 优先级判断, 受控准备} = {}) {
  plan.用例契约.前置条件 = selections.map(item => item.条件);
  plan.执行准备设计 = {条件用途: selections, 删去条件的影响, 优先级判断,
    依赖类型: 受控准备 ? '依赖受控服务' : '不依赖受控服务', ...(受控准备 ? {受控准备} : {}),
    契约SHA256: preparationHash(plan)};
  return plan;
}

// The author records a semantic decision explicitly; selection/rendering never
// creates this record. Its hash includes the reasons and controlled preparation.
export function preparationReviewHash(plan) {
  const {语义复核, ...review} = plan.执行准备设计 || {};
  return hash([preparationHash(plan), review]);
}

export function recordPreparationReview(plan, 复核说明) {
  const issues = preparationIssues(plan);
  // Existing signatures only establish integrity. New approvals must not be
  // manufactured by restating the condition and asserting it is necessary.
  issues.push(...preconditionIssues(plan.用例契约?.前置条件));
  for (const [index, use] of (plan.执行准备设计?.条件用途 || []).entries()) {
    if (/本条以[「“].+[」”]作为独立初始对象或数据[\s\S]*删去后无法确定该比较基准/u.test(use.必要性 || '')
      || /逐项保留原条件所关联的实际步骤及必要对象状态/u.test(use.必要性 || ''))
      issues.push(`前置条件${index + 1}必要性仅复述条件；须说明删除后具体失去的入口、分支或判定能力`);
  }
  if (/^本轮前置修复：逐项保留原条件所关联的实际步骤及必要对象状态/u.test(复核说明 || ''))
    issues.push('通用修复说明不能代替本场景的必要性复核');
  if (issues.length || !specificReason(复核说明)) throw new Error(issues.join('；') || '语义复核缺少具体说明');
  plan.执行准备设计.语义复核 = {状态:'已复核',复核说明,内容SHA256:preparationReviewHash(plan)};
  return plan;
}

export function assertPreparation(plan, legacyHashes = {}, {allowLegacy = false} = {}) {
  const issues = preparationIssues(plan);
  if (!issues.length) {
    const semantic = plan.执行准备设计.语义复核;
    if (semantic?.状态 !== '已复核' || !specificReason(semantic?.复核说明)) issues.push('语义复核未完成；结构检查不能自动批准业务必要性');
    else if (semantic.内容SHA256 !== preparationReviewHash(plan)) issues.push('语义复核记录已失效，必要性或准备方法变化后须重新判断');
    else return '语义复核记录有效（结构校验通过）';
  }
  if (allowLegacy && !plan.执行准备设计 && legacyHashes[plan.场景标识] === preparationHash(plan)) return '遗留设计未重新语义复核';
  throw new Error(`${plan.场景标识 || plan.验证子项}：${issues.join('；')}`);
}

export function preparationPlanFromRule(rule) {
  const d=rule.用例设计 || {};
  return {场景标识:rule.稳定规则标识,执行角色:rule.执行角色,目标端:d.观察端,
    入口:d.观察页面,来源:rule.证据引用,优先级:d.优先级,优先级依据:d.优先级依据,优先级评估:d.优先级评估,
    用例契约:{前置条件:rule.必要条件,操作步骤:(d.步骤 || []).map(s=>s.操作),预期结果:[rule.目标状态或可观察结果],备注:d.备注 || []},
    计算:d.计算,外部配合:d.外部配合 || [],准备引用:d.准备引用 || [],执行准备设计:d.执行准备设计};
}

export function preparationPlanFromCase(testcase, scene = {}) {
  return {场景标识:scene.场景标识 || testcase.用例编号,执行角色:scene.角色,目标端:scene.目标端,
    来源:scene.证据,优先级:testcase.优先级,优先级依据:scene.优先级依据,优先级评估:scene.优先级评估,用例契约:{前置条件:testcase.前置条件,
      操作步骤:testcase.操作步骤,预期结果:testcase.预期结果,备注:testcase.备注},执行准备设计:scene.执行准备设计};
}

export function assertPreparationContract(plan, testcase) {
  const source=plan.用例契约 || {};
  const notes=executionDesignNotes({...plan,备注:[...(source.备注 || []),...(plan.环境准备 || [])]});
  if(JSON.stringify([plan.优先级,source.前置条件,source.操作步骤,source.预期结果,executionInputs({备注:notes})]) !==
    JSON.stringify([testcase.优先级,testcase.前置条件,testcase.操作步骤,testcase.预期结果,executionInputs(testcase)])) {
    throw new Error('正式用例与源设计的准备、数据、步骤或结果不一致');
  }
}
