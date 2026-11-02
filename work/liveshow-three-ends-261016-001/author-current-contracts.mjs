import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {requirementBranchHash,reviewHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {priorityDistribution,recordPriorityDistribution} from '../../scripts/priority-review.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {loadTestcaseLanguageRules} from '../../scripts/validate-testcase-json.mjs';
import {currentSpecs,deferredSpecs} from './current-authored-specs.mjs';
const base='work/liveshow-three-ends-261016-001',formal='liveshow-proto/MainBasis/统一需求文档.md';
const text=await fs.readFile(formal,'utf8'),sha=hash(text),lines=text.split('\n');
const preflight=await runGeneratorPreflight(process.cwd());
const language=await loadTestcaseLanguageRules(),verbs=Object.values(language.actionVerbs).flat();
for(const spec of currentSpecs)for(const step of spec.steps)if(!verbs.some(verb=>step.startsWith(verb)))throw Error(spec.key+' 未识别动作 '+step);
const write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const riskTypes={P0:'核心可用性',P1:'重大业务风险',P2:'主要功能',P3:'低风险健壮性',P4:'体验补充'};
for(const[slug,end]of [['user','用户App']]){
 const task=base+'/'+slug, index=JSON.parse(await fs.readFile(task+'/mainbasis-page-index.json')),units=JSON.parse(await fs.readFile(task+'/requirement-units.json')),coverage=JSON.parse(await fs.readFile(task+'/requirement-coverage.json'));
 const semantic=JSON.parse(await fs.readFile(task+'/semantic-scenario-designs.json'));
 const currentGaps=semantic.规则缺失复核||[];
 const createClubGap=currentGaps.find(q=>q.编号==='Q-0006');
 if(!createClubGap||createClubGap.确认状态!=='待确认')throw Error('首次粉丝团入口决定已变化，须重新核对相关字段隔离');
 createClubGap.测试建议='已有团的成员、设置及群聊继续验证；首次字段默认值已有依据，但无团账号如何进入初始表单依赖Q-0006，确认前保留具体候选，不生成首次默认值的正式用例。';
 createClubGap.影响='隔离首次创建路径及依赖该入口的首次团名、关注和贡献默认值；已有粉丝团成员、设置和群聊继续生成。';
 semantic.执行准备待补确认={用户决定:'暂未具备，保留为生成待准备',确认日期:'2026-10-26',适用范围:'本次用户端受控服务失败、回调延迟、业务时钟等缺少可执行准备方法的源场景',处理:'保留具体候选与来源分支，不进入正式用例，不作为产品待决策问题；继续其他生成缺口'};
 semantic.入口待复核=deferredSpecs.filter(s=>s.end===end).map(s=>({页面:s.page,源设计标识:'BR-'+hash([end,s.page,s.key]).slice(0,14).toUpperCase(),来源片段:s.source,场景:s.title,前置条件:s.pre,操作步骤:s.steps,预期结果:[s.expected],可生成正式用例:false,状态:s.pendingQuestionId?'需求待确认':s.preparationGap?'生成待准备':'生成待复核',原因:s.deferredReason,...(s.pendingQuestionId?{问题编号:s.pendingQuestionId}:{}),...(s.preparationGap?{准备缺口:s.preparationGap}:{})}));
 await write(task+'/semantic-scenario-designs.json',semantic);
 const plans=[],groups=new Map();
 for(const spec of currentSpecs.filter(s=>s.end===end)){
  const page=index.页面[spec.page];if(!page)throw Error('缺少当前入口 '+spec.page);
  const sourcePage=spec.sourcePage||spec.page;
  const heading=lines.indexOf('## '+sourcePage),next=lines.findIndex((l,i)=>i>heading&&l.startsWith('## '));
  const matches=lines.flatMap((l,i)=>i>heading&&(next<0||i<next)&&l.includes(spec.source)?[i]:[]);
  if(matches.length!==1)throw Error('来源须唯一 '+spec.page+' / '+spec.source+' '+matches.length);
  const line=matches[0],raw=lines[line],unit=units.find(u=>u.路径===formal&&u.行===line+1);
  const role=spec.role||page.role,id='BR-'+hash([end,spec.page,spec.key]).slice(0,14).toUpperCase();
  const observation=spec.observationLocation||(/^(进入|返回|停留)/u.test(spec.expected)?spec.expected:spec.steps.filter(step=>/^(进入|返回)/u.test(step)).at(-1)?.replace(/^(进入|返回)/u,'')||page.name);
  const assessment={风险类型:riskTypes[spec.grade],冒烟:spec.grade==='P0',失败影响:spec.impact,发生条件:spec.when,影响范围:spec.scope,恢复方式:spec.recover};
  if(!spec.review||!spec.necessity||!spec.impact||!spec.when||!spec.scope||!spec.recover)throw Error('缺少独立语义判断 '+id);
  const plan={场景标识:id,规则标识:[id],页面:[spec.page],执行角色:role,目标端:end,入口:page.file,来源:[{路径:formal,SHA256:sha,位置:`第${line+1}行 / ${sourcePage}`,原文:raw,证据类型:'MainBasis当前批注'}],场景:spec.title,验证子项:spec.point,用例类型:spec.type||'功能需求',优先级:spec.grade,优先级依据:spec.impact+'；'+spec.recover,优先级评估:assessment,用例契约:{前置条件:spec.pre,操作步骤:spec.steps,预期结果:[spec.expected],备注:[`场景：${id}`,...(spec.data||[]).map(d=>'测试数据：'+d)]},尚缺内容:[],可生成正式用例:true,设计依据:spec.review,观察位置:observation,观察方法:spec.observe||`在${observation}核对：${spec.expected}`};
  if(spec.flow)plan.流程编号=spec.flow;
  if(spec.transition)plan.状态转换标识=spec.transition;
  if(spec.calculation)plan.计算=spec.calculation;
  const equivalentUnits=[];
  for(const [extraPage,excerpt]of spec.extraSources||[]){
   const starts=lines.flatMap((l,i)=>l==='## '+extraPage?[i]:[]),hits=[];
   for(const start of starts){
    const stop=lines.findIndex((l,i)=>i>start&&l.startsWith('## '));
    hits.push(...lines.flatMap((l,i)=>i>start&&(stop<0||i<stop)&&l.includes(excerpt)?[i]:[]));
   }
   if(hits.length!==1)throw Error('补充来源须唯一 '+extraPage+' '+excerpt);
   const i=hits[0];plan.来源.push({路径:formal,SHA256:sha,位置:`第${i+1}行 / ${extraPage}`,原文:lines[i],证据类型:'MainBasis当前批注'});
   if(spec.equivalentSources?.some(([p,s])=>p===extraPage&&s===excerpt)){
    const sourceUnit=units.find(u=>u.路径===formal&&u.行===i+1);
    if(!sourceUnit)throw Error('同义来源缺少当前全文条目 '+extraPage+' '+excerpt);
    equivalentUnits.push({unit:sourceUnit,complete:!!spec.completeEquivalentSources?.some(([p,s])=>p===extraPage&&s===excerpt)});
   }
  }
  selectPreparation(plan,spec.pre.map((condition,i)=>({条件:condition,用途:spec.uses?.[i]||'状态隔离',必要性:spec.necessity[i],关联步骤:spec.links?.[i]||[spec.steps.length]})),{删去条件的影响:spec.counterexample,优先级判断:spec.impact});
  recordPreparationReview(plan,spec.review);
  plans.push(plan);
  for(const {unit:sourceUnit,complete} of [{unit,complete:spec.complete},...equivalentUnits]){
   if(!groups.has(sourceUnit.标识))groups.set(sourceUnit.标识,{unit:sourceUnit,specs:[],plans:[]});
   const group=groups.get(sourceUnit.标识);
   const existing=group.plans.findIndex(p=>p.场景标识===plan.场景标识);
   if(existing<0){group.specs.push({...spec,complete});group.plans.push(plan);}
   // A primary excerpt and an explicitly reviewed equivalent excerpt may
   // resolve to the very same source row. Keep that row-specific review;
   // evidence-only references never set this flag.
   else if(complete)group.specs[existing].complete=true;
  }
 }
 const deferredByUnit=new Map(),deferredReviewsByUnit=new Map();
 for(const spec of deferredSpecs.filter(s=>s.end===end)){
  const page=index.页面[spec.page],id='BR-'+hash([end,spec.page,spec.key]).slice(0,14).toUpperCase();
  if(!page)throw Error('待补设计缺少当前页面 '+spec.page);
  for(const [sourcePage,excerpt] of [[spec.sourcePage||spec.page,spec.source],...(spec.equivalentSources||[])]){
   const start=lines.indexOf('## '+sourcePage),stop=lines.findIndex((l,i)=>i>start&&l.startsWith('## '));
   const hits=units.filter(u=>u.路径===formal&&u.行>start+1&&(stop<0||u.行<=stop)&&u.原文.includes(excerpt));
   if(start<0||hits.length!==1)throw Error('待补来源须唯一 '+sourcePage+' '+excerpt);
   const unit=hits[0];if(!deferredByUnit.has(unit.标识))deferredByUnit.set(unit.标识,[]);
   const bucket=deferredByUnit.get(unit.标识),branchId='DEFER-'+id+'-'+hash(unit.标识).slice(0,10);
   const complete=sourcePage===(spec.sourcePage||spec.page)&&excerpt===spec.source?!!spec.complete:!!spec.completeEquivalentSources?.some(([p,s])=>p===sourcePage&&s===excerpt);
   if(!deferredReviewsByUnit.has(unit.标识))deferredReviewsByUnit.set(unit.标识,new Map());
   const reviews=deferredReviewsByUnit.get(unit.标识),previousReview=reviews.get(branchId);
   reviews.set(branchId,{complete:complete||!!previousReview?.complete,review:spec.review});
   if(bucket.some(b=>b.标识===branchId))continue;
   const question=spec.pendingQuestionId?currentGaps.find(q=>q.编号===spec.pendingQuestionId&&q.确认状态!=='已确认'):null;
   if(spec.pendingQuestionId&&!question)throw Error('依赖的业务问题未登记或已经确认 '+spec.pendingQuestionId);
   bucket.push({标识:branchId,场景标识:id,来源片段:unit.原文,执行角色:spec.role||page.role,目标端:end,入口:page.file,用例契约:{前置条件:spec.pre,操作步骤:spec.steps,预期结果:[spec.expected]},尚缺内容:[question?'入口':spec.preparationGap?'受控准备方法及环境验收依据':'源设计语义复核'],缺口说明:(question?'需求待确认：':spec.preparationGap?'生成待准备：':'生成待复核：')+spec.deferredReason,...(question?{问题编号:question.编号,缺失复核:{已查范围:question.已查范围,已知依据:question.已知依据,缺少业务决定:question.待决策问题}}:{})});
  }
 }
 const pendingByUnit=new Map();
 for(const question of currentGaps.filter(q=>q.影响端.includes(end)&&q.本轮来源?.length&&q.确认状态!=='已确认'))for(const ref of question.本轮来源){
  const start=lines.indexOf('## '+ref.章节),stop=lines.findIndex((line,i)=>i>start&&line.startsWith('## '));
  const matches=units.filter(u=>u.路径===formal&&u.行>start+1&&(stop<0||u.行<=stop)&&u.原文.includes(ref.片段));
  if(start<0||matches.length!==1||!matches[0].原文.includes(ref.缺失片段))throw Error('待确认必须绑定唯一当前需求 '+question.编号);
  const unit=matches[0];if(!groups.has(unit.标识)){const isolated=deferredByUnit.get(unit.标识);if(((question.编号==='Q-0013'&&isolated?.length===4)||(question.编号==='Q-0026'&&isolated?.length===23))&&isolated.every(b=>b.问题编号===question.编号))continue;throw Error('须先独立拆分该行其他已确认功能 '+question.编号);}
  const proof={已查范围:question.已查范围,已知依据:question.已知依据,缺少业务决定:question.待决策问题};
  if(!pendingByUnit.has(unit.标识))pendingByUnit.set(unit.标识,[]);
  pendingByUnit.get(unit.标识).push({标识:'PEND-'+question.编号+'-'+hash(unit.标识).slice(0,10),来源片段:ref.缺失片段,执行角色:question.执行角色||'用户',目标端:end,入口:'',用例契约:{},尚缺内容:['入口','前置条件','操作步骤','预期结果'],问题编号:question.编号,缺失复核:proof});
 }
 for(const {unit,specs,plans:related} of groups.values()){
  const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
  const previous=structuredClone(row);
  row.分支基线=related.map(p=>({标识:p.场景标识+'-B-'+hash(unit.标识).slice(0,10),场景标识:p.场景标识,来源片段:unit.原文,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[]}));
  // Multi-result paragraphs retain an explicit remainder until independently
  // reviewed in full. Selected cases cannot erase those generation tasks.
  if(!specs.every(s=>s.complete))row.分支基线.push({标识:'REST-'+hash([end,unit.标识]).slice(0,14),来源片段:unit.原文,执行角色:related[0].执行角色,目标端:end,入口:related[0].入口,用例契约:{},尚缺内容:['前置条件','操作步骤','预期结果']});
  row.分支基线.push(...(pendingByUnit.get(unit.标识)||[]),...(deferredByUnit.get(unit.标识)||[]));
  row.结果基线=row.分支基线.map(b=>({标识:b.标识+'-R',来源片段:unit.原文,结果说明:b.缺口说明?(b.用例契约.预期结果[0]+'；'+b.缺口说明):b.尚缺内容.length?'该来源其余结果、反向条件或边界仍须继续设计':b.用例契约.预期结果[0],分支标识:[b.标识]}));
  row.分支=row.分支基线.map(b=>({标识:b.标识,来源片段:b.来源片段,状态:b.问题编号?'待确认':'未覆盖',说明:b.缺口说明?b.缺口说明:b.问题编号?'已完成当前证据缺失复核，所缺业务决定单列'+b.问题编号+'；同条其他功能继续生成。':b.尚缺内容.length?'源段落其余业务结果继续复核，不属于业务决定缺失。':'独立契约已编写，等待锁定后进入渲染。',...(b.问题编号?{问题编号:b.问题编号,缺失复核:b.缺失复核}:{})}));
  row.分支基线复核={说明:specs.map(s=>s.review).join('；')+'；其余未设计内容保留生成缺口，未声明整段已覆盖。',内容SHA256:requirementBranchHash(unit,row)};
  if(previous.分支基线锁定SHA256===requirementBranchHash(unit,row)){
   Object.assign(row,previous);continue;
  }
  if(previous.分支?.some(b=>b.状态==='已设计')){
   row.局部重建依据={原因:'本次源设计修正，返回受影响来源分支重新锁定；已导出的阶段性工作簿需在设计更新后重新核对。',旧分支SHA256:previous.分支基线锁定SHA256,受影响场景:previous.分支.filter(b=>b.状态==='已设计').map(b=>b.场景标识)};
   delete row.分支基线锁定SHA256;
  }
  row.状态='未覆盖';row.说明='从当前来源独立编写具体契约，尚未绑定渲染结果。';delete row.不适用依据;
 }
 // Deferred candidates retain their exact known contract and missing preparation.
 // Rebuild affected sole-source rows; mixed rows were incorporated above.
 const deferredIds=new Set(deferredSpecs.filter(s=>s.end===end).map(s=>'BR-'+hash([end,s.page,s.key]).slice(0,14).toUpperCase()));
 // Remove only the reviewed false equivalence; keep the welfare cases at their real source.
 const removedWelfareAliases=new Set(['wc-op-hidden','resume-welfare-op-task-hidden'].map(k=>'BR-'+hash([end,'welfare-center.html',k]).slice(0,14).toUpperCase()));
 for(const [unitId]of deferredByUnit){
  const u=units.find(u=>u.标识===unitId);
  if(u.原文!=='3. 运营账号不可进入本页、做任务或领取任务奖励。')continue;
  const start=lines.slice(0,u.行).findLast(l=>l.startsWith('## '));
  if(start!=='## all-tasks.html')throw Error('全部任务限制来源变化，须复核');
  const row=coverage.逐项.find(r=>r.来源标识===unitId),stale=row.分支基线.filter(b=>removedWelfareAliases.has(b.场景标识));
  if(stale.length){
   row.旧设计隔离=[...(row.旧设计隔离||[]),...stale.map(b=>({原分支:b,原因:'原分支实际只执行福利页签到或观看任务入口，不能证明全部任务独立页的页面权限；福利正式用例及自身来源完整保留，仅撤销本行错误同义覆盖。'}))];
   const ids=new Set(stale.map(b=>b.标识));row.分支基线=row.分支基线.filter(b=>!ids.has(b.标识));row.分支=row.分支.filter(b=>!ids.has(b.标识));row.结果基线=row.结果基线.filter(b=>!b.分支标识.some(id=>ids.has(id)));delete row.分支基线锁定SHA256;
  }
 }
 for(const [unitId,branches]of deferredByUnit){
  if(groups.has(unitId))continue;
  const unit=units.find(u=>u.标识===unitId),row=coverage.逐项.find(r=>r.来源标识===unitId),previous=structuredClone(row);
  // This current, never-rendered branch used a viewer route which does not exist.
  // Keep their complete contracts as isolation evidence while concrete source candidates replace them.
  const invalidHistoryId=unit.路径===formal&&unit.行===3189?'BR-F2094A90D6FF9D-B':null;
  const invalidHistory=(row.分支基线||[]).find(b=>b.标识===invalidHistoryId);
  if(invalidHistory){
   if(row.分支.find(b=>b.标识===invalidHistoryId)?.状态==='已设计')throw Error('已渲染分支不能作为未渲染设计隔离 '+invalidHistoryId);
   if(!unit.原文.includes('场次结束后榜单作为历史快照保留')||branches.length!==4||branches.some(b=>!b.缺口说明?.includes('未定位普通观众')))throw Error('历史榜替代候选未完整保留四项已知结果');
   row.旧设计隔离=[...(previous.旧设计隔离||[]),{原分支:invalidHistory,原因:'普通观众无主播直播记录及本场历史榜入口；原设计从未渲染，改以同源四项具体入口待补候选保留，不计正式覆盖。'}];
  }
  const reviews=[...deferredReviewsByUnit.get(unitId).values()];
  const fullyReviewed=reviews.length===branches.length&&reviews.every(r=>r.complete);
  const reviewedRemainder='REST-'+hash([end,unitId]).slice(0,14);
  const untouched=(row.分支基线||[]).filter(b=>!b.标识.startsWith('DEFER-')&&!deferredIds.has(b.场景标识||b.标识.replace(/-B(?:-[a-f0-9]{10})?$/u,''))&&b.标识!==invalidHistoryId&&!(invalidHistory&&b.标识==='REST-acebaed50d058d')&&!(fullyReviewed&&b.标识===reviewedRemainder));

  row.分支基线=[...untouched,...branches];
  row.结果基线=row.分支基线.map(b=>({标识:b.标识+'-R',来源片段:unit.原文,结果说明:b.缺口说明?(b.用例契约.预期结果[0]+'；'+b.缺口说明):b.用例契约?.预期结果?.[0]||'该来源其余分支仍须复核',分支标识:[b.标识]}));
  row.分支=row.分支基线.map(b=>({标识:b.标识,来源片段:b.来源片段,状态:b.问题编号?'待确认':'未覆盖',说明:b.缺口说明||'保留当前来源其他分支，等待重新绑定。',...(b.问题编号?{问题编号:b.问题编号,缺失复核:b.缺失复核}:{})}));
  row.分支基线复核={说明:'逐场景保留已知契约及具体待补原因，准备未具备不计正式覆盖；其他来源分支不删除。'+(fullyReviewed?'全部候选均有本来源完整语义复核，仅核销本工具的其余分支待设计标记；'+reviews.map(r=>r.review).join('；'):''),内容SHA256:requirementBranchHash(unit,row)};
  if(previous.分支基线锁定SHA256===requirementBranchHash(unit,row)){Object.assign(row,previous);continue;}
  row.局部重建依据={原因:'来源契约转生成待补，保留具体候选及直接依赖，不将环境缺口转为业务待确认。',旧分支SHA256:previous.分支基线锁定SHA256,受影响场景:branches.map(b=>b.场景标识)};
  delete row.分支基线锁定SHA256;delete row.不适用依据;row.状态='未覆盖';row.说明='具体候选已保留，继续补齐所缺准备或语义设计。';
 }
 // Entry records prove page ownership and role, not another business outcome.
 // Keep their exact source and only classify metadata matching the current index.
 for(const unit of units){
  if(!unit.原文.startsWith('{"端名"'))continue;
  const meta=JSON.parse(unit.原文);if(meta.端名!==end)continue;
  const heading=lines.slice(0,unit.行-1).findLast(line=>line.startsWith('### '));
  if(!heading?.startsWith('### 入口证据：')||Object.keys(meta).sort().join('|')!==['端名','模块','页面名称','页面路径','视图'].sort().join('|'))throw Error('入口登记结构未核对 '+unit.行);
  if(!meta.视图.length||!meta.视图.every(view=>{const p=index.页面[view.页面标识];return p&&p.file===meta.页面路径&&p.module===meta.模块&&p.role===view.角色;}))throw Error('入口登记与当前页面索引不一致 '+unit.行);
  const row=coverage.逐项.find(row=>row.来源标识===unit.标识);
  if(row.分支.length)throw Error('入口登记已有业务分支，须局部人工复核 '+unit.行);
  const reason=`当前${end}页面、模块和角色登记已逐字段核对并传入mainbasis-page-index.json；本行只定位入口，不包含独立业务结果，对应业务批注仍单列核对。`;
  Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});
 }
 // Current scope is user App only. These exact overview rows describe
 // operations performed in the other two ends, not user App entry points.
 const outsideUserOperations=new Set([
  '|公会|由公会长操作公会端，管理公会、主播、直播权限和运营账号。|',
  '|平台|通过管理后台负责审核、运营、风控和财务核算，并在线下与主播完成分成结算。|',
  '- 公会端：中文/英文/印尼/马来','- 管理后台：中文',
  '|管理公会信息|维护公会资料、公告和公会账号。|',
  '|管理公会主播|审批入会和退会申请，并管理名下主播及其状态。|',
  '|管理直播权限|在平台授权范围内开启或关闭主播直播权限。|',
  '|开展公会运营|向名下主播发送运营消息。|',
  '|管理运营账号和虚拟金币|创建、启停本公会运营账号，并在平台额度内发放虚拟金币。|',
  '|管理用户|管理用户资料、账号状态、封禁。|',
  '|管理主播|审核主播认证，管理直播权限及主播封禁。|',
  '|管理公会|创建、启停公会，并管理公会长和登录账号。|',
  '|监控和处置直播|监控、巡查和抽检直播，并执行警告、关播。|',
  '|内容审核与违规处置|处理机审告警、人工复审、举报，进行关播、关播直播权限、封禁操作。|',
  '|配置礼物、商品及分成规则|管理礼物、商品 SKU、道具及其分成规则。|',
  '|配置运营内容|管理展示位、推送、榜单、充值、签到、任务和公会推荐。|',
  '|管理充值订单退款与渠道账务|处理充值订单退款、拒付、渠道对账和资金对账。|',
  '|核算并记录分成结算|由平台财务核算主播收益，并记录线下结算结果。|',
  '|管理运营账号与虚拟金币|启停运营账号，管理公会管理账号权限，限制虚拟金币额度发放。|'
 ]);
 for(const raw of outsideUserOperations){
  const matches=units.filter(u=>u.路径===formal&&u.行<115&&u.原文===raw);
  if(matches.length!==1)throw Error('跨端概要归属须唯一核对 '+raw);
  const row=coverage.逐项.find(r=>r.来源标识===matches[0].标识);
  if(row.分支.length||groups.has(row.来源标识))throw Error('其他端操作已有本端分支，须复核 '+raw);
  const reason='本行定义公会端或管理后台的执行职责、操作或语言，用户App无对应管理操作；本次用户明确只续办用户端，覆盖去向保留为其他端，本轮不生成。对用户身份、权限、资产和消息的关联结果仍在各自用户端业务条款中继续核对，不由此排除。';
  Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:raw,原因:reason}});
 }
 const scopeAndLabels=[
  ['3. 同一任务至少配置一个条件，添加数量不限；条件为不可重复的正整数，每个条件对应大于 0 的整数金币奖励。签到天数必须从第 1 天开始连续配置。','本行位于福利配置来源，限定后台任务条件编辑的数量、去重、正整数与连续签到配置校验。用户App不创建或编辑任务条件，归属后台配置验证；用户端实际显示的条件、进度、奖励及领取仍在自身字段和业务来源分别覆盖。',1000],
  ['| 系统授权弹窗 | 模拟手机系统通知授权，按钮“不允许、允许”。 |','本行明确为原型模拟系统授权，不定义真实设备系统弹窗的固定按钮文案或产品自建弹窗。原生权限申请、允许/拒绝的业务结果仍按明确通知授权条款覆盖，不把原型模拟当真实设备验证。',1000],
  ['3. 热门排序权重、直播分类和运营 Banner 由后台配置。','本行声明这三项配置的管理职责在后台，不是用户App编辑入口；后台配置操作另端验证。App当前热门/分类/Banner的实际展示和筛选仍由各自具体来源与测试数据覆盖，不据此编造热门权重公式。',1000],
  ['\t- 公会只能管理本公会主播及其直播权限；平台权限高于公会权限。','本行规定公会端管理对象隔离和管理后台权限优先级，具体管理开关及越权操作属于公会端或后台；用户App不执行公会管理操作。主播最终直播权限的本端结果继续由各权限组合条款核对。'],
  ['- 由公会创建，由公会运营人员登录使用。','本行规定公会端创建运营账号及其实际操作人员身份，不定义用户App的创建入口；本轮不生成公会端建号。运营账号在用户App登录、观看、虚拟金币送礼及功能限制仍分别覆盖。'],
  ['7. 平台管理员不受普通黑名单准入限制。','本行规定平台管理员的监控准入豁免，执行身份与入口属于管理后台巡查，不属于本轮普通用户或主播的App会话。不得将管理员豁免赋予用户App运营账号、房管或普通主播；用户端普通准入限制仍按自身来源覆盖。',1600],
  ["|举报|生成举报工单|\\-| ","本行定义举报提交后生成后台工单，用户App没有查看或查询新工单记录的入口；工单新增及关联在后台或接口验证。用户端举报入口、提交校验与返回结果仍由各详细条款独立覆盖，不以返回原页面证明后台已建工单。"],
  ["**直播间结束后，已提交但未处理的直播举报工单仍可处理，但不可强制关播；工单及证据保留。**","本行定义已结束场次的未处理工单继续审结、不可强制关播及证据保留，执行和观察均在管理后台或审核数据层；用户App不执行审结或强制关播。用户端结束后无举报入口及历史消息结果仍按自己的来源处理。"],
  ["平台可调整价格、奖励档位和概率；各档概率合计必须为 100%，验证实际返奖率后才能生效。","本行的价格奖档概率配置、概率合计100%及返奖率校验后生效均由后台配置或开奖算法层观察；用户App没有编辑概率或查看RTP校验结果的入口。本轮保留该层归属，不从单次开奖推定分布或配置校验通过；用户端实际扣币返奖另行覆盖。"],
  ["|礼物1|10金币|1|10 金币|96%|","本行是系统概要明确标注的幸运礼物初始配置，含初始售价、开奖次数及长期RTP，初始化配置与算法核验归后台或数据层；用户App无初始化或RTP配置读取入口。不得把可修改初值写成永久固定的用户端奖档；当前端按实际有效配置赠礼、开奖、返奖仍分别覆盖。"],
  ["|礼物2|100金币|10|10 金币|97%|","本行是系统概要明确标注的幸运礼物初始配置，含初始售价、开奖次数及长期RTP，初始化配置与算法核验归后台或数据层；用户App无初始化或RTP配置读取入口。不得把可修改初值写成永久固定的用户端奖档；当前端按实际有效配置赠礼、开奖、返奖仍分别覆盖。"],
  ["|礼物3|1000金币|100|10 金币|98%|","本行是系统概要明确标注的幸运礼物初始配置，含初始售价、开奖次数及长期RTP，初始化配置与算法核验归后台或数据层；用户App无初始化或RTP配置读取入口。不得把可修改初值写成永久固定的用户端奖档；当前端按实际有效配置赠礼、开奖、返奖仍分别覆盖。"],
  ["“长期平均返还比例”是大量赠送后的平均值，不代表每个礼物或每次赠送都能获得对应比例的金币。","本行澄清长期统计返还比例不是单次确定返奖，需算法或统计数据层验证；用户端未定义RTP说明入口，不能创建查看概率或保证每次返奖比例的用例。实际开奖和钱包结果按各自明确用户端规则继续核对。"],
  ["|0|10\\.4%|8\\.4%|6\\.4%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ["|5|32%|34%|36%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ["|10|55%|55%|55%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ["|50|2%|2%|2%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ["|100|0\\.5%|0\\.5%|0\\.5%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ["|1000|0\\.1%|0\\.1%|0\\.1%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ["|合计|100%|100%|100%|","本行是幸运礼物初始概率配置表，须在后台初始化、概率合计和开奖算法统计层验证；用户App未定义该概率表的展示入口，也不能用单次中奖证明概率正确。本轮保留此验证去向，不改初始概率，不生成虚构概率详情页；用户端实际开奖金额与余额仍按对应规则处理。"],
  ['- 除中国区，其他区均上架','本行规定应用发行商店的区域上架范围，观察位置是区域应用商店；归属发行验证，不属于本轮已安装用户App业务模块。不得据此生成中国区账号不可登录或中国IP被拦截的用例。'],
  ['- 公会创建：','本行只是公会创建分组标签，没有独立条件、动作或结果；下属具体创建规则仍按自身来源归属，不以标签不适用宣称其已经覆盖。'],
  ['- 公会状态：','本行只是公会状态分组标签；正常、停用及其用户端影响仍在各状态原文中独立复核。'],
  ['- 公会长账号：','本行只是账号说明分组标签，不是用户App功能或独立业务结果；下属权限和状态原文保留各自覆盖去向。'],
  ['- 公会长账号状态：','本行只是公会长账号状态分组标签，不能单独形成可执行用户端用例；下属具体状态仍各自处理。'],
  ['\t- 平台创建公会 + 开通公会长账号','本行是平台创建公会及开通公会端登录账号的操作，执行及观察位置为管理后台或公会端；不生成用户App管理操作。用户搜索公会、申请入会等结果继续在相应用户端规则处理。'],
  ['\t- 公会长即公会超管，1期仅公会长可登录公会端APP，后期会有公会内部成员。','本行界定公会端登录角色及后续计划，不证明用户App存在公会超管入口；归属公会端角色验证，本轮不生成。'],
  ['| 正常 | 可登录公会APP|','本行只定义公会账号登录公会App的允许状态，执行端为公会端；不是用户App账号正常状态，后者由自己的明确来源继续覆盖。'],
  ['- 平台、公会对主播开播权限的管理规则：','本行是随后权限组合表的引导标签，不含独立结果；各权限组合及用户端开播结果继续按下属条款核对。'],
  ['玩法介绍：','本行仅为幸运礼物玩法分组标签；实际扣币、开奖、返奖与主播收益条款继续各自核对。'],
  ['幸运礼物配置  初始值：','本行仅引导后续初始配置表，不独立定义一个用户操作或结果；初始配置表本身仍保持原覆盖状态。'],
  ['幸运礼物开奖概率  初始值：','本行仅为初始概率表标签，不将标签覆盖等同于概率、奖档或RTP验证。'],
  ['示例：','本行仅引导后续幸运礼物净消耗示例，没有独立业务结果；两种实际返奖计算仍各自保留。'],
  ['- 后台输出数据的汇总/明细报表等，不计算具体的分成金额。','本行限制管理后台报表的分成计算职责，操作和观察均为后台；本轮只生成用户App，不生成管理后台报表用例。主播用户端的实际收益与余额仍分别核对。'],
  ['- 分成比例和应结金额由财务根据报表中心数据确定。财务在线下与主播完成结算，并在系统中上传结果。','本行指定财务在报表中心及线下核算和上传的职责；用户App没有执行核算或上传入口，归属财务及后台流程。用户端收到结果后的余额与历史数据不据此排除。'],
  ['- 分成导入和主播、公会余额修正逐笔叠加并留不可修改的流水，后写入者不得覆盖先前余额。导入按批次和明细识别重复文件；余额修正按操作编号识别重试，同一编号只处理一次，有意再次修正须新建操作。后台操作者在退款请求受理后被撤权，不中止已受理退款；仍有权限的管理员查询原单并完成收尾。','本行的分成导入、结算余额修正、不可改流水、文件/操作编号去重及后台退款操作者撤权收尾，执行与观察均在管理后台或结算数据层。用户App无导入、修正、管理员原单处理或分成余额流水入口；主播累计收益不是分成结算余额。保留覆盖去向为后台/数据层，不生成这些管理操作；用户充值退款的金币、消费和收益影响仍按各自明确用户端条款继续处理。'],
  ['- 公会可以创建本公会运营账号、发放虚拟金币、启用或禁用账号，并查看运营账号数据。','本行列出公会端管理操作，归属公会端；用户App的运营账号登录、送礼及限制是其他独立来源，仍保留其覆盖。'],
  ['- 平台不创建运营账号、不发放虚拟金币，可以启用或禁用运营账号。','本行限定平台管理后台的创建、发币与启停能力；不生成用户App的后台管理操作。运营账号启停对用户会话及送礼影响仍另行验证。'],
  ['- 平台可以锁定或解除公会的运营账号管理权限。','锁定或解除公会管理权限是管理后台操作，用户App无此入口；仅将本条操作职责归属后台，不排除运营账号的用户端既有状态与限制。'],
  ['- 平台可限制单个公会每月累计发放虚拟金币的上限，及各公会内单运营账号每月累计获得虚拟金币的上限。','本行规定管理后台配置公会及运营账号的月累计发放额度；用户App没有额度配置、额度占用或月额度明细入口，归属后台/公会端。用户App显示的可消费虚拟金币余额不是月累计额度；本条管理职责不排除用户端发币到账、送礼与余额结果的独立覆盖。'],
  ['- 平台可以查看运营账号列表、虚拟金币发放明细和消费明细。','这些列表及明细由管理后台观察，不伪装为用户App入口；用户端虚拟资产及消费行为保持其独立覆盖去向。'],
  ['已登录账号当前选择的公会被停用时，立即退出至登录页；当前选择其他正常公会时保持登录。重新登录按账号自身状态及是否仍有可管理公会判断。恢复公会只解除公会级限制，不覆盖停用期间另行修改的账号状态。','结合本段的公会长账号及选择公会上下文，本行定义公会管理端登录会话和多公会选择恢复，用户App没有选择管理公会的登录过程；归属公会端会话验证。主播用户身份和直播影响仍按明确用户端条款核对。'],
  ['被停用公会的旧页面不得新发币；停用前服务端已受理的请求仍按原公会继续处理，超时先查询原结果。公会长账号被单独停用或重置密码时使旧会话失效，变更前已提交的请求继续处理。','本行的旧页面发币与公会长改密会话都是公会端操作和请求，用户App不能执行；归属公会端接口及会话验证。不得将公会长旧会话失效误套为主播用户会话失效。']
 ];
 for(const [raw,reason,maxLine=560]of scopeAndLabels){
  const found=units.filter(u=>u.路径===formal&&u.行<maxLine&&u.原文===raw);
  if(found.length!==1)throw Error('范围或分组标签须唯一核对 '+raw);
  const row=coverage.逐项.find(r=>r.来源标识===found[0].标识);
  if(groups.has(row.来源标识)||row.分支.length)throw Error('范围记录已有业务分支须复核 '+raw);
  Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:raw,原因:reason}});
 }
 // Explicitly reviewed pure demo/visual statements do not define production business assertions.
 const demoOnly=[
  ['| banner 图 | 固定的 UI 图片，无需后台配置。 |','本行仅规定公会浏览页的固定装饰图片，既无后台配置能力也无独立业务动作；本轮默认不生成纯视觉测试。公会查询、申请、资料和关系仍按各自具体来源继续覆盖。'],
  ['### ','本行为空三级标题，仅为章节结构残留，不含任何条件、动作或业务结果；其后重点观众数量、排序和标签仍分别保留自身来源覆盖。'],
  ['5. 同一会话内每次点击注销账号，按金币余额不少于 100、0≤金币余额<100 两种情况持续交替；离开设置页后不重置。','本行定义原型按点击次序循环展示两类注销弹窗的演示机制；真实注销资格由当前金币余额规则决定，不存在点击后余额自动改变的已确认业务。此演示行不生成正式产品固定次数用例，真实余额边界、二次确认、冷静期和取消仍各自保留验证。'],
  ['3. 进房演示固定为：Ayu 显示拉黑或踢出拦截，Intan 显示门票拦截；每次点击 Lala 时，密码房拦截和非粉丝团成员拦截交替显示；其他直播卡片直接进入。','当前行仅列出演示账号和交替模拟，不是按账号名称固定准入的业务规则。实际角色、房型、团籍及限制规则继续在各自独立来源核对。'],
  ['3. 原型以 Toast 代替前往观看或分享的业务动作，仅模拟当前页领取状态；不实际发币、不持久化。','本行声明静态原型能力边界，不定义正式产品奖励不到账或不持久化；正式任务进度、领取及流水规则仍逐项生成。'],
  ['| 顶部图片 | 固定 UI 图片，无需后台配置。 |','本行仅固定顶部装饰图片及不提供后台配置，用户端无独立业务动作或结果；本轮默认不生成纯视觉测试，邀请链接、人数、奖励和记录仍保留独立覆盖。']
 ];
 for(const [raw,reason]of demoOnly){
  const found=units.filter(u=>u.路径===formal&&u.原文===raw);
  if(found.length!==1)throw Error('演示及视觉证据行须唯一 '+raw);
  const row=coverage.逐项.find(r=>r.来源标识===found[0].标识);
  if(groups.has(row.来源标识)||row.分支.length)throw Error('演示行存在独立业务分支，须继续人工复核 '+raw);
  Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:raw,原因:reason}});
 }
 // This notification table belongs to the guild end by its surrounding
 // heading, even though the same source document also contains user messages.
 const guildAnnouncement='|平台系统公告|**系统消息**：平台将于 25/08/2026 02:00 至 04:00 例行维护。|';
 const guildUnits=units.filter(u=>u.路径===formal&&u.原文===guildAnnouncement);
 if(guildUnits.length!==1)throw Error('公会端公告示例须唯一核对');
 for(const unit of guildUnits){
  const before=lines.slice(0,unit.行-1);
  if(before.findLast(l=>l.startsWith('# '))!=='# 公会端'||before.findLast(l=>l.startsWith('## '))!=='## 通知消息'||before.findLast(l=>l.startsWith('## 当前来源：'))!=='## 当前来源：liveshow-proto/context/消息通知规则.md')throw Error('公会端公告的来源与角色上下文已变化');
  const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
  if(groups.has(unit.标识)||row.分支.length)throw Error('公会端公告存在本端设计，须局部复核');
  const reason='本行位于消息通知规则的“公会端 / 通知消息”中，是公会端平台公告示例；本轮只续办用户App，不生成公会端公告用例。同文件的用户端系统通知、互动通知及其他消息仍逐条保留，不按整个文件排除。';
  Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});
 }
 sealCoverageBranches(units,coverage);
 coverage.语义复核={说明:'仅锁定本轮已逐条审阅的源设计；所有其他来源及段落余项仍保留未覆盖，不视作完成。',内容SHA256:reviewHash(coverage)};
 await write(task+'/requirement-coverage.json',coverage);
 semantic.场景设计=plans.map(p=>({场景标识:p.场景标识,规则标识:p.规则标识,MainBasisSHA256:sha,来源:p.来源,语义设计:{...p.用例契约,设计依据:p.设计依据,观察位置:p.观察位置,观察方法:p.观察方法,计算:p.计算||null,执行准备设计:p.执行准备设计,优先级:p.优先级,优先级评估:p.优先级评估}}));
 // Link these confirmed decisions to the already reviewed current source designs.
 const confirmedDesignLinks={
  'Q-0020':[['order-income-detail.html','resume-261028-income-no-order-status']],
  'Q-0024':[
   ...['type','name','base','bonus','amount','channel','time'].map(k=>['order-income-detail.html','resume-261028-refunded-income-snapshot-'+k]),
   ['balance-detail.html','bd-refund-separate'],['balance-detail.html','continue-refund-keeps-ledger-recharge']
  ],
  'Q-0022':['close','prefill','focus','manual','send'].map(k=>['views/live-room-host/profile-host.html','resume-261028-host-mention-'+k])
 };
 for(const [qid,refs]of Object.entries(confirmedDesignLinks)){
  const q=semantic.规则缺失复核.find(q=>q.编号===qid);
  if(!q||q.确认状态!=='已确认')throw Error('已确认决定状态变化，须复核 '+qid);
  q.已补场景标识=refs.map(([page,key])=>{
   if(!currentSpecs.some(s=>s.end===end&&s.page===page&&s.key===key))throw Error('决定追溯缺少当前设计 '+qid+'/'+key);
   const id='BR-'+hash([end,page,key]).slice(0,14).toUpperCase();
   if(!plans.some(p=>p.场景标识===id))throw Error('决定设计未进入本轮独立契约 '+id);
   return id;
  });
 }
 await write(task+'/semantic-scenario-designs.json',semantic);
 const dist=priorityDistribution(plans),report=recordPriorityDistribution(plans,dist.复核信号.map(signal=>({信号:signal,结论:'当前仅包含本次逐条审阅的来源场景，按实际影响评估；未完成场景尚未纳入，不以配比补足等级。'})));
 await write(task+'/independent-source-contracts.json',{schemaVersion:'1.0',MainBasisSHA256:sha,生成前检查:{公共反例检查:preflight},场景契约:plans,优先级分布复核:report});
 const manifest=JSON.parse(await fs.readFile(task+'/generation-input-manifest.json'));
 // Local missing-rule reviews live in the existing semantic design record;
 // the frozen common basis review remains an earlier-stage reference.
 manifest.输入文件=manifest.输入文件.filter(e=>e.路径!==base+'/basis/current-gap-review.json');
 manifest.执行准备源设计=[task+'/independent-source-contracts.json'];
 const additions=[[task+'/independent-source-contracts.json','独立来源契约','本次派生产物'],[task+'/auto-source-contracts.json','自动契约草稿','本次派生产物'],[base+'/current-authored-specs.mjs','执行工具','执行工具'],[base+'/author-current-contracts.mjs','执行工具','执行工具']];
 for(const[p,type,role]of additions){const entry={路径:p,'SHA-256':hash(await fs.readFile(p)),内容类型:type,角色:role,允许定义业务规则:false};const i=manifest.输入文件.findIndex(e=>e.路径===p);if(i<0)manifest.输入文件.push(entry);else manifest.输入文件[i]=entry;}
 for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));
 await write(task+'/generation-input-manifest.json',manifest);
 console.log(JSON.stringify({端:end,独立契约:plans.length,已锁定来源:groups.size,优先级:dist.数量,正式用例:0}));
}
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
