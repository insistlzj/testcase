import fs from 'node:fs/promises';
import path from 'node:path';
import {fingerprint} from '../../../scripts/requirement-traceability.mjs';

const task='work/liveshow-full-261008-001/basis';
const start=JSON.parse(await fs.readFile(`${task}/mainbasis-start.json`,'utf8'));
const inventory=JSON.parse(await fs.readFile(`${task}/annotation-transfer-draft.json`,'utf8'));
const names={user:'01-用户主播App-项目需求清单.md',guild:'02-公会App-项目需求清单.md',admin:'03-管理后台-项目需求清单.md'};
const pending=[];
for(const [end,name] of Object.entries(names)){
 const file=`liveshow-proto/context/${name}`;
 const before=await fs.readFile(file,'utf8'),draft=await fs.readFile(`${task}/context-draft-${end}.md`,'utf8');
 const baseline=start.上游.find(item=>item.路径===file);
 if(fingerprint(before)!==baseline?.['SHA-256'])throw new Error(`${file}在本轮同步前已变化，禁止覆盖`);
 const selected=inventory.记录.filter(item=>item.目标路径===file);
 if(selected.some(item=>!draft.includes(item.原文)||!draft.includes(`${item.来源路径||'prototype/annotations'}`)&&!draft.includes(item.页面)))throw new Error(`${file}批注原文或定位丢失`);
 const backup=`${task}/context-before-${end}.md`;
 await fs.writeFile(backup,before,{flag:'wx'});
 pending.push({file,before,draft,backup,来源条款:selected.length});
}
for(const item of pending){
 const stat=await fs.lstat(item.file);
 if(!stat.isFile()||stat.isSymbolicLink()||await fs.readFile(item.file,'utf8')!==item.before)throw new Error(`同步前版本变化：${item.file}`);
 const temporary=`${item.file}.current-sync.tmp`;
 await fs.writeFile(temporary,item.draft,{flag:'wx'});
 await fs.rename(temporary,item.file);
 console.log(JSON.stringify({路径:item.file,修改前SHA256:fingerprint(item.before),修改后SHA256:fingerprint(item.draft),来源条款:item.来源条款,回退文件:item.backup,状态:'待逐项核对'}));
}
