import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const dir=process.argv[2]||'work/liveshow-full-261008-001/basis';
const data=JSON.parse(await fs.readFile(`${dir}/context-units.json`,'utf8'));
const transfer=JSON.parse(await fs.readFile(`${dir}/context-transfer.json`,'utf8'));
const atoms=JSON.parse(await fs.readFile(`${dir}/annotation-transfer-draft.json`,'utf8')).记录;
const inventory=JSON.parse(await fs.readFile(`${dir}/annotation-inventory.json`,'utf8')).来源;
assert.equal(transfer.来源指纹,fingerprint(data.来源));
assert.equal(transfer.目标指纹,fingerprint(data.目标));
if(transfer.逐项.some(row=>row.去向!=='未处理'&&row.路径))throw new Error('逐字映射记录结构异常');
const targets=new Map();
for(const unit of data.目标){let list=targets.get(unit.原文)||[];list.push(unit);targets.set(unit.原文,list);}
let overview=0,annotation=0;
for(let i=0;i<data.来源.length;i++){
 const source=data.来源[i],row=transfer.逐项[i];
 assert.equal(row.来源标识,source.标识);
 if(row.去向!=='未处理')continue;
 if(source.路径.startsWith('同步前:')){
  const originalPath=source.路径.slice('同步前:'.length);
  const exact=(targets.get(source.原文)||[]).filter(t=>t.路径===originalPath);
  if(exact.length){row.去向='已同步';row.说明='本轮开始时 context 已与当前上游同步；全文快照逐项原文保留并与当前 context 目标对应。';row.目标标识=exact.map(t=>t.标识);}
  else {row.去向='已替代';row.说明='同步前派生条款不再出现在当前 context，作为替代快照保留并需由上游当前证据重新确认。';}
  continue;
 }
 if(source.排除说明){row.去向='不适用';row.说明=`按本轮扫描排除：${source.排除说明}；仅保留文件版本清单。`;continue;}
 if(source.路径==='liveshow-proto/prototype/assets/annotation-review-changes.js'){
  row.去向='不适用';row.说明='查看器只将该表中已有批注文本加 note-updated 高亮样式，不加载、替换或新增批注内容；当前批注正文另从 annotations/*.js 核对。';continue;
 }
 if(source.路径==='liveshow-proto/context/系统概要 .md'){
  const exact=(targets.get(source.原文)||[]).filter(t=>t.路径===source.路径);
  if(exact.length){row.去向='已同步';row.说明='系统概要原文仍在当前全部context中完整保留；具体跨端业务解释另行逐条核对。';row.目标标识=exact.map(t=>t.标识);overview++;}
  continue;
 }
 if(!/\/prototype\/annotations\/(?:user|guild|admin)\.js$/u.test(source.路径))continue;
 const end=source.路径.endsWith('/user.js')?'用户App':source.路径.endsWith('/guild.js')?'公会App':source.路径.endsWith('/admin.js')?'管理后台':'';
 const matches=atoms.filter(a=>a.端===end&&source.原文.includes(a.原文));
 const related=matches.flatMap(a=>data.目标.filter(t=>t.路径===a.目标路径&&t.原文.includes(`${a.章节==='待确认'?'[业务待确认] ':a.章节==='原型待补齐'?'[原型实现缺口] ':'[当前批注原文] '}${a.原文}`)));
 if(matches.length&&related.length){
  row.去向=matches.every(a=>a.章节==='待确认')?'待确认':'已同步';
  row.说明=matches.every(a=>a.章节==='待确认')?'业务待确认批注原文已逐字保留，未采纳为正式结果。':matches.some(a=>a.章节==='原型待补齐')?'批注明确标记为原型实现缺口；业务规则文本已保留，但页面实现需独立核对。':'当前结构化批注原文已逐字保留在对应端文档；业务优先级与冲突仍须核对。';
  row.目标标识=[...new Set(related.map(t=>t.标识))];annotation++;
  continue;
 }
 const rawEntries=inventory.filter(a=>a.来源===source.路径&&source.原文.includes(a.原文));
 if(rawEntries.length){
  const riskTargets=rawEntries.flatMap(a=>data.目标.filter(t=>t.路径==='liveshow-proto/context/03-管理后台-项目需求清单.md'&&t.原文.includes(`[入口范围待确认 Q-001] ${a.原文}`)));
  if(riskTargets.length){row.去向='待确认';row.说明='该后台批注对应的HTML页面存在，但页面未登记在当前查看器目录；入口范围待确认，不将原型字段/操作冒充可执行后台用例。';row.问题编号='Q-001';row.目标标识=[...new Set(riskTargets.map(t=>t.标识))];continue;}
  throw new Error(`原型批注正文没有落到当前端需求稿：${source.路径}:${source.行}`);
 }
 const trimmed=source.原文.trim();
 const syntax=trimmed.startsWith('window.PROTO_ANNOTATIONS = {')||/^[{}\[\],]+$/u.test(trimmed)
  || /^\]\s*\},?$/u.test(trimmed)
  || trimmed==='};'
  || /^\],?\s*["']?annos["']?\s*:/u.test(trimmed)
  || /[{,]\s*["']?(?:sections|annos|t|d)["']?\s*:/u.test(trimmed)
  || /^['"]?(?:sections|annos|t|d)['"]?\s*:/u.test(trimmed)
  || /^['"][^'"]+['"]\s*:\s*\{/u.test(trimmed)
  || /^\|\s*(?:---|字段|规则)\s*\|/u.test(trimmed);
 if(syntax){row.去向='不适用';row.说明='结构化批注对象键、章节名、容器语法或Markdown表头/分隔线；对应批注正文已逐项映射。';continue;}
 if(/^\s*(?:\/\/|\/\*|\*|\*\/)/u.test(source.原文)){row.去向='不适用';row.说明='批注脚本注释，不属于原型业务条款。';continue;}
 if(matches.length&&!related.length)throw new Error(`批注正文未在目标中逐字落地：${source.路径}:${source.行}`);
 if(/\.js$/u.test(source.路径))throw new Error(`未分类的结构化批注源码行：${source.路径}:${source.行}`);
}
const historicTargets=[];
for(const file of ['liveshow-proto/context/01-用户主播App-项目需求清单.md','liveshow-proto/context/02-公会App-项目需求清单.md','liveshow-proto/context/03-管理后台-项目需求清单.md']){
 const text=await fs.readFile(file,'utf8'),lines=text.split(/\r?\n/u);let historic=false;
 const ranges=new Set();
 for(let i=0;i<lines.length;i++){
  if(lines[i].includes('<summary>同步前派生内容（仅追溯，不作当前需求）</summary>')){historic=true;continue;}
  if(historic&&lines[i].trim()==='</details>'){historic=false;continue;}
  if(historic)ranges.add(i+1);
 }
 for(const unit of data.目标.filter(x=>x.路径===file&&ranges.has(x.行)))historicTargets.push({标识:unit.标识,说明:'这是同步前派生需求的可回退追溯副本，已折叠标记为非当前需求；当前正式候选只从系统概要与当前原型批注重建。'});
}
const exclusions=new Map((transfer.目标排除||[]).map(item=>[item.标识,item]));
for(const item of historicTargets)exclusions.set(item.标识,item);
transfer.目标排除=[...exclusions.values()];
await fs.writeFile(`${dir}/context-transfer.json`,JSON.stringify(transfer,null,2)+'\n');
console.log(JSON.stringify({概要原文已对应:overview,批注源码行已对应:annotation,同步前来源已隔离:transfer.逐项.filter(row=>row.去向==='已替代').length,目标历史快照已排除:historicTargets.length,非业务素材已隔离:transfer.逐项.filter(row=>row.去向==='不适用').length,仍未处理:transfer.逐项.filter(row=>row.去向==='未处理').length,语义复核:transfer.语义复核}));
