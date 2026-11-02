import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {SpreadsheetFile} from '@oai/artifact-tool';
import {fingerprint,coverageGenerationTasks} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

// Presentation supplement explicitly requested by the user. Never promotes candidates
// into the formal JSON or changes requirement-coverage dispositions.
const root=path.resolve(import.meta.dirname,'../..'),task=import.meta.dirname;
const exportMode=process.argv.includes('--export');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const hashFile=async p=>fingerprint(await fs.readFile(p));
const out=path.join(root,'outputs/Luma Live-case');
const support=path.join(task,'candidate-export-261008');
await fs.mkdir(support,{recursive:true});
const headers=['序号','用例编号','功能模块','功能结构','用例类型','优先级','用例描述','验证用例子项','前置条件','操作步骤','预期结果','流程编号','测试结果','测试人员','备注'];
const list=(v,letters=false)=>Array.isArray(v)?v.map((s,i)=>`${letters?String.fromCharCode(65+i):i+1}. ${s}`).join('\n'):v??'';
const caseRows=items=>items.map(c=>headers.map(h=>h==='预期结果'?c[h][0]:list(c[h])));
const normalize=m=>m.map(r=>r.map(v=>v??''));
function countFormula(rows,prefix){
  const spans=[];
  rows.forEach((row,i)=>{if(!row[15].startsWith(prefix))return;const n=i+2,previous=spans.at(-1);if(previous&&previous[1]===n-1)previous[1]=n;else spans.push([n,n]);});
  return spans.length?'=SUM('+spans.map(([a,b])=>`COUNTA('功能测试用例'!B${a}:B${b})`).join(',')+')':'=0';
}
const countLabels=['正式用例','候选—待拆分条款','候选—生成待复核','候选—业务待确认'];
if(process.argv.includes('--repair-counts')){
  const reportPath=path.join(support,'delivery-verification.json'),report=await read(reportPath);
  for(const [i,item]of report.端.entries()){
    const wb=await SpreadsheetFile.importXlsx(await fs.readFile(item.工作簿));
    const rows=normalize(wb.worksheets.getItem('功能测试用例').getRange(`A2:P${item.合计+1}`).values);
    wb.worksheets.getItem('产品决策概览').getRange('B13:B16').formulas=countLabels.map(label=>[countFormula(rows,label)]);
    const temporary=path.join(support,`count-repair-${i}.xlsx`),xlsx=await SpreadsheetFile.exportXlsx(wb);await xlsx.save(temporary);
    const bytes=execFileSync('/Users/geekonup/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',[path.join(root,'scripts/pending-core-view.py')],{input:await fs.readFile(temporary),maxBuffer:64*1024*1024});
    await fs.writeFile(temporary,bytes);const saved=await SpreadsheetFile.importXlsx(bytes);
    assert.deepEqual(normalize(saved.worksheets.getItem('功能测试用例').getRange(`A2:P${item.合计+1}`).values),rows);
    assert.deepEqual(saved.worksheets.getItem('产品决策概览').getRange('B13:B16').values,[[item.正式用例],[item.待拆分条款],[item.生成待复核],[item.业务待确认候选]]);
    const blob=await saved.render({sheetName:'产品决策概览',range:'A12:B16',scale:1,format:'png'});
    await fs.writeFile(path.join(support,`${['user','guild','admin'][i]}-overview.png`),new Uint8Array(await blob.arrayBuffer()));
    await fs.rename(temporary,item.工作簿);item.工作簿SHA256=await hashFile(item.工作簿);item.分类统计核对='通过';
  }
  report.结束时间=new Date().toISOString();await fs.writeFile(reportPath,JSON.stringify(report,null,2));
  console.log('三端分类统计已与逐行标记核对一致');process.exit(0);
}
const basis=await verifyMainBasis(root,'liveshow-proto');
const formalPath=path.join(root,'liveshow-proto/MainBasis/统一需求文档.md');
const formal=await fs.readFile(formalPath,'utf8'),locations=new Map();
let heading='',moduleName='跨端关联（归属待复核）';
for(const [i,line]of formal.split('\n').entries()){
  if(/^#{1,6} /.test(line)){heading=line.replace(/^#+ /,'');moduleName='跨端关联（归属待复核）';}
  const match=line.match(/^模块：(.+)；页面：(.+)。$/);if(match)moduleName=match[1];
  locations.set(i+1,{heading,moduleName});
}
const report={开始时间:new Date().toISOString(),交付性质:'阶段性含候选',用户要求:'候选写入功能测试用例表，最后增加说明列；不视作正式覆盖',MainBasisSHA256:basis.基线SHA256,端:[]};
for(const [dir,end,sourceName]of [
  ['user','用户App','阶段性-用户App-全部模块-260920-002.xlsx'],
  ['guild','公会App','阶段性-公会App-全部模块-260921-001.xlsx'],
  ['admin','管理后台','阶段性-管理后台-全部模块-260920-001.xlsx']
]){
  const dest=path.join(task,dir),inputPaths=['final.json','candidate.json','generation-backlog.json','requirement-units.json','requirement-coverage.json','delivery-verification.json','generation-input-manifest.json'].map(n=>path.join(dest,n));
  const before=new Map(await Promise.all(inputPaths.map(async p=>[p,await hashFile(p)])));
  const [final,candidate,backlog,units,coverage,delivery,manifest]=await Promise.all(inputPaths.map(read));
  assert.deepEqual(final,candidate);
  assert.equal(manifest.MainBasis基线['SHA-256'],basis.基线SHA256);
  for(const entry of manifest.输入文件.filter(e=>['当前业务证据','风险与缺口'].includes(e.角色)))assert.equal(await hashFile(path.join(root,entry.路径)),entry['SHA-256']);
  assert.equal(backlog.来源指纹,fingerprint(units));
  assert.deepEqual(backlog.生成任务,coverageGenerationTasks(units,coverage));
  for(const unit of units.filter(u=>!u.风险))assert.equal(formal.split('\n')[unit.行-1],unit.原文);
  const input=path.join(out,sourceName);
  assert.equal(await hashFile(input),delivery.工作簿SHA256);
  assert.equal(before.get(path.join(dest,'candidate.json')),delivery.候选SHA256);
  const wb=await SpreadsheetFile.importXlsx(await fs.readFile(input));
  const sheet=wb.worksheets.getItem('功能测试用例'),overview=wb.worksheets.getItem('产品决策概览'),pending=wb.worksheets.getItem('需求待确认');
  const formalCount=final.测试用例.length,existing=caseRows(final.测试用例);
  assert.deepEqual(normalize(sheet.getRange(`A1:O${formalCount+1}`).values),[headers,...existing]);
  const pendingValues=normalize(pending.getUsedRange().values),pendingFormulas=pending.getUsedRange().formulas;
  const overviewValues=normalize(overview.getRange('A4:H10').values),overviewFormulas=overview.getRange('A4:H10').formulas;
  if(!exportMode){
    const blob=await wb.render({sheetName:'功能测试用例',range:'F1:K4',scale:1,format:'png'});
    await fs.writeFile(path.join(support,`${dir}-before.png`),new Uint8Array(await blob.arrayBuffer()));
    console.log(JSON.stringify({端:end,正式:formalCount,生成候选:backlog.生成任务.length,业务待确认:final.需求待确认.length}));continue;
  }
  const appended=[],mapping=[];
  function addCandidate(key,module,structure,description,point,expected,notes,explanation){
    const id=`CAND-${dir.toUpperCase()}-${fingerprint(key).slice(0,12).toUpperCase()}`;
    appended.push([formalCount+appended.length+1,id,module,structure,'','',description,point,'待设计：角色、前置状态与测试数据需复核','待设计：尚未形成可执行步骤',expected,'','未执行（候选）','',notes,explanation]);
    mapping.push({候选编号:id,来源:key,说明:explanation});
  }
  for(const item of backlog.生成任务){
    const loc=locations.get(item.行),split=item.任务==='拆分结果基线';
    addCandidate([item.来源标识,item.结果标识||'条款'],loc.moduleName,loc.heading,
      split?`待拆分条款：${item.原文.replace(/^- \[SRC-[^\]]+\] \[当前需求\] /,'')}`:`候选验证：${item.结果说明}`,
      split?'待拆分具体验证点':item.结果说明,
      '待设计：尚未形成可执行验收断言',
      `来源：统一需求文档.md 第${item.行}行\n${item.原文}${item.来源片段?'\n结果依据：'+item.来源片段:''}`,
      split?'候选—待拆分条款。已有来源，但尚未逐角色、条件和结果拆分；可能与现有用例部分重叠，不能作为新增正式用例计数。':
        '候选—生成待复核。已识别结果，但尚需补齐或绑定角色、测试数据、操作步骤和观察断言；不计入正式覆盖。');
  }
  for(const q of final.需求待确认){
    addCandidate(['业务待确认',q.问题编号],q.功能模块,q.具体场景,`候选验证：${q.具体场景}`,q.待决策问题,
      '待业务确认：不预设任一可选方案为正确结果',`${q.问题编号}\n${q.已知依据.join('\n')}\n待补验证：${q.确认后待补用例.join('；')}`,
      `候选—业务待确认（${q.问题编号}）。${q.待决策问题} 决定前不执行、不计入正式覆盖；结论填写在“需求待确认”表。`);
  }
  const rows=[...existing.map(r=>[...r,'正式用例—已完成设计；未执行']),...appended],last=rows.length+1;
  assert.equal(new Set(rows.map(r=>r[1])).size,rows.length);
  for(const table of sheet.tables.items)table.delete();
  sheet.getRange(`A1:P${last}`).values=[[...headers,'说明'],...rows];
  sheet.getRange('P1').copyFrom(sheet.getRange('O1'),'all');sheet.getRange('P1').values=[['说明']];
  const fresh=sheet.getRange(`A${formalCount+2}:P${last}`);
  fresh.format={font:{name:'Arial',size:10,color:'#111827'},wrapText:true,verticalAlignment:'center',borders:{preset:'all',style:'thin',color:'#CBD5E1'}};
  sheet.getRange(`P2:P${last}`).format={font:{name:'Arial',size:10,color:'#111827'},wrapText:true,verticalAlignment:'center',borders:{preset:'all',style:'thin',color:'#CBD5E1'}};
  sheet.getRange(`P1:P${last}`).format.columnWidth=56;
  sheet.getRange(`P${formalCount+2}:P${last}`).format.fill='#FFF4CC';
  const widths=[7,13,12,24,12,8,27,20,30,32,38,18,10,12,42,56];
  appended.forEach((r,i)=>{
    const lines=Math.max(...r.map((v,c)=>String(v).split('\n').reduce((sum,s)=>sum+Math.max(1,Math.ceil([...s].reduce((a,ch)=>a+(/[^\x00-\x7F]/u.test(ch)?2:1),0)/(widths[c]*.92))),0)));
    sheet.getRangeByIndexes(formalCount+i+1,0,1,16).format.rowHeight=Math.min(409,Math.max(75,10+lines*15));
  });
  const table=sheet.tables.add(`A1:P${last}`,true,'LiveCasesTable');table.style='TableStyleMedium2';table.showFilterButton=true;table.showBandedRows=true;
  const fileNames=await fs.readdir(out),prefix=`阶段性-${end}-全部模块-261008-`;
  const serial=1+Math.max(0,...fileNames.filter(n=>n.startsWith(prefix)&&/\d{3}\.xlsx$/.test(n)).map(n=>Number(n.slice(-8,-5))));
  const output=path.join(out,`${prefix}${String(serial).padStart(3,'0')}.xlsx`);
  overview.getRange('A1').values=[[`${path.basename(output,'.xlsx')} 产品决策概览`]];
  overview.getRange('A2').values=[['阶段性含候选；按“说明”列区分正式用例、待拆分条款和待确认候选；未完成完整覆盖']];
  overview.getRange('A12:B16').values=[['记录分类','数量'],['正式用例',null],['待拆分条款',null],['生成待复核',null],['业务待确认候选',null]];
  overview.getRange('B13:B16').formulas=countLabels.map(label=>[countFormula(rows,label)]);
  const xlsx=await SpreadsheetFile.exportXlsx(wb);
  const temporary=path.join(support,`${dir}.tmp.xlsx`);await xlsx.save(temporary);
  const bytes=execFileSync('/Users/geekonup/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',[path.join(root,'scripts/pending-core-view.py')],{input:await fs.readFile(temporary),maxBuffer:64*1024*1024});
  await fs.writeFile(temporary,bytes);
  const saved=await SpreadsheetFile.importXlsx(bytes);
  assert.deepEqual(normalize(saved.worksheets.getItem('功能测试用例').getRange(`A1:P${last}`).values),[[...headers,'说明'],...rows]);
  assert.deepEqual(normalize(saved.worksheets.getItem('需求待确认').getUsedRange().values),pendingValues);
  assert.deepEqual(saved.worksheets.getItem('需求待确认').getUsedRange().formulas,pendingFormulas);
  assert.deepEqual(normalize(saved.worksheets.getItem('产品决策概览').getRange('A4:H10').values),overviewValues);
  assert.deepEqual(saved.worksheets.getItem('产品决策概览').getRange('A4:H10').formulas,overviewFormulas);
  const errors=await saved.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:30},summary:'公式错误检查'});
  assert(!/"count"\s*:\s*[1-9]/u.test(errors.ndjson),errors.ndjson);
  for(const [name,sheetName,range]of [['candidates','功能测试用例',`G${formalCount+2}:P${formalCount+4}`],['overview','产品决策概览','A12:B16']]){
    const image=await saved.render({sheetName,range,scale:1,format:'png'});await fs.writeFile(path.join(support,`${dir}-${name}.png`),new Uint8Array(await image.arrayBuffer()));
  }
  for(const [p,h]of before)assert.equal(await hashFile(p),h,'导出期间源数据变化');
  assert.equal((await verifyMainBasis(root,'liveshow-proto')).基线SHA256,basis.基线SHA256);
  await fs.copyFile(temporary,output,fs.constants.COPYFILE_EXCL);
  await fs.unlink(temporary);
  await fs.writeFile(path.join(support,`${dir}-candidate-map.json`),JSON.stringify(mapping,null,2));
  report.端.push({端:end,工作簿:output,正式用例:formalCount,待拆分条款:backlog.生成任务.filter(t=>t.任务==='拆分结果基线').length,生成待复核:backlog.生成任务.filter(t=>t.任务!=='拆分结果基线').length,业务待确认候选:final.需求待确认.length,合计:rows.length,JSON一致性差异数:0,原正式数据和待确认表保持:true,工作簿SHA256:await hashFile(output),输入:Object.fromEntries(before)});
  console.log(JSON.stringify(report.端.at(-1),null,2));
}
if(exportMode){report.结束时间=new Date().toISOString();await fs.writeFile(path.join(support,'delivery-verification.json'),JSON.stringify(report,null,2));}
