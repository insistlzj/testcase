import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refinePreconditions} from '../reviewed-preconditions.mjs';
import {prepareLiveRecord,prepareIssueRecord} from '../current-record-preparation.mjs';
import {preparationHash} from '../../../scripts/execution-preparation.mjs';
import {fingerprint, reviewHash, requirementBranchHash, sealCoverageBranches} from '../../../scripts/requirement-traceability.mjs';
import {casesFromCatalog, ruleDesignHash, validateRuleDesign} from '../../../scripts/testcase-design.mjs';
import {loadTestcaseLanguageRules, validateTestcaseRecords} from '../../../scripts/validate-testcase-json.mjs';
import {readModuleDirectory} from '../../../scripts/prototype-directory.mjs';

const family='work/liveshow-full-261010-001', dir=family+'/execution-readiness-261015';
const apply=process.argv[2]==='apply', read=async p=>JSON.parse(await fs.readFile(p)), save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const language=await loadTestcaseLanguageRules(), directory=readModuleDirectory(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8'));
const results=[], pending=[];
for (const end of ['user','guild','admin']) {
  const task=family+'/'+end, names=['independent-source-contracts.json','test-scenario-library.json','business-rule-catalog.json','requirement-coverage.json','requirement-units.json','semantic-scenario-designs.json','final-testcases.json'];
  const [contracts,library,catalog,coverage,units,semantic,source]=await Promise.all(names.map(n=>read(task+'/'+n)));
  const plans=new Map(contracts.场景契约.map(p=>[p.场景标识,p])), oldPlans=new Map(contracts.场景契约.map(p=>[p.场景标识,structuredClone(p)]));
  for (const p of contracts.场景契约) {
    refinePreconditions(p);
    if(prepareLiveRecord(p)||prepareIssueRecord(p))p.前置条件复核={依据:['按实际时间、场次、收益或发放断言显式选择必要数据，移除不参与本条验证的数据'],说明:'由当前来源逐点设计，不按字数删减'};
  }
  // Existing aliases share an identical original execution contract. Refine
  // once from their canonical source design and keep every traceable alias.
  for (const r of catalog.规则.filter(r=>r.可生成正式用例)) {
    const id=r.用例设计.备注.find(n=>n.startsWith('场景：')).slice(3), p=plans.get(id);
    assert(p, id);
    for (const s of library.场景.filter(s=>s.正式规则标识===r.稳定规则标识)) {
      const alias=plans.get(s.场景标识);
      assert.deepEqual(oldPlans.get(alias.场景标识).用例契约,oldPlans.get(id).用例契约);
      alias.用例契约=structuredClone(p.用例契约);
      if(p.执行准备设计){alias.执行准备设计=structuredClone(p.执行准备设计);alias.执行准备设计.契约SHA256=preparationHash(alias);}
      if(p.环境准备)alias.环境准备=[...p.环境准备];else delete alias.环境准备;
      if(p.前置条件复核)alias.前置条件复核=structuredClone(p.前置条件复核);
      s.用例契约=structuredClone(p.用例契约);
    }
    r.必要条件=[...p.用例契约.前置条件];
    r.用例设计.备注=[...r.用例设计.备注.filter(n=>!n.startsWith('环境准备：图片素材位置')),...(p.环境准备||[])];
    r.设计复核.设计SHA256=ruleDesignHash(r);
    const issues=validateRuleDesign(r,language);assert.equal(issues.length,0,r.稳定规则标识+' '+issues.join('；'));
  }
  const changed=contracts.场景契约.filter(p=>fingerprint([p.用例契约,p.环境准备||[]])!==fingerprint([oldPlans.get(p.场景标识).用例契约,oldPlans.get(p.场景标识).环境准备||[]]));
  const changedIds=new Set(changed.map(p=>p.场景标识)), restore=[];
  for(const row of coverage.逐项){
    let touched=false;
    for(const b of row.分支基线||[])if(changedIds.has(b.源场景标识)) { b.用例契约=structuredClone(plans.get(b.源场景标识).用例契约);touched=true; }
    if(!touched)continue;
    restore.push([row,row.状态,structuredClone(row.分支)]);
    row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}
    row.分支基线复核={说明:'按当前来源契约核对前置条件最小充分集；仅移除无关数据、重复事件与准备说明，原角色、入口、动作、单一结果及来源保持。先锁定修改后的独立契约，再恢复原覆盖投影',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};
  }
  sealCoverageBranches(units,coverage);
  for(const [row,status,branches]of restore){row.状态=status;row.分支=branches;for(const b of branches)if(changedIds.has(b.场景标识))b.用例契约=structuredClone(plans.get(b.场景标识).用例契约);}
  coverage.语义复核={说明:'保留原部分交付范围及全部未覆盖事项；本次仅核对已定位前置条件修订的源设计、独立分支、场景和候选的一致性，不宣称新增业务覆盖',内容SHA256:reviewHash(coverage)};
  for(const d of semantic.语义设计){const p=plans.get(d.场景标识);if(!p||!changedIds.has(p.场景标识))continue;Object.assign(d.语义设计,structuredClone(p.用例契约));d.契约SHA256=fingerprint([p.执行角色,p.目标端,p.入口,p.用例契约]);}
  const cases=casesFromCatalog(catalog,{moduleDirectory:directory});assert.equal(cases.length,source.测试用例.length);
  const revisions=[];
  for(let i=0;i<cases.length;i++){
    const before=source.测试用例[i],after=cases[i];
    for(const key of Object.keys(before))if(!['前置条件','备注'].includes(key))assert.deepEqual(after[key],before[key],end+' '+before.用例编号+' '+key);
    if(fingerprint([before.前置条件,before.备注])!==fingerprint([after.前置条件,after.备注])) revisions.push({用例编号:after.用例编号,验证子项:after.验证用例子项,原前置条件:before.前置条件,前置条件:after.前置条件,原因:plans.get(after.备注.find(n=>n.startsWith('场景：')).slice(3)).前置条件复核?.依据||['环境准备说明归位']});
  }
  const updated={...source,测试用例:cases}, quality=validateTestcaseRecords(updated,language);
  const total=cs=>cs.reduce((n,c)=>n+c.前置条件.join('').length,0);
  const report={端:end,用例数:cases.length,修改用例:revisions.length,修改源场景:changed.length,原前置字符数:total(source.测试用例),前置字符数:total(cases),质量检查:quality,修订:revisions};
  results.push(report);console.log(JSON.stringify({...report,修订:undefined,质量检查:quality.状态==='通过'?'通过':quality}));
  assert.equal(quality.状态,'通过',JSON.stringify(quality).slice(0,3000));
  const dedup=await read(task+'/semantic-dedup-review.json');
  dedup.候选SHA256=fingerprint(Buffer.from(JSON.stringify(updated,null,2)+'\n'));
  const caseByRule=new Map(cases.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c]));
  for(const r of dedup.复核结果){const c=caseByRule.get(r.稳定规则标识);if(c){r.基础条件=c.前置条件.slice(0,1);r.附加条件=c.前置条件.slice(1);}}
  for(const [name,data]of [['independent-source-contracts.json',contracts],['test-scenario-library.json',library],['business-rule-catalog.json',catalog],['requirement-coverage.json',coverage],['semantic-scenario-designs.json',semantic],['candidate-testcases.json',updated],['final-testcases.json',updated],['candidate-quality-review.json',quality],['semantic-dedup-review.json',dedup]])pending.push([task+'/'+name,data]);
}
await save(dir+'/revision-plan.json',{状态:apply?'应用中':'设计预检通过，尚未写入用例',三端:results});
if(apply){
  for(const [p,j]of pending)await save(p,j);
  for(const end of ['user','guild','admin']){
    const file=family+'/'+end+'/generation-input-manifest.json',m=await read(file);
    m.执行准备兼容基线=family+'/'+end+'/execution-preparation-baseline.json';
    if(!m.输入文件.some(e=>e.路径===m.执行准备兼容基线))m.输入文件.push({路径:m.执行准备兼容基线,角色:'本次派生产物',内容类型:'本轮源设计迁移兼容指纹，不是语义复核通过',允许定义业务规则:false});
    for(const p of ['scripts/precondition-quality.mjs','scripts/execution-preparation.mjs',family+'/current-record-preparation.mjs',family+'/reviewed-preconditions.mjs',dir+'/revise-designs.mjs'])if(!m.输入文件.some(e=>e.路径===p))m.输入文件.push({路径:p,角色:'执行工具',内容类型:'本轮前置条件最小化及机械检查工具',允许定义业务规则:false});
    for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
    await save(file,m);
  }
  await save(dir+'/revision-plan.json',{状态:'源设计及JSON已修订，工作簿待导出',三端:results});
}
