import {recordPriorityDistribution,priorityDistribution} from '../../scripts/priority-review.mjs';
import fs from 'node:fs/promises';
import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';
import {fingerprint,reviewHash,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview,preparationHash} from '../../scripts/execution-preparation.mjs';
import {loadTestcaseLanguageRules} from '../../scripts/validate-testcase-json.mjs';
import {ruleDesignHash,validateRuleDesign} from '../../scripts/testcase-design.mjs';
const b='work/liveshow-user-live-261016-001',d=b+'/user',read=async f=>JSON.parse(await fs.readFile(f,'utf8')),save=async(f,v)=>fs.writeFile(f,JSON.stringify(v,null,2)+'\n');
const index=await read(d+'/mainbasis-page-index.json'),specs=(await read(d+'/semantic-scenario-specifications.json')).场景,formal='liveshow-proto/MainBasis/统一需求文档.md',text=await fs.readFile(formal,'utf8'),sha=fingerprint(text),lines=text.split('\n'),coverage=await read(d+'/requirement-coverage.json'),units=await read(d+'/requirement-units.json'),manifest=await read(d+'/generation-input-manifest.json');
const preflight=await runGeneratorPreflight(process.cwd());
const byLine=new Map(units.filter(u=>u.路径===formal).map(u=>[u.行,u]));
const sections=new Map();let page=null;for(let i=0;i<lines.length;i++){if(/^### .+\.html$/u.test(lines[i]))page=lines[i].slice(4);else if(/^### /u.test(lines[i]))page=null;if(page){if(!sections.has(page))sections.set(page,[]);sections.get(page).push({line:i+1,text:lines[i]});}}
for(const row of coverage.逐项){
 if(row.分支基线?.some(x=>/^B-(SC-MAN-|REF-)/u.test(x.标识))){
  delete row.分支基线;delete row.结果基线;delete row.分支基线锁定SHA256;delete row.分支基线复核;row.分支=[];row.状态='未覆盖';row.说明='本轮独立源契约有修正，重建受影响的来源分支及下游关联；不使用候选反推规则';
 }
}
const conditionsCases=[],plans=[],rules=[],states=[],errors=[],rows=new Map(coverage.逐项.map(r=>[r.来源标识,r]));
const 名义验证标题=t=>t.startsWith('验证')?t:'验证'+t;
const verbs=Object.values((await loadTestcaseLanguageRules()).actionVerbs).flat().sort((a,b)=>b.length-a.length);
for(const [i,spec]of specs.entries()){
 const origin=index.页面[spec.page],pg={...(index.页面[spec.observePage||spec.page]),role:spec.role||origin.role},hit=spec.sourceLine?lines.map((text,i)=>({text,line:i+1})).find(l=>l.text.includes(spec.sourceLine)):sections.get(spec.page)?.find(l=>l.text.includes(spec.anchor));if(!hit){errors.push({title:spec.title,page:spec.page,anchor:spec.anchor,error:'来源锚点未命中'});continue;}
 if(spec.conditions.some(x=>/^执行账号为有效运营账号|^执行账号为运营账号/u.test(x[0])))pg.role='运营账号';
 const id='SC-MAN-'+fingerprint([spec.page,spec.title,spec.anchor]).slice(0,12).toUpperCase(),rid='BR-MAN-'+id.slice(7);
 const source={路径:formal,SHA256:sha,位置:`第${hit.line}行 / ${spec.page}`,原文:hit.text,页面:spec.page,证据类型:'MainBasis当前批注'};
 const actions=[...spec.steps];
 if(!spec.inPlace&&pg.role==='观众'&&spec.page.startsWith('views/live-room/')&&!/^(进入|打开旧场次)/u.test(actions[0]))actions.unshift('进入目标直播间');
 const plan={场景标识:id,规则标识:[rid],来源:[source],页面:[spec.page],执行角色:pg.role,目标端:'用户App',入口:pg.file,入口证据:[source],场景:spec.title,验证子项:spec.point,用例类型:/不能|不包含|不显示|拒绝|无匹配|错误|不足|上限|超/u.test(spec.result)?'逻辑校验':'功能需求',优先级:spec.priority,优先级依据:spec.why,优先级评估:spec.priorityAssessment,计算:spec.calculation||null,外部配合:[],准备引用:[],用例契约:{前置条件:spec.conditions.map(x=>x[0]),操作步骤:actions,预期结果:[spec.result],备注:spec.data},尚缺内容:[]};
 const selections=spec.conditions.map(([条件,用途,必要性])=>({条件,用途,必要性,关联步骤:[1]}));
 selectPreparation(plan,selections,{删去条件的影响:spec.conditions.map(x=>x[2]).join('；'),优先级判断:`${spec.priority}：${spec.why}`});
 try{recordPreparationReview(plan,`本条验证“${spec.point}”：${spec.conditions.map(x=>x[2]).join('；')}。输入样本和配合说明独立放在备注；观察断言为“${spec.result}”。`);}catch(error){errors.push({title:spec.title,error:error.message});continue;}
 const evidence={路径:formal,'SHA-256':sha,位置:source.位置,原文:hit.text,证明内容:`当前直播页面的${spec.point}约束`};
 const rule={稳定规则标识:rid,业务对象:spec.point,功能模块:pg.module,功能结构:`${pg.name}（${pg.role}视角）`,执行角色:pg.role,适用角色和端:[`用户App-${pg.role}`],触发动作:actions.at(-1),必要条件:plan.用例契约.前置条件,来源状态:spec.conditions.map(x=>x[0]).join('；'),目标状态或可观察结果:spec.result,规则状态:'已确认规则',可生成正式用例:true,原子动作数量:1,原子结果数量:1,证据引用:[evidence],模块归属说明:`当前MainBasis目录将${pg.file}归属${pg.module}，仅本轮直播流程相关页面`,用例设计:{场景:名义验证标题(spec.title),验证子项:spec.point,用例类型:plan.用例类型,优先级:spec.priority,优先级依据:spec.why,优先级评估:spec.priorityAssessment,观察页面:pg.file,观察页面路径:pg.file,观察对象:spec.point,观察端:'用户App',设计说明:`通过${pg.name}实际入口观察${spec.point}；不将关联后台动作伪装为本端操作`,观察证据:[0],步骤:actions.map(action=>{const verb=verbs.find(v=>action.startsWith(v));if(!verb)throw Error('动作不在词表：'+action);return {执行角色:pg.role,动作:verb,对象:action.slice(verb.length).trim()||verb,操作:action,证据:[0]};}),计算:spec.calculation||null,外部配合:[],准备引用:[],备注:[...spec.data,`场景：${id}`],执行准备设计:plan.执行准备设计}};
 // The source plan contains its scenario trace too, so preparation compares the same authored notes.
 plan.用例契约.备注=rule.用例设计.备注;
 plan.执行准备设计.契约SHA256=preparationHash(plan);
 recordPreparationReview(plan,`本条${spec.point}只采用已列初始资格及分支状态；${spec.conditions.map(x=>x[2]).join('；')}。具体样本在备注，预期直接核对“${spec.result}”。`);
 rule.用例设计.执行准备设计=plan.执行准备设计;
 rule.设计复核={状态:'通过',说明:`从本轮独立场景${id}逐项核对单一观察点及实际入口：${spec.anchor}`,设计SHA256:ruleDesignHash(rule)};
 const designIssues=validateRuleDesign(rule,await loadTestcaseLanguageRules());if(designIssues.length){errors.push({title:spec.title,error:designIssues.join('；')});continue;}
 plans.push(plan);rules.push(rule);
 const unit=byLine.get(hit.line),row=rows.get(unit.标识),branch={标识:'B-'+id,来源片段:hit.text,执行角色:pg.role,目标端:'用户App',入口:pg.file,用例契约:plan.用例契约,尚缺内容:[]};
 if(!row.分支基线){row.分支基线=[];row.结果基线=[];row.分支=[];}
 row.分支基线.push(branch);row.分支.push({标识:branch.标识,状态:'未覆盖',说明:'独立场景已书写，先锁定来源分支再渲染候选'});row.结果基线.push({标识:'R-'+id,来源片段:hit.text,结果说明:spec.result,分支标识:[branch.标识]});row.状态='未覆盖';row.说明='当前需求已建立本轮独立直播场景分支，尚未渲染候选；本条其他来源分支仍需继续核对';row.分支基线复核={说明:`独立场景按当前来源${spec.page}的“${spec.anchor}”设计，先于候选输出锁定动作、输入及结果契约`,内容SHA256:requirementBranchHash(unit,row)};
}
await save(d+'/semantic-design-isolation.json',{问题:errors});if(errors.length){console.log(JSON.stringify({尚未进入候选:errors},null,2));}
coverage.语义复核.内容SHA256=reviewHash(coverage);sealCoverageBranches(units,coverage);coverage.语义复核.内容SHA256=reviewHash(coverage);
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
await save(d+'/requirement-coverage.json',coverage);await save(d+'/independent-source-contracts.json',{schemaVersion:'1.0',来源:'本轮MainBasis及手工逐场景设计，不读取旧用例或自动批准草稿',生成前检查:preflight,场景契约:plans,优先级分布复核:recordPriorityDistribution(plans,[])});await save(d+'/business-rule-catalog.json',{schemaVersion:'1.0',项目名称:'Luma Live',目标范围:manifest.目标范围,规则:rules});
for(const entry of manifest.输入文件)entry['SHA-256']=fingerprint(await fs.readFile(entry.路径));
for(const [name,type]of [['semantic-scenario-specifications.json','本轮逐场景设计规格'],['independent-source-contracts.json','独立来源契约'],['auto-source-contracts.json','自动契约草稿，禁止定义业务规则']]){const file=d+'/'+name;if(!manifest.输入文件.some(x=>x.路径===file))manifest.输入文件.push({路径:file,'SHA-256':fingerprint(await fs.readFile(file)),角色:'本次派生产物',内容类型:type,允许定义业务规则:false});}
manifest.执行准备源设计=[d+'/independent-source-contracts.json'];await save(d+'/generation-input-manifest.json',manifest);
console.log(JSON.stringify({手工设计:specs.length,可进入后续验证:plans.length,局部隔离:errors.length}));
