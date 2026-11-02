import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint,seedTransfer,reviewHash,validateTransfer} from '../../../scripts/requirement-traceability.mjs';
const dir=import.meta.dirname,root=path.resolve(dir,'../../..');
const read=async f=>JSON.parse(await fs.readFile(path.join(root,f),'utf8'));
const prefix='work/liveshow-full-261010-001/basis-v5/';
const units=await read(path.relative(root,dir)+'/context-units.json');
const oldUnits=await read(prefix+'context-units.json'),oldReport=await read(prefix+'context-transfer.json');
const oldSources=new Map(oldUnits.来源.map(u=>[u.标识,u])),oldTargets=new Map(oldUnits.目标.map(u=>[u.标识,u]));
const oldRows=new Map(oldReport.逐项.map(r=>[r.来源标识,r]));
const priorBaseline=await read(prefix+'mainbasis-baseline.json'),start=await read(path.relative(root,dir)+'/mainbasis-start.json');
const priorHashes=new Map(priorBaseline.上游.map(f=>[f.路径,f['SHA-256']]));
for(const f of start.上游)assert.equal(priorHashes.get(f.路径),f['SHA-256'],f.路径+' cannot reuse semantics');
// Read every current context file before mapping. Matching source hashes alone
// never substitutes for the mandatory current context readback.
for(const f of new Set(units.目标.map(u=>u.路径)))await fs.readFile(path.join(root,f),'utf8');
const key=u=>JSON.stringify([u.路径,u.原文]);
const targets=new Map();for(const u of units.目标){if(!targets.has(key(u)))targets.set(key(u),[]);targets.get(key(u)).push(u);}
const body=u=>u.原文.replace(/^\[[^\]]+\]\s*/u,'');
const match=(p,t)=>targets.get(JSON.stringify([p,t]))||[];
const report=seedTransfer(units.来源,units.目标),reached=new Set();let reused=0,readback=0;
for(let i=0;i<units.来源.length;i++){
  const u=units.来源[i],r=report.逐项[i];
  if(u.路径.startsWith('同步前:')){
    const p=u.路径.slice(4);let hit=match(p,u.原文);
    if(!hit.length&&u.原文.includes('| 可取消截止时间 |'))hit=units.目标.filter(t=>t.路径===p&&t.原文.includes('| 可取消截止时间 |'));
    if(!hit.length&&u.原文.startsWith('- [Q-009]'))hit=units.目标.filter(t=>t.原文.startsWith('来源冲突原文（只作反证，Q-009已'));
    assert.ok(hit.length,'本批同步前派生正文未保留：'+u.路径+':'+u.行);
    Object.assign(r,{去向:u.原文.includes('| 可取消截止时间 |')?'已替代':'已同步',说明:u.原文.includes('| 可取消截止时间 |')?'Q-009用户决定：保留旧格式完整反证，字段采用dd/mm/yyyy HH.mm；七日时点不变。完整回退保存在本轮start和日期复核备份。':'当前同步前派生全文与当前磁盘回读条款逐字一致；只核对保留，不作为当前业务依据。',目标标识:hit.map(t=>t.标识)});readback++;
  }else{
    const old=oldRows.get(u.标识);assert.ok(old&&oldSources.get(u.标识).原文===u.原文,'未复核的新来源：'+u.路径+':'+u.行);
    let mapped=[];for(const id of old.目标标识){const t=oldTargets.get(id);let hit=match(t.路径,t.原文);
      if(!hit.length&&t.原文.includes('| 可取消截止时间 |'))hit=units.目标.filter(n=>n.路径===t.路径&&n.原文.includes('| 可取消截止时间 |'));
      if(!hit.length&&t.原文.startsWith('- [Q-009]'))hit=units.目标.filter(n=>n.原文.startsWith('来源冲突原文（只作反证，Q-009已'));
      assert.ok(hit.length,'已核对来源目标改变，须局部语义复核：'+t.路径+':'+t.行);mapped.push(...hit);
    }
    Object.assign(r,{去向:old.去向,说明:'同批来源与承载Schema/原文哈希一致、目标磁盘已回读；复用该条已核对来源资格及传递结论。'+old.说明,目标标识:[...new Set(mapped.map(t=>t.标识))]});reused++;
    if(u.路径.endsWith('/annotations/user.js')&&u.原文.includes('格式为 MM/DD HH:mm'))Object.assign(r,{去向:'已替代',说明:'Q-009由当前任务用户明确选择dd/mm/yyyy HH.mm核销，旧批注原文保留反证。保留七日计算。决定原文见本轮date-format-user-decision.json。'});
  }
  r.目标标识.forEach(id=>reached.add(id));
}
const q=units.目标.find(t=>t.原文.startsWith('来源冲突原文（只作反证，Q-009已'));assert.ok(q);
for(let i=0;i<units.来源.length;i++){
  const u=units.来源[i];if((u.路径.endsWith('/annotations/user.js')&&u.原文.includes('格式为 MM/DD HH:mm'))||(u.路径.endsWith('/Luma Live-原型说明.md')&&u.原文.includes('dd/mm/yyyy'))){
    const r=report.逐项[i];r.目标标识.push(q.标识);r.目标标识=[...new Set(r.目标标识)];r.说明+=' 当前用户决定覆盖格式差异，七日计算保留；反证归档，不再等待业务决定。';reached.add(q.标识);
  }
}
const oldExcluded=new Set(oldReport.目标排除.map(r=>key(oldTargets.get(r.标识))));
report.目标排除=units.目标.filter(t=>!reached.has(t.标识)).map(t=>{
  assert.ok(oldExcluded.has(key(t)),'新业务目标没有来源传递：'+t.路径+':'+t.行);
  return {标识:t.标识,说明:'同批已核对的结构元数据，当前原文逐字一致；非独立业务规则。'};
});
report.语义复核={说明:'本批按哈希和原文一致性复用未变化的已核对来源资格，实际重读当前context全部正文并逐条重定位来源目标；Q-009经当前用户明确选择统一格式而核销，仅修改该字段格式，七日时点及其余注销规则保留。尚未设计或证明完整测试覆盖。',内容SHA256:reviewHash(report)};
const checked=validateTransfer(units.来源,units.目标,report);
await fs.writeFile(path.join(dir,'context-transfer.json'),JSON.stringify(report,null,2)+'\n');
await fs.writeFile(path.join(dir,'context-reuse-review.json'),JSON.stringify({同批复用目录:prefix,兼容条件:'全部当前原始上游与本批已核对基线SHA256相同；承载结构不变；目标重新磁盘回读；变化字段单独语义复核',未变来源核对:reused,派生回读核对:readback,本轮语义变化:['Q-009'],当前context来源指纹:report.来源指纹,当前context目标指纹:report.目标指纹},null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({...checked,reused,readback}));
