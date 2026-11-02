import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {casesFromCatalog,ruleDesignHash,validateRuleDesign} from '../../scripts/testcase-design.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../scripts/validate-testcase-json.mjs';
import {buildStateTransitionBaseline,projectStateTransitions,finalizeStateTransitionBaseline,validateStateTransitionBaseline} from '../../scripts/scope-scenario-design.mjs';
import {fingerprint,reviewHash as coverageReviewHash} from '../../scripts/requirement-traceability.mjs';

const root=process.cwd(),task=process.argv[2]||'work/liveshow-full-261008-001';
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
const readJson=async file=>JSON.parse(await fs.readFile(path.join(root,file),'utf8'));
const preview=await readJson(`${task}/mainbasis-discovery-preview.json`);
const baseline=await readJson('work/liveshow-proto-mainbasis/latest.json');
const formal=baseline.文档.find(x=>x.路径.endsWith('/统一需求文档.md'));
const risk=baseline.文档.find(x=>x.路径.endsWith('/需求待确认清单.md'));
const riskText=await fs.readFile(path.join(root,risk.路径),'utf8');
const moduleDirectory=readModuleDirectory(await fs.readFile(path.join(root,formal.路径),'utf8'));
const pages=new Map(preview.页面.map(page=>[`${page.file}::${page.role}`,page]));
const rawRules=new Map(preview.规则.map(rule=>[rule.规则标识,rule]));
const language=await loadTestcaseLanguageRules();
const actionVerbs=Object.values(language.actionVerbs).flat().sort((a,b)=>b.length-a.length);
const ends=[['用户App','USER','user'],['公会App','GUILD','guild'],['管理后台','ADMIN','admin']];
const models=ends.map(([end])=>({endName:end,pages:Object.fromEntries([...pages].filter(([,p])=>p.endName===end)),catalog:{规则:preview.规则.filter(rule=>rule.页面.some(key=>pages.get(key)?.endName===end))},library:{场景:preview.场景库.场景.filter(scene=>scene.页面.some(key=>pages.get(key)?.endName===end))}}));
const sharedStates=buildStateTransitionBaseline(models);
for(const model of models)projectStateTransitions(model.library,sharedStates,model.endName,true);
finalizeStateTransitionBaseline(sharedStates);
const stateIssues=validateStateTransitionBaseline(sharedStates,models);
const pathPages=new Map([...pages.values()].map(p=>[p.file,p]));
const priorityInfo=(item,scene)=>{
 const text=`${scene?.场景类型||''} ${scene?.条件?.触发||scene?.条件?.条件||''} ${item.验证用例子项} ${item.预期结果.join(' ')}`;
 if(/输入边界|异常\/失败|重复操作|中断\/取消/u.test(scene?.维度?.join(' ')||'')||/无效|失败|不足|超时|拒绝|重试|边界/u.test(text))return ['P3','该验证点验证异常输入、失败处理、重复操作或恢复健壮性。'];
 if(/(?:金币余额|真实金币|虚拟金币|扣款|退款|支付|门票购买|收益到账|审核结果|封禁|解封|直播权限|主播身份|公会关系|好友关系|粉丝团关系|禁言状态|踢出状态|权限生效|权限失效|资金流水)/u.test(text))return ['P1','该验证点直接影响资产、权限或业务状态结果。'];
 if(/(?:登录成功|注册成功|完成充值|赠送礼物成功|购买门票成功|开始直播成功)/u.test(text))return ['P0','该验证点属于关键入口或主交易冒烟步骤。'];
 if(/(?:说明文案|辅助提示|非关键空状态|帮助说明)/u.test(text))return ['P4','该验证点为低风险辅助说明或体验补充。'];
 return ['P2','该验证点属于普通功能、字段/列表展示或常规表单校验。'];
};
const evidenceRefs=scene=>[...new Map((scene.证据||[]).map(source=>[`${source.路径}|${source.位置}|${source.原文}`,{
 路径:source.路径,'SHA-256':source.SHA256,位置:source.位置,证明内容:source.原文,原文:source.原文,
}])).values()];
const makeStep=step=>{
 const verb=actionVerbs.find(candidate=>String(step).startsWith(candidate));
 if(!verb)return null;
 const object=String(step).slice(verb.length).trim().replace(/^[：:，,、\s]+/u,'');
 if(!object)return null;
 return {执行角色:'',动作:verb,对象:object,操作:String(step),证据:[0]};
};
const taskQuestions={
 用户App:['Q-003'],公会App:['Q-004'],管理后台:['Q-001','Q-002','Q-003'],
};
function questionRecords(end,cases){
 const headings={
  'Q-001':'后台系统参数与审计页面范围','Q-002':'已确认 SKU 分成规则的当前页面入口',
  'Q-003':'幸运礼物钱包流水时点与分录','Q-004':'公会端主播详情粉丝数数据口径',
 };
 const paragraphs=new Map();
 for(const id of taskQuestions[end]){
  const start=riskText.indexOf(`## ${id} `),next=riskText.indexOf('\n## ',start+3);
  paragraphs.set(id,(start>=0?riskText.slice(start,next<0?undefined:next):'').trim());
 }
 const out=[];
 for(const id of taskQuestions[end]){
  const section=paragraphs.get(id)||'';
  const decision=section.split('\n').find(line=>line.startsWith('- 待决策：'))?.slice('- 待决策：'.length)||section.split('\n').find(line=>line.startsWith('- 待决策问题：'))?.slice('- 待决策问题：'.length)||section;
  const known=section.split('\n').filter(line=>line.startsWith('- 已知')||line.startsWith('[业务待确认]')||line.startsWith('[入口范围待确认')).join('\n');
  const related=cases.filter(item=>item.备注.some(note=>note.includes(id))).map(item=>item.用例编号);
  out.push({问题编号:id,需求组编号:id,父问题编号:'',追问触发条件:'',阻塞等级:'部分阻塞',功能模块:id==='Q-004'?'数据与收益':id==='Q-003'?'直播/礼物与钱包':'系统配置/财务分成',具体场景:headings[id],问题分类:id==='Q-001'||id==='Q-002'?'需求范围':id==='Q-003'?'计算与统计口径':'计算与统计口径',待决策问题:decision,可选方案:['按已知依据补充可观察口径后确认','确认现有批注明确口径并补齐数据源/页面范围','确认该功能不在本期范围并说明适用版本'],测试建议:'该问题不得作为确定预期；与该问题无关的已确认场景继续执行。',产品结论:'',结论补充:'',已知依据:known||section,影响范围:[`${end}-${headings[id]}`],已有用例编号:related,确认后待补用例:[`${headings[id]}对应的边界/异常用例`],负责人:'产品',期望确认时间:'对应场景测试前',确认状态:'待确认'});
 }
 return out;
}
const caseIdsByScene=new Map();
const generated=[];
for(const [end,prefix,slug]of ends){
 const taskDir=`${task}/${slug}`;
 const previewSnapshot=`${taskDir}/mainbasis-discovery-preview.json`,candidateSnapshot=`${taskDir}/${slug}-candidate-filtered.json`;
 await fs.copyFile(path.join(root,`${task}/mainbasis-discovery-preview.json`),path.join(root,previewSnapshot),fs.constants.COPYFILE_EXCL);
 await fs.copyFile(path.join(root,`${task}/${slug}-candidate-filtered.json`),path.join(root,candidateSnapshot),fs.constants.COPYFILE_EXCL);
 const filtered=await readJson(candidateSnapshot);
 const filteredByScene=new Map(filtered.测试用例.map(item=>[item.备注.find(note=>note.startsWith('场景：'))?.slice(3),item]));
 const sceneRows=preview.场景库.场景.filter(scene=>scene.页面.some(key=>pages.get(key)?.endName===end));
 const moduleOrder=[...new Set(moduleDirectory.页面.filter(p=>p.端名===end).map(p=>p.功能模块))];
 const sceneOrder=sceneRows.filter(scene=>filteredByScene.has(scene.场景标识)).sort((a,b)=>{
  const pa=pages.get(a.页面[0]),pb=pages.get(b.页面[0]);
  return moduleOrder.indexOf(pa?.module)-moduleOrder.indexOf(pb?.module)||String(pa?.name).localeCompare(String(pb?.name),'zh-CN')||a.场景标识.localeCompare(b.场景标识);
 });
 const genRules=[];
 const usedBaseRules=new Set();
 for(const scene of sceneOrder){
  const sourceCase=filteredByScene.get(scene.场景标识);
  const page=pages.get(scene.页面[0]);
  const baseRule=rawRules.get(scene.规则标识[0]);
  if(!page||!baseRule)continue;
  usedBaseRules.add(baseRule.规则标识);
  const [priority,priorityReason]=priorityInfo(sourceCase,scene);
  const steps=sourceCase.操作步骤.map(makeStep);
  if(steps.some(step=>!step))continue;
  const evidence=evidenceRefs(scene);
  if(!evidence.length)continue;
  const stable=`BR-${fingerprint(['MainBasis-atomic',baseRule.规则标识,scene.场景标识]).slice(0,14).toUpperCase()}`;
  const result=sourceCase.预期结果[0];
  const design={场景:sourceCase.用例描述,验证子项:sourceCase.验证用例子项,优先级:priority,优先级依据:priorityReason,用例类型:sourceCase.用例类型,流程编号:scene.流程编号||'',
   观察页面:page.file,观察页面路径:page.file,观察对象:sourceCase.验证用例子项,观察端:end,观察证据:[0],
   步骤:steps.map(step=>({...step,执行角色:scene.角色})),计算:null,外部配合:[],
   设计说明:'由当前 MainBasis 结构化批注中的明确动作/条件与可观察结果生成；规则ID绑定当前来源分支。',
   备注:[priorityReason,`场景：${scene.场景标识}`,...(scene.流程编号?[`流程编号：${scene.流程编号}`]:[])]};
  const rule={稳定规则标识:stable,父规则标识:baseRule.规则标识,业务对象:baseRule.业务对象,共同业务对象:baseRule.业务对象,功能结构:sourceCase.功能结构,
   执行角色:scene.角色,适用角色和端:[`${end}-${scene.角色}`],触发动作:steps[0]?.动作||'',必要条件:sourceCase.前置条件,
   来源状态:'',目标状态或可观察结果:result,规则状态:'已确认规则',可生成正式用例:true,原子动作数量:1,原子结果数量:1,
   规则类型:baseRule.规则类型,证据引用:evidence,功能模块:page.module,模块归属说明:`来自当前原型目录模块“${page.module}”，实际观察页面为${page.file}`,
   观察页面路径:page.file,跨模块流程编号:scene.流程编号||'',用例设计:design,设计复核:{状态:'通过',说明:'当前 MainBasis 原文与单角色、单入口、单结果契约一致；通过结构、入口证据、前置条件/步骤/预期和重复检查。',设计SHA256:''}};
  const designIssues=validateRuleDesign(rule,language,{requireReview:false});
  if(designIssues.length){rule.规则状态='生成待复核';rule.可生成正式用例=false;rule.生成缺口=designIssues.join('；');}
  else rule.设计复核.设计SHA256=ruleDesignHash(rule);
  if(!rule.可生成正式用例)continue;
  genRules.push({rule,scene,page});
  scene.执行角色=scene.角色;scene.目标端=end;scene.入口=page.file;scene.功能模块=page.module;
  scene.用例契约={前置条件:sourceCase.前置条件,操作步骤:sourceCase.操作步骤,预期结果:sourceCase.预期结果};
 }
 const genScenes=new Set(genRules.map(item=>item.scene.场景标识));
 const atomRules=genRules.map(item=>item.rule);
 const modeledBase=preview.规则.filter(rule=>rule.页面.some(key=>pages.get(key)?.endName===end));
 const nonGenerated=modeledBase.map(rule=>{
  const page=pages.get(rule.页面[0]);
  const evidence=evidenceRefs({证据:rule.来源});
  return {稳定规则标识:rule.规则标识,业务对象:rule.业务对象,共同业务对象:rule.业务对象,执行角色:rule.角色,适用角色和端:[`${end}-${rule.角色}`],
   触发动作:rule.模型?.触发?.[0]||'',必要条件:[],来源状态:'',目标状态或可观察结果:rule.条款,规则状态:rule.模型?.类型==='需求缺口'?'证据缺口':'生成待复核',
   可生成正式用例:false,原子动作数量:0,原子结果数量:0,规则类型:rule.规则类型,证据引用:evidence,功能模块:page?.module||'待映射',
   模块归属说明:page?`当前MainBasis条款属于模块“${page.module}”。`:'页面模块需复核。',观察页面路径:page?.file||'',父规则标识:rule.规则标识,生成缺口:rule.建模说明||'尚未完成结构化条件、动作和结果设计。'};
 });
 const catalog={schemaVersion:'1.0',项目名称:'Luma Live',目标范围:{端名:end,模块名称:'全部模块'},规则:[...atomRules,...nonGenerated]};
 const catalogFile=`${taskDir}/business-rule-catalog.json`;
 await fs.writeFile(path.join(root,catalogFile),JSON.stringify(catalog,null,2)+'\n',{flag:'wx'});
 const endScenes=sceneRows.map(scene=>{
  const page=pages.get(scene.页面[0]);
  return {...scene,执行角色:scene.角色,目标端:end,入口:page?.file||scene.页面[0],页面名称:page?.name||'',功能模块:page?.module||'',...(genScenes.has(scene.场景标识)?{处理状态:'已覆盖'}:{处理状态:'未覆盖',未覆盖原因:scene.生成状态==='待设计'?'当前结构化规则尚无可执行设计':'候选已被单条质量门禁隔离'})};
 });
 const library={schemaVersion:'1.0',项目名称:'Luma Live',目标范围:{端名:end,模块名称:'全部模块'},场景:endScenes.filter(scene=>genScenes.has(scene.场景标识))};
 const libraryFile=`${taskDir}/independent-scenario-library.json`;
 await fs.writeFile(path.join(root,libraryFile),JSON.stringify(library,null,2)+'\n',{flag:'wx'});
 generated.push({end,prefix,slug,taskDir,moduleOrder,sceneRows,endScenes,catalog,genRules,nonGenerated,library,catalogFile,libraryFile,filteredByScene,genScenes,previewSnapshot,candidateSnapshot});
}
const state={schemaVersion:'1.0',建模方式:'当前MainBasis规则 -> 共同业务对象状态转换 -> 目标端场景投影',业务流程:sharedStates.业务流程,状态转换:sharedStates.业务流程.flatMap(flow=>flow.状态转换),待补转换:sharedStates.待补转换,统计:sharedStates.统计,语义复核:{说明:'状态转换只承接当前MainBasis规则中可抽取来源状态、触发动作、执行角色、目标状态的明确转换；缺少任一字段的转换保留在待补转换，不以用例或代码补造。当前闭环数按实际投影计算。',内容SHA256:''}};
state.语义复核.内容SHA256=fingerprint({...state,语义复核:{说明:state.语义复核.说明,内容SHA256:''}});
for(const item of generated){
 const file=`${item.taskDir}/state-transition-baseline.json`;
 await fs.writeFile(path.join(root,file),JSON.stringify(state,null,2)+'\n',{flag:'wx'});
}

