import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,root=path.resolve(dir,'../../..');
const checkpoint=JSON.parse(await fs.readFile(path.join(dir,'context-checkpoint.json'),'utf8'));
// Read the checkpoint-bound files from disk, independently of the synchronization process.
const files=[];
for(const entry of checkpoint.context){const text=await fs.readFile(path.join(root,entry.路径),'utf8');assert.equal(fingerprint(text),entry['SHA-256']);files.push({...entry,text});}
const overview=files.find(f=>f.路径.endsWith('/系统概要 .md'));
assert(overview);
const formal=['# Luma Live 统一需求文档','',
 '业务优先级：系统概要优先，原型和批注补充。本版从本轮检查点绑定的全部context重新读取汇总；未使用旧用例、旧规则库或历史比较。',
 '用例业务输入仅限本文；《需求待确认清单.md》只用于隔离风险。文中含Q编号的条款只确认未受争议影响的分支，不能把“待确认”部分写成确定预期。',
 '静态页面、控件和原型演示仅证明入口及可见交互；示例账号、固定Mock值、交替演示结果不构成业务阈值或实际服务端行为。实现说明、来源定位和页面目录不独立生成业务用例。',
 '以下保留来源中的场景、字段、条件、状态及结果。一个条款可含多个业务分支，来源条款数不等于测试用例数。','',
 '## 一、系统概要与共同业务规则',`来源：${overview.路径}`,'',overview.text.trim(),''];
const risk=['# Luma Live 需求待确认清单','',
 '本清单不定义正式业务预期。只隔离存在疑问的具体分支；已明确的同功能规则仍保留于统一需求文档。未完成生成设计不得冒充业务待确认。','',
 '## 待决策问题',''];
const questions=new Map(),pending=[],common=new Map();
for(const file of files.filter(f=>/0[123]-/.test(path.basename(f.路径)))){
 const lines=file.text.split(/\r?\n/);
 const end=file.路径.includes('/01-')?'用户App':file.路径.includes('/02-')?'公会App':'管理后台';
 formal.push(`## ${end}页面与规则`,`来源：${file.路径}`,'');
 let riskSection=false,commonSection=false,page='',location='';
 for(let i=1;i<lines.length;i++){
  const line=lines[i];
  if(line.startsWith('## 当前风险')){riskSection=true;continue;}
  if(riskSection){
   const q=line.match(/^- \[(Q-\d+)\] (.*)$/);if(q){let item=questions.get(q[1])||{编号:q[1],正文:q[2],来源:[]};assert.equal(item.正文,q[2]);item.来源.push(`${file.路径}:${i+1}`);questions.set(q[1],item);}continue;
  }
  if(line.startsWith('## 跨页面公共要求')){commonSection=true;continue;}
  if(commonSection){if(line.startsWith('- [COMMON-'))common.set(line.match(/\[(.*?)\]/)[1],line);continue;}
  if(line.startsWith('## '))page=line;
  if(line.startsWith('模块：'))location=line;
  if(/^- \[SRC-[^\]]+\] \[(?:待确认|入口范围待确认)/.test(line)){
   const source=lines[i+1]?.trim().startsWith('来源：')?lines[++i]:'';
   pending.push([`### ${end} / ${page.replace(/^## /,'')}`,location,line,source,''].join('\n'));
   continue;
  }
  formal.push(line);
 }
}
formal.push('','## 跨端公共展示与灰度要求','来源：本轮context三端清单的跨页面公共要求。','',...common.values(),'');
for(const q of questions.values())risk.push(`### ${q.编号}`,`- [${q.编号}] ${q.正文}`,`来源：${q.来源.join('；')}`,'影响：仅隔离该问题涉及的预期、入口或边界，其他明确规则继续设计。','状态：待确认','');
risk.push('## 待确认来源条款（不作为已确认规则）','',...pending);
const project=path.join(root,'liveshow-proto/MainBasis');await fs.mkdir(project,{recursive:true});
await fs.writeFile(path.join(project,'统一需求文档.md'),formal.join('\n')+'\n',{flag:'wx'});
await fs.writeFile(path.join(project,'需求待确认清单.md'),risk.join('\n')+'\n',{flag:'wx'});
await fs.writeFile(path.join(dir,'mainbasis-reread.json'),JSON.stringify({检查点:'context-checkpoint.json',回读时间:new Date().toISOString(),文件:files.map(({text,...rest})=>rest),问题:[...questions.values()],待确认来源条款:pending.length},null,2)+'\n');
console.log(JSON.stringify({独立回读文件:files.length,问题:questions.size,待确认来源条款:pending.length}));
