import fs from 'node:fs/promises';
import {hash} from '../../scripts/evidence-discovery.mjs';
import {requirementBranchHash,reviewHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
import {priorityDistribution,recordPriorityDistribution} from '../../scripts/priority-review.mjs';
import {preparationHash,preparationReviewHash,assertPreparation} from '../../scripts/execution-preparation.mjs';
import {currentSpecs,deferredSpecs} from './current-authored-specs.mjs';

const base='work/liveshow-three-ends-261016-001',task=base+'/admin';
const formal='liveshow-proto/MainBasis/统一需求文档.md';
const text=await fs.readFile(formal,'utf8'),lines=text.split('\n'),sha=hash(text);
const read=async name=>JSON.parse(await fs.readFile(`${task}/${name}.json`));
const write=async(name,value)=>fs.writeFile(`${task}/${name}.json`,JSON.stringify(value,null,2)+'\n');
const index=await read('mainbasis-page-index'),units=await read('requirement-units'),coverage=await read('requirement-coverage');
const semantic=await read('semantic-scenario-designs');
const previous=await read('independent-source-contracts');
const plansById=new Map(previous.场景契约.map(p=>[p.场景标识,p]));
const unitAt=(page,excerpt)=>{
 const headings=lines.flatMap((line,i)=>line==='## '+page?[i]:[]);
 const found=headings.flatMap(heading=>{
  const stop=lines.findIndex((line,i)=>i>heading&&line.startsWith('## '));
  return units.filter(u=>u.路径===formal&&u.行>heading+1&&(stop<0||u.行<=stop)&&u.原文.includes(excerpt));
 });
 if(found.length!==1)throw Error(`来源定位不唯一：${page} / ${excerpt}，命中${found.length}`);
 return found[0];
};
const plans=[],groups=new Map();
for(const spec of currentSpecs.filter(s=>s.end==='管理后台')){
 const id='BR-'+hash(['管理后台',spec.page,spec.key]).slice(0,14).toUpperCase();
 const old=plansById.get(id),page=index.页面[spec.page];
 if(!old||!page||old.入口!==page.file)throw Error(`设计或页面入口变化，须重新审阅：${id}`);
 const sourceRefs=[[spec.sourcePage||spec.page,spec.source],...(spec.extraSources||[])];
 if(sourceRefs.length!==old.来源.length)throw Error(`来源数量变化：${id}`);
 const resolved=sourceRefs.map(([sourcePage,excerpt],i)=>{
  const unit=unitAt(sourcePage,excerpt);
  if(unit.原文!==old.来源[i].原文)throw Error(`来源原文变化，须重新设计：${id} / ${sourcePage}`);
  return {unit,sourcePage};
 });
 const plan={...old,来源:old.来源.map((e,i)=>({...e,SHA256:sha,位置:`第${resolved[i].unit.行}行 / ${resolved[i].sourcePage}`}))};
 plan.执行准备设计.契约SHA256=preparationHash(plan);
 plan.执行准备设计.语义复核.内容SHA256=preparationReviewHash(plan);
 assertPreparation(plan);
 plans.push(plan);
 const primary=resolved[0].unit;
 const equivalent=resolved.slice(1).filter(({sourcePage,unit})=>spec.equivalentSources?.some(([p,s])=>p===sourcePage&&unit.原文.includes(s)));
 for(const {unit,sourcePage} of [{unit:primary,sourcePage:spec.sourcePage||spec.page},...equivalent]){
  if(!groups.has(unit.标识))groups.set(unit.标识,{unit,entries:[]});
  const group=groups.get(unit.标识);
  const complete=unit===primary?!!spec.complete:!!spec.completeEquivalentSources?.some(([p,s])=>p===sourcePage&&unit.原文.includes(s));
  const entry=group.entries.find(e=>e.plan.场景标识===id);
  if(entry)entry.complete||=complete;else group.entries.push({plan,complete,review:spec.review});
 }
}
for(const {unit,entries} of groups.values()){
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 row.分支基线=entries.map(({plan})=>({标识:plan.场景标识+'-B-'+hash(unit.标识).slice(0,10),场景标识:plan.场景标识,来源片段:unit.原文,执行角色:plan.执行角色,目标端:'管理后台',入口:plan.入口,用例契约:plan.用例契约,尚缺内容:[]}));
 if(entries.some(e=>!e.complete))row.分支基线.push({标识:'REST-'+hash(['管理后台',unit.标识]).slice(0,14),来源片段:unit.原文,执行角色:entries[0].plan.执行角色,目标端:'管理后台',入口:entries[0].plan.入口,用例契约:{},尚缺内容:['前置条件','操作步骤','预期结果']});
 row.结果基线=row.分支基线.map(b=>({标识:b.标识+'-R',来源片段:unit.原文,结果说明:b.尚缺内容.length?'该来源其余结果、反向条件或边界仍须继续设计':b.用例契约.预期结果[0],分支标识:[b.标识]}));
 row.分支=row.分支基线.map(b=>({标识:b.标识,来源片段:unit.原文,状态:'未覆盖',说明:b.尚缺内容.length?'源段落其余业务结果继续复核。':'当前来源独立契约待渲染。'}));
 row.分支基线复核={说明:entries.map(e=>e.review).join('；')+'；其余未设计内容保留生成缺口。',内容SHA256:requirementBranchHash(unit,row)};
 row.状态='未覆盖';row.说明='当前来源独立契约已重新绑定，等待用例渲染。';delete row.不适用依据;
}
semantic.入口待复核=deferredSpecs.filter(s=>s.end==='管理后台').map(s=>({页面:s.page,来源片段:s.source,场景:s.title,状态:'生成待复核',原因:s.deferredReason,可生成正式用例:false}));
for(const spec of deferredSpecs.filter(s=>s.end==='管理后台')){
 const unit=unitAt(spec.sourcePage||spec.page,spec.source),row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 const reason='当前原型批注有规则，但页面目录未登记实际入口；须补入口与页面路径后再生成。';
 row.说明=reason;
}
for(const unit of units){
 if(!unit.原文.startsWith('{"端名"'))continue;
 const meta=JSON.parse(unit.原文);if(meta.端名!=='管理后台')continue;
 const row=coverage.逐项.find(r=>r.来源标识===unit.标识);
 if(row.分支.length)throw Error('入口登记与业务分支冲突：'+unit.行);
 if(!meta.视图.every(v=>index.页面[v.页面标识]?.file===meta.页面路径))throw Error('入口登记与当前页面索引不一致：'+unit.行);
 const reason='本行仅登记管理后台页面、模块、角色及入口路径；具体业务结果由批注条款独立验证。';
 Object.assign(row,{状态:'不适用',说明:reason,不适用依据:{来源片段:unit.原文,原因:reason}});
}
sealCoverageBranches(units,coverage);
coverage.语义复核={说明:'已逐条核对本次后台契约的当前来源原文和入口，并锁定分支；其余来源维持未覆盖。',内容SHA256:reviewHash(coverage)};
semantic.场景设计=plans.map(p=>({场景标识:p.场景标识,规则标识:p.规则标识,MainBasisSHA256:sha,来源:p.来源,语义设计:{...p.用例契约,设计依据:p.设计依据,观察位置:p.观察位置,观察方法:p.观察方法,执行准备设计:p.执行准备设计,优先级:p.优先级,优先级评估:p.优先级评估}}));
const preflight=await runGeneratorPreflight(process.cwd());
const distribution=priorityDistribution(plans);
const priorityReview=recordPriorityDistribution(plans,distribution.复核信号.map(signal=>({信号:signal,结论:'当前仅对已逐条核对的后台来源场景评估；未设计来源不计作覆盖。'})));
await write('semantic-scenario-designs',semantic);
await write('requirement-coverage',coverage);
await write('independent-source-contracts',{schemaVersion:'1.0',MainBasisSHA256:sha,生成前检查:{公共反例检查:preflight},场景契约:plans,优先级分布复核:priorityReview});
const manifest=await read('generation-input-manifest');
manifest.MainBasis需求更新任务目录=JSON.parse(await fs.readFile('work/liveshow-proto-mainbasis/latest.json')).需求更新任务目录;
manifest.执行准备源设计=[task+'/independent-source-contracts.json'];
for(const p of [task+'/independent-source-contracts.json',base+'/rebind-admin-contracts.mjs',base+'/current-authored-specs.mjs']){
 const item={路径:p,内容类型:p.endsWith('.mjs')?'执行工具':'独立来源契约',角色:p.endsWith('.mjs')?'执行工具':'本次派生产物',允许定义业务规则:false,'SHA-256':hash(await fs.readFile(p))};
 const i=manifest.输入文件.findIndex(e=>e.路径===p);if(i<0)manifest.输入文件.push(item);else manifest.输入文件[i]=item;
}
for(const item of manifest.输入文件)item['SHA-256']=hash(await fs.readFile(item.路径));
await write('generation-input-manifest',manifest);
await assertGeneratorPreflightCurrent(process.cwd(),preflight);
console.log(JSON.stringify({端:'管理后台',重新绑定契约:plans.length,锁定来源:groups.size,待补入口:semantic.入口待复核.length,优先级:distribution.数量}));
