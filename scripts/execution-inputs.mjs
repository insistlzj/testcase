// Only execution-affecting notes participate; source and rule IDs do not.
export function executionInputs(testcase) {
  return (testcase.备注 || []).filter(note =>
    /^(?:测试数据|准备方法|环境准备|外部配合|计算依据|准备引用)：/u.test(String(note)))
    .map(note => String(note).trim()).sort();
}

export function executionDesignNotes(design = {}) {
  return [...(design.备注 || []),
    ...(design.计算 ? [`计算依据：${JSON.stringify(design.计算)}`] : []),
    ...(design.准备引用 || []).map(ref=>`准备引用：${JSON.stringify(ref)}`),
    ...(design.外部配合?.length ? [`外部配合：${JSON.stringify(design.外部配合)}`] : [])];
}
