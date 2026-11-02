import assert from 'node:assert/strict';

export const candidateHeaders = ['记录类型','记录编号','功能模块','功能结构','来源类型','需求原文','待办内容','当前状态','缺口与下一步','来源位置','说明'];
export const preparationDraftHeaders=['设计编号','场景组','验证子项','执行角色','目标端','页面','优先级','前置条件','操作步骤','预期结果','外部配合','控制时点','观察要求','待准备能力','恢复要求','准备状态','测试结果','来源行'];
export function preparationDraftRows(semantic={}) {
  const rows=[], ids=new Set(), numbered=items=>items.map((s,i)=>`${i+1}. ${s}`).join('\n');
  for(const group of semantic.生成待准备||[])for(const design of group.候选设计?.子场景||[]){
    assert(group.可生成正式用例===false && design.可生成正式用例===false,'待准备设计不能混入正式用例');
    assert(design.环境准备状态==='待准备' && design.场景标识 && !ids.has(design.场景标识),'待准备设计状态或编号错误');
    for(const key of ['前置条件','操作步骤','预期结果'])assert(Array.isArray(design[key])&&design[key].length,'待准备设计缺少'+key);
    assert(design.预期结果.length===1,'待准备设计必须只有一个预期结果');
    assert(design.准备能力 && design.控制时点 && design.恢复要求 && design.观察要求,'待准备设计缺少控制或观察要求');
    ids.add(design.场景标识);
    rows.push([design.场景标识,group.场景,design.验证子项,design.执行角色,design.目标端,design.页面,design.优先级,
      numbered(design.前置条件),numbered(design.操作步骤),design.预期结果[0],design.外部配合,design.控制时点,design.观察要求,
      design.准备能力,design.恢复要求,'环境待准备','未测',(design.关联来源行||[]).join('、')]);
  }
  return rows;
}
const normalized = matrix => matrix.map(row => row.map(value => value ?? ''));
export const candidateRows = view => {
  const firstBySource = new Map();
  return (view?.记录 || []).map(record => {
    const row = candidateHeaders.map(key => record[key] ?? '');
    const sourceKey = `${record.来源位置}\u0000${record.需求原文}`;
    if (record.需求原文 && firstBySource.has(sourceKey)) row[5] = `同一来源原文，见 ${firstBySource.get(sourceKey)}`;
    else if (record.需求原文) firstBySource.set(sourceKey, record.记录编号);
    return row;
  });
};
const emptyMessage = view => view ? '当前没有未完成的规则拆分或场景设计项；业务待确认另见“需求待确认”。' : '本批次未提供可校验的逐需求覆盖清单，无法生成候选视图；不代表没有缺口。';

export function writeCandidateSheet(workbook, view, caseCount, pendingCount) {
  const sheet = workbook.worksheets.add('候选与待拆分'), rows = candidateRows(view), last = rows.length + 1;
  const widths = [17,28,18,24,18,52,36,18,42,36,46];
  sheet.getRange(`A1:K${last}`).values = [candidateHeaders,...rows];
  sheet.getRange(`A1:K${Math.max(3,last)}`).format = {font:{name:'Arial',size:10,color:'#111827'},wrapText:true,verticalAlignment:'center'};
  sheet.getRange('A1:K1').format = {fill:'#1F2937',font:{name:'Arial',size:10,bold:true,color:'#FFFFFF'},wrapText:true,verticalAlignment:'center',horizontalAlignment:'center'};
  widths.forEach((width,col) => {sheet.getRangeByIndexes(0,col,Math.max(3,last),1).format.columnWidth = width;});
  sheet.getRange('A1:K1').format.rowHeight = 34;
  if (rows.length) {
    const table = sheet.tables.add(`A1:K${last}`,true,'CandidateQueueTable');
    table.style='TableStyleMedium2'; table.showFilterButton=true;
    rows.forEach((row,i) => {
      const lines = Math.max(...row.map((value,c) => String(value).split('\n').reduce((n,s) => n + Math.max(1,Math.ceil([...s].reduce((a,ch)=>a+(/[^\x00-\x7F]/u.test(ch)?2:1),0)/(widths[c]*0.92))),0)));
      sheet.getRangeByIndexes(i+1,0,1,11).format.rowHeight=Math.min(409,Math.max(45,10+15*lines));
    });
  } else {
    sheet.getRange('F3').values=[[emptyMessage(view)]];
    sheet.getRange('F3').format.rowHeight=90;
  }
  sheet.freezePanes.freezeRows(1); sheet.showGridLines=false;
  const overview=workbook.worksheets.getItem('产品决策概览');
  overview.getRange('A12:B16').values=[['记录分类','数量'],['正式用例',null],['结果候选（场景待设计）',null],['待拆分条款（尚未建模）',null],['业务问题记录（含已确认）',null]];
  const candidates=view?.结果候选数 || 0, clauses=view?.待拆分条款数 || 0;
  overview.getRange('B13:B16').formulas=[
    [caseCount?`=COUNTA('功能测试用例'!B2:B${caseCount+1})`:'=0'],
    [view?(candidates?`=COUNTA('候选与待拆分'!B2:B${candidates+1})`:'=0'):'="未提供覆盖清单"'],
    [view?(clauses?`=COUNTA('候选与待拆分'!B${candidates+2}:B${last})`:'=0'):'="未提供覆盖清单"'],
    [pendingCount?`=COUNTA('需求待确认'!A2:A${pendingCount+1})`:'=0'],
  ];
  overview.getRange('A18:H18').merge();
  overview.getRange('A18').values=[['结果候选已有验证结果线索但尚未形成可执行用例；待拆分条款还需先拆规则。业务决定只记录在“需求待确认”。这些数量不等于用例数或覆盖率。']];
  overview.getRange('A18:H18').format.wrapText=true;
  overview.getRange('A18:H18').format.rowHeight=40;
  return last;
}

export async function verifyCandidateSheet(workbook, view, caseCount, pendingCount, {allowLegacy=false,preparationDrafts=false}={}) {
  // This bounded inventory also rejects additional stale or unregistered sheets.
  const inventory=await workbook.inspect({kind:'sheet',include:'name',maxChars:10000});
  const names=inventory.records.filter(record=>record.kind==='sheet').map(record=>record.name);
  const base=['产品决策概览','功能测试用例','需求待确认'];
  if (allowLegacy && JSON.stringify(names)===JSON.stringify(base)) return false;
  const expected=[...base,'候选与待拆分'];
  const suffix=preparationDrafts?['待准备用例设计']:[];
  assert(JSON.stringify(names)===JSON.stringify([...expected,...suffix]) || JSON.stringify(names)===JSON.stringify([...expected,'执行场景',...suffix]),'工作表结构不正确');
  const rows=candidateRows(view), sheet=workbook.worksheets.getItem('候选与待拆分');
  assert.deepEqual(normalized(sheet.getRange(`A1:K${rows.length+1}`).values),[candidateHeaders,...rows],'候选视图与当前覆盖记录不一致');
  const all=normalized(sheet.getUsedRange().values);
  assert(!all.some((row,i)=>i>rows.length&&row.some((v,c)=>v!==''&&!(rows.length===0&&i===2&&c===5))),'候选表有额外记录');
  if(!rows.length) assert.equal(sheet.getRange('F3').values[0][0],emptyMessage(view));
  assert.deepEqual(workbook.worksheets.getItem('产品决策概览').getRange('B13:B16').values,
    [[caseCount],[view?view.结果候选数:'未提供覆盖清单'],[view?view.待拆分条款数:'未提供覆盖清单'],[pendingCount]],'候选分类统计不一致');
  return true;
}
