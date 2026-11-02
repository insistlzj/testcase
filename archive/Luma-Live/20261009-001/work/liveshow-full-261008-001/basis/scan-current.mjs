import fs from 'node:fs/promises';
import path from 'node:path';
import {readAnnotations} from '../../../scripts/evidence-discovery.mjs';
import {extractPrototypeDirectory} from '../../../scripts/prototype-directory.mjs';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const project='liveshow-proto', task='work/liveshow-full-261008-001/basis';
const start=JSON.parse(await fs.readFile(`${task}/mainbasis-start.json`,'utf8'));
const files=start.上游;
const imageFiles=files.filter(f=>/\.(?:png|jpe?g|webp|gif)$/iu.test(f.路径));
const excluded=imageFiles.map(f=>({路径:f.路径,'SHA-256':f['SHA-256'],说明:'竞品商店截图；非本项目业务原型或规格。仅保留文件清单和哈希，不读取为需求事实。'}));
const pages=extractPrototypeDirectory(await fs.readFile(`${project}/prototype/index.html`,'utf8'),`${project}/prototype/index.html`);
const annotations=[];
for(const [end,part] of [['用户App','user'],['公会App','guild'],['管理后台','admin']]){
 const source=`${project}/prototype/annotations/${part}.js`;
 const map=readAnnotations(await fs.readFile(source,'utf8'));
 for(const [key,annotation] of Object.entries(map)){
  for(const [s,section] of (annotation.sections||[]).entries()){
   for(const [i,entry] of (section.d||[]).entries()) annotations.push({端:end,页面:key,章节:section.t,位置:`${key} / ${section.t} / ${s+1}.${i+1}`,原文:entry,来源:source});
  }
 }
}
const riskSections=annotations.filter(a=>/待确认|待补齐|冲突|示例/u.test(a.章节));
const policy=JSON.parse(await fs.readFile(`${project}/需求来源策略.json`,'utf8'));
const candidate=files.filter(f=>f.路径.startsWith(`${project}/context/`)||f.路径.includes('/prototype/')||f.路径.endsWith('/项目说明.md'));
const snapshot={schemaVersion:'1.5',项目名称:'Luma Live',项目目录:project,扫描模式:'full',模式依据:['用户明确整体替换原型；前版来源策略及MainBasis被移除','本轮重新登记旧项目身份与已确认来源策略'],
 项目接入基线:{状态:'已确认',依据类型:'已登记项目',依据文件:'work/liveshow-proto-project-onboarding/latest.json'},
 项目指纹:fingerprint(files.map(f=>`${f.路径}|${f['SHA-256']}`).sort().join('\n')),
 文件清单:files,不读取内容:excluded,已读取文件:candidate.map(f=>({路径:f.路径,SHA256:f['SHA-256']})),
 页面数:pages.页面.length,批注条款数:annotations.length,批注风险提示:riskSections.map(a=>({路径:a.来源,位置:a.位置,原文:a.原文})),
 输入角色候选:{当前业务证据:files.filter(f=>!excluded.some(e=>e.路径===f.路径)).map(f=>f.路径),历史参照:[],样式参照:[],执行工具:[]},
 缓存清理:{适用:false,缓存目录:`work/${project}-global-evidence-cache`,清理数量:0,清理时间:new Date().toISOString(),清理后残留失效文件:[],保留有效层:[],状态:'未执行：本轮不复用旧语义缓存'},
 证据缺口:[{问题:'项目说明与当前系统概要、原型部分口径有差异；按概要优先逐项核对',范围:'所有目标端'},
 {问题:'新原型批注、现有context的逐条双向映射和业务风险尚未核销',范围:'全项目'}],
 阻塞项:['语义读取与双向逐项核销未完成，不能发布MainBasis或正式用例'],扫描状态:'阻塞'};
const actual=files.find(f=>f.路径===`${project}/prototype/index.html`);
if(actual['SHA-256']!==fingerprint(await fs.readFile(`${project}/prototype/index.html`)))throw new Error('查看器内容在本轮开始后发生变化');
if(policy.来源策略!=='prototype-primary'||!policy.MainBasis)throw new Error('来源策略不是已确认配置');
await fs.writeFile(`${task}/global-evidence-scan-result.json`,JSON.stringify(snapshot,null,2)+'\n',{flag:'wx'});
await fs.writeFile(`${task}/annotation-inventory.json`,JSON.stringify({schemaVersion:'1.0',来源:annotations,原型目录:pages.页面,提示:riskSections},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({文件:files.length,页面:pages.页面.length,批注:annotations.length,风险提示:riskSections.length,跳过非业务图片:excluded.length,扫描状态:snapshot.扫描状态}));
