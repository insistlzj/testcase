import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {reviewHash,validateTransfer} from '../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,read=f=>fs.readFile(path.join(dir,f),'utf8').then(JSON.parse);
const units=await read('basis-v3/context-units.json'),report=await read('basis-v3/context-transfer.json');
const rows=new Map(report.逐项.map(r=>[r.来源标识,r])),targets=new Map(),byLocation=new Map(units.来源.map(s=>[s.路径+':'+s.行,s]));
for(const t of units.目标){if(!targets.has(t.原文))targets.set(t.原文,[]);targets.get(t.原文).push(t);}
function link(s,ts,reason,status='已同步'){
 if(!s||!ts.length)return;const r=rows.get(s.标识);
 Object.assign(r,{去向:status,说明:reason,目标标识:[...new Set([...r.目标标识,...ts.map(t=>t.标识)])]});
}
const audit=[];
for(const slug of ['user','guild','admin']){
 const e=await read(slug+'-current-evidence.json'),file=`liveshow-proto/prototype/annotations/${slug}.js`,text=await fs.readFile(file,'utf8'),literalLines=new Map();
 for(const m of text.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gu)){
  const value=vm.runInNewContext(m[0]);if(!literalLines.has(value))literalLines.set(value,[]);literalLines.get(value).push(text.slice(0,m.index).split('\n').length);
 }
 for(const [key,a]of Object.entries(e.allAnnotations))for(const s of a.sections||[])for(const value of s.d||[]){
  const ts=units.目标.filter(t=>t.原文==='[当前批注原文] '+value||t.原文==='来源冲突原文（反证，不作为当前预期）：'+value);
  assert(ts.length,'批注全文遗漏：'+key+' '+value);
  const lines=literalLines.get(value);assert(lines?.length,'批注来源行未定位');
  for(const line of lines)link(byLocation.get(file+':'+line),ts,'当前批注逐条原文传递；覆盖项反证保留，源码承载不视为业务结果。');
  audit.push({来源:file,页面:key,章节:s.t,原文:value,来源行:lines,目标:ts.map(t=>[t.路径,t.行])});
 }
 for(const c of e.elements){
  const ts=targets.get(`- ${c.名称 || c.定位}；${c.类型}；${c.定位}`)||[];
  link(byLocation.get(c.文件+':'+c.行号),ts,'当前HTML/脚本控件类型、名称和实际定位传递；仅证明入口和字段，不由Mock值补写预期。');
 }
}
for(const s of units.来源){
 const r=rows.get(s.标识);if(r.去向!=='未处理')continue;
 const exact=(targets.get(s.原文)||[]).filter(t=>t.路径===s.路径);
 if(exact.length){link(s,exact,'本轮当前context全文回读原文一致，保留系统概要及消息、社交规则来源。');continue;}
 if(s.路径.startsWith('同步前:')){
  const p=s.路径.slice(4),same=(targets.get(s.原文)||[]).filter(t=>t.路径===p);
  if(same.length)link(s,same,'本轮同步前结构/原文仍保留；旧派生内容不反向定义当前业务规则。');
  else Object.assign(r,{去向:'已替代',目标标识:[],说明:'用户授权重新生成；当前来源重新同步后的派生清单替代旧摘要，完整旧原文由mainbasis-start及before-sync备份保留，不作为当前规则依据。'});
  continue;
 }
 const special=s.路径.includes('REQ-002')&&!s.路径.endsWith('todo.md');
 if(special){
  const hits=targets.get(s.原文)||[];
  if(hits.length){link(s,hits,'专项原始输入和明确已确认结论传递；方案未提升为已确认。');continue;}
 }
 Object.assign(r,{去向:'不适用',目标标识:[],说明:s.排除说明||(
  /\.(html|js)$/u.test(s.路径)?'原型源码与Mock承载：已将可识别批注和控件另行逐项传递，其余程序语法、样式、演示状态及示例不独立定义确认业务规则；代码约束仅作实现差异，不能证明业务预期。':
  special?'SKU需求中的当前理解、方案和未明确确认的补充约束，不升级为确认规则；已确认原始输入及结论单独传递，入口及实际分成关系仍待决定。':
  '项目治理、视觉规范、旧分析和计划记录仅用于定位与追溯，不从这些材料补写阈值、权益、审批或资金责任。')});
}
// Metadata records only identify the evidence carrier; all business text must be reached.
const reached=new Set(report.逐项.flatMap(r=>r.目标标识));
const overrideTargets=units.目标.filter(t=>/^\[(系统概要优先|用户已确认规则)\]/u.test(t.原文));
for(const t of overrideTargets){
 const source=units.来源.find(s=>t.原文.includes('幸运礼物')?s.路径.endsWith('/系统概要 .md')&&s.原文.includes('同笔只形成送出扣币与返奖入账两条流水'):s.路径.endsWith('/Luma Live-原型说明.md')&&s.原文.includes('dd/mm/yyyy HH.mm'));
 assert(source,'覆盖原文缺少当前来源');link(source,[t],'当前高优先级概要覆盖旧幸运礼物批注；日期沿用本会话已明确统一格式决定，不修改七日计算。');reached.add(t.标识);
}
report.目标排除=units.目标.filter(t=>!reached.has(t.标识)).map(t=>{
 assert(/^#|^模块：|^来源|^\[入口待确认\]/u.test(t.原文),'未关联业务正文：'+t.路径+':'+t.行+' '+t.原文);
 return {标识:t.标识,说明:'当前页面、模块、来源定位及入口缺失资格说明；不新增确定业务规则。'};
});
report.语义复核={说明:'当前三端批注全文及控件定位逐项传递，系统概要和全部共享context回读；幸运礼物概要覆盖及既有用户日期决定独立记录。源码、Mock和旧摘要不独立充当验收依据。仅核对来源资格与传递，未宣称用例设计、业务运行或全文测试覆盖完成。',内容SHA256:reviewHash(report)};
const checked=validateTransfer(units.来源,units.目标,report);
await fs.writeFile(path.join(dir,'basis-v3/context-transfer.json'),JSON.stringify(report,null,2)+'\n');
await fs.writeFile(path.join(dir,'basis-v3/current-annotation-transfer.json'),JSON.stringify(audit,null,2)+'\n');
console.log(JSON.stringify({...checked,批注:audit.length}));
