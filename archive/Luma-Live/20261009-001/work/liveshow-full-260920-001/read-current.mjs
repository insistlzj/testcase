import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {extractPrototypeDirectory} from '../../scripts/prototype-directory.mjs';
const root=path.resolve(import.meta.dirname,'../..'),task=import.meta.dirname,project='liveshow-proto';
const read=file=>fs.readFile(path.join(root,file),'utf8');
const save=(file,data)=>fs.writeFile(path.join(task,file),JSON.stringify(data,null,2)+'\n');
const start=JSON.parse(await fs.readFile(path.join(task,'basis/mainbasis-start.json'),'utf8'));
const directory=extractPrototypeDirectory(await read(project+'/prototype/index.html'),project+'/prototype/index.html');
const records=[],pages=directory.页面,html={};
for(const end of ['user','guild','admin']){
 const file=`${project}/prototype/annotations/${end}.js`,source=await read(file),sandbox={window:{}};
 vm.runInNewContext(source,sandbox,{timeout:1000});
 const annotations=sandbox.window.PROTO_ANNOTATIONS;
 assert(annotations&&typeof annotations==='object');
 for(const [key,value] of Object.entries(annotations)){
  const owner=key.startsWith('views/')?key.split('/')[1]+'.html':key;
  const page=pages.find(p=>path.basename(p.页面路径)===owner);
  const matches=start.上游.filter(f=>f.路径.startsWith(project+'/prototype/')&&f.路径.endsWith('/'+key));
  const pagePath=page?.页面路径||(matches.length===1?matches[0].路径:null);
  for(const section of value.sections||[])for(const original of section.d||[]){
   if(/^\|\s*(?:字段|[- :]+)\s*\|/.test(original))continue;
   records.push({标识:'SRC-'+fingerprint([file,key,section.t,original]).slice(0,16),端:{user:'用户App',guild:'公会App',admin:'管理后台'}[end],页面:key,页面路径:pagePath,模块:page?.功能模块||null,页面名称:page?.页面名称||key,章节:section.t,原文:original,来源路径:file,状态:'待语义核对'});
  }
  for(const anno of value.annos||[])records.push({标识:'SRC-'+fingerprint([file,key,anno]).slice(0,16),端:end,页面:key,页面路径:pagePath,章节:'annos',原文:JSON.stringify(anno),来源路径:file,状态:'待语义核对'});
 }
}
assert.equal(new Set(records.map(r=>r.标识)).size,records.length,'证据标识重复');
for(const f of start.上游.filter(f=>f.路径.startsWith(project+'/prototype/')&&f.路径.endsWith('.html')))html[f.路径]=await read(f.路径);
const controls=JSON.parse(execFileSync('python3',['scripts/parse-prototype-html.py'],{cwd:root,input:JSON.stringify(html),maxBuffer:32*1024*1024}));
const dependencies=[];
for(const [file,source]of Object.entries(html))for(const match of source.matchAll(/(?:src|href)=["']([^"'#]+)["']/g)){
 if(/^(?:https?:|data:|javascript:)/.test(match[1]))continue;
 const target=path.posix.normalize(path.posix.join(path.posix.dirname(file),match[1].split('?')[0]));
 dependencies.push({来源:file,目标:target,存在:start.上游.some(f=>f.路径===target)});
}
await save('current-annotation-atoms.json',records);
await save('current-page-controls.json',controls);
await save('current-page-directory.json',directory);
await save('current-dependencies.json',dependencies);
const excluded=start.上游.filter(f=>/\/app-store-screenshots\//.test(f.路径)||/用户APP原型分析报告/.test(f.路径)).map(f=>({...f,说明:'竞品素材或历史分析报告不作为当前需求来源，不读取正文'}));
await save('global-evidence-scan-result.json',{schemaVersion:'1.5',项目名称:'Luma Live',项目目录:project,扫描模式:'full',模式依据:['用户明确替换原型项目','没有当前项目证据缓存'],缓存清理:{适用:true,缓存目录:'work/liveshow-proto-global-evidence-cache/',清理数量:0,旧缓存文件:[],清理后残留失效文件:[],状态:'成功',说明:'只读检查确认缓存目录不存在'},文件清单:start.上游.filter(f=>f.路径.startsWith(project+'/')),项目指纹:fingerprint(start.上游),不读取内容:excluded,依赖关系:dependencies,扫描状态:'进行中',阻塞项:[],语义说明:'本次仅完成机械提取；未标记语义读取、需求同步或覆盖完成。'});
console.log(JSON.stringify({页面:pages.length,HTML:Object.keys(html).length,证据:records.length,按端:Object.fromEntries(['用户App','公会App','管理后台'].map(e=>[e,records.filter(r=>r.端===e).length])),未归属页面:[...new Set(records.filter(r=>!r.模块).map(r=>r.页面))],失效依赖:dependencies.filter(d=>!d.存在)}));
