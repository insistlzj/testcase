import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { verifyMainBasis } from '../../scripts/mainbasis.mjs';
import { readModuleDirectory } from '../../scripts/prototype-directory.mjs';
import { extractSourceRules, hash } from '../../scripts/evidence-discovery.mjs';
import { discoverScopeScenarios, buildStateTransitionBaseline } from '../../scripts/scope-scenario-design.mjs';

const root=path.resolve(import.meta.dirname,'../..');
const family='work/liveshow-regenerate-261015-001';
const modelNames=[['用户App','user'],['公会App','guild'],['管理后台','admin']];
const version=await verifyMainBasis(root,'liveshow-proto');
assert.equal(version.baseline.需求更新任务目录,family+'/basis','输入不是本轮重新封存需求');
const [formal,risk]=version.baseline.文档;
const source=await fs.readFile(path.join(root,formal.路径),'utf8');
assert.equal(hash(source),formal['SHA-256']);
const modules=readModuleDirectory(source);
const lines=source.split(/\r?\n/),pages={},entries=[];
let endName=null,pageKey=null,sectionName='';
for(const [index,line] of lines.entries()){
  if(line.includes('## 当前来源：liveshow-proto/context/01-用户主播App-'))endName='用户App';
  else if(line.includes('## 当前来源：liveshow-proto/context/02-公会App-'))endName='公会App';
  else if(line.includes('## 当前来源：liveshow-proto/context/03-管理后台-'))endName='管理后台';
  const header=line.match(/^## (.+\.html) \/ (.+)$/u);
  if(header){pageKey=header[1];sectionName='';continue;}
  const meta=line.match(/^模块：(.+)；物理页面：(.+)；执行视角：(.+)。$/u);
  if(meta){
    const registered=modules.页面.find(row=>row.端名===endName&&row.页面路径===meta[2]);
    assert.ok(registered,'文档实际页面缺少模块归属：'+meta[2]);
    assert.equal(registered.功能模块,meta[1]);
    const name=registered.页面名称+(pageKey.startsWith('views/')?` / ${pageKey.split('/').at(-1).replace('.html','')}`:'');
    pages[pageKey]={name,module:meta[1],file:meta[2],role:meta[3],endName,object:name,
      sourceLine:index+1,preconditions:[`执行角色为${meta[3]}，使用可访问${name}的测试账号`],steps:[],
      actionLabels:[],filterFields:[],entryEvidence:[]};
    continue;
  }
  if(line.startsWith('### ')){sectionName=line.slice(4);continue;}
  if(pageKey&&pages[pageKey]&&line.startsWith('- ')){
    pages[pageKey].entryEvidence.push({原文:line,行:index+1});
    const parts=line.slice(2).split('；');
    if(parts.length>=3){
      if(['button','a'].includes(parts[1]))pages[pageKey].actionLabels.push(parts[0]);
      if(['input','select','textarea'].includes(parts[1]))pages[pageKey].filterFields.push({name:parts[0],control:parts[1],locator:parts[2]});
    }
    continue;
  }
  const content=line.match(/^\[(当前批注原文|系统概要优先|用户已确认规则)\] (.+)$/u);
  if(content&&pageKey&&pages[pageKey]){
    const sourceLine=lines.slice(index+1,index+6).find(l=>l.startsWith('来源：'))||'';
    sectionName=sourceLine.match(/→ ([^→]+) → 第/u)?.[1]?.trim()||'业务规则';
    entries.push({page:pageKey,section:sectionName,text:content[2],position:`MainBasis统一需求文档.md:${index+1}`,sourceLine:index+1,sourceRaw:line,sourceKind:content[1]});
  }
}
assert.ok(entries.length>2500,'来源规则条目异常减少，禁止继续');
const models=[];
for(const [targetEnd,slug] of modelNames){
  const task=`${family}/${slug}`,localPages=Object.fromEntries(Object.entries(pages).filter(([,p])=>p.endName===targetEnd));
  const taskPath=path.join(root,task);
  const manifest={schemaVersion:'1.0',项目名称:'Luma Live',项目目录:'liveshow-proto',任务标识:`liveshow-regenerate-261015-001-${slug}`,任务工作目录:task,
    生成策略:'current-evidence-only',历史策略:'不读取不比较',目标范围:{端名:targetEnd,模块名称:'全部模块'},
    MainBasis需求更新任务目录:version.baseline.需求更新任务目录,MainBasis基线:{路径:'work/liveshow-proto-mainbasis/latest.json','SHA-256':version.基线SHA256},
    当前业务规则清单:`${task}/business-rule-catalog.json`,需求覆盖清单:`${task}/requirement-coverage.json`,独立场景库:`${task}/test-scenario-library.json`,状态转换基线:`${task}/state-transition-baseline.json`,
    生成脚本:`${family}/discover-current-mainbasis.mjs`,输入文件:[
      {...formal,角色:'当前业务证据',内容类型:'MainBasis正式需求',允许定义业务规则:true},
      {...risk,角色:'风险与缺口',内容类型:'MainBasis待确认风险',允许定义业务规则:false},
    ],阶段:'当前规则发现，尚未生成候选或最终用例'};
  for(const file of [`${family}/discover-current-mainbasis.mjs`,'scripts/evidence-discovery.mjs','scripts/scope-scenario-design.mjs','scripts/testcase-design.mjs'])manifest.输入文件.push({路径:file,'SHA-256':hash(await fs.readFile(path.join(root,file))),角色:'执行工具',内容类型:'本轮发现执行工具',允许定义业务规则:false});
  // Establish the business-input whitelist before extracting any rule.
  try { const previous=JSON.parse(await fs.readFile(path.join(taskPath,'generation-input-manifest.json'),'utf8')); assert.equal(previous.MainBasis基线['SHA-256'],manifest.MainBasis基线['SHA-256']); await assert.rejects(fs.access(path.join(taskPath,'business-rule-catalog.json'))); } catch(error) { if(error.code!=='ENOENT')throw error; }
  await fs.writeFile(path.join(taskPath,'generation-input-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
  const localEntries=entries.filter(entry=>localPages[entry.page]);
  const extraction=extractSourceRules([{path:formal.路径,sha256:formal['SHA-256'],priority:2,kind:'requirement',entries:localEntries}],localPages);
  for(const rule of extraction.规则)for(const evidence of rule.来源)evidence.证据类型='MainBasis当前批注';
  const catalog={schemaVersion:'1.0',项目名称:'Luma Live',目标范围:manifest.目标范围,规则:extraction.规则.map(rule=>({
    稳定规则标识:rule.规则标识,业务对象:rule.业务对象,共同业务对象:rule.业务对象,
    执行角色:rule.角色,适用角色和端:[`${targetEnd}-${rule.角色}`],触发动作:Array.isArray(rule.模型?.触发)?rule.模型.触发.join('；'):String(rule.模型?.触发||''),必要条件:[],
    来源状态:rule.模型?.来源状态||'',目标状态或可观察结果:Array.isArray(rule.模型?.结果)?rule.模型.结果.join('；'):String(rule.模型?.结果||''),
    功能模块:localPages[rule.页面[0]].module,功能结构:`${localPages[rule.页面[0]].name}（${rule.角色}视角）`,
    规则状态:'生成待复核',可生成正式用例:false,原子动作数量:0,原子结果数量:0,
    证据引用:rule.来源.map(e=>({路径:e.路径,'SHA-256':e.SHA256,位置:e.位置,原文:e.原文,证明内容:rule.条款})),
    当前条款:rule.条款,当前上下文:rule.上下文,字段:rule.字段,页面:rule.页面,结构化模型:rule.模型,
    生成复核说明:rule.建模说明,尚缺内容:['独立需求分支核销','具体可准备数据和执行动作','单一预期与实际观察路径语义核对'],
  }))};
  const proposed=discoverScopeScenarios(extraction,localPages);
  // These are discoveries, not verified cases. Keep them out of the official
  // scenario library until their independently authored contracts are locked.
  await fs.writeFile(path.join(taskPath,'source-rule-extraction.json'),JSON.stringify(extraction,null,2)+'\n',{flag:'wx'});
  await fs.writeFile(path.join(taskPath,'business-rule-catalog.json'),JSON.stringify(catalog,null,2)+'\n',{flag:'wx'});
  await fs.writeFile(path.join(taskPath,'mainbasis-page-index.json'),JSON.stringify({schemaVersion:'1.0',来源:formal,页面:localPages,条目:localEntries},null,2)+'\n',{flag:'wx'});
  await fs.writeFile(path.join(taskPath,'source-scenario-discovery.json'),JSON.stringify(proposed,null,2)+'\n',{flag:'wx'});
  await fs.writeFile(path.join(taskPath,'test-scenario-library.json'),JSON.stringify({schemaVersion:'1.0',场景:[],说明:'尚未从独立需求分支核销；源发现保存在source-scenario-discovery，未冒充已设计场景'},null,2)+'\n',{flag:'wx'});
  await fs.writeFile(path.join(taskPath,'semantic-scenario-designs.json'),JSON.stringify({schemaVersion:'1.0',MainBasis版本:version.baseline.文档,语义设计:[],说明:'自动设计不足的明确规则必须继续逐场景补齐，不能转成产品待确认'},null,2)+'\n',{flag:'wx'});
  const coverage=JSON.parse(await fs.readFile(path.join(taskPath,'requirement-coverage.json'),'utf8'));
  const byLine=new Map();for(const rule of catalog.规则)for(const e of rule.证据引用){const line=Number(e.位置.split(':').at(-1));if(!byLine.has(line))byLine.set(line,[]);byLine.get(line).push(rule.稳定规则标识);}
  const allUnits=JSON.parse(await fs.readFile(path.join(taskPath,'requirement-units.json'),'utf8'));
  for(const u of allUnits){if(u.路径!==formal.路径)continue;const row=coverage.逐项.find(x=>x.来源标识===u.标识);if(row.状态!=='未覆盖')continue;row.关联规则=byLine.get(u.行)||[];
    row.说明=row.关联规则.length?'已从当前MainBasis独立提取条款；尚未完成逐结果分支及状态投影，继续设计，不转成业务待确认。':'全文来源保持未覆盖；需判断概要跨端规则或补充条款的端侧投影，不以自动提取器不支持判定不适用。';}
  await fs.writeFile(path.join(taskPath,'requirement-coverage.json'),JSON.stringify(coverage,null,2)+'\n');
  models.push({endName:targetEnd,slug,task,catalog:extraction,pages:localPages,counts:{页面:Object.keys(localPages).length,原始条目:localEntries.length,归一规则:catalog.规则.length,发现场景:proposed.场景.length,待建模:proposed.待建模条款.length}});
}
const draft=buildStateTransitionBaseline(models);
await fs.writeFile(path.join(root,family,'shared-state-discovery.json'),JSON.stringify(draft,null,2)+'\n',{flag:'wx'});
for(const model of models){
  const baseline={schemaVersion:'1.0',状态转换:[],待补转换:draft.待补转换,说明:'当前规则发现中的状态转换尚须补齐共同对象、来源状态和三端观察；未将不完整转换冒充已确认基线'};
  await fs.writeFile(path.join(root,model.task,'state-transition-baseline.json'),JSON.stringify(baseline,null,2)+'\n',{flag:'wx'});
  const manifest=JSON.parse(await fs.readFile(path.join(root,model.task,'generation-input-manifest.json'),'utf8'));
  for(const [name,type] of [['business-rule-catalog.json','业务规则清单'],['requirement-coverage.json','需求全文覆盖'],['test-scenario-library.json','独立场景库'],['state-transition-baseline.json','状态转换基线'],['mainbasis-page-index.json','当前MainBasis页面索引'],['source-rule-extraction.json','当前来源条款发现'],['source-scenario-discovery.json','当前来源场景发现'],['semantic-scenario-designs.json','逐场景语义设计']]){
    const file=`${model.task}/${name}`;manifest.输入文件.push({路径:file,'SHA-256':hash(await fs.readFile(path.join(root,file))),角色:'本次派生产物',内容类型:type,允许定义业务规则:type==='业务规则清单'});
  }
  await fs.writeFile(path.join(root,model.task,'generation-input-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
}
console.log(JSON.stringify({范围:modelNames.map(x=>x[0]),历史输入:[],发现:models.map(m=>({端:m.endName,...m.counts})),状态转换发现:draft.统计,已生成正式用例:0,说明:'发现数量不是已完成覆盖；继续独立分支、状态和逐场景语义设计'},null,2));
