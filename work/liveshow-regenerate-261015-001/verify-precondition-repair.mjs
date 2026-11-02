import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {assertPreparation} from '../../scripts/execution-preparation.mjs';
const base='work/liveshow-regenerate-261015-001',repair=base+'/precondition-repair-261016';
const read=async p=>JSON.parse(await fs.readFile(p,'utf8'));
const result={状态:'通过',范围:'本轮2604条既有用例的前置修复；不证明业务已执行或全部需求覆盖',端:[]};
for(const end of ['user','guild','admin']){
 const [old,now,contracts,library,drafts]=await Promise.all([
  read(repair+'/'+end+'/final-testcases.json'),read(base+'/'+end+'/final-testcases.json'),
  read(base+'/'+end+'/independent-source-contracts.json'),read(base+'/'+end+'/test-scenario-library.json'),read(repair+'/'+end+'/draft.json')]);
 assert.equal(now.测试用例.length,old.测试用例.length);assert.deepEqual(now.需求待确认,old.需求待确认);
 const cases=new Map(now.测试用例.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c])),designs=new Map(drafts.map(d=>[d.场景标识,d]));
 assert.equal(library.场景.length,drafts.length);
 for(const sc of library.场景){const d=designs.get(sc.场景标识),c=cases.get(sc.正式规则标识);assert(d&&c);assert.deepEqual(c.操作步骤,d.操作步骤);assert.deepEqual(c.预期结果,d.预期结果);}
 const oldById=new Map(old.测试用例.map(c=>[c.用例编号,c]));let changed=0;
 const before=[],after=[];
 for(const c of now.测试用例){const o=oldById.get(c.用例编号);assert(o);for(const key of ['用例描述','验证用例子项','用例类型','优先级','功能模块','功能结构','操作步骤','预期结果','测试结果'])assert.deepEqual(c[key],o[key],c.用例编号+' '+key);
  if(fingerprint(c.前置条件)!==fingerprint(o.前置条件))changed++;
  assert.equal(c.测试结果,'未测');before.push(o.前置条件.join('').length);after.push(c.前置条件.join('').length);
 }
 const ready=contracts.场景契约.filter(p=>!p.尚缺内容.length);
 for(const p of ready)assertPreparation(p);
 const example=ready.find(p=>p.前置分层复核);assert(example);
 const stale=structuredClone(example);stale.用例契约.预期结果=['变更后的结果'];assert.throws(()=>assertPreparation(stale),/失效/);
 const staleData=structuredClone(example);staleData.用例契约.备注.push('测试数据：未复核的变更');assert.throws(()=>assertPreparation(staleData),/失效/);
 const stats=xs=>{const sorted=[...xs].sort((a,b)=>a-b);return {总字数:xs.reduce((s,n)=>s+n,0),中位数:sorted[Math.floor(sorted.length/2)],最长:Math.max(...xs)};};
 result.端.push({端:end,用例数:now.测试用例.length,修改前置用例数:changed,来源场景数:library.场景.length,步骤与结果差异:0,修复前:stats(before),修复后:stats(after),源设计SHA256:fingerprint(await fs.readFile(base+'/'+end+'/independent-source-contracts.json'))});
}
await fs.writeFile(repair+'/case-preservation-check.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
