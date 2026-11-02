import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import {buildExecutionScenarios,executionScenarioMap,executionRows,executionResultFormulas,executionHeaders,verifyExecutionScenarios} from '../../../scripts/execution-scenarios.mjs';
const family='work/liveshow-full-261010-001',dir=family+'/precondition-revision-261015';
const read=async p=>JSON.parse(await fs.readFile(p)),numbered=a=>a.map((s,i)=>`${i+1}. ${s}`).join('\n');
const revision=await read(dir+'/revision-plan.json');
const heights=(texts,widths)=>Math.min(409,Math.max(40,Math.max(...texts.map((t,j)=>String(t??'').split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil([...s].reduce((n,c)=>n+(c.charCodeAt(0)>127?2:1),0)/(widths[j]*.92))),0)))*15+10));
for(const end of ['user','guild','admin']){
  if(process.argv[2]&&process.argv[2]!==end)continue;
  const cases=(await read(family+'/'+end+'/final-testcases.json')).测试用例,queue=await read(dir+'/'+end+'-queue.json');
  const scenarios=buildExecutionScenarios(cases),map=executionScenarioMap(scenarios),rows=executionRows(scenarios),last=cases.length+1,sLast=rows.length+1;
  const w=Workbook.create(),detail=w.worksheets.add('功能测试用例'),q=w.worksheets.add('执行队列'),s=w.worksheets.add('执行场景'),overview=w.worksheets.add('产品决策概览'),calendar=w.worksheets.add('20天执行计划');
  detail.getRange(`B2:B${last}`).values=cases.map(c=>[c.用例编号]);detail.getRange(`M2:M${last}`).values=cases.map(c=>[c.测试结果]);
  detail.getRange(`I2:I${last}`).values=cases.map(c=>[numbered(c.前置条件)]);detail.getRange(`O2:O${last}`).values=cases.map(c=>[numbered(c.备注)]);
  detail.getRange(`Q1:Q${last}`).values=[['执行场景编号'],...cases.map(c=>[map.get(c.用例编号)])];
  q.getRange(`A2:A${last}`).values=queue.map(r=>[r.day]);q.getRange(`C2:C${last}`).values=queue.map(r=>[r.id]);q.getRange(`Q2:Q${last}`).values=queue.map(r=>[map.get(r.id)]);
  const days=new Map(),ids=new Map(cases.map((c,i)=>[c.用例编号,i+2]));
  for(const r of queue)if(r.day>0){const id=map.get(r.id);if(!days.has(id))days.set(id,new Set());days.get(id).add(r.day);}
  s.getRange(`A1:O${sLast}`).values=[[...executionHeaders,'本轮计划检查点数','执行日（初排）'],...rows.map((r,i)=>[...r,null,[...(days.get(scenarios[i].场景编号)||[])].sort((a,b)=>a-b).map(n=>'第'+n+'天').join('、')||'延期'])];
  s.getRange(`I2:M${sLast}`).formulas=executionResultFormulas(cases,scenarios);
  s.getRange(`N2:N${sLast}`).formulas=scenarios.map(scene=>[`=SUM(${scene.检查点.map(p=>`IF(INDEX('执行队列'!$A$2:$A$${last},MATCH("${p.用例编号}",'执行队列'!$C$2:$C$${last},0))>0,1,0)`).join(',')})`]);
  overview.getRange('B48:B50').values=[[scenarios.length],[cases.length],[scenarios.filter(x=>x.检查点.length>1).length]];
  overview.getRange('D48').formulas=[[`=COUNTIF('执行场景'!N2:N${sLast},">0")`]];overview.getRange('D49').formulas=[[`=COUNTIF('执行队列'!A2:A${last},">0")`]];
  calendar.getRange('B43').formulas=[[`=COUNTIF('执行场景'!N2:N${sLast},">0")`]];
  const multi=scenarios.findIndex(x=>x.检查点.length>1);
  if(multi>=0){const cell=detail.getRange('M'+ids.get(scenarios[multi].检查点[0].用例编号));cell.values=[['通过']];assert.equal(s.getRange('L'+(multi+2)).values[0][0],'部分执行');cell.values=[['不通过']];assert.equal(s.getRange('L'+(multi+2)).values[0][0],'不通过');cell.values=[['未测']];}
  w.recalculate();const review=verifyExecutionScenarios(w,cases,scenarios);
  assert(s.getRange(`L2:L${sLast}`).values.every(r=>r[0]==='未测'));
  const changes=revision.三端.find(x=>x.端===end).修订,changed=new Set(changes.map(r=>r.用例编号));
  const detailHeights=Object.fromEntries(cases.filter(c=>changed.has(c.用例编号)).map(c=>[ids.get(c.用例编号),heights([c.用例描述,c.验证用例子项,numbered(c.前置条件),numbered(c.操作步骤),c.预期结果[0]],[34,24,38,40,38])]));
  const sceneHeights=rows.map(r=>heights(r.slice(0,7),[23,16,26,9,38,38,60]));
  // Preview the affected content in the original column widths and body font.
  const sample=cases.find(c=>c.用例编号===({user:'USER-06-0002',guild:'GUILD-01-0029',admin:'ADMIN-10-0098'}[end]));
  const preview=w.worksheets.add('修订预览');preview.getRange('A1:D2').values=[['验证用例子项','前置条件','操作步骤','预期结果'],[sample.验证用例子项,numbered(sample.前置条件),numbered(sample.操作步骤),sample.预期结果[0]]];
  preview.getRange('A1:D2').format={font:{name:'Arial',size:10},verticalAlignment:'center',wrapText:true};
  [24,38,40,38].forEach((v,i)=>preview.getRangeByIndexes(0,i,2,1).format.columnWidth=v);preview.getRange('1:1').format.rowHeight=32;preview.getRange('2:2').format.rowHeight=heights([sample.验证用例子项,numbered(sample.前置条件),numbered(sample.操作步骤),sample.预期结果[0]],[24,38,40,38]);
  w.recalculate();
  const errors=await w.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:20},maxChars:2000});
  await fs.writeFile(dir+'/'+end+'-overlay-errors.ndjson',errors.ndjson);
  const png=await w.render({sheetName:'修订预览',range:'A1:D2',scale:1,format:'png'});await fs.writeFile(dir+'/'+end+'-after.png',new Uint8Array(await png.arrayBuffer()));
  await(await SpreadsheetFile.exportXlsx(w)).save(dir+'/'+end+'-overlay.xlsx');
  await fs.writeFile(dir+'/'+end+'-expected.json',JSON.stringify({review,scenarios,detailHeights,sceneHeights,changed:[...changed],计划场景数:days.size,计划检查点数:queue.filter(r=>r.day>0).length,sceneLast:sLast,caseLast:last},null,2)+'\n');
  console.log(JSON.stringify({端:end,...review,计划场景数:days.size}));
}
