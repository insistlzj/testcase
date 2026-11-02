import fs from 'node:fs/promises';
import path from 'node:path';
import {collectScopeEvidence} from '../../../scripts/liveshow-scope-evidence.mjs';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const task='work/liveshow-full-261008-001/basis';
for(const [end,code,name]of [['用户App','user','01-用户主播App-项目需求清单.md'],['公会App','guild','02-公会App-项目需求清单.md'],['管理后台','admin','03-管理后台-项目需求清单.md']]){
 const pathName=`liveshow-proto/context/${name}`,original=`${task}/context-draft-${code}.md`,text=await fs.readFile(original,'utf8');
 const evidence=await collectScopeEvidence(process.cwd(),end),controlsByPage=new Map();
 for(const [view,page]of Object.entries(evidence.pages)){
  const rows=evidence.elements.filter(e=>e.文件===page.file&&(e.关联视图||[]).includes(view));
  if(rows.length)controlsByPage.set(view,rows);
 }
 const out=[],seen=new Set();let current;
 for(const line of text.split('\n')){
  out.push(line);
  const heading=line.match(/^### (.+?)（/u);if(heading)current=heading[1];
  if(line.startsWith('物理页面：')&&current){
   const controls=controlsByPage.get(current)||[];seen.add(current);
   out.push('','入口控件盘点（静态定位；不独立定义业务规则）');
   if(!controls.length)out.push('- 当前页面没有解析到静态交互控件；不能据此认定页面无业务入口。');
   else for(const control of controls){
    const dynamic=/\$\{|\{\{/u.test(control.名称);
    out.push(`- ${control.名称}；${control.类型}；定位 ${control.定位}${dynamic?'；模板文案需复核运行态':''}。`);
   }
  }
 }
 const destination=`${task}/context-draft-${code}-v2.md`;
 const result=out.join('\n')+'\n';
 await fs.writeFile(destination,result,{flag:'wx'});
 const target=await fs.readFile(pathName,'utf8');
 if(!text.startsWith(target.slice(0,target.indexOf('## 当前原型结构化批注'))))throw new Error(`${pathName}旧段与任务草稿不同`);
 console.log(JSON.stringify({端:end,批注页:seen.size,已标控件: [...controlsByPage.values()].reduce((n,r)=>n+r.length,0),草稿行:result.split('\n').length,草稿SHA256:fingerprint(result)}));
}
