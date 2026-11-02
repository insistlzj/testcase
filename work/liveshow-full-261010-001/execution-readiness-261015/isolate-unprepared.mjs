import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,reviewHash} from '../../../scripts/requirement-traceability.mjs';
import {casesFromCatalog,ruleDesignHash} from '../../../scripts/testcase-design.mjs';
import {readModuleDirectory} from '../../../scripts/prototype-directory.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../../scripts/validate-testcase-json.mjs';
const f='work/liveshow-full-261010-001',dir=f+'/execution-readiness-261015';
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const controlled=await read(dir+'/controlled-dependencies.json'),dictionary=readModuleDirectory(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')),language=await loadTestcaseLanguageRules(),reports=[];
for(const slug of ['user','guild','admin']){
 const t=f+'/'+slug,old=await read(dir+'/before/'+t+'/final-testcases.json'),catalog=await read(t+'/business-rule-catalog.json'),library=await read(t+'/test-scenario-library.json'),contracts=await read(t+'/independent-source-contracts.json'),coverage=await read(t+'/requirement-coverage.json'),semantic=await read(t+'/semantic-scenario-designs.json');
 const blocked=new Set(controlled.filter(x=>x.端===slug).map(x=>x.场景)),blockedRules=new Set(),blockedScenes=new Set();
 const byRule=new Map(old.测试用例.map(c=>[c.备注.find(x=>x.startsWith('规则：')).slice(3),c]));
 const originalLibrary=await read(dir+'/before/'+t+'/test-scenario-library.json');
 for(const r of catalog.规则.filter(r=>r.可生成正式用例||r.固定用例编号)){
  const current=byRule.get(r.稳定规则标识);assert(current);r.固定用例编号=current.用例编号;
  const scene=r.用例设计.备注.find(x=>x.startsWith('场景：')).slice(3);
  if(blocked.has(scene)){
   r.可生成正式用例=false;r.规则状态='生成待复核';r.尚缺内容=['受控准备方法及环境能力尚未证实；补齐请求/回调匹配、触发时点、模拟方式和恢复验收后才恢复正式用例'];blockedRules.add(r.稳定规则标识);
   for(const s of originalLibrary.场景.filter(s=>s.正式规则标识===r.稳定规则标识))blockedScenes.add(s.场景标识);
  }
  r.设计复核.设计SHA256=ruleDesignHash(r);
 }
 for(const p of contracts.场景契约.filter(p=>blockedScenes.has(p.场景标识))){
  p.尚缺内容=['受控准备方法及已具备的测试环境证据'];p.执行准备设计={状态:'生成待准备',原因:'未证实按请求或回调控制能力，不编造接口路径或模拟结果',原用例编号:byRule.get(originalLibrary.场景.find(s=>s.场景标识===p.场景标识).正式规则标识).用例编号};
 }
 library.场景=library.场景.filter(s=>!blockedScenes.has(s.场景标识));
 for(const row of coverage.逐项){
  let touched=false;
  for(const b of row.分支)if(blockedScenes.has(b.场景标识)) {b.状态='未覆盖';b.说明='执行准备缺口：受控服务对象、匹配请求或回调、触发时点、模拟/恢复方式及环境证据待补；不作为业务待确认';delete b.用例编号;touched=true;}
  if(touched){const n=row.分支.filter(b=>b.状态==='已设计').length;row.状态=n?'部分覆盖':'未覆盖';row.说明='受控准备未证实的分支局部隔离；其他已设计和未覆盖事项保持';}
 }
 for(const projection of coverage.状态转换处理||[]){projection.场景标识=(projection.场景标识||[]).filter(id=>!blockedScenes.has(id));if(!projection.场景标识.length&&projection.状态==='已映射'){projection.状态='未覆盖';projection.说明='本端受控环境依赖未证实，恢复执行准备后重建投影';}}
 coverage.语义复核={说明:'源设计执行准备不足的场景局部隔离，不从原交付删除覆盖缺口或改成产品待决策',内容SHA256:reviewHash(coverage)};
 for(const d of semantic.语义设计.filter(d=>blockedScenes.has(d.场景标识)))d.执行准备状态='生成待准备，原设计仅保留追溯，不进入正式用例';
 const cases=casesFromCatalog(catalog,{moduleDirectory:dictionary}),source={...old,测试用例:cases},check=validateTestcaseRecords(source,language);assert.equal(check.状态,'通过',JSON.stringify(check));
 for(const c of cases){const before=byRule.get(c.备注.find(x=>x.startsWith('规则：')).slice(3));assert.equal(c.用例编号,before.用例编号);assert.deepEqual(c.操作步骤,before.操作步骤);assert.deepEqual(c.预期结果,before.预期结果);}
 const dedup=await read(t+'/semantic-dedup-review.json');dedup.候选SHA256=fingerprint(Buffer.from(JSON.stringify(source,null,2)+'\n'));dedup.复核结果=dedup.复核结果.filter(x=>!blockedRules.has(x.稳定规则标识));
 for(const [name,data]of [['business-rule-catalog.json',catalog],['test-scenario-library.json',library],['independent-source-contracts.json',contracts],['requirement-coverage.json',coverage],['semantic-scenario-designs.json',semantic],['candidate-testcases.json',source],['final-testcases.json',source],['candidate-quality-review.json',check],['semantic-dedup-review.json',dedup]])await save(t+'/'+name,data);
 const report={端:slug,正式用例:cases.length,隔离用例:old.测试用例.filter(c=>!cases.some(x=>x.用例编号===c.用例编号)).map(c=>({用例编号:c.用例编号,验证子项:c.验证用例子项,场景:c.备注.find(x=>x.startsWith('场景：')).slice(3)})),隔离源场景:blockedScenes.size};reports.push(report);console.log(JSON.stringify(report));
}
await save(dir+'/isolation.json',reports);
