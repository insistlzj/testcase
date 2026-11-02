// Mechanical checks only. Whether a business condition is necessary still
// requires reviewing the scenario's action, assertion and current evidence.
export function preconditionIssues(conditions) {
  const issues = [], seen = new Set(), clauses = new Set();
  if (!Array.isArray(conditions)) return issues; // Schema validation reports this separately.
  for (const value of conditions) {
    if (typeof value !== 'string') continue;
    const text = value.trim().replace(/[。；;]+$/u, '');
    if (seen.has(text)) issues.push('前置条件存在重复条目');
    seen.add(text);
    for (const clause of text.split(/[；;]/u).map(s=>s.trim()).filter(s=>s.length>=12)) {
      if (clauses.has(clause)) issues.push('前置条件存在重复子句');
      clauses.add(clause);
    }
    if (/([A-Za-z][A-Za-z0-9]*的)(?:\1){2,}/u.test(text)) issues.push('前置条件存在连续重复的对象修饰语');
    if (/^(?:本轮图片素材实际位置：|证件位置素材仅用于)/u.test(text)) issues.push('素材路径或通用素材说明应移至环境准备说明，不属于前置状态');
    if (/^(?:准备方法|造数步骤|数据准备步骤|环境配置步骤)：/u.test(text)
      || /(?:打开|正常)弹窗输入.+后平台将.+再确认/u.test(text))
      issues.push('前置包含造数操作过程；须改为准备完成后的状态，并定位准备方法');
  }
  return [...new Set(issues)];
}
