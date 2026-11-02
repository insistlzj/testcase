import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const b='work/liveshow-regenerate-261015-001',current=await fs.readFile('AGENTS.md','utf8'),log=(await fs.readFile('规则文件变更日志.md','utf8')).split('## RCL-0086｜')[1];
const pairs=[...log.matchAll(/- 修改前原文：\n\n([\s\S]*?)\n\n- 修改后原文：\n\n([\s\S]*?)(?=\n\n- 修改前原文|\n\n- 回退方法)/g)];assert.equal(pairs.length,2);
let previous=current;for(let [,oldText,newText]of pairs){newText=newText.trimEnd();oldText=oldText.trimEnd();assert(previous.includes(newText));previous=previous.replace(newText,oldText);}
for(let end of ['user','guild','admin']){
 let dir=b+'/'+end,s=JSON.parse(await fs.readFile(dir+'/global-evidence-scan-result.json')),before=s.规则基线.find(e=>e.路径==='AGENTS.md');assert.equal(before['SHA-256'],fingerprint(previous),'规则差异不止本轮两条，须另行复核');
 for(let e of s.规则基线)if(e.路径!=='AGENTS.md')assert.equal(e['SHA-256'],fingerprint(await fs.readFile(e.路径)));
 s.规则变更复核={原AGENTS_SHA256:before['SHA-256'],当前AGENTS_SHA256:fingerprint(current),规则日志:'RCL-0086',影响:'仅业务对象指代及必要编号；本轮源设计与下游已重建，业务证据、公式、实际输入和范围不变',检查依据:b+'/business-label-repair-261016/case-preservation-check.json'};before['SHA-256']=fingerprint(current);await fs.writeFile(dir+'/global-evidence-scan-result.json',JSON.stringify(s,null,2)+'\n');
 let mf=dir+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mf));if(!m.输入文件.some(e=>e.路径===b+'/review-label-rule-baseline.mjs'))m.输入文件.push({路径:b+'/review-label-rule-baseline.mjs',角色:'执行工具',内容类型:'本轮名称规则两条差异与影响核对，不定义业务规则',允许定义业务规则:false});for(let e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mf,JSON.stringify(m,null,2)+'\n');console.log(end,s.规则变更复核);
}
