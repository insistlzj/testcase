import crypto from 'node:crypto';

const hash = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const text = value => typeof value === 'string' && value.trim().length > 0;

// Bind the review to the source scenario, not the rendered case or its title.
export function preparationHash(plan) {
  return hash([plan.执行角色, plan.目标端, plan.入口, plan.来源, plan.入口证据,
    plan.用例契约, plan.优先级, plan.优先级依据, plan.计算, plan.外部配合]);
}

export function preparationIssues(plan) {
  const review = plan.执行准备设计, issues = [];
  if (!review) return ['缺少执行准备设计；不得由渲染器自动宣告语义复核通过'];
  if (review.契约SHA256 !== preparationHash(plan)) issues.push('执行准备设计已失效，条件、动作、结果或优先级变化后须重新复核');
  const conditions = plan.用例契约?.前置条件 || [], uses = review.条件用途 || [];
  if (conditions.length !== uses.length) issues.push('前置条件与逐项用途数量不一致');
  for (const [index, condition] of conditions.entries()) {
    const use = uses[index];
    if (use?.条件 !== condition || !text(use?.必要性)) issues.push(`前置条件${index + 1}缺少对应的必要性说明`);
    if (!['入口权限', '操作输入', '结果计算', '范围对照', '状态隔离', '环境能力'].includes(use?.用途)) issues.push(`前置条件${index + 1}用途不明确`);
    const links = use?.关联步骤;
    if (!Array.isArray(links) || !links.length || links.some(n => !Number.isInteger(n) || n < 1 || n > plan.用例契约.操作步骤.length)) issues.push(`前置条件${index + 1}没有关联实际步骤`);
  }
  if (!text(review.删去条件的影响) || !text(review.优先级判断)) issues.push('缺少条件删减反例或优先级的实际影响判断');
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

export function assertPreparation(plan, legacyHashes = {}) {
  const issues = preparationIssues(plan);
  if (!issues.length) return '已复核';
  // A frozen migration snapshot permits unchanged existing designs only.
  // It is explicitly not a new semantic approval and cannot cover edited data.
  if (!plan.执行准备设计 && legacyHashes[plan.场景标识] === preparationHash(plan)) return '遗留设计未重新语义复核';
  throw new Error(`${plan.场景标识 || plan.验证子项}：${issues.join('；')}`);
}
