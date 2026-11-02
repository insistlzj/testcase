import fs from 'node:fs/promises';
import {collectScopeEvidence} from '../../../scripts/liveshow-scope-evidence.mjs';
import {extractPrototypeDirectory} from '../../../scripts/prototype-directory.mjs';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
import {readAnnotations} from '../../../scripts/evidence-discovery.mjs';

const project='liveshow-proto',task='work/liveshow-full-261008-001/basis';
const ends=[['用户App','user','01-用户主播App-项目需求清单.md'],['公会App','guild','02-公会App-项目需求清单.md'],['管理后台','admin','03-管理后台-项目需求清单.md']];
const directory=extractPrototypeDirectory(await fs.readFile(`${project}/prototype/index.html`,'utf8'),`${project}/prototype/index.html`);
const modules=new Map(directory.页面.map(p=>[p.页面路径,p]));
const risks=await fs.readFile(`${task}/risk-draft.md`,'utf8');
for(const [end,part,name]of ends){
 const e=await collectScopeEvidence(process.cwd(),end),annotationFile=`${project}/prototype/annotations/${part}.js`;
 const annotation=readAnnotations(await fs.readFile(annotationFile,'utf8'));
 const base=`${project}/context/${name}`,baseline=JSON.parse(await fs.readFile(`${task}/mainbasis-start.json`,'utf8')).上游.find(f=>f.路径===base);
 const old=await fs.readFile(`${task}/context-before-${part}.md`,'utf8');
 if(fingerprint(old)!==baseline['SHA-256'])throw new Error(`${base}回退快照与开始哈希不符`);
 const controls=new Map();
 for(const item of e.elements){if(!controls.has(item.文件))controls.set(item.文件,[]);controls.get(item.文件).push(item);}
 const body=[`# ${end}当前需求同步稿`,'',
  `来源：当前《系统概要》、当前原型页面目录及 ${annotationFile}。旧派生清单已完整备份于本轮任务快照，不作为本轮需求来源。`,'',
  '规则优先级：系统概要优先；原型批注补充页面、入口、字段、交互和未覆盖规则。以下原型原文尚须逐项核对系统概要并完成双向传递，不能单独视为已发布 MainBasis。','',
  `系统概要文件：${project}/context/系统概要 .md；本文件不复制其全文，MainBasis 汇总时另行逐行纳入。`,''];
 const emitted=new Set();
 for(const [key,value]of Object.entries(annotation)){
  const page=e.pages[key];
  if(!page)continue;
  const dir=modules.get(page.file);
  body.push(`## ${key} / ${dir?.功能模块||'模块待映射'}`,`模块：${dir?.功能模块||'待映射'}；物理页面：${page.file}；执行视角：${page.role}。`,'');
  if(!emitted.has(page.file)){
   emitted.add(page.file);body.push('### 入口证据（静态控件定位，不独立定义业务规则）','');
   const found=controls.get(page.file)||[];
   if(!found.length)body.push('- 未解析到静态交互控件；这不等于页面没有业务入口。');
   for(const c of found)body.push(`- ${c.名称}；${c.类型}；${c.定位}${/\$\{|\{\{/u.test(c.名称)?'；模板文案须复核运行态':''}。`);
   body.push('');
  }else body.push(`### 入口证据\n- 同一物理页面的控件清单见首次登记的 ${page.file}。`,'');
  for(const section of value.sections||[]){
   body.push(`### ${section.t}`,'');
   for(const [i,raw]of (section.d||[]).entries()){
    const label=section.t==='待确认'?'[业务待确认] ':section.t==='原型待补齐'?'[原型实现缺口] ':'[当前批注原文] ';
    body.push(`${label}${raw}`,`来源：${annotationFile} → ${key} → ${section.t} → 第${i+1}项。`,'');
   }
  }
 }
 const unmapped=Object.keys(annotation).filter(key=>key!=='*'&&!e.pages[key]);
 if(unmapped.length){
  body.push('## 入口范围待确认','');
  for(const key of unmapped){
   body.push(`### ${key}`);
   for(const section of annotation[key].sections||[]){body.push(`#### ${section.t}`,'');for(const [i,raw]of (section.d||[]).entries())body.push(`[入口范围待确认 Q-001] ${raw}`,`来源：${annotationFile} → ${key} → ${section.t} → 第${i+1}项。`,'');}
  }
 }
 if(end==='用户App'){
  const q3=risks.slice(risks.indexOf('## Q-003'),risks.indexOf('## Q-003')+1800).split('\n').filter(line=>line.startsWith('- '));body.push('## 业务待确认风险','',...q3,'');
 }
 if(end==='公会App'){
  const q2=risks.slice(risks.indexOf('## Q-002'),risks.indexOf('## Q-002')+1800).split('\n').filter(line=>line.startsWith('- '));body.push('## 业务待确认风险','',...q2,'');
 }
 if(end==='管理后台')body.push('## 业务待确认风险','','- [Q-001] 后台系统参数/审计页面未登记当前查看器入口。','- [Q-002] 商品 SKU 分成线上配置与线下财务核算边界待确认。','- [Q-003] 幸运礼物钱包流水笔数及时点待确认。','');
 const out=`${task}/context-clean-draft-${part}.md`,text=body.join('\n')+'\n';
 await fs.writeFile(out,text,{flag:'wx'});
 console.log(JSON.stringify({端:end,页面:Object.keys(e.pages).length,实体控件:emitted.size,批注:Object.values(annotation).reduce((n,a)=>n+(a.sections||[]).reduce((m,s)=>m+(s.d||[]).length,0),0),未映射:unmapped.length,旧清单回退哈希:baseline['SHA-256'],草稿行数:text.split('\n').length,输出:out}));
}
