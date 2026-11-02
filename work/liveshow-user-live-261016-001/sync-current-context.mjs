import fs from 'node:fs/promises';
import path from 'node:path';
import {readAnnotations,hash} from '../../scripts/evidence-discovery.mjs';
const base='work/liveshow-user-live-261016-001',project='liveshow-proto';
const policy=JSON.parse(await fs.readFile(`${project}/需求来源策略.json`));
const changes=[];
for(const [end,target,label] of [['user',policy.派生需求清单[0],'用户/主播App'],['guild',policy.派生需求清单[1],'公会App'],['admin',policy.派生需求清单[2],'管理后台']]){
 const source=`${project}/prototype/annotations/${end}.js`,text=await fs.readFile(source,'utf8'),annotations=readAnnotations(text);
 const previous=await fs.readFile(`${project}/${target}`,'utf8');
 await fs.writeFile(`${base}/basis/${end}-context-before.md`,previous,{flag:'wx'});
 let current=`# ${label}当前原型需求清单\n\n来源：当前审核原型及结构化批注。系统概要覆盖同一业务规则时以系统概要为准；Mock展示值和演示反馈不能证明后台业务已执行。以下保留页面和视图定位，非独立业务预期。\n`;
 for(const [page,entry] of Object.entries(annotations)){
  current+=`\n## ${page}\n`;
  for(const section of entry.sections||[]){
   current+=`\n### ${section.t}\n\n`;
   for(const line of section.d||[]) current+=line+'\n';
  }
 }
 await fs.writeFile(`${project}/${target}`,current);
 changes.push({路径:`${project}/${target}`,修改前SHA256:hash(previous),修改后SHA256:hash(current),来源:source,来源SHA256:hash(text),修改前原文:previous,修改后原文:current,说明:'原型整体更新后重建当前批注派生清单；旧表格中的历史默认值不再覆盖当前批注。系统概要优先关系在统一需求文档逐项说明，原型代码及批注不修改。'});
}
await fs.writeFile(`${base}/basis/context-rebuild.json`,JSON.stringify(changes,null,2)+'\n');
console.log(JSON.stringify(changes.map(({路径,修改前SHA256,修改后SHA256})=>({路径,修改前SHA256,修改后SHA256}))));
