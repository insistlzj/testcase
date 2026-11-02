import fs from 'node:fs/promises';
import {executionInputs} from '../../scripts/execution-inputs.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint,reviewHash} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {ruleDesignHash,casesFromCatalog,validateRuleDesign} from '../../scripts/testcase-design.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords,hasBalancedDelimiters} from '../../scripts/validate-testcase-json.mjs';
import {validateGenerationInput} from '../../scripts/validate-generation-input.mjs';
import {loadPreparationInput} from '../../scripts/validate-preparation-input.mjs';

const root=path.resolve(import.meta.dirname,'../..'),family='work/liveshow-regenerate-261015-001',mode=process.argv[2]||'plan',selectedEnds=process.argv[3]?process.argv[3].split(','):['user','guild','admin'];
assert.ok(['plan','render'].includes(mode));
assert.ok(selectedEnds.length&&selectedEnds.every(end=>['user','guild','admin'].includes(end)));
const read=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
const save=async(p,v)=>fs.writeFile(path.join(root,p),JSON.stringify(v,null,2)+'\n');
const version=await verifyMainBasis(root,'liveshow-proto'),formal=version.baseline.文档[0],risk=version.baseline.文档[1];
const text=await fs.readFile(path.join(root,formal.路径),'utf8'),riskText=await fs.readFile(path.join(root,risk.路径),'utf8'),language=await loadTestcaseLanguageRules(),directory=readModuleDirectory(text);
const verbs=Object.values(language.actionVerbs).flat().sort((a,b)=>b.length-a.length);
const questionBlocks=riskText.split(/(?=^## Q-\d+ )/mu).filter(block=>/^## Q-/u.test(block));
function questions(end){return questionBlocks.filter(b=>b.match(/^- 影响端：(.+)$/mu)?.[1].includes(end)).map(block=>{
 const [,id,title]=block.match(/^## (Q-\d+) (.+)$/mu),get=name=>block.match(new RegExp(`^- ${name}：(.+)$`,'mu'))?.[1]||'';
 const options={
 'Q-001':['本期提供系统参数与审计页面，补充实际入口、角色和权限','本期不提供这些页面，明确规则的验证归属和后续范围'],
 'Q-002':['本期保留SKU配置，补充后台可执行入口','本期不提供配置入口，明确已确认规则的承载方式'],
 'Q-003':['钱包一次净额变化，用户可见净额流水；补充具体时点和负净额显示','钱包原子结算，用户可见扣款与返奖两笔分录；补充时点和金额规则'],
 'Q-005':['财务必须使用SKU配置比例核算实际应结金额','SKU配置仅为规则记录，财务实际比例另行确定；补充适用关系'],
 'Q-006':['确认未满18岁不可申请且不可审核通过，并补充生效边界','本期不以18岁作为认证验收门槛，调整实现与需求关系'],
 'Q-007':['门票SKU也必须绑定分成规则，补充计算和入口','本期绑定规则只适用于已确认的礼物SKU'],
 'Q-008':['幸运礼物按送出价值计算分账基数，补充分账口径','采用其他基数，补充公式、返奖影响和历史适用范围'],
 'Q-009':['截止时间采用dd/mm/yyyy HH.mm，与用户端统一日期时间格式一致','截止时间采用MM/DD HH:mm，并明确它是统一日期时间格式的例外']
 };
 return {问题编号:id,需求组编号:id,父问题编号:'',追问触发条件:'',阻塞等级:'部分阻塞',功能模块:({'用户App':{'Q-003':'直播、钱包与账单','Q-005':'钱包与账单','Q-006':'主播中心','Q-007':'直播','Q-008':'直播、钱包与账单','Q-009':'系统入口'},'公会App':{'Q-005':'数据与收益','Q-008':'数据与收益'},'管理后台':{'Q-001':'系统配置','Q-002':'礼物道具、财务分成','Q-003':'礼物道具、订单管理','Q-005':'礼物道具、财务分成','Q-006':'主播管理','Q-007':'财务分成','Q-008':'礼物道具、财务分成'}}[end][id]),具体场景:title,问题分类:/入口|适用性/u.test(title)?'需求范围':/年龄|显示格式/u.test(title)?'业务规则':'计算与统计口径',待决策问题:get('待决策问题'),可选方案:options[id],测试建议:'先执行已有明确需求的用例；本问题确定后仅补齐受影响分支',产品结论:'',结论补充:'',已知依据:[get('已知依据'),`来源：${risk.路径}；${id}`],影响范围:[get('影响端'),get('当前处理')],已有用例编号:[],确认后待补用例:[get('待决策问题')],负责人:'多方确认',期望确认时间:'',确认状态:'待确认'};
});}
for(const slug of selectedEnds){
 const task=`${family}/${slug}`,manifest=await read(`${task}/generation-input-manifest.json`);
 const q=questions(manifest.目标范围.端名);
 if(mode==='render'){
  await validateGenerationInput(path.join(root,task,'generation-input-manifest.json'),root,'pre-generate');
  const catalog=await read(`${task}/business-rule-catalog.json`);assert.equal(catalog.优先级来源,'逐场景明确设计','旧自动优先级设计不得直接渲染；先完成当前逐场景复核并重新计划');const cases=casesFromCatalog(catalog,{moduleDirectory:directory});
  const source={测试用例:cases,需求待确认:q},checked=validateTestcaseRecords(source,language);
  await save(`${task}/candidate-quality-review.json`,checked);
  if(checked.状态!=='通过'){console.log(JSON.stringify({端:slug,...checked}));continue;}
  await save(`${task}/candidate-testcases.json`,source);await save(`${task}/final-testcases.json`,source);
  const coverage=await read(`${task}/requirement-coverage.json`),library=await read(`${task}/test-scenario-library.json`);
  const caseByRule=new Map(cases.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c.用例编号]));
  for(const row of coverage.逐项)for(const branch of row.分支)if(branch.状态==='已设计'){const scene=library.场景.find(s=>s.场景标识===branch.场景标识);branch.用例编号=caseByRule.get(scene.正式规则标识);assert.ok(branch.用例编号);}
  coverage.语义复核={说明:'只将已锁定且经单条校验的契约绑定到实际候选；未完成来源和分支继续保持未覆盖。未声明完整语义覆盖',内容SHA256:reviewHash(coverage)};
  await save(`${task}/requirement-coverage.json`,coverage);
  manifest.当前候选用例=`${task}/candidate-testcases.json`;manifest.最终用例JSON=`${task}/final-testcases.json`;
  for(const name of ['candidate-testcases.json','final-testcases.json'])if(!manifest.输入文件.some(e=>e.路径===`${task}/${name}`))manifest.输入文件.push({路径:`${task}/${name}`,角色:'本次派生产物',内容类型:name==='candidate-testcases.json'?'当前候选用例':'最终用例JSON',允许定义业务规则:false});
  for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));await save(`${task}/generation-input-manifest.json`,manifest);
  console.log(JSON.stringify({端:slug,单条质量通过:cases.length,真实需求待确认:q.length}));continue;
 }
 const [coverage,contracts,extraction,index,stateReview]=await Promise.all(['requirement-coverage.json','independent-source-contracts.json','source-rule-extraction.json','mainbasis-page-index.json','state-transition-baseline.json'].map(n=>read(`${task}/${n}`)));
 const preparation=await loadPreparationInput(root,manifest,path.resolve(root,task));
 // Only current independently authored source contracts are rendered. Existing candidate files are output artifacts, never business inputs.
 const catalog={schemaVersion:'1.0',项目名称:manifest.项目名称,目标范围:manifest.目标范围,规则:[],优先级来源:'逐场景明确设计'},library={schemaVersion:'1.0',场景:[]},canonical=new Map(),planToRule=new Map(),bySource=new Map(extraction.规则.map(r=>[r.规则标识,r]));
 for(const r of extraction.规则){const p=index.页面[r.页面[0]]||{name:r.业务对象||'当前全文条款',module:'待映射',endName:manifest.目标范围.端名};catalog.规则.push({稳定规则标识:r.规则标识,业务对象:p.name.split(' / ')[0],共同业务对象:p.name.split(' / ')[0],执行角色:r.角色,适用角色和端:[`${p.endName}-${r.角色}`],触发动作:'',必要条件:[],来源状态:'',目标状态或可观察结果:'',功能模块:p.module,功能结构:`${p.name}（${r.角色}视角）`,规则状态:'生成待复核',可生成正式用例:false,原子动作数量:0,原子结果数量:0,证据引用:r.来源.map(e=>({路径:e.路径,'SHA-256':e.SHA256,位置:e.位置,原文:e.原文,证明内容:r.条款})),当前条款:r.条款,来源场景:r.页面,尚缺内容:['本条仍有需继续完成的独立分支或数据设计，正式分支见派生原子规则']});}
 for(const parent of catalog.规则)if(bySource.get(parent.稳定规则标识)?.模型?.类型==='当前来源尚未完成语义拆分')Object.assign(parent,{业务对象:'当前全文条款',共同业务对象:'当前全文条款',执行角色:'',适用角色和端:[`${manifest.目标范围.端名}-角色待映射`],功能模块:'待映射',功能结构:'全文条款（角色与入口待映射）',尚缺内容:['逐结果语义拆分','执行角色与入口映射','可准备数据、执行动作和观察结果']});
 const priorityReady=p=>['P0','P1','P2','P3','P4'].includes(p.优先级)&&typeof p.优先级依据==='string'&&p.优先级依据.trim().length>0;
 const preparationPending=new Map();
 for(const p of contracts.场景契约.filter(p=>!p.尚缺内容.length)){
  try{await preparation.check(p);}catch(error){preparationPending.set(p.场景标识,error.message);}
 }
 const priorityPending=new Set(contracts.场景契约.filter(p=>!p.尚缺内容.length&&(!priorityReady(p)||preparationPending.has(p.场景标识))).map(p=>p.场景标识));
 for(const plan of contracts.场景契约.filter(p=>!p.尚缺内容.length&&priorityReady(p)&&!preparationPending.has(p.场景标识))){
   const preparationStatus=await preparation.check(plan);
   const page=index.页面[plan.页面[0]],key=fingerprint([page.file,plan.执行角色,plan.用例契约.前置条件,executionInputs(plan.用例契约),plan.用例契约.操作步骤,plan.用例契约.预期结果]),existing=canonical.get(key);
   const evidence=[...plan.来源,...(plan.入口证据||[])].map(e=>({路径:e.路径,'SHA-256':e.SHA256,位置:e.位置,原文:e.原文,证明内容:e.证明内容||bySource.get(plan.规则标识[0]).条款}));
   let rule=existing;
   if(!rule){
    const steps=plan.用例契约.操作步骤.map(operation=>{const verb=verbs.filter(v=>operation.includes(v)).sort((a,b)=>operation.indexOf(a)-operation.indexOf(b)||b.length-a.length)[0];assert.ok(verb,operation);const object=operation.slice(operation.indexOf(verb)+verb.length).trim();assert.ok(object,operation);return {执行角色:plan.执行角色,动作:verb,对象:object,操作:operation,证据:evidence.map((_,i)=>i)};});
    rule={稳定规则标识:`BR-${fingerprint([plan.场景标识,'atomic-contract']).slice(0,14).toUpperCase()}`,来源规则标识:plan.规则标识,业务对象:page.name.split(' / ')[0],共同业务对象:plan.状态转换?.共同业务对象||page.name.split(' / ')[0],执行角色:plan.执行角色,适用角色和端:[`${plan.目标端}-${plan.执行角色}`],触发动作:steps.at(-1).操作,必要条件:plan.用例契约.前置条件,来源状态:plan.状态转换?.来源状态||'',目标状态或可观察结果:plan.用例契约.预期结果[0],功能模块:page.module,模块归属说明:`按当前MainBasis模块目录以实际观察页面${page.file}归入${page.module}`,功能结构:`${page.name}（${plan.执行角色}视角）`,规则状态:'已确认规则',可生成正式用例:true,原子动作数量:1,原子结果数量:1,证据引用:evidence,
     用例设计:{场景:plan.场景,验证子项:plan.验证子项,观察页面:page.name,观察页面路径:page.file,观察对象:plan.验证子项,观察端:page.endName,设计说明:plan.说明,用例类型:plan.用例类型,优先级:plan.优先级,优先级依据:plan.优先级依据,观察证据:[0],步骤:steps,计算:plan.计算||null,准备引用:plan.准备引用||[],外部配合:plan.外部配合||[],备注:[`场景：${plan.场景标识}`,...(plan.用例契约.备注||[]),...(plan.环境准备||[])]}};
    if(Object.hasOwn(plan,'固定流程编号')){assert.match(plan.固定流程编号,/^(?:FLOW-[A-F0-9]{12})?$/u);rule.跨模块流程编号=plan.固定流程编号;}else if(/公会|主播|申请|收益/u.test(rule.目标状态或可观察结果))rule.跨模块流程编号=`FLOW-${fingerprint(rule.共同业务对象).slice(0,12).toUpperCase()}`;
    if(plan.固定用例编号)rule.固定用例编号=plan.固定用例编号;
    rule.设计复核={状态:'通过',执行准备状态:preparationStatus,结构校验:'通过',语义复核来源:plan.执行准备设计?.语义复核||null,说明:'源设计语义复核记录由作者明确提供；此处仅核对契约与渲染结构，不自动作语义判断',设计SHA256:ruleDesignHash(rule)};
    const issues=validateRuleDesign(rule,language);assert.equal(issues.length,0,`${rule.稳定规则标识} ${issues.join('；')}`);
    catalog.规则.push(rule);canonical.set(key,rule);
   }else{assert.equal(rule.用例设计.优先级,plan.优先级,'同一动作和结果的别名不得具有冲突的优先级');for(const e of evidence)if(!rule.证据引用.some(x=>fingerprint(x)===fingerprint(e)))rule.证据引用.push(e);rule.设计复核.设计SHA256=ruleDesignHash(rule);}
   planToRule.set(plan.场景标识,rule.稳定规则标识);
   if(plan.状态转换标识){
    const transition=stateReview.状态转换.find(t=>t.状态转换标识===plan.状态转换标识);
    assert(transition,'投影引用的当前状态转换必须存在');
    for(const field of ['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态'])assert.equal(plan.状态转换?.[field],transition[field],`跨端投影不得改变${field}`);
    if(plan.投影类型==='触发动作'){
     assert.equal(transition.操作端,plan.目标端,'触发投影必须来自本端实际执行动作');
     assert(plan.投影依据?.触发操作步骤?.length&&plan.投影依据.触发操作步骤.every(s=>plan.用例契约.操作步骤.includes(s)),'触发投影必须列明当前契约中的实际操作步骤');
     assert(plan.投影依据.结果观察端?.length&&plan.投影依据.结果观察端.every(e=>transition.观察端.includes(e)),'其他端结果保留真实观察端去向');
    }else assert(transition.观察端.includes(plan.目标端),'结果观察投影必须登记在该转换观察端');
   }
   library.场景.push({场景标识:plan.场景标识,执行角色:plan.执行角色,目标端:plan.目标端,入口:plan.入口,用例契约:plan.用例契约,规则标识:plan.规则标识,正式规则标识:rule.稳定规则标识,...(plan.投影类型?{投影类型:plan.投影类型,投影依据:plan.投影依据}:{}),...(plan.结果契约标识?{结果契约标识:plan.结果契约标识,分支契约标识:plan.分支契约标识}:{}),...(plan.状态转换?{状态转换标识:plan.状态转换标识||`ST-${fingerprint(plan.状态转换).slice(0,16).toUpperCase()}`}:{})});
 }
 for(const row of coverage.逐项){
  for(const branch of row.分支){const baseline=row.分支基线?.find(b=>b.标识===branch.标识),scene=baseline&&library.场景.find(s=>s.场景标识===baseline.源场景标识);if(!scene&&priorityPending.has(baseline?.源场景标识)){branch.状态='未覆盖';branch.说明=preparationPending.get(baseline?.源场景标识)||'动作与单一结果已设计，尚待本条优先级及依据复核；不是业务规则待确认';delete branch.用例编号;}if(scene)Object.assign(branch,{来源片段:baseline.来源片段,状态:'已设计',说明:'来源契约已先行锁定，本端单一结果设计已完成；未完成分支仍独立保留',执行角色:scene.执行角色,目标端:scene.目标端,入口:scene.入口,用例契约:scene.用例契约,场景标识:scene.场景标识,...(scene.结果契约标识?{结果契约标识:scene.结果契约标识,分支契约标识:scene.分支契约标识}:{})});}
  const complete=row.分支.filter(b=>b.状态==='已设计').length;if(!complete&&row.分支.some(b=>priorityPending.has(row.分支基线?.find(x=>x.标识===b.标识)?.源场景标识))){row.状态='未覆盖';row.说明='本条包含尚待逐场景优先级复核的设计，保留生成缺口，不作为业务待确认';}if(complete){row.状态=complete===row.分支.length?'已覆盖':'部分覆盖';row.说明=complete===row.分支.length?'本条全部独立分支已设计，尚待实际候选与导出检查':'本条已设计分支和未完成分支并存，继续补齐缺口';}
  if(row.状态==='待确认'){const question=q.find(x=>x.问题编号===row.问题编号);assert.ok(question);row.缺失复核={已查范围:[formal.路径,risk.路径],已知依据:question.已知依据[0],缺少业务决定:question.待决策问题};}
 }
 const bound=new Set(coverage.逐项.flatMap(r=>r.分支.filter(b=>b.状态==='已设计').map(b=>b.场景标识)));assert.ok(library.场景.every(s=>bound.has(s.场景标识)),'就绪契约缺少来源分支绑定');
 const priorState=await read(`${task}/state-transition-baseline.json`);
 const states={schemaVersion:'1.0',状态转换:stateReview.状态转换,待补转换:priorState.待补转换,...(priorState.已复核发现?{已复核发现:priorState.已复核发现}:{}),说明:'明确转换绑定当前来源，尚未补齐的状态发现继续保留为生成缺口'};
 coverage.状态转换处理=states.状态转换.filter(t=>t.操作端===manifest.目标范围.端名||t.观察端.includes(manifest.目标范围.端名)).map(t=>{const scenes=library.场景.filter(s=>s.状态转换标识===t.状态转换标识);return {状态转换标识:t.状态转换标识,状态:scenes.length?'已映射':'未覆盖',说明:scenes.length?'当前端已有来源契约场景':'转换属于跨端观察，当前端投影尚未设计，继续处理',场景标识:scenes.map(s=>s.场景标识)};});
 coverage.语义复核={说明:'本轮只将完整的独立契约标记已设计，未完成来源和分支保持原状，不将自动提取数量当作完整覆盖',内容SHA256:reviewHash(coverage)};
 await save(`${task}/business-rule-catalog.json`,catalog);await save(`${task}/test-scenario-library.json`,library);await save(`${task}/state-transition-baseline.json`,states);await save(`${task}/requirement-coverage.json`,coverage);
 const script=`${family}/render-locked-contracts.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮契约渲染工具',允许定义业务规则:false});
 manifest.阶段='部分来源契约完成，继续补齐独立分支及状态投影';
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,就绪场景:library.场景.length,去重后原子设计:canonical.size,优先级待复核:priorityPending.size,仍未覆盖来源:coverage.逐项.filter(r=>r.状态==='未覆盖').length}));
}
