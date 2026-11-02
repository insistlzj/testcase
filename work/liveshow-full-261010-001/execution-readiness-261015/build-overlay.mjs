import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
import {validateGenerationInput} from '../../../scripts/validate-generation-input.mjs';
import {candidateRows,candidateHeaders} from '../../../scripts/workbook-candidates.mjs';
import {buildExecutionScenarios,executionScenarioMap,executionRows,executionResultFormulas,executionHeaders,verifyExecutionScenarios} from '../../../scripts/execution-scenarios.mjs';
const f='work/liveshow-full-261010-001',dir=f+'/execution-readiness-261015',read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const numbered=a=>a.map((s,i)=>`${i+1}. ${s}`).join('\n');
const all={};for(const slug of ['user','guild','admin'])all[slug]={source:await read(f+'/'+slug+'/final-testcases.json'),native:await read(dir+'/'+slug+'-native.json')};
const queues=Object.fromEntries(Object.entries(all).map(([slug,d])=>[slug,d.native['执行队列'].slice(1).filter(r=>d.source.测试用例.some(c=>c.用例编号===r[2]))]));
const totalPlanned=Object.values(queues).flat().filter(r=>r[0]>0).length,totalCases=Object.values(all).reduce((n,d)=>n+d.source.测试用例.length,0),totalMinutes=Object.values(queues).flat().filter(r=>r[0]>0).reduce((n,r)=>n+r[8],0);
for(const slug of ['user','guild','admin']){
 if(process.argv[2]&&process.argv[2]!==slug)continue;
 const d=all[slug],cases=d.source.测试用例,queue=queues[slug],last=cases.length+1;
 const checked=await validateGenerationInput(f+'/'+slug+'/generation-input-manifest.json'),view=checked.需求覆盖.候选视图;
 await save(dir+'/'+slug+'-candidate-view.json',view);
 const scenes=buildExecutionScenarios(cases),map=executionScenarioMap(scenes),rows=executionRows(scenes),sLast=rows.length+1,w=Workbook.create();
 const detail=w.worksheets.add('功能测试用例'),q=w.worksheets.add('执行队列'),s=w.worksheets.add('执行场景'),o=w.worksheets.add('产品决策概览'),calendar=w.worksheets.add('20天执行计划'),cv=w.worksheets.add('覆盖定位'),cand=w.worksheets.add('候选与待拆分');
 detail.getRange('Q1').values=[['执行场景编号']];
 for(const [col,values]of [['A',cases.map(c=>[c.序号])],['B',cases.map(c=>[c.用例编号])],['I',cases.map(c=>[numbered(c.前置条件)])],['M',cases.map(c=>[c.测试结果])],['O',cases.map(c=>[numbered(c.备注)])],['Q',cases.map(c=>[map.get(c.用例编号)])]])detail.getRange(`${col}2:${col}${last}`).values=values;
 for(const [col,idx]of [['A',0],['C',2],['G',6],['I',8]])q.getRange(`${col}2:${col}${last}`).values=queue.map(r=>[r[idx]]);
 q.getRange(`M2:M${last}`).values=queue.map(()=>[0]);q.getRange(`Q2:Q${last}`).values=queue.map(r=>[map.get(r[2])]);
 q.getRange(`H2:H${last}`).formulas=queue.map((_,i)=>[`=IF(A${i+2}=0,"延期",IF(A${i+2}<=15,"本轮首测","加排（占复测）"))`]);
 q.getRange(`L2:L${last}`).values=queue.map(()=>['未测']);
 const days=new Map(),idrows=new Map(cases.map((c,i)=>[c.用例编号,i+2]));
 for(const r of queue)if(r[0]>0){const id=map.get(r[2]);if(!days.has(id))days.set(id,new Set());days.get(id).add(r[0]);}
 s.getRange(`A1:O${sLast}`).values=[[...executionHeaders,'本轮计划检查点数','执行日（初排）'],...rows.map((r,i)=>[...r,null,[...(days.get(scenes[i].场景编号)||[])].sort((a,b)=>a-b).map(n=>'第'+n+'天').join('、')||'延期'])];
 s.getRange(`I2:M${sLast}`).formulas=executionResultFormulas(cases,scenes);
 s.getRange(`N2:N${sLast}`).formulas=scenes.map(scene=>[`=SUM(${scene.检查点.map(p=>`IF(INDEX('执行队列'!$A$2:$A$${last},MATCH("${p.用例编号}",'执行队列'!$C$2:$C$${last},0))>0,1,0)`).join(',')})`]);
 const candidates=candidateRows(view),cLast=candidates.length+1;cand.getRange(`A1:K${cLast}`).values=[candidateHeaders,...candidates];
 const coverage=await read(f+'/'+slug+'/requirement-coverage.json'),oldCoverage=d.native['覆盖定位'];
 cv.getRange(`A1:J${oldCoverage.length}`).values=oldCoverage.map((row,i)=>{
 if(!i)return row;const r=coverage.逐项[i-1];assert(r);const ids=[...new Set(r.分支.map(b=>b.用例编号).filter(Boolean))];return [r.状态,row[1],row[2],r.分支.filter(b=>b.状态==='已设计').length,r.分支.filter(b=>b.状态!=='已设计').length,r.问题编号||'',ids.length?'打开关联用例':'',ids.join('\n'),row[8],r.说明||''];});
 const pending=w.worksheets.add('需求待确认');pending.getRange(`A1:T${d.source.需求待确认.length+1}`).values=d.native['需求待确认'];
 o.getRange('B13:B16').formulas=[[`=COUNTA('功能测试用例'!B2:B${last})`],[`=COUNTA('候选与待拆分'!B2:B${view.结果候选数+1})`],[`=COUNTA('候选与待拆分'!B${view.结果候选数+2}:B${cLast})`],[`=COUNTA('需求待确认'!A2:A${d.source.需求待确认.length+1})`]];
 // Pending counts are copied from the unchanged native overview to avoid
 // introducing a second authoring of the business questions.

 for(const [i,row]of d.native['产品决策概览'].entries())if(i>=20&&i<40&&typeof row[0]==='string'&&cases.some(c=>c.功能模块===row[0])){
 const n=i+1;o.getRange('A'+n).values=[[row[0]]];o.getRange(`B${n}:C${n}`).formulas=[[`=COUNTIF('功能测试用例'!$C$2:$C$${last},A${n})`,`=COUNTIFS('功能测试用例'!$C$2:$C$${last},A${n},'功能测试用例'!$F$2:$F$${last},"P1")`]];}
 detail.getRange(`C2:C${last}`).values=cases.map(c=>[c.功能模块]);detail.getRange(`F2:F${last}`).values=cases.map(c=>[c.优先级]);
 o.getRange('E21:H21').formulas=[['已覆盖','部分覆盖','未覆盖','待确认'].map(status=>`=COUNTIF('覆盖定位'!A2:A${oldCoverage.length},"${status}")`)];
 o.getRange('B48:B50').values=[[scenes.length],[cases.length],[scenes.filter(x=>x.检查点.length>1).length]];o.getRange('D48:D49').formulas=[[`=COUNTIF('执行场景'!N2:N${sLast},">0")`],[`=COUNTIF('执行队列'!A2:A${last},">0")`]];o.getRange('D50').values=[[totalPlanned]];
 // Preserve the existing budget and queue order. Removed, unprepared cases do
 // not free capacity for an automatically chosen replacement test.
 const cal=d.native['20天执行计划'].map(row=>row.map(v=>typeof v==='string'?v.replaceAll(/\$2471\b/g,'$'+last).replaceAll(/\$1084\b/g,'$'+last).replaceAll(/\$1472\b/g,'$'+last):v));
 calendar.getRange(`A1:L${cal.length}`).values=cal.map(row=>Array.from({length:12},(_,i)=>row[i]??null));
 for(let i=0;i<cal.length;i++)for(let j=0;j<12;j++)if(typeof cal[i][j]==='string'&&cal[i][j].startsWith('='))calendar.getRangeByIndexes(i,j,1,1).formulas=[[cal[i][j]]];
 calendar.getRange('A10').values=[[cases.length]];calendar.getRange('E10:H10').values=[[new Set(queue.filter(r=>r[0]>0).map(r=>r[4])).size,totalPlanned,totalCases-totalPlanned,totalMinutes/60]];
 for(let day=1;day<=20;day++)calendar.getRange('H'+(day+12)).values=[[Object.entries(queues).filter(([k])=>k!==slug).flatMap(([,q])=>q).filter(r=>r[0]===day).reduce((n,r)=>n+r[8],0)]];
 calendar.getRange('B43').formulas=[[`=COUNTIF('执行场景'!N2:N${sLast},">0")`]];
 const multi=scenes.findIndex(x=>x.检查点.length>1);if(multi>=0){const cell=detail.getRange('M'+idrows.get(scenes[multi].检查点[0].用例编号));cell.values=[['通过']];assert.equal(s.getRange('L'+(multi+2)).values[0][0],'部分执行');cell.values=[['不通过']];assert.equal(s.getRange('L'+(multi+2)).values[0][0],'不通过');cell.values=[['未测']];}
 w.recalculate();const review=verifyExecutionScenarios(w,cases,scenes);assert(s.getRange(`L2:L${sLast}`).values.every(r=>r[0]==='未测'));
 await(await SpreadsheetFile.exportXlsx(w)).save(dir+'/'+slug+'-overlay.xlsx');
 const errors=await w.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:10},maxChars:1000});await fs.writeFile(dir+'/'+slug+'-errors.ndjson',errors.ndjson);
 await save(dir+'/'+slug+'-expected.json',{review,scenarios:scenes,caseLast:last,sceneLast:sLast,candidateLast:cLast,coverageLast:oldCoverage.length,queue:queue.map(r=>({id:r[2],day:r[0]})),planned:queue.filter(r=>r[0]>0).length,totalPlanned,totalCases,totalMinutes,plannedScenes:days.size});
 console.log(JSON.stringify({端:slug,...review,计划检查点:queue.filter(r=>r[0]>0).length}));
}
