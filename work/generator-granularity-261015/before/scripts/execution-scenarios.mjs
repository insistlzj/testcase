import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {executionInputs} from './execution-inputs.mjs';

const text = value => String(value ?? '').normalize('NFKC').replace(/\s+/gu, ' ').trim();
const viewing = step => /^(?:查看|核对|检查|对比|验证)/u.test(text(step)) && !/(?:点击|切换|进入|打开|提交|保存|删除|修改|请求|调用|输入|选择|上传|退出)/u.test(text(step));

// Share execution only with identical identities, data and actions. Never erase
// numbers or account IDs, or use similar titles as evidence of equivalent paths.
export function buildExecutionScenarios(cases) {
  const ids = new Set(), groups = new Map();
  for (const c of cases) {
    assert(c.用例编号 && !ids.has(c.用例编号), '执行场景需要唯一验证点编号'); ids.add(c.用例编号);
    assert(c.前置条件?.length && c.操作步骤?.length && c.预期结果?.length === 1, '执行场景不能接收不完整验证点');
    const actions = [...c.操作步骤], observations = [];
    while (actions.length && viewing(actions.at(-1))) observations.unshift(actions.pop());
    const separate = (c.备注 || []).some(n => /实现变体|用户指定覆盖/u.test(n));
    const key = JSON.stringify([text(c.功能模块), text(c.功能结构), c.前置条件.map(text), executionInputs(c), actions.map(text), text(c.流程编号), separate || !actions.length ? c.用例编号 : '']);
    if (!groups.has(key)) groups.set(key, { 场景编号: 'EXEC-' + crypto.createHash('sha256').update(key).digest('hex').slice(0, 12).toUpperCase(), 功能模块: c.功能模块, 功能结构: c.功能结构, 前置条件: [...c.前置条件], 准备说明: executionInputs(c), 操作步骤: actions.length ? actions : [...c.操作步骤], 检查点: [], 优先级: c.优先级 });
    const group = groups.get(key);
    group.检查点.push({ 用例编号: c.用例编号, 验证目标: c.验证用例子项, 观察步骤: actions.length ? observations : [], 预期结果: c.预期结果[0] });
    if (c.优先级 < group.优先级) group.优先级 = c.优先级;
  }
  const scenarios = [...groups.values()];
  assert.equal(scenarios.reduce((n, s) => n + s.检查点.length, 0), cases.length, '执行归组不得删除验证点');
  assert.equal(new Set(scenarios.map(s => s.场景编号)).size, scenarios.length, '执行场景编号冲突');
  assert(scenarios.every(s=>s.操作步骤.length && s.操作步骤.every(step=>text(step))), '执行场景必须显示操作或只读查看步骤');
  return scenarios;
}

export function executionScenarioMap(scenarios) {
  return new Map(scenarios.flatMap(s => s.检查点.map(p => [p.用例编号, s.场景编号])));
}

export const executionHeaders = ['执行场景编号', '功能模块', '功能结构', '优先级', '共享前置条件', '共享操作步骤', '检查点编号（详情见原表）', '检查点数', '通过点数', '不通过点数', '阻塞点数', '执行状态', '检查点执行结果（自动）'];
const numbered = list => list.map((s, i) => `${i + 1}. ${s}`).join('\n');
export function executionRows(scenarios) {
  return scenarios.map(s => [s.场景编号, s.功能模块, s.功能结构, s.优先级, numbered([...s.前置条件, ...(s.准备说明 || [])]), numbered(s.操作步骤), s.检查点.map(p => p.用例编号).join('\n'), s.检查点.length, null, null, null, null, null]);
}

