import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {SpreadsheetFile} from '@oai/artifact-tool';
import {fingerprint,coverageGenerationTasks} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

const root=path.resolve(import.meta.dirname,'../..'),task=import.meta.dirname;
const out=path.join(root,'outputs/Luma Live-case'),support=path.join(task,'candidate-export-261008');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const hash=async p=>fingerprint(await fs.readFile(p));
const clean=m=>m.map(row=>row.map(value=>value??''));
const priorExport=await read(path.join(support,'delivery-verification.json'));
const basis=await verifyMainBasis(root,'liveshow-proto');
const formalPath=path.join(root,'liveshow-proto/MainBasis/统一需求文档.md');
const formal=await fs.readFile(formalPath,'utf8'),location=new Map();
let section='',module='跨端关联（归属待复核）';
for(const [index,line]of formal.split('\n').entries()){
  if(/^#{1,6} /.test(line)){section=line.replace(/^#+\s*/u,'');module='跨端关联（归属待复核）';}
  const found=line.match(/^模块：(.+)；页面：(.+)。$/u);if(found)module=found[1];
  location.set(index+1,{section,module});
}
const ends=[
  ['user','用户App','USER','阶段性-用户App-全部模块-261008-001.xlsx',714],
  ['guild','公会App','GUILD','阶段性-公会App-全部模块-261008-001.xlsx',397],
  ['admin','管理后台','ADMIN','阶段性-管理后台-全部模块-261008-001.xlsx',503],
];
const report={整理说明:'正式用例、结果候选、待拆分条款、业务待确认分开呈现；候选不计入正式用例或覆盖。',MainBasisSHA256:basis.基线SHA256,端:[]};

for(const [dir,end,prefix,inputName,formalCount] of ends){
  const taskDir=path.join(task,dir),taskFiles=['final.json','candidate.json','generation-backlog.json','requirement-units.json','requirement-coverage.json','delivery-verification.json','generation-input-manifest.json'].map(name=>path.join(taskDir,name));
  const hashes=new Map(await Promise.all(taskFiles.map(async file=>[file,await hash(file)])));
  const [final,candidate,backlog,units,coverage,delivery,manifest]=await Promise.all(taskFiles.map(read));
  assert.deepEqual(final,candidate,`${end}候选和最终JSON不一致`);
  assert.equal(manifest.MainBasis基线['SHA-256'],basis.基线SHA256,`${end} MainBasis版本不一致`);
  assert.equal(backlog.来源指纹,fingerprint(units),`${end}覆盖输入版本不一致`);
  assert.deepEqual(backlog.生成任务,coverageGenerationTasks(units,coverage),`${end}待办视图不是当前覆盖记录派生`);
  for(const unit of units.filter(row=>!row.风险))assert.equal(formal.split('\n')[unit.行-1],unit.原文,`${end}来源条款已变化：${unit.行}`);
  const manifestEvidence=manifest.输入文件.filter(row=>['当前业务证据','风险与缺口'].includes(row.角色));
  for(const item of manifestEvidence)assert.equal(await hash(path.join(root,item.路径)),item['SHA-256'],`${end}输入发生变化`);

  const sourcePath=path.join(out,inputName),sourceHash=await hash(sourcePath);
  const priorWorkbook=priorExport.端.find(item=>item.端===end);
  assert(priorWorkbook,`${end}缺少候选版工作簿来源校验`);
  assert.equal(sourceHash,priorWorkbook.工作簿SHA256,`${end}候选版输入工作簿与整理记录不符`);
  assert.equal(hashes.get(path.join(taskDir,'final.json')),delivery.候选SHA256,`${end}最终JSON哈希不符`);
  const workbook=await SpreadsheetFile.importXlsx(await fs.readFile(sourcePath));
  const caseSheet=workbook.worksheets.getItem('功能测试用例'),pendingSheet=workbook.worksheets.getItem('需求待确认'),overview=workbook.worksheets.getItem('产品决策概览');
  const oldLast=caseSheet.getUsedRange().values.length;
  const headers=caseSheet.getRange('A1:P1').values[0];
  assert.equal(headers.at(-1),'说明');
  const allCaseRows=clean(caseSheet.getRange(`A2:P${oldLast}`).values);
  const formalRows=allCaseRows.slice(0,formalCount);
  assert(formalRows.every(row=>String(row[1]).startsWith(`${prefix}-`)),`${end}正式用例行数或顺序异常`);
  assert(formalRows.every(row=>String(row[15]).startsWith('正式用例')),`${end}正式行标记异常`);
  const candidates=allCaseRows.slice(formalCount).filter(row=>String(row[15]).startsWith('候选—生成待复核'));
  const risks=allCaseRows.slice(formalCount).filter(row=>String(row[15]).startsWith('候选—业务待确认'));
  const raw=allCaseRows.slice(formalCount).filter(row=>String(row[15]).startsWith('候选—待拆分条款'));
  assert.equal(risks.length,final.需求待确认.length,`${end}待确认候选没有一一对应`);
  assert.equal(raw.length,backlog.生成任务.filter(item=>item.任务==='拆分结果基线').length,`${end}待拆分条款数异常`);
  assert.equal(candidates.length,backlog.生成任务.filter(item=>item.任务!=='拆分结果基线').length,`${end}结果候选数异常`);
  const priorPending=clean(pendingSheet.getUsedRange().values),priorPendingFormulas=pendingSheet.getUsedRange().formulas;

  const queueRows=[];
  const taskByKey=new Map(backlog.生成任务.map(item=>[`${item.来源标识}|${item.结果标识||''}`,item]));
  for(const row of candidates){
    const item=[...taskByKey.values()].find(entry=>entry.任务!=='拆分结果基线'&&row[6]===`候选验证：${entry.结果说明}`&&row[14].includes(`第${entry.行}行`));
    assert(item,`无法把候选${row[1]}追溯回当前生成任务`);
    const loc=location.get(item.行)||{section:'',module:row[2]};
    queueRows.push(['结果候选',row[1],loc.module,loc.section,'当前需求',item.原文.replace(/^- \[SRC-[^\]]+\] \[当前需求\] /u,''),item.结果说明,
      '生成待复核','角色、入口、前置状态、测试数据、操作步骤和可观察断言尚待补齐',`${path.basename(item.路径)} 第${item.行}行${item.来源片段?`；依据：${item.来源片段}`:''}`,
      '这是已识别结果的设计候选，不是可执行用例；完成设计和校验后再纳入正式用例。']);
  }
  for(const row of raw){
    const src=row[14].match(/来源：统一需求文档\.md 第(\d+)行/u);assert(src,`待拆分记录缺少来源行：${row[1]}`);
    const line=Number(src[1]),unit=units.find(item=>!item.风险&&item.行===line);
    assert(unit,`待拆分记录来源无法定位：${line}`);
    const loc=location.get(line)||{section:'',module:row[2]};
    queueRows.push(['待拆分条款',row[1],loc.module,loc.section,'当前需求',unit.原文.replace(/^- \[SRC-[^\]]+\] \[当前需求\] /u,''),
      '待拆分：需识别角色、触发条件、输入边界和各个可观察结果','未开始拆分','当前只有来源条款，尚未拆成场景或结果分支',`${path.basename(unit.路径)} 第${line}行`,
      '这是需求拆分工作项，不是候选用例；未计入正式用例数量。']);
  }
  const queueHeaders=['记录类型','记录编号','功能模块','功能结构','来源类型','需求原文','候选结果/拆分目标','当前进度','尚缺内容','来源位置','说明'];
  const queue=workbook.worksheets.add('候选与待拆分');
  const qLast=queueRows.length+1;
  queue.getRange(`A1:K${qLast}`).values=[queueHeaders,...queueRows];
  queue.getRange(`A1:K${qLast}`).format={font:{name:'Arial',size:10,color:'#111827'},verticalAlignment:'center',wrapText:true,borders:{preset:'all',style:'thin',color:'#CBD5E1'}};
  queue.getRange('A1:K1').format={fill:'#1F2937',font:{name:'Arial',size:10,bold:true,color:'#FFFFFF'},horizontalAlignment:'center',verticalAlignment:'center',wrapText:true,borders:{preset:'all',style:'thin',color:'#FFFFFF'}};
  const widths=[18,20,18,28,16,56,36,18,44,34,48];
  for(let c=0;c<widths.length;c++)queue.getRangeByIndexes(0,c,qLast,1).format.columnWidth=widths[c];
  if(candidates.length)queue.getRange(`A2:K${candidates.length+1}`).format.fill='#FFF4CC';
  if(raw.length)queue.getRange(`A${candidates.length+2}:K${qLast}`).format.fill='#F3F4F6';
  queue.getRange('A1:K1').format.rowHeight=34;
  const table=queue.tables.add(`A1:K${qLast}`,true,'CandidateQueueTable');table.style='TableStyleMedium2';table.showFilterButton=true;table.showBandedRows=true;
  queue.freezePanes.freezeRows(1);queue.showGridLines=false;

  for(const table of caseSheet.tables.items)table.delete();
  if(oldLast>formalCount+1)caseSheet.getRange(`A${formalCount+2}:P${oldLast}`).clear({applyTo:'all'});
  const newLast=formalCount+1;
  const rows=formalRows;
  caseSheet.getRange(`A1:P${newLast}`).values=[headers,...rows];
  const caseTable=caseSheet.tables.add(`A1:P${newLast}`,true,'LiveCasesTable');caseTable.style='TableStyleMedium2';caseTable.showFilterButton=true;caseTable.showBandedRows=true;
  caseSheet.freezePanes.freezeRows(1);caseSheet.showGridLines=false;
  overview.getRange('A2').values=[['正式用例、结果候选、待拆分条款与业务待确认分开呈现；候选和待拆分条款不计入正式用例或覆盖。']];
  overview.getRange('A12:B16').values=[['记录分类','数量'],['正式用例',null],['结果候选（待设计）',null],['待拆分需求条款',null],['业务待确认事项',null]];
  overview.getRange('B13:B16').formulas=[
    [`=COUNTA('功能测试用例'!$B$2:$B$${newLast})`],
    [candidates.length?`=COUNTA('候选与待拆分'!$B$2:$B$${candidates.length+1})`:'=0'],
    [raw.length?`=COUNTA('候选与待拆分'!$B$${candidates.length+2}:$B$${qLast})`:'=0'],
    [`=COUNTA('需求待确认'!$A$2:$A$${priorPending.length})`],
  ];
  const names=await fs.readdir(out),stem=`阶段性-${end}-全部模块-261008-`;
  const next=1+Math.max(0,...names.filter(name=>name.startsWith(stem)&&/\d{3}\.xlsx$/u.test(name)).map(name=>Number(name.slice(-8,-5))));
  const output=path.join(out,`${stem}${String(next).padStart(3,'0')}.xlsx`);
  overview.getRange('A1').values=[[`${path.basename(output,'.xlsx')} 产品决策概览`]];

  const xlsx=await SpreadsheetFile.exportXlsx(workbook),temp=path.join(support,`${dir}.reorganized.tmp.xlsx`);await xlsx.save(temp);
  const hidden=execFileSync('/Users/geekonup/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',[path.join(root,'scripts/pending-core-view.py')],{input:await fs.readFile(temp),maxBuffer:64*1024*1024});
  const reopened=await SpreadsheetFile.importXlsx(hidden);
  assert.deepEqual(clean(reopened.worksheets.getItem('功能测试用例').getRange(`A1:P${newLast}`).values),[headers,...rows],`${end}正式用例表发生改动`);
  assert.deepEqual(clean(reopened.worksheets.getItem('需求待确认').getUsedRange().values),priorPending,`${end}待确认数据变化`);
  assert.deepEqual(reopened.worksheets.getItem('需求待确认').getUsedRange().formulas,priorPendingFormulas,`${end}待确认公式变化`);
  assert.equal(reopened.worksheets.getItem('候选与待拆分').getUsedRange().values.length,qLast);
  assert.equal(reopened.worksheets.getItem('产品决策概览').getRange('B13:B16').values.flat().join(','),`${formalCount},${candidates.length},${raw.length},${final.需求待确认.length}`);
  const errors=await reopened.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:30},summary:'公式错误'});
  assert(!/"count"\s*:\s*[1-9]/u.test(errors.ndjson),errors.ndjson);
  for(const [name,sheetName,range]of [['overview','产品决策概览','A1:H16'],['cases','功能测试用例','A1:P5'],['queue','候选与待拆分',`A1:K${Math.min(qLast,5)}`],['pending','需求待确认','A1:T6']]){
    const image=await reopened.render({sheetName,range,scale:1,format:'png'});
    await fs.writeFile(path.join(support,`${dir}-reorganized-${name}.png`),new Uint8Array(await image.arrayBuffer()));
  }
  for(const [file,expected]of hashes)assert.equal(await hash(file),expected,`${end}原始任务文件被更改`);
  assert.equal(await hash(sourcePath),sourceHash,`${end}原始交付物被更改`);
  assert.equal((await verifyMainBasis(root,'liveshow-proto')).基线SHA256,basis.基线SHA256,'MainBasis版本变化');
  await fs.writeFile(temp,hidden);await fs.copyFile(temp,output,fs.constants.COPYFILE_EXCL);await fs.unlink(temp);
  report.端.push({端:end,工作簿:output,正式用例:formalCount,结果候选:candidates.length,待拆分条款:raw.length,业务待确认:final.需求待确认.length,工作簿SHA256:await hash(output),正式用例与原始JSON一致:true,需求待确认未变:true,分类汇总公式正确:true});
  console.log(JSON.stringify(report.端.at(-1),null,2));
}
await fs.writeFile(path.join(support,'reorganization-verification.json'),JSON.stringify(report,null,2));
