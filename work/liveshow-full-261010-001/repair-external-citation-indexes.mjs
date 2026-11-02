import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001';
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,read=async n=>JSON.parse(await fs.readFile(`${task}/${n}`)),contracts=await read('independent-source-contracts.json'),catalog=await read('business-rule-catalog.json'),library=await read('test-scenario-library.json'),changes=[];
 for(const p of contracts.场景契约){
  if(!p.外部配合?.length)continue;
  const scene=library.场景.find(s=>s.场景标识===p.场景标识),rule=catalog.规则.find(r=>r.稳定规则标识===scene?.正式规则标识)||catalog.规则.find(r=>r.用例设计?.备注?.includes(`场景：${p.场景标识}`)),current=[...p.来源,...(p.入口证据||[])];
  for(const external of p.外部配合){
   const prior=rule?.用例设计?.外部配合?.find(e=>e.动作===external.动作);assert.ok(prior,`${p.场景标识} 无当前派生引用映射`);
   const next=prior.证据.map(i=>{const proof=rule.证据引用[i];assert.ok(proof);const at=current.findIndex(e=>e.路径===proof.路径&&e.位置===proof.位置&&e.原文===proof.原文&&(e.SHA256||e['SHA-256'])===proof['SHA-256']);assert.ok(at>=0,`${p.场景标识} 当前来源不包含原引用`);return at;});
   if(fingerprint(next)!==fingerprint(external.证据)){changes.push({场景标识:p.场景标识,动作:external.动作,原索引:external.证据,新索引:next,来源:next.map(i=>({路径:current[i].路径,位置:current[i].位置}))});external.证据=next;}
  }
 }
 await fs.writeFile(`${task}/independent-source-contracts.json`,JSON.stringify(contracts,null,2)+'\n');
 await fs.writeFile(`${task}/external-citation-index-repair.json`,JSON.stringify({说明:'用本轮派生目录恢复原引用位置，再逐条匹配当前来源的路径、哈希、位置和原文；不从派生产物新增业务规则',修正:changes},null,2)+'\n');
 console.log(JSON.stringify({端:end,证据索引修正:changes.length}));
}
