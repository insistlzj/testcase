import fs from 'node:fs/promises';
import path from 'node:path';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,root=path.resolve(dir,'../..'),family=path.relative(root,dir);
const read=f=>fs.readFile(path.join(root,f),'utf8');
const changes=[];
for(const [slug,end,name]of [['user','用户App','01-用户主播App-项目需求清单.md'],['guild','公会App','02-公会App-项目需求清单.md'],['admin','管理后台','03-管理后台-项目需求清单.md']]){
 const e=JSON.parse(await read(`${family}/${slug}-current-evidence.json`));
 const file=`liveshow-proto/context/${name}`,before=await read(file);
 const rows=[`# ${end} 当前原型需求清单`,'来源策略：系统概要优先，当前原型及批注补充。示例数值、校对状态切换和实现代码不单独定义验收规则。'];
 for(const [key,a]of Object.entries(e.allAnnotations)){
  const p=e.pages[key],mapped=e.directory.find(r=>r.页面路径===p?.file);
  rows.push(`\n## ${key} / ${p?.name || '入口待确认'}`);
  if(p)rows.push(`模块：${mapped.功能模块}；物理页面：${p.file}；执行视角：${p.role}。`);
  else rows.push('[入口待确认] 当前查看器没有登记可操作的物理入口；仅保留业务证据，不生成虚构入口用例。');
  for(const [si,s]of (a.sections||[]).entries())for(const [ri,text]of (s.d||[]).entries()){
   let line=text;
   if(key==='views/account-cooling-dialog.html'&&line.includes('MM/DD HH:mm'))line=line.replace('MM/DD HH:mm','dd/mm/yyyy HH.mm');
   rows.push(`[当前批注原文] ${line}`,`来源：liveshow-proto/prototype/annotations/${slug}.js → ${key} → ${s.t} → 第 ${si+1}.${ri+1} 项。`);
  }
  for(const c of e.elements.filter(c=>c.文件===p?.file))rows.push(`- ${c.名称 || c.定位}；${c.类型}；${c.定位}`);
 }
 if(slug==='admin'){
  const source='liveshow-proto/workspace/2026-08/REQ-002-商品SKU分成规则/需求梳理-商品SKU分成规则.md',text=await read(source);
  rows.push('\n## 已确认专项结论',text.slice(text.indexOf('## 1. 原始输入'),text.indexOf('## 2. 当前理解')).trim(),text.slice(text.indexOf('## 7. 已确认结论'),text.indexOf('## 8. PRD承接卡')).trim(),`来源：${source}；其余整体方案和补充规则未因本次重建升级为已确认要求。`);
 }
 const after=rows.join('\n\n')+'\n';
 const backup=`${family}/basis/${name}.before-sync.md`,saved=`${family}/basis/${name}.after-sync.md`;
 await fs.writeFile(path.join(root,backup),before,{flag:'wx'});await fs.writeFile(path.join(root,saved),after,{flag:'wx'});
 await fs.writeFile(path.join(root,file),after);
 changes.push({路径:file,修改前SHA256:fingerprint(before),修改后SHA256:fingerprint(after),修改前原文:backup,修改后原文:saved,原因:'当前原型整体变化，按已登记策略从当前批注与真实控件重建；旧派生摘要完整保留回退，不升级为当前业务来源。'});
}
await fs.writeFile(path.join(dir,'basis/context-sync-changes.json'),JSON.stringify(changes,null,2)+'\n',{flag:'wx'});
await fs.appendFile('需求清单变更日志.md',`\n## RSL-0065｜${new Date().toISOString()}｜当前原型三端需求重新同步\n\n- 用户授权：重新生成业务JSON与Excel，可清理旧数据；当前三端原型与旧基线已不同。本条不删除原型、系统概要或正式专项需求。\n- 三端全部批注与实际控件按当前页面和角色定位；系统概要优先。源码和Mock只提供入口、字段与实现证据。旧派生摘要不直接继承，完整前后文及哈希如下；原文语义差异仍须复核，不以文件写入视作完成。\n${changes.map(c=>'- '+JSON.stringify(c)).join('\n')}\n- 回退：按上述修改前原文逐文件恢复，保留本条日志；重建需求传递及下游版本。\n`);
console.log(JSON.stringify(changes));