export function executionResultFormulas(cases,scenarios) {
  const pointsLast=cases.length+1;
  return scenarios.map((s,i)=>{const row=i+2;return [
    ...['通过','不通过','阻塞'].map(status=>`=(LEN(M${row})-LEN(SUBSTITUTE(M${row},"：${status}"&CHAR(10),"")))/${status.length+2}`),
    `=IF(J${row}>0,"不通过",IF(K${row}>0,"阻塞",IF(I${row}=H${row},"通过",IF(I${row}>0,"部分执行","未测"))))`,
    '='+s.检查点.map(p=>`"${p.用例编号}："&INDEX('功能测试用例'!$M$2:$M$${pointsLast},MATCH("${p.用例编号}",'功能测试用例'!$B$2:$B$${pointsLast},0))&CHAR(10)`).join('&')
  ];});
}

export function writeExecutionScenarios(workbook, cases, scenarios = buildExecutionScenarios(cases)) {
  const sheet = workbook.worksheets.add('执行场景'), rows = executionRows(scenarios), last = rows.length + 1;
  sheet.getRange(`A1:M${last}`).values = [executionHeaders, ...rows];
  sheet.getRange(`A1:M${last}`).format = { font: {name:'Arial',size:10,color:'#111827'}, verticalAlignment:'center', wrapText:true, borders:{preset:'all',style:'thin',color:'#D9D9D9'} };
  sheet.getRange('A1:M1').format = {fill:'#1F2937',font:{name:'Arial',size:10,bold:true,color:'#FFFFFF'},horizontalAlignment:'center',verticalAlignment:'center',wrapText:true};
  [23,16,26,9,38,38,60,12,12,12,12,16,27].forEach((w,i)=>sheet.getRangeByIndexes(0,i,last,1).format.columnWidth=w);
  sheet.getRange('1:1').format.rowHeight=34;
  const heights=rows.map(row=>{const widths=[23,16,26,9,38,38,60];const lines=Math.max(...row.slice(0,7).map((s,j)=>String(s).split('\n').reduce((n,t)=>n+Math.max(1,Math.ceil([...t].reduce((a,c)=>a+(/[^\x00-\x7F]/u.test(c)?2:1),0)/(widths[j]*.92))),0)));return Math.min(409,Math.max(40,lines*15+10));});
  for(let first=0;first<heights.length;){let end=first+1;while(end<heights.length&&heights[end]===heights[first])end++;sheet.getRangeByIndexes(first+1,0,end-first,13).format.rowHeight=heights[first];first=end;}
  if(rows.length) sheet.getRange(`I2:M${last}`).formulas=executionResultFormulas(cases,scenarios);
  sheet.tables.add(`A1:M${Math.max(2,last)}`,true,'ExecutionScenariosTable').style='TableStyleMedium2';sheet.freezePanes.freezeRows(1);sheet.freezePanes.freezeColumns(2);sheet.showGridLines=false;
  return sheet;
}

export function verifyExecutionScenarios(workbook, cases, scenarios = buildExecutionScenarios(cases)) {
  const sheet = workbook.worksheets.getItem('执行场景'), rows = executionRows(scenarios), map = executionScenarioMap(scenarios);
  assert.deepEqual(sheet.getRange(`A1:H${rows.length+1}`).values.map(r=>r.map(v=>v??'')), [executionHeaders.slice(0,8),...rows.map(r=>r.slice(0,8))]);
  assert.deepEqual(workbook.worksheets.getItem('功能测试用例').getRange(`Q1:Q${cases.length+1}`).values, [['执行场景编号'],...cases.map(c=>[map.get(c.用例编号)])]);
  if(rows.length)assert.deepEqual(sheet.getRange(`I2:M${rows.length+1}`).formulas,executionResultFormulas(cases,scenarios),'执行状态必须逐点汇总，不能以静态数字代替');
  return {执行场景数:scenarios.length,验证点数:cases.length,多检查点场景数:scenarios.filter(s=>s.检查点.length>1).length,最大检查点数:Math.max(0,...scenarios.map(s=>s.检查点.length)),归组SHA256:crypto.createHash('sha256').update(JSON.stringify(scenarios)).digest('hex'),差异数:0};
}