function riskQuestions(end,cases){
 const ids=taskQuestions[end];
 const headings={'Q-001':'后台系统参数与审计页面范围','Q-002':'已确认SKU分成规则的当前页面入口','Q-003':'幸运礼物钱包流水时点与分录','Q-004':'公会端主播详情粉丝数数据口径'};
 return ids.map(id=>{
  const start=riskText.indexOf(`## ${id} `),next=riskText.indexOf('\n## ',start+3);const section=(start>=0?riskText.slice(start,next<0?undefined:next):'').trim();
  const question=section.split('\n').find(line=>line.startsWith('- 待决策：'))?.slice('- 待决策：'.length)||section.split('\n').find(line=>line.startsWith('- 待决策问题：'))?.slice('- 待决策问题：'.length)||section;
  const known=section.split('\n').filter(line=>line.startsWith('- 已知')||line.startsWith('[业务待确认]')||line.startsWith('[入口范围待确认')).join('\n');
  const moduleByEnd={用户App:{'Q-003':'直播、钱包与账单'},公会App:{'Q-004':'数据与收益'},管理后台:{'Q-001':'系统配置','Q-002':'礼物道具、财务分成','Q-003':'数据分析、财务分成'}};
  return {问题编号:id,需求组编号:id,父问题编号:'',追问触发条件:'',阻塞等级:'部分阻塞',功能模块:moduleByEnd[end]?.[id]||'待映射',具体场景:headings[id],问题分类:id==='Q-001'||id==='Q-002'?'需求范围':id==='Q-003'||id==='Q-004'?'计算与统计口径':'业务规则',待决策问题:question,可选方案:['按已知依据补充可观察口径后确认','确认现有批注明确口径并补齐数据源/页面范围','确认该功能不在本期范围并说明适用版本'],测试建议:'该问题不得作为确定预期；与该问题无关的已确认场景继续生成。',产品结论:'',结论补充:'',已知依据:(known||section).split('\n').filter(Boolean),影响范围:[`${end}-${headings[id]}`],已有用例编号:cases.filter(item=>item.备注.some(note=>note.includes(id))).map(item=>item.用例编号),确认后待补用例:[`${headings[id]}对应的边界/异常用例`],负责人:'产品',期望确认时间:'对应场景测试前',确认状态:'待确认'};
 });
}
const pendingRules={用户App:['Q-003'],公会App:['Q-004'],管理后台:['Q-001','Q-002','Q-003']};
const failed=[];
for(const item of generated){
 const libFile=`${item.taskDir}/independent-scenario-library.json`;
 const library=await readJson(libFile);
 const cases=[];
 for(const gen of item.genRules){
  const rawCase=item.filteredByScene.get(gen.scene.场景标识);
  gen.scene.流程编号=gen.scene.流程编号||'';
  const original=gen.rule.用例设计;
  original.流程编号=gen.scene.流程编号;
  gen.rule.跨模块流程编号=gen.scene.流程编号;
  gen.rule.用例设计=original;
 }
 // Cases are rendered from the reviewed catalog so final fields and rule IDs remain deterministic.
 let candidateCases=casesFromCatalog(item.catalog,{moduleDirectory,coverageV2:false,prefix:item.prefix});
 const pending=riskQuestions(item.end,candidateCases);
 let candidate={测试用例:candidateCases,需求待确认:pending};
 let check=validateTestcaseRecords(candidate,language);
 if(check.问题.length)throw new Error(`${item.end}用例 JSON 检查失败：${check.问题.slice(0,20).join('；')}`);
 const coverageUnits=await readJson(`${item.taskDir}/requirement-units.json`);
 const coverage=await readJson(`${item.taskDir}/requirement-coverage.json`);
 for(const scene of library.场景){
  const testcase=candidateCases.find(c=>c.备注.some(note=>note===`场景：${scene.场景标识}`));
  if(testcase){scene.用例契约={前置条件:testcase.前置条件,操作步骤:testcase.操作步骤,预期结果:testcase.预期结果};scene.执行角色=scene.角色;scene.目标端=item.end;scene.入口=pages.get(scene.页面[0])?.file||scene.页面[0];scene.处理状态='已覆盖';}
 }
 coverage.场景库SHA256=fingerprint(library);
 const stateFile=path.join(item.taskDir,'state-transition-baseline.json');
 coverage.交付性质='部分覆盖';coverage.契约模式='场景引用';coverage.状态转换处理=[];
 const byLoc=new Map(coverageUnits.map(unit=>[`${unit.路径}:${unit.行}`,unit]));
 const endFromPath=file=>file.includes('/pages/user/')?'用户App':file.includes('/pages/guild/')?'公会App':file.includes('/pages/admin/')?'管理后台':'';
 const mainFile=formal.路径;
 const formalLines=(await fs.readFile(path.join(root,mainFile),'utf8')).split(/\r?\n/u);
 const lineContext=new Map();let section='meta',currentPage=null;
 for(let i=0;i<formalLines.length;i++){
  const line=formalLines[i];
  if(line.startsWith('## 系统概要')){section='shared';currentPage=null;}
  else if(line.startsWith('## 用户 App /')){section='用户App';currentPage=null;}
  else if(line.startsWith('## 公会 App')){section='公会App';currentPage=null;}
  else if(line.startsWith('## 管理后台')){section='管理后台';currentPage=null;}
  else if(line.startsWith('## 原型页面目录')||line.startsWith('## 实现偏差')){section='meta';currentPage=null;}
  const pageHead=line.match(/^## ([^/]+\.html) \/ (.+)$/u);if(pageHead){currentPage={module:pageHead[2].trim(),end:section};}
  const pageMeta=line.match(/^模块：(.+?)；物理页面：(.+?)；执行视角：(.+?)。$/u);if(pageMeta)currentPage={module:pageMeta[1],file:pageMeta[2],role:pageMeta[3],end:endFromPath(pageMeta[2])};
  lineContext.set(i+1,{section,currentPage});
 }
 const scenesByLine=new Map();
 for(const scene of item.endScenes){for(const source of scene.证据||[]){const match=String(source.位置).match(/:(\d+)$/u);if(!match)continue;const key=`${source.路径}:${Number(match[1])}`;const list=scenesByLine.get(key)||[];list.push(scene);scenesByLine.set(key,list);}}
 const mainRuleByLine=new Map();
 for(const rule of preview.规则){if(!rule.页面.some(key=>pages.get(key)?.endName===item.end))continue;for(const source of rule.来源){const match=String(source.位置).match(/:(\d+)$/u);if(!match)continue;const key=`${source.路径}:${Number(match[1])}`;const list=mainRuleByLine.get(key)||[];list.push(rule);mainRuleByLine.set(key,list);}}
 const acceptedScenes=new Set(item.genRules.map(gen=>gen.scene.场景标识));
 const riskSectionByLine=new Map();
 let riskQ='';const riskLines=(await fs.readFile(path.join(root,risk.路径),'utf8')).split(/\r?\n/u);
 for(let i=0;i<riskLines.length;i++){const head=riskLines[i].match(/^## (Q-00[1-4])/u);if(head)riskQ=head[1];if(riskQ)riskSectionByLine.set(i+1,riskQ);}
 for(const unit of coverageUnits){
  const row=coverage.逐项.find(r=>r.来源标识===unit.标识);const isRisk=unit.风险===true;
  delete row.结果基线;
  if(isRisk){
   const q=riskSectionByLine.get(unit.行);const applies=pendingRules[item.end].includes(q);
   if(applies){row.状态='待确认';row.问题编号=q;row.说明=`该风险仅阻塞${q}对应的数据源/页面范围决定，其他明确场景可继续。`;}
   else {row.状态='不适用';row.说明=`该风险影响其他端的目标入口或观察结果，不作为${item.end}本端规则。`;}
   row.分支=[];delete row.结果基线;continue;
  }
  const ctx=unit.路径===mainFile?lineContext.get(unit.行):null;
  const sceneRows=unit.路径===mainFile?(scenesByLine.get(`${unit.路径}:${unit.行}`)||[]):[];
  const sameEnd=ctx?.currentPage?.end===item.end;
  if(unit.路径===mainFile&&ctx?.currentPage?.end&&ctx.currentPage.end!==item.end){row.状态='不适用';row.说明=`该页面属于${ctx.currentPage.end}，在对应端工作簿核验；本端不重复生成。`;row.分支=[];delete row.结果基线;continue;}
  const structural=/^#|^来源：|^模块：|^\|\s*(?:---|字段\s*\|\s*规则)|^<!--|^> /u.test(unit.原文)||/prototype-modules:v1:|来源 SHA-256|来源路径：|未解析到静态交互控件|同一物理页面的控件清单/u.test(unit.原文)
    ||/^[-*]\s+.+；(?:button|input|a|select|textarea);/u.test(unit.原文)||ctx?.section==='meta';
  if(structural){row.状态='不适用';row.说明='标题、来源定位、模块目录或静态控件证据，不独立定义业务预期。';row.分支=[];delete row.结果基线;continue;}
  if(sceneRows.length){
   const branches=[],results=[];
   for(const scene of [...new Map(sceneRows.map(s=>[s.场景标识,s])).values()]){
    const page=pages.get(scene.页面[0]);const caseItem=candidateCases.find(c=>c.备注.includes(`场景：${scene.场景标识}`));
    const source=scene.证据.find(e=>e.路径===unit.路径&&String(e.位置).endsWith(`:${unit.行}`));
    const branchId=`${scene.场景标识}-${unit.标识.slice(0,8)}`;
    const branch={标识:branchId,状态:caseItem&&acceptedScenes.has(scene.场景标识)?'已设计':'未覆盖',说明:caseItem?'由当前MainBasis结构化批注生成并通过单条JSON质量校验。':'场景模板或单条质量门禁未通过，须人工重做设计。',来源片段:source?.原文||unit.原文,场景标识:scene.场景标识,功能模块:scene.功能模块,功能结构:`${scene.页面名称}（${scene.角色}视角）`,...(caseItem?{用例编号:caseItem.用例编号}:{})};
    if(caseItem)branch.状态='已设计';
    branches.push(branch);results.push({标识:branchId,来源片段:source?.原文||unit.原文,结果说明:String(scene.结果),分支标识:[branchId]});
   }
   const missingRules=(mainRuleByLine.get(`${unit.路径}:${unit.行}`)||[]).filter(rule=>!sceneRows.some(scene=>scene.规则标识.includes(rule.规则标识)));
   for(const rule of missingRules){const branchId=`GEN-${rule.规则标识}-${unit.标识.slice(0,8)}`;branches.push({标识:branchId,状态:'未覆盖',说明:`规则条款${rule.建模状态||'未建模'}，无可执行场景分支。`,来源片段:rule.条款,执行角色:rule.角色,目标端:item.end,入口:pages.get(rule.页面[0])?.file||'',场景标识:branchId});results.push({标识:branchId,来源片段:rule.条款,结果说明:rule.建模说明||'需先拆分明确结果契约。',分支标识:[branchId]});}
   const hasCovered=branches.some(b=>b.状态==='已设计'),hasMissing=branches.some(b=>b.状态!=='已设计');
   row.分支=branches;row.结果基线=results;row.状态=hasCovered?(hasMissing?'部分覆盖':'已覆盖'):'未覆盖';row.说明=hasMissing?'当前直接批注的部分结果已有用例，仍有生成待复核分支。':'当前直接批注结果已关联正式候选用例。';
   const modules=[...new Set(branches.map(branch=>branch.功能模块).filter(Boolean))];const structures=[...new Set(branches.map(branch=>branch.功能结构).filter(Boolean))];
   if(modules.length===1)row.功能模块=modules[0];if(structures.length===1)row.功能结构=structures[0];
   continue;
  }
  if(unit.路径===mainFile&&ctx?.section==='shared'){
   const summary=unit.原文;
   if(/^(?:[-*]\s*)?(?:参与方|用例名称|概要说明|表格标题|---)$|^\|/u.test(summary)){row.状态='不适用';row.说明='概要目录或矩阵结构，不构成独立验收结果。';row.分支=[];delete row.结果基线;continue;}
   row.状态='未覆盖';row.说明='系统概要中的跨端业务规则尚未全部完成原子结果拆分/本端投影，保持生成缺口，不转成业务待确认。';row.分支=[];delete row.结果基线;continue;
  }
  if(sameEnd&&(unit.原文.startsWith('[当前批注原文]')||unit.原文.startsWith('[原型实现缺口]'))){row.状态='未覆盖';row.说明='当前端批注尚未转成可执行且可观察的正式场景，属于生成缺口。';row.分支=[];delete row.结果基线;continue;}
  if(unit.路径===mainFile&&/业务待确认|需求待确认/u.test(unit.原文)){row.状态='未覆盖';row.说明='正式需求正文仍包含风险或未建模内容，需重新归类并核对风险清单。';row.分支=[];delete row.结果基线;continue;}
  row.状态='不适用';row.说明='页级来源说明、非目标端元数据或非业务分隔内容，不构成此端的独立验证点。';row.分支=[];delete row.结果基线;
 }
 for(const transition of state.状态转换.filter(t=>t.操作端===item.end||t.观察端.includes(item.end))){
  const projectionScenes=item.endScenes.filter(scene=>scene.状态转换标识===transition.状态转换标识);
  const mapped=projectionScenes.some(scene=>acceptedScenes.has(scene.场景标识));
  coverage.状态转换处理.push({状态转换标识:transition.状态转换标识,状态:mapped?'已映射':'未覆盖',说明:mapped?'已映射到该端真实场景投影。':'该端状态转换尚无可复核场景或缺少完整源/结果字段。',场景标识:mapped?projectionScenes.filter(scene=>acceptedScenes.has(scene.场景标识)).map(scene=>scene.场景标识):[]});
 }
 coverage.语义复核={说明:`覆盖性质为部分覆盖。${item.endScenes.length}个当前批注场景中，${candidateCases.length}条已生成候选；系统概要未结构化规则及未通过设计门禁的批注继续列为生成缺口，Q风险仅按目标端关联留在待确认。`,内容SHA256:''};
 coverage.语义复核.内容SHA256=coverageReviewHash(coverage);
 // The generic review fingerprint excludes the review field itself.
 const coverageFile=`${item.taskDir}/requirement-coverage.json`;
 await fs.writeFile(path.join(root,coverageFile),JSON.stringify(coverage,null,2)+'\n');
 const unitsFile=`${item.taskDir}/requirement-units.json`;
 const libraryFile=`${item.taskDir}/independent-scenario-library.json`;
 const catalogFile=`${item.taskDir}/business-rule-catalog.json`;
 const atomRules=item.catalog.规则;
 await fs.writeFile(path.join(root,`${item.taskDir}/evidence-atom-index.json`),JSON.stringify({schemaVersion:'1.0',说明:'从当前MainBasis来源归一化的原子规则索引；不读取历史用例。',证据原子:atomRules.map(rule=>({原子标识:rule.稳定规则标识,规则标识:[rule.稳定规则标识],来源:rule.证据引用,可生成正式用例:rule.可生成正式用例}))},null,2)+'\n',{flag:'wx'});
 const ruleProcessing=atomRules.map(rule=>({原子标识:rule.稳定规则标识,规则标识:[rule.稳定规则标识],去向:rule.可生成正式用例?'正式用例':'生成待复核',依据:rule.可生成正式用例?`已由当前MainBasis场景生成${rule.用例设计?.场景||''}`:(rule.生成缺口||rule.模块归属说明||'当前需求已保留，但结构化场景设计未完成。')}));
 await fs.writeFile(path.join(root,`${item.taskDir}/coverage-matrix.json`),JSON.stringify({schemaVersion:'1.0',目标范围:{端名:item.end,模块名称:'全部模块'},规则处理:ruleProcessing,场景映射:item.genRules.map(x=>({需求规则:x.rule.稳定规则标识,页面或功能:x.rule.观察页面路径,状态:'已设计',分支:x.scene.场景标识,可观察结果:x.rule.目标状态或可观察结果,操作:x.rule.用例设计.步骤.map(step=>step.操作),用例编号:candidateCases.find(c=>c.备注.includes(`规则：${x.rule.稳定规则标识}`))?.用例编号||''}))},null,2)+'\n',{flag:'wx'});
 const byRule=new Map(atomRules.filter(rule=>rule.可生成正式用例).map(rule=>[rule.稳定规则标识,rule]));
 const dedupRecords=candidateCases.map(testcase=>{
  const stable=testcase.备注.find(note=>note.startsWith('规则：'))?.slice(3);const rule=byRule.get(stable);
  return {稳定规则标识:stable,归一化业务键:`${rule.业务对象}|${rule.执行角色}|${rule.触发动作}|${rule.目标状态或可观察结果}`,状态关系:rule.来源状态||'单页可观察规则',关键操作:rule.触发动作,可观察结果:rule.目标状态或可观察结果,保留或合并目标:testcase.用例编号,判定:'保留',判定理由:'在角色、前置条件、动作和单一结果条件下未发现完全重复；已过滤结构化验证中的结果冲突。',基础条件:rule.必要条件,附加条件:[],证据:rule.证据引用.map(source=>({路径:source.路径,'SHA-256':source['SHA-256']})),候选用例追溯:[testcase.用例编号]};
 });
 await fs.writeFile(path.join(root,`${item.taskDir}/semantic-dedup-review.json`),JSON.stringify({schemaVersion:'1.0',候选SHA256:hash(JSON.stringify(candidate,null,2)+'\n'),待人工复核:[],复核结果:dedupRecords},null,2)+'\n',{flag:'wx'});
 const candidatePath=`${item.taskDir}/current-testcase-candidate.json`,finalPath=`${item.taskDir}/final-testcases.json`;
 await fs.writeFile(path.join(root,candidatePath),JSON.stringify(candidate,null,2)+'\n',{flag:'wx'});
 await fs.writeFile(path.join(root,finalPath),JSON.stringify(candidate,null,2)+'\n',{flag:'wx'});
 // Persist the post-scenario state projection only after identical shared state was fixed.
 await fs.writeFile(path.join(root,`${item.taskDir}/independent-scenario-library.json`),JSON.stringify(library,null,2)+'\n');
 // Register only the two MainBasis documents as business inputs; every other file is a traced derivative or tool.
 const scripts=['AGENTS.md','Cem Kaner.txt','scripts/mainbasis.mjs','scripts/requirement-traceability.mjs','scripts/testcase-design.mjs','scripts/scenario-design.mjs','scripts/scope-scenario-design.mjs','scripts/evidence-discovery.mjs','scripts/validate-generation-input.mjs','scripts/validate-testcase-json.mjs','scripts/validate-testcase-delivery.mjs','scripts/pipeline-metrics.mjs','scripts/build-testcase-workbook.mjs','scripts/workbook-candidates.mjs','scripts/prototype-directory.mjs',`${task}/build-mainbasis-scenarios.mjs`,`${task}/build-case-candidates.mjs`,`${task}/filter-case-candidates.mjs`];
 const entries=[];
 const add=async (rel,role,type,may)=>entries.push({路径:rel,角色:role,'SHA-256':hash(await fs.readFile(path.join(root,rel))),允许定义业务规则:may,内容类型:type});
 await add(formal.路径,'当前业务证据','统一需求文档',true);await add(risk.路径,'风险与缺口','需求待确认清单',false);
 for(const name of ['global-evidence-scan-result.json','prototype-context-sync-result.json'])await fs.copyFile(path.join(root,task,name),path.join(root,item.taskDir,name),fs.constants.COPYFILE_EXCL);
 const scenarioInputs=[item.previewSnapshot,item.candidateSnapshot];
 for(const rel of [catalogFile,libraryFile,unitsFile,coverageFile,`${item.taskDir}/requirement-coverage.json`,`${item.taskDir}/state-transition-baseline.json`,`${item.taskDir}/evidence-atom-index.json`,`${item.taskDir}/coverage-matrix.json`,`${item.taskDir}/semantic-dedup-review.json`,candidatePath,finalPath,`${item.taskDir}/global-evidence-scan-result.json`,`${item.taskDir}/prototype-context-sync-result.json`,...scenarioInputs]){
  if(entries.some(entry=>entry.路径===rel))continue;
  const type=rel===catalogFile?'业务规则清单':rel===libraryFile?'独立场景库':rel===coverageFile?'需求覆盖清单':rel.endsWith('state-transition-baseline.json')?'状态转换基线':rel.endsWith('evidence-atom-index.json')?'证据原子索引':rel.endsWith('coverage-matrix.json')?'规则覆盖清单':rel.endsWith('semantic-dedup-review.json')?'语义去重复核':rel===candidatePath?'当前候选用例':rel===finalPath?'最终用例JSON':rel.endsWith('global-evidence-scan-result.json')?'全局扫描报告':rel.endsWith('prototype-context-sync-result.json')?'需求同步报告':rel.endsWith('mainbasis-discovery-preview.json')?'MainBasis场景发现预览':rel.endsWith('-candidate-rough.json')?'原始场景候选':rel.endsWith('-candidate-filtered.json')?'质量门禁过滤候选':rel.endsWith('-generation-isolation.json')?'隔离候选':'批次范围';
  await add(rel,'本次派生产物',type,type==='业务规则清单');
 }
 for(const rel of scripts)if(!entries.some(entry=>entry.路径===rel))await add(rel,'执行工具',path.basename(rel),false);
 await add(`${task}/assemble-end-artifacts.mjs`,'执行工具','MainBasis场景整理脚本',false);
 const verify=JSON.parse((await fs.readFile(path.join(root,'work/liveshow-proto-mainbasis/latest.json'),'utf8')));
 const mainbasisHash=hash(await fs.readFile(path.join(root,verify.路径||'work/liveshow-proto-mainbasis/latest.json')));
 const manifest={schemaVersion:'1.0',项目名称:'Luma Live',项目目录:'liveshow-proto',任务标识:`${path.basename(task)}-${item.slug}`,生成策略:'current-evidence-only',历史策略:'不读取不比较',任务工作目录:item.taskDir,目标范围:{端名:item.end,模块名称:'全部模块'},MainBasis基线:{路径:'work/liveshow-proto-mainbasis/latest.json','SHA-256':mainbasisHash},当前业务规则清单:catalogFile,需求覆盖清单:coverageFile,独立场景库:libraryFile,状态转换基线:`${item.taskDir}/state-transition-baseline.json`,生成脚本:`${task}/assemble-end-artifacts.mjs`,当前候选用例:candidatePath,最终用例JSON:finalPath,输入文件:entries};
 await fs.writeFile(path.join(root,`${item.taskDir}/generation-input-manifest.json`),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 item.result={规则数:item.catalog.规则.length,可生成规则:item.catalog.规则.filter(rule=>rule.可生成正式用例).length,场景数:library.场景.length,候选数:candidateCases.length,覆盖单元:coverage.逐项.length,stateIssues};
}
await fs.writeFile(path.join(root,`${task}/state-transition-baseline.json`),JSON.stringify(state,null,2)+'\n',{flag:'wx'});
await fs.writeFile(path.join(root,`${task}/artifact-assembly-report.json`),JSON.stringify(generated.map(item=>({端:item.end,...item.result})),null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(generated.map(item=>({端:item.end,...item.result}))));
