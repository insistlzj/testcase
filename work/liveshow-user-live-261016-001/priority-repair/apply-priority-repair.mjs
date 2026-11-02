import fs from 'node:fs/promises';
import {fingerprint,reviewHash,requirementBranchHash,sealCoverageBranches} from '../../../scripts/requirement-traceability.mjs';
import {recordPriorityDistribution} from '../../../scripts/priority-review.mjs';
import {recordPreparationReview,preparationHash} from '../../../scripts/execution-preparation.mjs';
import {ruleDesignHash,validateRuleDesign,casesFromCatalog,ruleBusinessKey} from '../../../scripts/testcase-design.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../../scripts/validate-testcase-json.mjs';
import {readModuleDirectory} from '../../../scripts/prototype-directory.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../../scripts/generator-preflight.mjs';
const b='work/liveshow-user-live-261016-001',d=b+'/user',old=b+'/priority-repair/before/'+d;
const read=async f=>JSON.parse(await fs.readFile(f,'utf8')),save=async(f,x)=>fs.writeFile(f,JSON.stringify(x,null,2)+'\n');
const changes=(await read(b+'/priority-repair/priority-changes.json')).逐条复核;
const byScene=new Map(changes.map(c=>[c.场景标识,c])),oldCases=await read(old+'/final-testcases.json');
const oldRules=(await read(old+'/business-rule-catalog.json')).规则;
const contracts=await read(old+'/independent-source-contracts.json');
const language=await loadTestcaseLanguageRules(),preflight=await runGeneratorPreflight(process.cwd());
const rules=[],plans=[],caseIds=new Set(changes.map(c=>c.用例编号));
for(const plan of contracts.场景契约){
 const change=byScene.get(plan.场景标识);if(!change)continue;
 Object.assign(plan,{优先级:change.新等级,优先级依据:change.调整原因,优先级评估:change.优先级评估});
 plan.执行准备设计.优先级判断=change.调整原因;
 plan.执行准备设计.契约SHA256=preparationHash(plan);
 recordPreparationReview(plan,`复核${change.验证子项}：保留原来源、条件及单一结果；此次逐项判断${change.优先级评估.失败影响}。范围为${change.优先级评估.影响范围}；${change.优先级评估.恢复方式}。`);
 const rule=oldRules.find(r=>r.稳定规则标识===plan.规则标识[0]);if(!rule)throw Error('缺原规则');
 rule.固定用例编号=change.用例编号;
 Object.assign(rule.用例设计,{优先级:plan.优先级,优先级依据:plan.优先级依据,优先级评估:plan.优先级评估,执行准备设计:plan.执行准备设计});
 rule.设计复核={状态:'通过',说明:`仅用户端直播范围；源场景${plan.场景标识}的预期和操作未改，重新核对优先级：${change.调整原因}`,设计SHA256:ruleDesignHash(rule)};
 const issues=validateRuleDesign(rule,language);if(issues.length)throw Error(change.用例编号+issues.join('；'));
 plans.push(plan);rules.push(rule);
}
const catalog={...(await read(old+'/business-rule-catalog.json')),目标范围:{端名:'用户App',模块名称:'直播'},规则:rules};
const distribution=recordPriorityDistribution(plans,[]);
contracts.场景契约=plans;contracts.优先级分布复核=distribution;contracts.生成前检查=preflight;
const formal='liveshow-proto/MainBasis/统一需求文档.md',formalText=await fs.readFile(formal,'utf8');
const scenes=await read(old+'/test-scenario-library.json');scenes.场景=scenes.场景.filter(s=>byScene.has(s.场景标识)).map(s=>({...s,...plans.find(p=>p.场景标识===s.场景标识)}));
const states=await read(old+'/state-transition-baseline.json'),ruleIds=new Set(rules.map(r=>r.稳定规则标识));states.状态转换=states.状态转换.filter(t=>t.规则标识.some(id=>ruleIds.has(id)));
const stateIds=new Set(states.状态转换.map(t=>t.状态转换标识));
const cov=await read(old+'/requirement-coverage.json'),units=await read(old+'/requirement-units.json'),unitById=new Map(units.map(u=>[u.标识,u]));
const retainedPages=new Set(plans.flatMap(p=>p.页面)),pageByLine=new Map();let page=null;
for(const [i,line]of formalText.split('\n').entries()){if(/^### .+\.html$/u.test(line))page=line.slice(4);else if(/^### /u.test(line))page=null;pageByLine.set(i+1,page);}
const removedScenes=new Set(contracts.场景契约.map(p=>p.场景标识)); // Replaced below from the pre-repair source, never from candidates.
removedScenes.clear();for(const p of (await read(old+'/independent-source-contracts.json')).场景契约)if(!byScene.has(p.场景标识))removedScenes.add(p.场景标识);
for(const row of cov.逐项){
 const unit=unitById.get(row.来源标识),sourcePage=unit.路径===formal?pageByLine.get(unit.行):null;
 const outside=sourcePage&&!retainedPages.has(sourcePage);
 const before=row.分支基线||[],removed=new Set();
 for(const branch of before){const current=row.分支?.find(x=>x.标识===branch.标识),scene=branch.引用场景||current?.场景标识||branch.标识.replace(/^B-/u,'');
  if(removedScenes.has(scene)||outside)removed.add(branch.标识);
 }
 if(!removed.size&&!outside)continue;
 row.分支基线=before.filter(x=>!removed.has(x.标识));row.分支=(row.分支||[]).filter(x=>!removed.has(x.标识));
 row.结果基线=(row.结果基线||[]).map(x=>({...x,分支标识:x.分支标识.filter(id=>!removed.has(id))})).filter(x=>x.分支标识.length);
 if(!row.分支基线.length){row.状态='不适用';row.说明='按用户原始要求纠正越界：本条是其他模块的操作、展示或专属来源，仅关联取证，不生成本轮直播用例。';row.不适用依据={来源片段:unit.原文,原因:row.说明};}
 else {row.状态=row.分支.some(x=>x.状态==='待确认')?'部分覆盖':'已覆盖';row.说明+='；范围纠正：其他模块场景移出，保留本模块独立结果。';}
 delete row.分支基线锁定SHA256;
 row.分支基线复核={说明:row.说明,内容SHA256:requirementBranchHash(unit,row)};
}
for(const row of cov.逐项)if(row.状态==='不适用'&&!row.分支基线?.length){for(const key of ['分支基线','结果基线','分支基线复核','分支基线锁定SHA256'])delete row[key];}
const bindings=new Map();
for(const row of cov.逐项){
 if(row.分支基线?.length&&row.分支基线锁定SHA256!==requirementBranchHash(unitById.get(row.来源标识),row)){
  bindings.set(row.来源标识,row.分支);
  row.分支=row.分支.map(x=>x.状态==='已设计'?{标识:x.标识,状态:'未覆盖',说明:'仅移出范围外源契约，当前范围内来源契约不变；先重新锁定再绑定'}:x);
 }
}
sealCoverageBranches(units,cov);
const candidate={测试用例:casesFromCatalog(catalog,{moduleDirectory:readModuleDirectory(formalText)}),需求待确认:oldCases.需求待确认};
for(const c of candidate.测试用例){const prev=oldCases.测试用例.find(x=>x.用例编号===c.用例编号);for(const key of ['功能模块','功能结构','前置条件','操作步骤','预期结果','测试结果'])if(JSON.stringify(c[key])!==JSON.stringify(prev[key]))throw Error('越界改动'+c.用例编号+key);}

for(const row of cov.逐项)if(bindings.has(row.来源标识))row.分支=bindings.get(row.来源标识);
cov.状态转换处理=cov.状态转换处理.filter(x=>stateIds.has(x.状态转换标识));
cov.语义复核={说明:'纠正此前直播相关业务越界，严格只生成原型导航直播模块；源契约、条件、操作与预期未变，仅逐条重新分级，其他模块来源保留关联取证。范围内业务待确认继续保留，不将优先级修复视为完整生成或运行验证。',内容SHA256:''};cov.语义复核.内容SHA256=reviewHash(cov);
const pendingIds=new Set(cov.逐项.filter(r=>r.状态!=='不适用').flatMap(r=>r.分支||[]).flatMap(x=>x.问题编号?[x.问题编号]:[]));
candidate.需求待确认=candidate.需求待确认.filter(q=>pendingIds.has(q.问题编号));
const checked=validateTestcaseRecords(candidate,language);if(checked.状态!=='通过')throw Error(JSON.stringify(checked));
const dedup=await read(old+'/semantic-dedup-review.json');dedup.复核结果=dedup.复核结果.filter(x=>ruleIds.has(x.稳定规则标识));dedup.候选SHA256=fingerprint(JSON.stringify(candidate,null,2)+'\n');
const matrix=await read(old+'/coverage-matrix.json');matrix.规则处理=matrix.规则处理.map(x=>{const row=cov.逐项.find(r=>r.来源标识===x.原子标识);return{...x,去向:row.状态==='不适用'?'不适用':x.去向,规则标识:x.规则标识.filter(id=>ruleIds.has(id)),说明:row.说明,依据:row.说明};});
for(const [name,value]of Object.entries({'independent-source-contracts':contracts,'business-rule-catalog':catalog,'test-scenario-library':scenes,'state-transition-baseline':states,'requirement-coverage':cov,'current-testcase-candidate':candidate,'final-testcases':candidate,'semantic-dedup-review':dedup,'coverage-matrix':matrix}))await save(d+'/'+name+'.json',value);
await save(d+'/priority-changes.json',await read(b+'/priority-repair/priority-changes.json'));
const manifest=await read(d+'/generation-input-manifest.json');manifest.输入文件=manifest.输入文件.filter(e=>e.路径!==b+'/priority-repair/priority-changes.json');manifest.目标范围={端名:'用户App',模块名称:'直播'};manifest.直播页面范围=[...retainedPages];
const batch=await read(b+'/batch.json');batch.端任务[0].模块名称='直播';batch.端任务[0].工作簿='outputs/Luma Live-case/用户App-直播.xlsx';batch.直播页面范围=[...retainedPages];batch.范围登记更正={原错误登记:batch.范围登记更正,原因:'此前将直播相关业务扩成四个模块并非用户授权，本次按用户原始决定纠正，仅原型目录直播模块；非用户缩小范围，不重置原始计时。',用户决定:batch.用户范围确认};await save(b+'/batch.json',batch);
const toolFiles=['scripts/priority-review.mjs','scripts/priority-review.test.mjs','scripts/execution-preparation.mjs','scripts/validate-preparation-input.mjs','scripts/testcase-design.mjs','scripts/validate-generation-input.mjs','scripts/validate-discovery.mjs','scripts/generator-preflight.mjs','scripts/scope-scenario-design.mjs','scripts/source-contract-design.mjs',b+'/priority-repair/apply-priority-repair.mjs',b+'/priority-repair/review-current-priorities.mjs'];
for(const file of toolFiles)if(!manifest.输入文件.some(e=>e.路径===file))manifest.输入文件.push({路径:file,角色:'执行工具',内容类型:'优先级评估和发布校验工具',允许定义业务规则:false});
for(const file of [d+'/priority-changes.json'])if(!manifest.输入文件.some(e=>e.路径===file))manifest.输入文件.push({路径:file,角色:'本次派生产物',内容类型:'本轮逐条优先级修复对照',允许定义业务规则:false});
const scan=await read(d+'/global-evidence-scan-result.json');for(const e of scan.规则基线)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(d+'/global-evidence-scan-result.json',scan);
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
await assertGeneratorPreflightCurrent(process.cwd(),preflight);await save(d+'/generation-input-manifest.json',manifest);
await save(b+'/priority-repair/repair-check.json',{源设计:plans.length,正式用例:candidate.测试用例.length,优先级分布:distribution,分级变更:changes.filter(x=>x.原等级!==x.新等级).length,范围外移出:oldCases.测试用例.length-candidate.测试用例.length,需求待确认:candidate.需求待确认.map(q=>q.问题编号),字段保持检查:'已逐条核对保留编号、功能、条件、操作、预期和执行状态不变',公共正反例:preflight.测试数});
console.log({源设计:plans.length,用例:candidate.测试用例.length,优先级:distribution.数量,问题:candidate.需求待确认.map(q=>q.问题编号)});
