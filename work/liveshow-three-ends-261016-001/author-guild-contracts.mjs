import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {requirementBranchHash,reviewHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {priorityDistribution,recordPriorityDistribution} from '../../scripts/priority-review.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {pendingDesignHash} from '../../scripts/design-coverage.mjs';
import {currentSpecs,deferredSpecs} from './current-authored-specs.mjs';
const additionalAdminSpecs=[],additionalAdminEntryGaps=[];
const reviewedCompleteByLine=new Map();
import {completionSpecs,completionReviews,completionDeferred,completionLinks,completionMerges} from './guild-coverage-completion.mjs';
for(const [line,review] of completionReviews)reviewedCompleteByLine.set(line,review);

const base='work/liveshow-three-ends-261016-001';
const task=base+'/guild';
const formal='liveshow-proto/MainBasis/统一需求文档.md',end='公会App';
const text=await fs.readFile(formal,'utf8'),lines=text.split('\n'),sha=hash(text);
const read=async name=>JSON.parse(await fs.readFile(`${task}/${name}.json`));
const write=async(name,value)=>fs.writeFile(`${task}/${name}.json`,JSON.stringify(value,null,2)+'\n');
const index=await read('mainbasis-page-index'),units=await read('requirement-units'),coverage=await read('requirement-coverage');
const semantic=await read('semantic-scenario-designs');
const riskTypes={P0:'核心可用性',P1:'重大业务风险',P2:'主要功能',P3:'低风险健壮性',P4:'体验补充'};
const sourceUnit=(page,excerpt)=>{
 const headings=lines.flatMap((line,i)=>line==='## '+page?[i]:[]);
 const matches=headings.flatMap(start=>{
  const stop=lines.findIndex((line,i)=>i>start&&line.startsWith('## '));
  return units.filter(u=>u.路径===formal&&u.行>start+1&&(stop<0||u.行<=stop)&&u.原文.includes(excerpt));
 });
 if(matches.length!==1)throw Error(`当前来源不唯一：${page} / ${excerpt}，命中${matches.length}`);
 return matches[0];
};
const preflight=await runGeneratorPreflight(process.cwd());
const plans=[],groups=new Map();
const specs=[...currentSpecs,...additionalAdminSpecs,...completionSpecs].filter(s=>s.end===end);
for(const spec of specs){
 const from=sourceUnit(spec.sourcePage||spec.page,spec.source).行;
 for(const [a,b] of completionLinks.filter(([a,b,match])=>a===from&&(!match||[spec.title,...spec.pre,...spec.steps].join('；').includes(match)))){
  const target=units.find(u=>u.路径===formal&&u.行===b);if(!target)throw Error('关联来源不存在 '+b);
  let page='';for(let i=b-1;i>=0;i--)if(lines[i].startsWith('## ')){page=lines[i].slice(3);break;}
  const ref=[page,target.原文];spec.extraSources=[...(spec.extraSources||[]),ref];spec.equivalentSources=[...(spec.equivalentSources||[]),ref];
 }
}
for(const spec of specs){
 const page=index.页面[spec.page];if(!page)throw Error('当前入口缺失：'+spec.page);
 const id='BR-'+hash([end,spec.page,spec.key]).slice(0,14).toUpperCase();
 const refs=[[spec.sourcePage||spec.page,spec.source],...(spec.extraSources||[])];
 const evidence=refs.map(([p,excerpt])=>{
  const unit=sourceUnit(p,excerpt);
  return {unit,page:p,record:{路径:formal,SHA256:sha,位置:`第${unit.行}行 / ${p}`,原文:unit.原文,证据类型:'MainBasis当前批注'}};
 });
 const role=spec.role||page.role;
 const observation=spec.observationLocation||(/^(进入|返回|停留)/u.test(spec.expected)?spec.expected:spec.steps.filter(step=>/^(进入|返回)/u.test(step)).at(-1)?.replace(/^(进入|返回)/u,'')||page.name);
 const assessment={风险类型:riskTypes[spec.grade],冒烟:spec.grade==='P0',失败影响:spec.impact,发生条件:spec.when,影响范围:spec.scope,恢复方式:spec.recover};
 if(!spec.review||!spec.necessity||!spec.impact||!spec.when||!spec.scope||!spec.recover)throw Error('源设计复核不完整：'+id);
 const plan={场景标识:id,规则标识:[id],页面:[spec.page],执行角色:role,目标端:end,入口:page.file,
  来源:evidence.map(e=>e.record),场景:spec.title,验证子项:spec.point,用例类型:spec.type||'功能需求',优先级:spec.grade,
  优先级依据:spec.impact+'；'+spec.recover,优先级评估:assessment,
  用例契约:{前置条件:spec.pre,操作步骤:spec.steps,预期结果:[spec.expected],备注:[`场景：${id}`,...(spec.data||[]).map(d=>'测试数据：'+d)]},
  尚缺内容:[],可生成正式用例:true,设计依据:spec.review,观察位置:observation,观察方法:spec.observe||`在${observation}核对：${spec.expected}`};
 if(spec.flow)plan.流程编号=spec.flow;
 if(spec.transition)plan.状态转换标识=spec.transition;
 if(spec.calculation)plan.计算=spec.calculation;
 selectPreparation(plan,spec.pre.map((condition,i)=>({条件:condition,用途:spec.uses?.[i]||'状态隔离',必要性:spec.necessity[i],关联步骤:spec.links?.[i]||[spec.steps.length]})),{删去条件的影响:spec.counterexample,优先级判断:spec.impact});
 recordPreparationReview(plan,spec.review);
 plans.push(plan);
 const equivalent=evidence.slice(1).filter(e=>spec.equivalentSources?.some(([p,excerpt])=>p===e.page&&e.unit.原文.includes(excerpt)));
 for(const e of [evidence[0],...equivalent]){
  const unit=e.unit;
  if(!groups.has(unit.标识))groups.set(unit.标识,{unit,entries:[]});
  const entries=groups.get(unit.标识).entries;
  const complete=reviewedCompleteByLine.has(unit.行)||(e===evidence[0]?!!spec.complete:!!spec.completeEquivalentSources?.some(([p,excerpt])=>p===e.page&&unit.原文.includes(excerpt)));
  const prior=entries.find(x=>x.plan.场景标识===id);
  if(prior)prior.complete||=complete;else entries.push({plan,complete,review:spec.review});
 }
}
for(const {unit,entries} of groups.values()){
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 const previous=structuredClone(row);
 row.分支基线=entries.map(({plan})=>({标识:plan.场景标识+'-B-'+hash(unit.标识).slice(0,10),场景标识:plan.场景标识,来源片段:unit.原文,执行角色:plan.执行角色,目标端:end,入口:plan.入口,用例契约:plan.用例契约,尚缺内容:[]}));
 if(entries.some(e=>!e.complete))row.分支基线.push({标识:'REST-'+hash([end,unit.标识]).slice(0,14),来源片段:unit.原文,执行角色:entries[0].plan.执行角色,目标端:end,入口:entries[0].plan.入口,用例契约:{},尚缺内容:['前置条件','操作步骤','预期结果']});
 row.结果基线=row.分支基线.map(b=>({标识:b.标识+'-R',来源片段:unit.原文,结果说明:b.尚缺内容.length?'该来源其余结果、反向条件或边界仍须继续设计':b.用例契约.预期结果[0],分支标识:[b.标识]}));
 row.分支=row.分支基线.map(b=>({标识:b.标识,来源片段:unit.原文,状态:'未覆盖',说明:b.尚缺内容.length?'源段落其余业务结果继续复核。':'当前来源契约待渲染。'}));
 row.分支基线复核={说明:entries.map(e=>e.review).join('；')+'；'+(reviewedCompleteByLine.get(unit.行)||'未设计内容保留生成缺口。'),内容SHA256:requirementBranchHash(unit,row)};
 if(previous.分支基线锁定SHA256===requirementBranchHash(unit,row)){
  Object.assign(row,previous);continue;
 }
 if(previous.分支?.some(b=>b.状态==='已设计')){
  row.局部重建依据={原因:'当前来源新增公会场景，重建本条来源分支及其下游用例。',旧分支SHA256:previous.分支基线锁定SHA256,
   受影响场景:previous.分支.filter(b=>b.状态==='已设计').map(b=>b.场景标识)};
  delete row.分支基线锁定SHA256;
 }
 row.状态='未覆盖';row.说明='从当前MainBasis独立编写具体契约，等待用例渲染。';delete row.不适用依据;
}
// 删除或纠正来源关联后，只清理已不再绑定该来源的旧派生分支；原始来源继续保留未覆盖。
for(const row of coverage.逐项){
 if(groups.has(row.来源标识)||!row.分支基线?.some(b=>b.场景标识?.startsWith('BR-')))continue;
 row.局部重建依据={原因:'源设计或同义来源关联已纠正，清除本条失效派生绑定，原始来源保留重新核对。',旧分支SHA256:row.分支基线锁定SHA256};
 for(const k of ['分支基线','结果基线','分支基线复核','分支基线锁定SHA256'])delete row[k];
 row.分支=[];row.状态='未覆盖';row.说明='失效来源关联已移除，等待从当前原文重新设计或核定范围。';
}
semantic.本轮源设计合并=completionMerges;
for(const group of completionDeferred)for(const design of group.候选设计.子场景||[]){
 design.来源=design.关联来源行.map(line=>{
  const unit=units.find(u=>u.路径===formal&&u.行===line);
  if(!unit)throw Error('待准备设计来源不存在：'+line);
  return {来源标识:unit.标识,路径:formal,行:line,SHA256:sha,原文:unit.原文};
 });
 if(!design.设计复核说明||!design.条件必要性)throw Error('待准备设计尚未完成逐条复核：'+design.场景标识);
 design.设计复核={状态:'已复核',说明:design.设计复核说明,内容SHA256:pendingDesignHash(design)};
}
semantic.入口待复核=[...deferredSpecs.filter(s=>s.end===end&&!index.页面[s.page]).map(s=>({页面:s.page,来源片段:s.source,场景:s.title,状态:'生成待复核',原因:s.deferredReason,可生成正式用例:false})),...additionalAdminEntryGaps,...completionDeferred];
for(const unit of units){
 if(!unit.原文.startsWith('{"端名"'))continue;
 const meta=JSON.parse(unit.原文);if(meta.端名!==end)continue;
 if(!meta.视图.length||!meta.视图.every(v=>index.页面[v.页面标识]?.file===meta.页面路径))throw Error('页面登记与入口不一致：'+unit.行);
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 if(row.分支.length)throw Error('页面登记已有业务结果：'+unit.行);
 const reason='本行仅登记公会端页面、模块和角色；具体业务结果由对应批注独立验证。';
 Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});
}
// 将剩余原文拆成有明确目标的待准备分支；不生成伪可执行用例。
for(const unit of units){
 const pending=completionDeferred.filter(p=>p.关联来源行.includes(unit.行)).flatMap(p=>
  (p.候选设计.子场景||[p.候选设计]).filter(design=>!design.关联来源行||design.关联来源行.includes(unit.行)).map(design=>({...p,场景标识:design.场景标识||p.场景标识,候选设计:design,
   原因:design.场景标识?'独立检查：'+design.验证子项+'；环境待准备：'+design.准备能力+'；控制时点：'+design.控制时点:p.原因})));
 if(!pending.length)continue;
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 const kept=(row.分支基线||[]).filter(b=>!b.标识.startsWith('REST-')&&!b.标识.startsWith('PREP-'));
 row.分支基线=[...kept,...pending.map(p=>({标识:p.场景标识+'-'+unit.行,来源片段:unit.原文,执行角色:p.候选设计.执行角色,目标端:end,入口:index.页面[p.候选设计.页面||p.页面].file,用例契约:{前置条件:p.候选设计.前置条件,操作步骤:p.候选设计.操作步骤,预期结果:p.候选设计.预期结果},尚缺内容:['执行准备']}))];
 row.结果基线=row.分支基线.map(b=>({标识:b.标识+'-R',来源片段:unit.原文,结果说明:b.用例契约.预期结果[0],分支标识:[b.标识]}));
 row.分支=row.分支基线.map(b=>({标识:b.标识,来源片段:unit.原文,状态:'未覆盖',...(b.标识.startsWith('PREP-')?{生成状态:'生成待准备',功能模块:index.页面[pending.find(p=>b.标识===p.场景标识+'-'+unit.行).页面].module,功能结构:index.页面[pending.find(p=>b.标识===p.场景标识+'-'+unit.行).页面].name}:{}),说明:b.标识.startsWith('PREP-')?pending.find(p=>b.标识===p.场景标识+'-'+unit.行).原因:'当前契约重新绑定，等待渲染。'}));
 row.分支基线复核={说明:'原文业务预期已明确拆分，尚缺经验证的失败注入、回包延迟、并发控制及原操作查询方法；不是业务待确认。',内容SHA256:requirementBranchHash(unit,row)};
 delete row.分支基线锁定SHA256;row.状态='未覆盖';row.说明='正常契约继续渲染；受控场景明确保留生成待准备，不计正式覆盖。';
}
sealCoverageBranches(units,coverage);
coverage.语义复核={说明:'公会端已审阅契约逐条绑定本次MainBasis原文；其他来源及入口缺口保持未覆盖。',内容SHA256:reviewHash(coverage)};
semantic.生成待准备=completionDeferred;
semantic.场景设计=plans.map(p=>({场景标识:p.场景标识,规则标识:p.规则标识,MainBasisSHA256:sha,来源:p.来源,语义设计:{...p.用例契约,设计依据:p.设计依据,观察位置:p.观察位置,观察方法:p.观察方法,计算:p.计算||null,执行准备设计:p.执行准备设计,优先级:p.优先级,优先级评估:p.优先级评估}}));
const dist=priorityDistribution(plans);
const priorityReview=recordPriorityDistribution(plans,dist.复核信号.map(signal=>({信号:signal,结论:'已按本场景具体风险评估；其余未设计来源不计正式用例，也不为凑比例调整等级。'})));
await write('semantic-scenario-designs',semantic);
await write('requirement-coverage',coverage);
await write('independent-source-contracts',{schemaVersion:'1.0',MainBasisSHA256:sha,生成前检查:{公共反例检查:preflight},场景契约:plans,优先级分布复核:priorityReview});
const manifest=await read('generation-input-manifest');
manifest.执行准备源设计=[task+'/independent-source-contracts.json'];
for(const p of [task+'/independent-source-contracts.json',task+'/auto-source-contracts.json',base+'/current-authored-specs.mjs',base+'/guild-coverage-completion.mjs',base+'/author-guild-contracts.mjs',base+'/review-guild-scopes.mjs',base+'/resume-guild-current.mjs',base+'/refresh-guild-discovery.mjs',task+'/current-261030/auto-source-contracts.json']){
 const tool=p.endsWith('.mjs'),item={路径:p,内容类型:tool?'执行工具':p.endsWith('/auto-source-contracts.json')?'独立契约自动草稿':'独立来源契约',角色:tool?'执行工具':'本次派生产物',允许定义业务规则:false,'SHA-256':hash(await fs.readFile(p))};
 const i=manifest.输入文件.findIndex(e=>e.路径===p);if(i<0)manifest.输入文件.push(item);else manifest.输入文件[i]=item;
}
for(const item of manifest.输入文件)item['SHA-256']=hash(await fs.readFile(item.路径));
await write('generation-input-manifest',manifest);
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
console.log(JSON.stringify({端:end,本轮契约:plans.length,当前来源已锁定:groups.size,待准备场景:completionDeferred.length,优先级:dist.数量}));
