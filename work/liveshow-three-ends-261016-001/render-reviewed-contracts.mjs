import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {casesFromCatalog,ruleDesignHash,validateRuleDesign} from '../../scripts/testcase-design.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
import {loadTestcaseLanguageRules,validateTestcaseRecords} from '../../scripts/validate-testcase-json.mjs';
import {assertPreparation} from '../../scripts/execution-preparation.mjs';
import {validateGenerationInput} from '../../scripts/validate-generation-input.mjs';
const base='work/liveshow-three-ends-261016-001',formal='liveshow-proto/MainBasis/统一需求文档.md',language=await loadTestcaseLanguageRules(),directory=readModuleDirectory(await fs.readFile(formal,'utf8'));
const write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
for(const[slug,end]of [['user','用户App'],['guild','公会App'],['admin','管理后台']].filter(([slug])=>(process.env.ENDS||'user').split(',').includes(slug))){
 const task=slug==='admin'&&process.env.ADMIN_TASK_DIR||base+'/'+slug,source=JSON.parse(await fs.readFile(task+'/independent-source-contracts.json')),index=JSON.parse(await fs.readFile(task+'/mainbasis-page-index.json')),coverage=JSON.parse(await fs.readFile(task+'/requirement-coverage.json'));
 const catalog={schemaVersion:'1.0',项目名称:'Luma Live',目标范围:{端名:end,模块名称:'全部模块'},规则:[]},scenes=[];
 for(const plan of source.场景契约){
  assertPreparation(plan);
  const page=index.页面[plan.页面[0]],id=plan.场景标识,evidence=plan.来源.map(e=>({路径:e.路径,'SHA-256':e.SHA256,位置:e.位置,原文:e.原文,证明内容:plan.设计依据}));
  const rule={稳定规则标识:id,业务对象:page.object,执行角色:plan.执行角色,适用角色和端:[end+'-'+plan.执行角色],功能模块:page.module,功能结构:page.name+'（'+plan.执行角色+'视角）',触发动作:plan.用例契约.操作步骤.at(-1),必要条件:plan.用例契约.前置条件,来源状态:plan.用例契约.前置条件.join('；'),目标状态或可观察结果:plan.用例契约.预期结果[0],规则状态:'已确认规则',可生成正式用例:true,原子动作数量:1,原子结果数量:1,证据引用:evidence};
  rule.用例设计={场景:plan.场景,验证子项:plan.验证子项,观察页面:plan.入口,观察对象:plan.验证子项,观察端:end,设计说明:plan.设计依据,用例类型:plan.用例类型,优先级:plan.优先级,优先级依据:plan.优先级依据,优先级评估:plan.优先级评估,观察证据:[0],步骤:plan.用例契约.操作步骤.map(step=>{
   const verbs=Object.values(language.actionVerbs).flat().sort((a,b)=>b.length-a.length),verb=verbs.find(v=>step.startsWith(v));if(!verb)throw Error(id+'未识别动作 '+step);
   return {执行角色:plan.执行角色,动作:verb,对象:step.slice(verb.length),操作:step,证据:[0]};
  }),计算:plan.计算||null,外部配合:[],备注:plan.用例契约.备注,执行准备设计:plan.执行准备设计};
  if(plan.流程编号)rule.跨模块流程编号=plan.流程编号;
  rule.用例设计.观察页面路径=page.file;
  rule.模块归属说明=`当前MainBasis目录将${page.file}归入${end}的${page.module}；用例由此页面入口发起。`;
  rule.设计复核={状态:'通过',说明:plan.设计依据,设计SHA256:ruleDesignHash(rule)};
  const errors=validateRuleDesign(rule,language);if(errors.length)throw Error(id+' '+errors.join('；'));
  catalog.规则.push(rule);
  scenes.push({...plan,角色:plan.执行角色,证据:plan.来源});
 }
 const cases=casesFromCatalog(catalog,{moduleDirectory:directory});
 const checked=validateTestcaseRecords({测试用例:cases,需求待确认:[]},language);
 if(checked.状态!=='通过')throw Error(JSON.stringify({...checked,问题用例:cases.filter(c=>checked.问题.some(p=>p.startsWith(c.用例编号))).map(c=>({编号:c.用例编号,场景:c.备注.at(-1),子项:c.验证用例子项,预期:c.预期结果}))}));
 const byId=new Map(cases.map(c=>[c.备注.find(n=>n.startsWith('规则：')).slice(3),c]));
 for(const row of coverage.逐项){
  let any=false;
  for(const b of row.分支){const frozen=row.分支基线.find(s=>s.标识===b.标识);const scene=scenes.find(s=>s.场景标识===frozen?.场景标识||s.场景标识+'-B'===b.标识);if(!scene)continue;
   Object.assign(b,{...frozen,状态:'已设计',场景标识:scene.场景标识,用例编号:byId.get(scene.场景标识).用例编号,说明:'当前来源独立契约已锁定并通过逐条准备、优先级、设计和语言检查。'});any=true;
  }
  if(any){row.状态=row.分支.every(b=>b.状态==='已设计')?'已覆盖':'部分覆盖';row.说明=row.状态==='已覆盖'?'本次独立来源结果契约已绑定正式质量用例。':'已绑定本次审阅契约，源段落其他结果仍待继续设计，不计作整段覆盖。';}
 }
 for(const projection of coverage.状态转换处理){
  const matched=scenes.filter(s=>s.状态转换标识===projection.状态转换标识).map(s=>s.场景标识);
  if(matched.length)Object.assign(projection,{状态:'已映射',场景标识:matched,说明:'由当前来源独立编写的本端转换契约已通过单条检查；仅绑定这些明确契约，不外推其他端覆盖。'});
 }
 coverage.语义复核={说明:'已设计部分逐条绑定当前需求分支、源契约及本次渲染编号；其余需求和状态转换仍保留生成缺口。',内容SHA256:reviewHash(coverage)};
 await write(task+'/business-rule-catalog.json',catalog);await write(task+'/test-scenario-library.json',{schemaVersion:'1.0',MainBasisSHA256:source.MainBasisSHA256,场景:scenes});await write(task+'/requirement-coverage.json',coverage);
 const result={测试用例:cases,需求待确认:[]};
 await write(task+'/candidate-testcases.json',result);await write(task+'/final-testcases.json',result);
 const manifest=JSON.parse(await fs.readFile(task+'/generation-input-manifest.json'));
 for(const[p,type]of [[task+'/candidate-testcases.json','当前候选用例'],[task+'/final-testcases.json','最终用例JSON']]){
  const e={路径:p,内容类型:type,角色:'本次派生产物',允许定义业务规则:false,'SHA-256':hash(await fs.readFile(p))},i=manifest.输入文件.findIndex(e=>e.路径===p);if(i<0)manifest.输入文件.push(e);else manifest.输入文件[i]=e;
 }
 for(const e of manifest.输入文件)e['SHA-256']=hash(await fs.readFile(e.路径));
 await write(task+'/generation-input-manifest.json',manifest);
 // This is the pre-generation subset check. Final pending issues and full
 // delivery gates remain intentionally open until all generation gaps close.
 const validated=await validateGenerationInput(task+'/generation-input-manifest.json',process.cwd(),'pre-generate');
 console.log(JSON.stringify({端:end,已渲染单条质量用例:cases.length,MainBasis已核对:validated.MainBasis已核对,交付状态:'仍有未覆盖来源时只作为阶段性产物'}));
}
