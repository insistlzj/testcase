// Task-local renderer. Business designs are authored against the two current MainBasis documents.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint, textUnits} from '../../scripts/requirement-traceability.mjs';
import {readModuleDirectory} from '../../scripts/prototype-directory.mjs';
import {ruleDesignHash, validateRuleDesign} from '../../scripts/testcase-design.mjs';
import {loadTestcaseLanguageRules} from '../../scripts/validate-testcase-json.mjs';
import {resultRevisions} from './design-revisions.mjs';
import {observationPages} from './design-observation-pages.mjs';
export const task='work/liveshow-full-260920-001';
export const formalPath='liveshow-proto/MainBasis/统一需求文档.md';
export const riskPath='liveshow-proto/MainBasis/需求待确认清单.md';
export const formal=await fs.readFile(formalPath,'utf8');
export const risk=await fs.readFile(riskPath,'utf8');
assert.equal(fingerprint(formal),'c90d8f28f808e137f0f9279400d642ed24a85888ba61c993bb985f6648157b40');
assert.equal(fingerprint(risk),'ca71609d223c027faacf1d8fe38be4ace59e35cf9b687b83fb75880297fc3db5');
export const directory=readModuleDirectory(formal);
export const units=[...textUnits(formalPath,formal),...textUnits(riskPath,risk).map(u=>({...u,风险:true}))];
export const sections=[];
let section;
for (const unit of units.filter(u=>!u.风险)) {
  if(unit.原文.startsWith('## ') && unit.原文.includes(' / ')) {
    section={标题:unit.原文.slice(3),定位:unit.原文.split(' / ')[1],条款:[]};sections.push(section);
  }
  const page=unit.原文.match(/^模块：(.+)；页面：(.+)。$/);
  if(page&&section){section.功能模块=page[1];section.页面路径=page[2];section.端名=directory.页面.find(p=>p.页面路径===page[2])?.端名;}
  if(section&&unit.原文.startsWith('入口证据：')) section.入口=unit.原文.slice(5);
  if(section&&unit.原文.startsWith('- [SRC-'))section.条款.push(unit);
}
export const language=await loadTestcaseLanguageRules();
export const rules={用户App:[],公会App:[],管理后台:[]};
export const bindings=[];
export function evidence(selector, page) {
  let matches=units.filter(u=>!u.风险&&(typeof selector==='number'?u.行===selector:u.原文.includes(selector)));
  if(page) {const s=sections.find(s=>s.定位===page);assert(s,`未知视图 ${page}`);matches=matches.filter(u=>s.条款.includes(u));}
  assert.equal(matches.length,1,`证据选择须唯一 ${selector}: ${matches.length}`);
  const u=matches[0];return {路径:formalPath,'SHA-256':fingerprint(formal),位置:`第${u.行}行`,原文:u.原文,证明内容:u.原文.replace(/^- \[SRC-[^\]]+\] \[当前需求\] /,''),来源标识:u.标识};
}
export function add({end='用户App',page,role='普通用户',title,point,pre=[],steps,result,refs,priority='P2',priorityReason,type='逻辑校验',state='',object,flow='',transition='',note=[],calculation=null}){
  if(resultRevisions.has(result))return resultRevisions.get(result).map(([label,observation])=>add({end,page,role,title:`${title}：${label}`,point:label,pre,steps,result:observation,refs,priority,priorityReason,type,state,object,flow,transition,note,calculation}));
  const s=sections.find(s=>s.定位===page);assert(s&&s.端名===end,`页面端归属不符 ${page} ${end}`);
  const sources=refs.map(r=>evidence(r));
  const verbs=Object.values(language.actionVerbs).flat().sort((a,b)=>b.length-a.length);
  const stepsDesign=steps.map(operation=>{const verb=verbs.find(v=>operation.startsWith(v));assert(verb,`动作未登记 ${operation}`);return{执行角色:role,动作:verb,对象:operation.slice(verb.length),操作:operation,证据:sources.map((_,i)=>i)};});
  const conditions=[`执行角色为${role}；当前处于${s.标题.split(' / ')[0]}页面`,...pre];
  const observation=sections.find(v=>v.定位===(observationPages.get(title.split('：')[0])||(title==='免打扰不阻止消息接收'?(page==='group-manage-member.html'?'fan-group-chat.html':'direct-message.html'):page)));
  assert(observation&&observation.端名===end,`观察页面未在 MainBasis 登记：${title}`);
  const key=[end,role,page,conditions,steps,result];
  const id=`BR-${fingerprint(key).slice(0,16)}`;
  assert(!rules[end].some(r=>r.稳定规则标识===id),`重复设计 ${title}`);
  const rule={稳定规则标识:id,业务对象:object||point,共同业务对象:object||point,执行角色:role,适用角色和端:[`${end}-${role}`],触发动作:steps.at(-1),必要条件:conditions,来源状态:state||pre.join('；')||'页面可访问',目标状态或可观察结果:result,规则状态:'已确认规则',可生成正式用例:true,原子动作数量:1,原子结果数量:1,证据引用:sources,功能模块:s.功能模块,功能结构:`${s.标题.split(' / ')[0]}（${role}视角）`,模块归属说明:`按 MainBasis 中实际观察页面 ${s.页面路径} 归属`,跨模块流程编号:flow,状态转换标识:transition,
    用例设计:{场景:`验证${title}`,验证子项:point,观察页面:s.标题.split(' / ')[0],观察对象:point,观察端:end,观察页面路径:s.页面路径,设计说明:`在${conditions.join('；')}条件下，通过所列步骤观察${point}。预期只采用引用的已确认分支。`,用例类型:type,优先级:priority,优先级依据:priorityReason||'本条检查界面入口、表单校验或查询结果，不作为关键业务主链成功的替代。',观察证据:sources.map((_,i)=>i),步骤:stepsDesign,计算:calculation,备注:note}};
  // No review stamp here: authored designs must pass structural checks and an explicit semantic review first.
  if(observation!==s){
    rule.功能模块=observation.功能模块;
    rule.功能结构=`${observation.标题.split(' / ')[0]}（${role}视角）`;
    rule.模块归属说明=`起始入口 ${s.页面路径}；最终观察页面 ${observation.页面路径}`;
    rule.用例设计.观察页面=observation.标题.split(' / ')[0];
    rule.用例设计.观察页面路径=observation.页面路径;
  }
  assert.deepEqual(validateRuleDesign(rule,language,{requireReview:false}),[],title);
  rules[end].push(rule);bindings.push({规则标识:id,来源标识:sources.map(e=>e.来源标识)});return rule;
}
export async function saveDraft(){
  for(const [end,dir] of [['用户App','user'],['公会App','guild'],['管理后台','admin']]){
    const catalog={schemaVersion:'1.0',项目名称:'Luma Live',目标范围:{端名:end,模块名称:'全部模块'},规则:rules[end]};
    await fs.writeFile(`${task}/${dir}/business-rule-design-draft.json`,JSON.stringify(catalog,null,2)+'\n');
  }
  await fs.writeFile(`${task}/design-source-bindings.json`,JSON.stringify(bindings,null,2)+'\n');
  console.log(Object.fromEntries(Object.entries(rules).map(([end,rows])=>[end,rows.length])));
}
