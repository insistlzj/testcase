import crypto from 'node:crypto';

const hash = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const levels = {P0:'核心可用性', P1:'重大业务风险', P2:'主要功能', P3:'低风险健壮性', P4:'体验补充'};
const concrete = value => typeof value === 'string' && value.trim().length > 0
  && !/^(?:影响业务结果|影响用户体验|正常测试|需要测试|按规则分级)[。！]?$/u.test(value.trim());

// These checks establish an explicit, internally consistent decision, not its business truth.
export function priorityIssues(design) {
  const issues = [], assessment = design?.优先级评估;
  if (!Object.hasOwn(levels, design?.优先级 || '')) issues.push('须明确填写合法优先级，不得使用缺省值');
  if (!concrete(design?.优先级依据) || /^(?:该功能直接影响直播流程|该分支改变直播|本条控制直播会话|独立验证.+的本端业务结果$)/u.test(design?.优先级依据 || ''))
    issues.push('缺少具体优先级依据；默认理由或通用套话不能代替失败影响判断');
  if (!assessment || typeof assessment !== 'object') return [...issues, '缺少逐条优先级评估'];
  for (const field of ['失败影响','发生条件','影响范围','恢复方式'])
    if (!concrete(assessment[field])) issues.push(`优先级评估缺少具体${field}`);
  for (const field of ['验证结果','影响对应说明'])
    if (!concrete(assessment[field])) issues.push(`优先级评估缺少${field}，须说明本条实际断言如何支持失败影响`);
  const results = design.用例契约?.预期结果;
  if (results && (results.length !== 1 || assessment.验证结果 !== results[0]))
    issues.push('优先级评估的验证结果与本条唯一预期不一致；提示或展示不能代替实际授权、资产或关系断言');
  if (levels[design.优先级] !== assessment.风险类型) issues.push('优先级与明确评估的风险类型不一致；异常或查询不得机械定级');
  if (typeof assessment.冒烟 !== 'boolean' || assessment.冒烟 !== (design.优先级 === 'P0')) issues.push('P0须明确属于最小冒烟集，其他等级不得冒充冒烟');
  return issues;
}

const entries = plans => plans.filter(p => !p.尚缺内容?.length).map(p => ({
  场景标识:p.场景标识, 规则标识:p.规则标识, 来源:p.来源, 契约:p.用例契约,
  优先级:p.优先级, 优先级依据:p.优先级依据, 优先级评估:p.优先级评估,
}));

export function priorityDistribution(plans) {
  const rows = entries(plans), counts = Object.fromEntries(Object.keys(levels).map(p => [p,0]));
  const reasons = new Map(), signals = [];
  for (const row of rows) {
    if (Object.hasOwn(counts,row.优先级)) counts[row.优先级]++;
    const ids = reasons.get(row.优先级依据) || []; ids.push(row.场景标识); reasons.set(row.优先级依据,ids);
  }
  if (rows.length && Object.values(counts).filter(Boolean).length <= 2) signals.push('等级集中在不超过两个级别');
  if (rows.length && !counts.P3) signals.push('P3为零');
  if (rows.length && !counts.P4) signals.push('P4为零');
  for (const ids of reasons.values()) if (ids.length > 1) signals.push(`分级依据重复：${ids.join('、')}`);
  return {数量:counts, 复核信号:signals, 内容SHA256:hash(rows)};
}

export function recordPriorityDistribution(plans, conclusions) {
  const issues = plans.filter(p => !p.尚缺内容?.length).flatMap(p => priorityIssues(p).map(issue => `${p.场景标识}：${issue}`));
  if (issues.length) throw new Error(issues.join('；'));
  const report = priorityDistribution(plans);
  if (!Array.isArray(conclusions) || conclusions.length !== report.复核信号.length
    || report.复核信号.some(signal => !conclusions.some(c => c.信号 === signal && concrete(c.结论))))
    throw new Error('优先级分布异常须逐项记录复核结论；不得凑等级比例');
  return {...report, 复核结论:conclusions};
}

export function assertPriorityDistribution(plans, report) {
  const expected = recordPriorityDistribution(plans, report?.复核结论);
  if (JSON.stringify(expected) !== JSON.stringify(report)) throw new Error('优先级分布复核失效或缺失，修改源设计后须重新核对');
}
