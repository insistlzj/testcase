import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { seedTransfer } from '../../../scripts/requirement-traceability.mjs';

// Accounting drafts preserve unresolved implementation evidence. This program
// deliberately does not attest a semantic review or publish a baseline.
const dir=import.meta.dirname;
const units=JSON.parse(await fs.readFile(path.join(dir,'context-units.json'),'utf8'));
const audit=JSON.parse(await fs.readFile(path.join(dir,'current-source-audit.json'),'utf8'));
const report=seedTransfer(units.来源,units.目标);
const sourceRows=new Map(units.来源.map((unit,i)=>[`${unit.路径}:${unit.行}`,report.逐项[i]]));
const targetRows=new Map(units.目标.map(unit=>[`${unit.路径}:${unit.行}`,unit]));
const textTargets=new Map();
for(const unit of units.目标){
  if(!textTargets.has(unit.原文))textTargets.set(unit.原文,[]);
  textTargets.get(unit.原文).push(unit);
}
const matched=new Set();
function link(source,targets,reason,status='已同步'){
  if(!source||!targets.length)return;
  const row=typeof source==='string'?sourceRows.get(source):source;
  if(!row)return;
  if(row.去向==='未处理'){row.去向=status;row.说明=reason;}
  row.目标标识=[...new Set([...row.目标标识,...targets.map(x=>x.标识)])];
  targets.forEach(x=>matched.add(x.标识));
}
for(const unit of units.来源){
  const row=sourceRows.get(`${unit.路径}:${unit.行}`);
  if(unit.排除说明){Object.assign(row,{去向:'不适用',说明:unit.排除说明});continue;}
  if(unit.路径.startsWith('同步前:')){
    const targets=(textTargets.get(unit.原文)||[]).filter(x=>x.路径===unit.路径.slice('同步前:'.length));
    link(row,targets,'同步前派生记录与当前同文件逐字一致；仅用于核对保留/删除，不作为当前业务规则来源');
    continue;
  }
  if(unit.路径==='liveshow-proto/context/系统概要 .md'){
    link(row,(textTargets.get(unit.原文)||[]).filter(x=>x.路径===unit.路径),'当前系统概要全文回读；保留高优先级原文');
    continue;
  }
  if(/\.(css|svg)$/iu.test(unit.路径))Object.assign(row,{去向:'不适用',说明:'当前样式/装饰图形源码；本轮业务功能范围不以配色、字体、布局或图形素材建立业务预期'});
  else if(/\/(?:AGENTS|CLAUDE)\.md$|\/\.gitignore$|\/export-admin-prototype\.mjs$|\/需求来源策略\.json$|\/todo\.md$/u.test(unit.路径))Object.assign(row,{去向:'不适用',说明:'项目治理、执行配置或任务清单；不是已确认产品规则来源，身份/策略另行核对'});
}
for(const item of audit.批注){
  const targets=item.目标.map(x=>targetRows.get(`${x.路径}:${x.行}`)).filter(Boolean);
  for(const line of item.来源行集合)link(`${item.来源路径}:${line}`,targets,
    `${item.来源位置}：${item.说明}；原文映射只证明传递，后续逐规则拆分仍须判断场景和预期`,item.去向==='已替代'?'已替代':'已同步');
}
for(const item of audit.入口控件){
  const targets=item.目标.map(x=>targetRows.get(`${x.路径}:${x.行}`)).filter(Boolean);
  link(`${item.文件}:${item.行号}`,targets,'当前原型实际控件的类型、名称与定位已传递；不从控件推定未写明的业务结果');
}
assert.equal(report.逐项.length,units.来源.length);
assert.equal(new Set(report.逐项.map(x=>x.来源标识)).size,units.来源.length);
const unresolved=units.来源.filter((u,i)=>report.逐项[i].去向==='未处理');
const byFile={};for(const item of unresolved)byFile[item.路径]=(byFile[item.路径]||0)+1;
const status={};for(const item of report.逐项)status[item.去向]=(status[item.去向]||0)+1;
await fs.writeFile(path.join(dir,'context-transfer.json'),JSON.stringify(report,null,2)+'\n');
await fs.writeFile(path.join(dir,'context-source-review-backlog.json'),JSON.stringify({
  schemaVersion:'1.0',性质:'来源传递草稿，不是语义审核通过记录',来源单元:units.来源.length,
  处理统计:status,未处理文件:byFile,未处理来源:unresolved,
  未关联目标:units.目标.filter(x=>!matched.has(x.标识)),
},null,2)+'\n');
console.log(JSON.stringify({处理统计:status,未处理文件:byFile,未关联目标:units.目标.filter(x=>!matched.has(x.标识)).length},null,2));
