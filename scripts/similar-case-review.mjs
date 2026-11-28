import crypto from 'node:crypto';
import {executionInputs} from './execution-inputs.mjs';
import {buildExecutionScenarios, executionScenarioMap} from './execution-scenarios.mjs';

const hash = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const specific = value => typeof value === 'string' && value.trim().length > 0
  && !/^(?:保留|独立覆盖|不是重复|业务不同|按规则保留|已复核)[。！]?$/u.test(value.trim());

// This is a review queue, never a semantic equivalence verdict. Keep literal
// data in notes; page/role distinctions must be reviewed even across modules.
export function similarCaseGroups(cases) {
  const buckets = new Map();
  for (const row of cases) {
    const key = JSON.stringify([row.前置条件, executionInputs(row), row.操作步骤, row.流程编号 || '']);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(row);
  }
  return [...buckets.values()].filter(rows => rows.length > 1).map(rows => ({
    组标识: `SIM-${hash(rows.map(r => r.用例编号)).slice(0, 16)}`,
    用例编号: rows.map(r => r.用例编号), 内容SHA256: hash(rows),
  }));
}

export function similarCaseReviewIssues(cases, reviews) {
  const groups = similarCaseGroups(cases), issues = [];
  if (!Array.isArray(reviews)) return groups.length ? ['相似组未复核：须在原去重记录内分类处理'] : [];
  const expected = new Map(groups.map(g => [g.组标识, g]));
  const byId = new Map(cases.map(row => [row.用例编号, row]));
  const seen = new Set(), sceneMap = executionScenarioMap(buildExecutionScenarios(cases));
  for (const review of reviews) {
    const group = expected.get(review.组标识);
    if (!group || seen.has(review.组标识)) { issues.push('相似组复核含未知或重复组'); continue; }
    seen.add(review.组标识);
    if (review.内容SHA256 !== group.内容SHA256) issues.push(`${group.组标识}：相似组复核已失效`);
    if (!specific(review.判定理由)) issues.push(`${group.组标识}：缺少具体判定理由`);
    if (review.判定 === '业务等价') {
      issues.push(`${group.组标识}：业务等价项须先合并并反查需求分支，不能仅记录结论后继续导出重复项`);
    } else if (review.判定 === '共享执行') {
      if (new Set(group.用例编号.map(id => sceneMap.get(id))).size !== 1)
        issues.push(`${group.组标识}：未实际归入同一执行场景，不能宣称共享执行`);
      if (new Set(group.用例编号.map(id => JSON.stringify(byId.get(id).预期结果))).size !== group.用例编号.length)
        issues.push(`${group.组标识}：共享执行仍含相同观察结果，须先复核业务等价或明确独立覆盖价值`);
    } else if (review.判定 === '独立覆盖') {
      const differences = review.逐条差异;
      if (!Array.isArray(differences) || differences.length !== group.用例编号.length
        || new Set(differences.map(d => d.用例编号)).size !== group.用例编号.length
        || differences.some(d => !group.用例编号.includes(d.用例编号) || !specific(d.独立价值)))
        issues.push(`${group.组标识}：独立覆盖须逐条说明输入、边界、权限、状态、路径或观察结果的独立价值`);
    } else issues.push(`${group.组标识}：尚未完成合并、共享执行或独立覆盖判断`);
  }
  for (const group of groups) if (!seen.has(group.组标识)) issues.push(`${group.组标识}：相似组未复核`);
  return issues;
}
