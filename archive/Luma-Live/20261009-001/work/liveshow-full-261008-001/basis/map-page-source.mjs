import fs from 'node:fs/promises';
import {collectScopeEvidence} from '../../../scripts/liveshow-scope-evidence.mjs';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const dir=process.argv[2]||'work/liveshow-full-261008-001/basis';
const units=JSON.parse(await fs.readFile(`${dir}/context-units.json`,'utf8'));
const transfer=JSON.parse(await fs.readFile(`${dir}/context-transfer.json`,'utf8'));
const bySource=new Map(transfer.逐项.map(row=>[row.来源标识,row]));
const targets=units.目标;
const files=new Map();
const ends=['用户App','公会App','管理后台'];
for(const end of ends){
 const evidence=await collectScopeEvidence(process.cwd(),end);
 for(const [key,page]of Object.entries(evidence.pages)){
  if(!files.has(page.file))files.set(page.file,{end,keys:[],elements:[]});
  const group=files.get(page.file);group.keys.push(key);
 }
 for(const element of evidence.elements){if(files.has(element.文件))files.get(element.文件).elements.push(element);}
}
const unresolved=[],mapped={files:0,units:0,controls:0,implementation:0};
for(const [file,info]of files){
 const pageTargets=targets.filter(t=>t.路径.startsWith(`liveshow-proto/context/`)&&t.原文.includes(`物理页面：${file}；`));
 const unregistered=/admin-system-(?:parameter|audit)/u.test(file);
 const riskTargets=unregistered?targets.filter(t=>t.路径.endsWith('03-管理后台-项目需求清单.md')&&t.原文.includes('[入口范围待确认 Q-001]')):[];
 if(!pageTargets.length&&!riskTargets.length){unresolved.push({文件:file,问题:'当前派生页面目录未找到页面或范围风险目标',端:info.end});continue;}
 const baseTargets=pageTargets.map(t=>t.标识);if(!baseTargets.length)baseTargets.push(...riskTargets.map(t=>t.标识));
 const controlRows=new Map();
 for(const element of info.elements){
  if(!element.行号)continue;
  const found=targets.filter(t=>t.路径.startsWith(`liveshow-proto/context/`)&&t.原文.startsWith(`- ${element.名称}；${element.类型}；${element.定位}`));
  if(found.length)controlRows.set(element.行号,[...new Set([...(controlRows.get(element.行号)||[]),...found.map(t=>t.标识)])]);
 }
 let fileCount=0;
 for(const unit of units.来源.filter(u=>u.路径===file)){
  const row=bySource.get(unit.标识),unprocessed=row.去向==='未处理';
  const ids=[...new Set([...baseTargets,...(controlRows.get(unit.行)||[])])];
  if(unprocessed){
   row.去向=unregistered?'待确认':'已同步';
   row.说明=unregistered?'对应HTML位于系统目录但未登记查看器或导航入口；只映射至Q-001入口范围风险，不生成UI操作。':controlRows.has(unit.行)?'当前物理页面、批注及静态控件定位已登记；控件实现本身不单独定义业务规则。':'当前物理页面已映射到模块；HTML结构、静态文案与样式不单独定义业务预期。';
   mapped.units++;
  }
  row.目标标识=[...new Set([...(row.目标标识||[]),...ids])];fileCount++;
  if(unprocessed&&controlRows.has(unit.行))mapped.controls++;
  if(/\bif\s*\(|addEventListener\s*\(|\.onclick\s*=|\.catch\s*\(|\bcase\s+/u.test(unit.原文)){
   mapped.implementation++;
   unresolved.push({文件:file,行:unit.行,端:info.end,类型:'页面内实现分支',原文:unit.原文.trim().slice(0,280),状态:'待与概要和批注逐条对照'});
  }
 }
 mapped.files++;console.log(JSON.stringify({端:info.end,文件:file,页面映射单元:fileCount,控件行:info.elements.length}));
}
await fs.writeFile(`${dir}/context-transfer.json`,JSON.stringify(transfer,null,2)+'\n');
await fs.writeFile(`${dir}/implementation-difference-worklist-v3.json`,JSON.stringify({schemaVersion:'1.0',说明:'静态扫描候选；实现不独立定义业务预期，须对照系统概要和当前批注核验后才能关闭。',统计:mapped,未解决:unresolved},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({mapped,remaining:transfer.逐项.filter(r=>r.去向==='未处理').length,implementationCandidates:unresolved.filter(r=>r.类型==='页面内实现分支').length}));
