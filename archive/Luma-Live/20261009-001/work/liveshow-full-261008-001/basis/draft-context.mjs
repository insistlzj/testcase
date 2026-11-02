import fs from 'node:fs/promises';
import path from 'node:path';
import {collectScopeEvidence} from '../../../scripts/liveshow-scope-evidence.mjs';
import {extractPrototypeDirectory} from '../../../scripts/prototype-directory.mjs';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
import {readAnnotations} from '../../../scripts/evidence-discovery.mjs';

const task='work/liveshow-full-261008-001/basis',project='liveshow-proto';
const start=JSON.parse(await fs.readFile(`${task}/mainbasis-start.json`,'utf8'));
const directory=extractPrototypeDirectory(await fs.readFile(`${project}/prototype/index.html`,'utf8'),`${project}/prototype/index.html`);
const modules=new Map(directory.页面.map(p=>[p.页面路径,p]));
const targets={用户App:'01-用户主播App-项目需求清单.md',公会App:'02-公会App-项目需求清单.md',管理后台:'03-管理后台-项目需求清单.md'};
const names={用户App:'user',公会App:'guild',管理后台:'admin'};
const rows=[];
for(const [end,filename] of Object.entries(targets)){
 const evidence=await collectScopeEvidence(process.cwd(),end);
 const annotationFile=`${project}/prototype/annotations/${names[end]}.js`;
 const annotations=readAnnotations(await fs.readFile(annotationFile,'utf8'));
 const currentFile=`${project}/context/${filename}`;
 const before=await fs.readFile(currentFile,'utf8');
 const baseline=start.上游.find(f=>f.路径===currentFile);
 if(fingerprint(before)!==baseline?.['SHA-256'])throw new Error(`${currentFile}输入版本已改变`);
 const body=[before.trimEnd(),'','## 当前原型结构化批注（待逐项与系统概要核对）','',
 '本节仅保存当前原型的页面、视图、条件及操作原文；同一业务事项以系统概要优先，待确认或实现缺口不自动转为正式验收结论。',''];
 const misses=[];
 for(const [key,value]of Object.entries(annotations)){
  const page=evidence.pages[key];
  if(!page){misses.push(key);continue;}
  const module=modules.get(page.file);
  if(!module)throw new Error(`${end}批注${key}未映射到已归组物理页面${page.file}`);
  body.push(`### ${key}（${module.功能模块}）`,'',`物理页面：${page.file}；查看器节点：${key}；执行视角：${page.role}。`,'');
  for(const section of value.sections||[]){
   body.push(`#### ${section.t}`,'');
   for(const [index,raw]of (section.d||[]).entries()){
    const flag=section.t==='待确认'?'[业务待确认] ':section.t==='原型待补齐'?'[原型实现缺口] ':'[来源原文] ';
    body.push(`${flag}${raw}`,`  证据：${annotationFile} → ${key} → ${section.t} → 第${index+1}项。`,'');
    rows.push({端:end,页面:key,物理页面:page.file,模块:module.功能模块,视角:page.role,章节:section.t,原文:raw,目标路径:currentFile,业务待确认:flag.startsWith('[业务待确认]'),实现缺口:flag.startsWith('[原型实现缺口]')});
   }
  }
 }
 const output=`${task}/context-draft-${names[end]}-v2.md`;
 await fs.writeFile(output,body.join('\n')+'\n',{flag:'wx'});
 console.log(JSON.stringify({端:end,批注:rows.filter(x=>x.端===end).length,未映射:misses,草稿:output}));
}
await fs.writeFile(`${task}/annotation-transfer-draft-v2.json`,JSON.stringify({schemaVersion:'1.0',说明:'机械保留当前结构化批注的原文和目标页面；待确认与原型实现缺口分开标记，尚未完成概要冲突判断和逐项复核，不能直接发布。',记录:rows},null,2)+'\n',{flag:'wx'});
