import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {SpreadsheetFile} from '@oai/artifact-tool';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
import {ruleDesignHash,casesFromCatalog} from '../../../scripts/testcase-design.mjs';
import {readModuleDirectory} from '../../../scripts/prototype-directory.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../../scripts/validate-testcase-json.mjs';
import {execFileSync} from 'node:child_process';
const family='work/liveshow-full-261010-001',revision=family+'/readability';
const read=async p=>JSON.parse(await fs.readFile(p));
const save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const mode=process.argv[2]||'inspect',end=process.argv[3]||'user';
const batch=await read(family+'/batch.json');
const names={user:'用户App',guild:'公会App',admin:'管理后台'};
const item=batch.端任务.find(e=>e.端名===names[end]);
if(mode==='inspect'){
 const wb=await SpreadsheetFile.importXlsx(await fs.readFile(item.工作簿));
 console.log((await wb.inspect({kind:'workbook,sheet,table',maxChars:2200,tableMaxRows:2,tableMaxCols:4})).ndjson);
 console.log(wb.help('fx.HYPERLINK',{include:'index,examples,notes',maxChars:2500}).ndjson);
 const image=await wb.render({sheetName:'功能测试用例',range:'A1:K5',scale:1,format:'png'});
 await fs.writeFile(revision+'/before-cases.png',new Uint8Array(await image.arrayBuffer()));
}
const runtime='/Users/geekonup/.cache/codex-runtimes/codex-primary-runtime/dependencies';
const shorten=s=>{const m=s.match(/^验证(.+?)在(.+?)场景下的(.+)$/u);return m?`验证${m[1]}：${m[2]}，${m[3]}`:s.replace(/的结果$/u,'');};
if(mode==='prepare'){
 assert.equal((await read(family+'/pipeline-metrics.json')).任务.状态,'已结束');
 await fs.mkdir(revision+'/before',{recursive:true});
 await save(revision+'/before/batch.json',batch);
 const plan={状态:'修订中',开始时间:new Date().toISOString(),用户要求:'按已提出的阅读布局、标题、模块及覆盖导航和跨端索引方案修正',端:[]};
 const directory=readModuleDirectory(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')),language=await loadTestcaseLanguageRules();
 for(const [slug,name]of Object.entries(names)){
  const task=family+'/'+slug,old=batch.端任务.find(e=>e.端名===name),catalog=await read(task+'/business-rule-catalog.json'),source=await read(task+'/final-testcases.json');
  const backup=revision+'/before/'+slug;await fs.mkdir(backup,{recursive:true});
  for(const f of ['business-rule-catalog.json','candidate-testcases.json','final-testcases.json','semantic-dedup-review.json','generation-input-manifest.json','delivery-verification.json'])await fs.copyFile(task+'/'+f,backup+'/'+f);
  await fs.copyFile(old.工作簿,backup+'/original.xlsx');
  const changed=[];
  for(const r of catalog.规则.filter(r=>r.可生成正式用例)){
   const original=r.用例设计.场景,title=shorten(original);assert(title&&title.length<=original.length);
   if(title===original)continue;
   r.用例设计.场景=title;r.用例设计.备注.push('原用例描述：'+original);
   r.设计复核.设计SHA256=ruleDesignHash(r);changed.push({规则:r.稳定规则标识,原描述:original,新描述:title});
  }
  const cases=casesFromCatalog(catalog,{moduleDirectory:directory});assert.equal(cases.length,source.测试用例.length);
  for(let i=0;i<cases.length;i++){
   const before=structuredClone(source.测试用例[i]),after=structuredClone(cases[i]);assert.equal(before.用例编号,after.用例编号);
   delete before.用例描述;delete after.用例描述;after.备注=after.备注.filter(n=>!n.startsWith('原用例描述：'));assert.deepEqual(after,before,'阅读修订不得改变业务条件、步骤、预期、优先级或编号');
  }
  const updated={...source,测试用例:cases};const checked=validateTestcaseRecords(updated,language);if(checked.状态!=='通过'){console.log(JSON.stringify(checked).slice(0,8000));throw new Error('描述校验未通过');}
  await save(task+'/business-rule-catalog.json',catalog);await save(task+'/candidate-testcases.json',updated);await save(task+'/final-testcases.json',updated);
  const dedup=await read(task+'/semantic-dedup-review.json');dedup.候选SHA256=fingerprint(await fs.readFile(task+'/candidate-testcases.json'));await save(task+'/semantic-dedup-review.json',dedup);
  const output=`outputs/Luma Live-case/${name}-全部模块-261014-023.xlsx`;try{await fs.access(output);throw new Error('新编号已存在');}catch(e){if(e.code!=='ENOENT')throw e;}
  plan.端.push({slug,name,task,原工作簿:old.工作簿,工作簿:output,标题修订:changed.length,用例数:cases.length});await save(revision+'/'+slug+'-title-revision.json',changed);
 }
 await save(revision+'/revision.json',plan);
 for(const slug of Object.keys(names)){const task=family+'/'+slug,m=await read(task+'/generation-input-manifest.json');if(!m.输入文件.some(e=>e.路径===revision+'/improve-workbooks.mjs'))m.输入文件.push({路径:revision+'/improve-workbooks.mjs',角色:'执行工具',内容类型:'本轮阅读布局与描述修订工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(task+'/generation-input-manifest.json',m);}
 console.log(JSON.stringify(plan.端.map(e=>({端:e.name,标题修订:e.标题修订,用例:e.用例数}))));
}
const header={fill:'#1F2937',font:{name:'Arial',size:10,bold:true,color:'#FFFFFF'},horizontalAlignment:'center',verticalAlignment:'center',wrapText:true,borders:{preset:'all',style:'thin',color:'#FFFFFF'}};
function table(sheet,headers,rows,widths,name){
 const last=rows.length+1,lastCol=String.fromCharCode(64+headers.length);sheet.getRange(`A1:${lastCol}${last}`).values=[headers,...rows];
 sheet.getRange(`A1:${lastCol}${last}`).format={font:{name:'Arial',size:10,color:'#111827'},verticalAlignment:'center',wrapText:true,borders:{preset:'all',style:'thin',color:'#CBD5E1'}};sheet.getRange(`A1:${lastCol}1`).format=header;
 sheet.getRange('1:1').format.rowHeight=32;
 widths.forEach((w,i)=>sheet.getRangeByIndexes(0,i,last,1).format.columnWidth=w);
 for(let i=0;i<rows.length;i++){const lines=Math.max(...rows[i].map((v,j)=>String(v??'').split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil([...s].reduce((a,c)=>a+(/[^\x00-\x7F]/u.test(c)?2:1),0)/(widths[j]*.9))),0)));sheet.getRangeByIndexes(i+1,0,1,headers.length).format.rowHeight=Math.min(409,Math.max(32,lines*15+10));}
 const t=sheet.tables.add(`A1:${lastCol}${last}`,true,name);t.style='TableStyleMedium2';t.showFilterButton=true;sheet.freezePanes.freezeRows(1);sheet.showGridLines=false;return last;
}
const quote=s=>String(s).replaceAll('"','""');
const hyperlink=(sheet,cell,address,label)=>{sheet.getRange(cell).formulas=[[`=HYPERLINK("${quote(address)}","${quote(label)}")`]];sheet.getRange(cell).format.font={name:'Arial',size:10,color:'#1D4ED8',underline:'single'};};
if(mode==='build'){
 const plan=await read(revision+'/revision.json'),current=plan.端.find(e=>e.slug===end),source=await read(current.task+'/final-testcases.json'),coverage=await read(current.task+'/requirement-coverage.json'),units=await read(current.task+'/requirement-units.json'),index=await read(current.task+'/mainbasis-page-index.json');
 const wb=await SpreadsheetFile.importXlsx(await fs.readFile(revision+'/before/'+end+'/original.xlsx'));
 const cs=wb.worksheets.getItem('功能测试用例'),overview=wb.worksheets.getItem('产品决策概览'),last=source.测试用例.length+1;
 cs.getRange(`G2:G${last}`).values=source.测试用例.map(c=>[c.用例描述]);cs.getRange(`O2:O${last}`).values=source.测试用例.map(c=>[c.备注.map((s,i)=>`${i+1}. ${s}`).join('\n')]);
 cs.freezePanes.freezeColumns(4);
 for(const [col,width]of [['A',6],['B',16],['C',14],['D',22],['G',34],['H',24],['I',38],['J',40],['K',38]])cs.getRange(`${col}1:${col}${last}`).format.columnWidth=width;
 cs.getRange(`M2:N${last}`).format.fill='#FFF4CC';
 for(let i=0;i<source.测试用例.length;i++){
  const c=source.测试用例[i],texts=[c.用例描述,c.验证用例子项,c.前置条件.map((s,i)=>`${i+1}. ${s}`).join('\n'),c.操作步骤.map((s,i)=>`${i+1}. ${s}`).join('\n'),c.预期结果[0]],widths=[34,24,38,40,38];
  const lines=Math.max(...texts.map((t,j)=>t.split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil([...s].reduce((a,c)=>a+(/[^\x00-\x7F]/u.test(c)?2:1),0)/(widths[j]*.92))),0)));cs.getRangeByIndexes(i+1,0,1,16).format.rowHeight=Math.min(409,Math.max(40,lines*15+10));
 }
 const cv=wb.worksheets.add('覆盖定位'),cross=wb.worksheets.add('跨端流程');
 const pageList=Object.values(index.页面).sort((a,b)=>a.sourceLine-b.sourceLine),unitMap=new Map(units.map(u=>[u.标识,u]));
 const relevant=coverage.逐项.filter(r=>r.状态!=='不适用'),coverageRows=relevant.map(r=>{
  const u=unitMap.get(r.来源标识);assert(u);const p=u.风险?null:pageList.filter(p=>p.sourceLine<=u.行).at(-1);const ids=[...new Set(r.分支.map(b=>b.用例编号).filter(Boolean))];const first=source.测试用例.find(c=>c.用例编号===ids[0]);
  return [r.状态,p?.module||'公共规则/待映射',u.原文,r.分支.filter(b=>b.状态==='已设计').length,r.分支.filter(b=>b.状态!=='已设计').length,r.问题编号||'',first?'打开关联用例':'',ids.join('\n'),`${u.路径}:${u.行}`,r.说明||''];
 });
 table(cv,['覆盖状态','功能模块','需求条款','已设计分支','其余分支','问题编号','用例入口','关联用例编号','来源位置','覆盖说明'],coverageRows,[14,18,58,12,12,12,16,26,38,42],'CoverageNavigationTable');cv.freezePanes.freezeColumns(2);
 coverageRows.forEach((r,i)=>{const c=source.测试用例.find(c=>c.用例编号===r[7].split('\n')[0]);if(c)hyperlink(cv,`G${i+2}`,`#'功能测试用例'!B${c.序号+1}`,'打开关联用例');});
 const all=[];for(const e of plan.端){all.push({...e,source:await read(e.task+'/final-testcases.json'),library:await read(e.task+'/test-scenario-library.json')});}
 const states=(await read(family+'/reviewed-state-transitions.json')).状态转换,flowRows=[],flowLinks=[];
 for(const t of states){const expected=[...new Set([t.操作端,...t.观察端])];if(expected.length<2||!expected.includes(current.name))continue;
  for(const name of expected){const d=all.find(e=>e.name===name);if(!d)continue;const rules=new Set(d.library.场景.filter(s=>s.状态转换标识===t.状态转换标识).map(s=>s.正式规则标识)),cases=d.source.测试用例.filter(c=>c.备注.some(n=>n.startsWith('规则：')&&rules.has(n.slice(3))));
   if(!cases.length){flowRows.push([t.共同业务对象,t.触发动作,t.来源状态,t.目标状态,t.执行角色,name,'本版未覆盖','','','']);flowLinks.push(null);}
   for(const c of cases){flowRows.push([t.共同业务对象,t.触发动作,t.来源状态,t.目标状态,t.执行角色,name,'已设计，未执行',c.用例编号,c.验证用例子项,'打开用例']);flowLinks.push({slug:d.slug,file:path.basename(d.工作簿),row:c.序号+1});}
  }
 }
 table(cross,['业务对象','触发动作','来源状态','目标状态','动作执行角色','操作或观察端','覆盖与执行状态','用例编号','单条验证目标','用例入口'],flowRows,[18,24,20,20,18,14,20,20,42,16],'CrossEndNavigationTable');cross.freezePanes.freezeColumns(2);
 flowLinks.forEach((l,i)=>{if(l)hyperlink(cross,`J${i+2}`,l.slug===end?`#'功能测试用例'!B${l.row}`:`[${l.file}]功能测试用例!B${l.row}`,'打开用例');});
 overview.getRange('A1').values=[[current.name+'全部模块：用例与覆盖导航']];overview.getRange('A2').values=[['本轮最终定稿，部分覆盖；所有用例尚未执行']];
 overview.getRange('A18:H18').clear({applyTo:'contents'});overview.getRange('A18').values=[['按模块跳转；明细表可筛选功能结构、优先级及测试结果。流程编号、备注、说明可取消隐藏查看。']];overview.getRange('18:18').format.rowHeight=34;overview.getRange('A18:H18').format.wrapText=true;
 const modules=[...new Set(source.测试用例.map(c=>c.功能模块))],navStart=21;
 overview.getRange(`A20:H${navStart+modules.length}`).format={font:{name:'Arial',size:10,color:'#111827'},verticalAlignment:'center',wrapText:true};
 overview.getRange('A20:H20').values=[['功能模块','用例数','P1数量','用例入口','全端已覆盖条款','全端部分覆盖条款','全端未覆盖条款','全端待确认条款']];overview.getRange('A20:H20').format=header;
 modules.forEach((m,i)=>{const row=navStart+i,cases=source.测试用例.filter(c=>c.功能模块===m),first=cases[0];overview.getRange(`A${row}:D${row}`).values=[[m,null,null,'打开模块']];overview.getRange(`B${row}`).formulas=[[`=COUNTIFS('功能测试用例'!$C$2:$C$${last},A${row})`]];overview.getRange(`C${row}`).formulas=[[`=COUNTIFS('功能测试用例'!$C$2:$C$${last},A${row},'功能测试用例'!$F$2:$F$${last},"P1")`]];hyperlink(overview,`D${row}`,`#'功能测试用例'!B${first.序号+1}`,'打开模块');});
 const statuses=['已覆盖','部分覆盖','未覆盖','待确认'];statuses.forEach((s,i)=>{overview.getRange(`${String.fromCharCode(69+i)}21`).formulas=[[`=COUNTIFS('覆盖定位'!$A$2:$A$${coverageRows.length+1},"${s}")`]];const row=coverageRows.findIndex(r=>r[0]===s);if(row>=0)hyperlink(overview,`${String.fromCharCode(69+i)}22`,`#'覆盖定位'!A${row+2}`,'查看条款');});
 const below=navStart+modules.length+2;overview.getRange(`A${below}:H${below+2}`).values=[['快速定位','','','','','','',''],['跨端流程','打开索引','待确认问题','打开问题','候选与待拆分','打开清单','覆盖定位','打开条款'],['跨端用例使用各自前置数据，不能直接串成同一次执行；关联工作簿请保存在同一目录。','','','','','','','']];
 for(const [cell,sheet,label]of [[`B${below+1}`,'跨端流程','打开索引'],[`D${below+1}`,'需求待确认','打开问题'],[`F${below+1}`,'候选与待拆分','打开清单'],[`H${below+1}`,'覆盖定位','打开条款']])hyperlink(overview,cell,`#'${sheet}'!A1`,label);
 overview.getRange(`A${below}:H${below}`).format=header;overview.getRange(`${below+2}:${below+2}`).format.rowHeight=34;
 overview.getRange(`A20:H${below+2}`).format.borders={preset:'all',style:'thin',color:'#CBD5E1'};overview.getRange(`A20:H${below+2}`).format.verticalAlignment='center';overview.getRange(`A20:H${below+2}`).format.wrapText=true;
 for(const [col,width]of [['A',24],['B',13],['C',18],['D',18],['E',22],['F',18],['G',18],['H',18]])overview.getRange(`${col}1:${col}${below+2}`).format.columnWidth=width;
 overview.getRange(`20:${below+1}`).format.rowHeight=30;
 wb.recalculate();
 const xlsx=await SpreadsheetFile.exportXlsx(wb),temp=revision+'/'+end+'.tmp.xlsx';await xlsx.save(temp);
 const native=execFileSync(runtime+'/python/bin/python3',[revision+'/apply-native-views.py'],{input:await fs.readFile(temp),maxBuffer:64*1024*1024});await fs.writeFile(temp,native);
 await fs.copyFile(temp,current.工作簿,fs.constants.COPYFILE_EXCL);await fs.unlink(temp);
 const saved=await SpreadsheetFile.importXlsx(await fs.readFile(current.工作簿));await fs.mkdir(revision+'/'+end,{recursive:true});
 for(const [name,sheetName,range]of [['overview','产品决策概览',`A1:H${below+2}`],['cases','功能测试用例','A1:P5'],['coverage','覆盖定位','A1:J5'],['cross','跨端流程','A1:J6'],['pending','需求待确认','A1:T8'],['candidates','候选与待拆分','A1:K4']]){const image=await saved.render({sheetName,range,scale:1,format:'png'});await fs.writeFile(revision+'/'+end+'/'+name+'.png',new Uint8Array(await image.arrayBuffer()));}
 await save(revision+'/'+end+'/navigation-model.json',{coverageRows,flowRows,flowLinks,modules,overviewEnd:below+2});
 console.log(JSON.stringify({端:current.name,输出:current.工作簿,正式用例:source.测试用例.length,覆盖条款:coverageRows.length,跨端索引:flowRows.length}));
}
if(mode==='repair-links'){
 const plan=await read(revision+'/revision.json'),current=plan.端.find(e=>e.slug===end);
 await fs.copyFile(current.工作簿,revision+'/'+end+'/before-native-links.xlsx');
 const native=execFileSync(runtime+'/python/bin/python3',[revision+'/apply-native-views.py'],{input:await fs.readFile(current.工作簿),maxBuffer:64*1024*1024});await fs.writeFile(current.工作簿,native);
 const saved=await SpreadsheetFile.importXlsx(native),model=await read(revision+'/'+end+'/navigation-model.json');
 for(const [name,sheetName,range]of [['overview','产品决策概览',`A1:H${model.overviewEnd}`],['coverage','覆盖定位','A1:J5'],['cross','跨端流程','A1:J6']]){const img=await saved.render({sheetName,range,scale:1,format:'png'});await fs.writeFile(revision+'/'+end+'/'+name+'.png',new Uint8Array(await img.arrayBuffer()));}
 console.log('已修正原生链接 '+current.name);
}
if(mode==='preview-final'){
 const plan=await read(revision+'/revision.json'),current=plan.端.find(e=>e.slug===end),saved=await SpreadsheetFile.importXlsx(await fs.readFile(current.工作簿)),model=await read(revision+'/'+end+'/navigation-model.json');
 const img=await saved.render({sheetName:'产品决策概览',range:`A1:H${model.overviewEnd}`,scale:1,format:'png'});await fs.writeFile(revision+'/'+end+'/overview.png',new Uint8Array(await img.arrayBuffer()));
 console.log('最终概览已回读 '+current.name);
}
