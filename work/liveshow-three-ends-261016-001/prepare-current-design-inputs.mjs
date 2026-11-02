import fs from 'node:fs/promises';
import {hash,extractSourceRules} from '../../scripts/evidence-discovery.mjs';
import {discoverScopeScenarios,buildStateTransitionBaseline} from '../../scripts/scope-scenario-design.mjs';
import {reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-three-ends-261016-001', formal='liveshow-proto/MainBasis/统一需求文档.md',risk='liveshow-proto/MainBasis/需求待确认清单.md';
const text=await fs.readFile(formal,'utf8'),lines=text.split('\n'),sha=hash(text),models=[];
const latest=JSON.parse(await fs.readFile('work/liveshow-proto-mainbasis/latest.json'));
const write=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
const ends=[['user','用户App','01-用户主播App-项目需求清单.md'],['guild','公会App','02-公会App-项目需求清单.md'],['admin','管理后台','03-管理后台-项目需求清单.md']];
const selected=new Set((process.env.ENDS||'user,guild,admin').split(','));
for(const[slug,end,contextName]of ends){
 const task=slug==='admin'&&process.env.ADMIN_TASK_DIR||base+'/'+slug,pages={},entries=[];let currentContext='',page='',section='',annotation=false;
 // Page identity, module and role are read only from the current sealed input.
 for(const line of lines){if(!line.startsWith('{"端名"'))continue;const meta=JSON.parse(line);if(meta.端名!==end)continue;
  for(const view of meta.视图){const k=view.页面标识;
   pages[k]={name:view.页面名称||meta.页面名称,object:view.页面名称||meta.页面名称,role:view.角色,endName:end,module:meta.模块,file:meta.页面路径,parent:view.父页面||k,state:view.状态,selectors:[],steps:[`进入${meta.页面名称}`],preconditions:[]};
   if(!/auth-|login|register|reset-password|forgot-password/.test(k))pages[k].preconditions=[`执行角色为${view.角色}，账号已登录`];
   else pages[k].preconditions=[`执行角色为${view.角色}，当前未登录`];
  }
 }
 for(const[i,line]of lines.entries()){
  if(line.startsWith('## 当前来源：')){currentContext=line.slice('## 当前来源：'.length);page='';section='';annotation=currentContext.endsWith(contextName);continue;}
  if(!annotation)continue;
  if(line==='## 当前页面与入口定位'||line==='## 当前原型说明补充'){annotation=false;continue;}
  if(/^## (?:views\/)?[^\s]+\.html$/.test(line)){page=line.slice(3);continue;}
  if(line.startsWith('### ')){section=line.slice(4);continue;}
  if(page&&pages[page]&&line.trim()&&!line.startsWith('来源：'))entries.push({page,section,text:line,position:`第${i+1}行 / ${page} / ${section}`});
 }
 const documents=[{path:formal,sha256:sha,priority:2,kind:'annotation',entries}];
 const extraction=extractSourceRules(documents,pages);
 for(const r of extraction.规则)for(const e of r.来源)e.证据类型='MainBasis当前批注';
 for(const u of extraction.证据单元)u.来源.证据类型='MainBasis当前批注';
 const library=discoverScopeScenarios(extraction,pages);
 models.push({endName:end,pages,catalog:extraction,library,slug,task});
 if(!selected.has(slug))continue;
 await write(task+'/mainbasis-page-index.json',{schemaVersion:'1.0',MainBasisSHA256:sha,页面:pages});
 await write(task+'/source-rule-extraction.json',extraction);
 await write(task+'/source-scenario-discovery.json',library);
 await write(task+'/semantic-scenario-designs.json',{schemaVersion:'1.0',MainBasisSHA256:sha,场景设计:[],粒度复核:[]});
 await write(task+'/business-rule-catalog.json',{schemaVersion:'1.0',项目名称:'Luma Live',目标范围:{端名:end,模块名称:'全部模块'},规则:[]});
 await write(task+'/test-scenario-library.json',{schemaVersion:'1.0',MainBasisSHA256:sha,场景:[]});
 console.log(JSON.stringify({端:end,当前页面:Object.keys(pages).length,批注行:entries.length,独立规则草稿:extraction.规则.length,来源场景草稿:library.场景.length,未建模:library.待建模条款.length}));
}
const states=buildStateTransitionBaseline(models);
// Only complete transitions can enter the flat machine baseline. Incomplete
// transitions remain in the source draft and in generation follow-up records.
const flat=states.业务流程.flatMap(f=>f.状态转换).filter(t=>['状态转换标识','共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态'].every(k=>typeof t[k]==='string'&&t[k].trim())&&t.观察端?.length);
if(selected.size===ends.length)await write(base+'/basis/current-annotation-state-design.json',states);
for(const m of models){
 if(!selected.has(m.slug))continue;
 const task=m.task;
 await write(task+'/state-transition-baseline.json',{schemaVersion:'1.0',MainBasisSHA256:sha,状态转换:flat,复核状态:'当前批注转换草稿，仍须合并概要跨端生命周期和逐转换语义复核',待补转换:states.待补转换});
 const coverage=JSON.parse(await fs.readFile(task+'/requirement-coverage.json'));
 coverage.状态转换处理=flat.filter(t=>t.操作端===m.endName||t.观察端.includes(m.endName)).map(t=>({状态转换标识:t.状态转换标识,状态:'未覆盖',说明:'当前来源转换尚待逐端场景设计和状态连续性复核。',场景标识:[]}));
 for(const row of coverage.逐项)if(!row.说明)row.说明='尚待当前来源逐条拆分，不计作覆盖或需求待确认。';
 coverage.语义复核={状态:'待完成',说明:'仅完成输入与范围初始化；未完成的需求保持未覆盖。',内容SHA256:reviewHash(coverage)};
 await write(task+'/requirement-coverage.json',coverage);
 const manifest={schemaVersion:'1.0',项目名称:'Luma Live',任务标识:'liveshow-three-ends-261016-001-'+m.slug,生成策略:'current-evidence-only',目标范围:{端名:m.endName,模块名称:'全部模块'},项目目录:'liveshow-proto',任务工作目录:task,MainBasis基线:{路径:'work/liveshow-proto-mainbasis/latest.json','SHA-256':hash(await fs.readFile('work/liveshow-proto-mainbasis/latest.json'))},MainBasis需求更新任务目录:latest.需求更新任务目录,历史策略:'不读取不比较',当前业务规则清单:task+'/business-rule-catalog.json',独立场景库:task+'/test-scenario-library.json',需求覆盖清单:task+'/requirement-coverage.json',状态转换基线:task+'/state-transition-baseline.json',语义场景设计:task+'/semantic-scenario-designs.json',生成脚本:'scripts/design-source-contracts.mjs',当前候选用例:task+'/candidate-testcases.json',最终用例JSON:task+'/final-testcases.json',输入文件:[]};
 const add=async(p,type,role,allowed=false)=>manifest.输入文件.push({路径:p,'SHA-256':hash(await fs.readFile(p)),内容类型:type,角色:role,允许定义业务规则:allowed});
 await add(formal,'统一需求文档','当前业务证据',true);await add(risk,'需求待确认清单','风险与缺口');
 for(const name of ['mainbasis-page-index','source-rule-extraction','source-scenario-discovery','semantic-scenario-designs','test-scenario-library','state-transition-baseline','requirement-coverage','requirement-units'])await add(task+'/'+name+'.json',name,'本次派生产物');
 await add(task+'/business-rule-catalog.json','业务规则清单','本次派生产物',true);
 for(const tool of ['AGENTS.md','scripts/design-source-contracts.mjs','scripts/source-contract-design.mjs','scripts/generator-preflight.mjs',base+'/prepare-current-design-inputs.mjs'])await add(tool,'执行工具','执行工具');
 await write(task+'/generation-input-manifest.json',manifest);
}
