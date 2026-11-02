import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',formal='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(formal),lines=bytes.toString().split(/\r?\n/),hash=fingerprint(bytes),check=await runGeneratorPreflight(process.cwd());
assert(lines[16666].includes('启用或停用 -> 校验并确认 -> 更新公会状态'));
const stopProof={路径:formal,SHA256:hash,位置:'MainBasis统一需求文档.md:16667',原文:lines[16666],页面:'admin-guild-list.html',证据类型:'MainBasis当前批注'};
const state={共同业务对象:'目标公会G1（已记录实际ID）',来源状态:'启用',触发动作:'平台管理员确认停用目标公会G1',执行角色:'平台管理员',操作端:'管理后台',目标状态:'停用',观察端:['管理后台','用户App','公会App']},id='ST-'+fingerprint(state).slice(0,16).toUpperCase();
const target='目标公会G1当前启用；G1为本次已记录实际ID的目标公会，操作期间没有其他公会资料、推荐配置、账号或权限变更';
const stopSteps=['进入已记录目标公会G1的详情','点击停用公会','点击确认'];
const action='配合平台管理员在管理后台对已记录公会G1执行平台管理员确认停用目标公会G1',timing='本端第1步完成后、第2步开始前完成，配合人员核对目标公会已停用，其他公会状态保持原样';
function author(end){return(r,page,x,index)=>{
 let rows=[];
 if(end==='admin'&&r.规则标识==='BR-E99CAD905A2E78')rows=[{observe:'admin-guild-list.html',role:'平台管理员',description:'验证后台停用公会后列表保存停用状态',point:'公会状态修改结果',pre:['平台管理员已登录并具有公会启停权限',target],steps:[...stopSteps,'返回公会列表','点击重置','点击全部状态','输入已记录目标公会的完整ID','点击查询','查看该公会状态'],result:'该公会状态为停用'}];
 if(end==='user'&&r.规则标识==='BR-B7813F5F331DD3'){
  const pre=['尚未获得主播身份的普通用户已登录，可通过主播申请流程进入公会中心；操作前已核对本端默认列表确实包含目标公会G1，已记录该公会实际ID',target];
  rows=[{observe:'guild-management.html',role:'用户',description:'验证公会停用后用户端列表排除该公会',point:'停用公会的列表可见性',pre,steps:['进入公会中心','返回上一页面','再次进入公会中心','查看公会ID集合'],result:'公会ID集合不包含已记录的目标公会G1实际ID'},
  {observe:'guild-management.html',role:'用户',description:'验证公会停用后按完整ID搜索不返回该公会',point:'停用公会的搜索可见性',pre,steps:['进入公会中心','输入已记录目标公会的完整ID','点击搜索','查看搜索结果公会ID集合'],result:'搜索结果公会ID集合不包含已记录的目标公会G1实际ID'}];
 }
 if(end==='guild'&&r.规则标识==='BR-63D372DB9F8B58')rows=[{observe:'guild-login.html',role:'公会长',description:'验证当前所选公会停用后公会端退出登录',point:'选中公会停用的会话结果',pre:['公会长已登录且当前选择目标公会G1，已记录实际公会ID；账号自身启用，期间没有其他登录、退出或网络故障',target],steps:['进入当前所选公会首页','查看当前页面'],result:'当前页面为公会登录页'}];
 if(end==='guild'&&r.规则标识==='BR-33EDC8D6AE8FFF')rows=[{observe:'guild-switch.html',role:'公会长',description:'验证非当前公会停用后仍能进入公会选择',point:'其他正常公会的会话保持',pre:['公会长已登录，同时可管理目标公会G1及另一正常公会G2；G1、G2均已记录不同实际ID，当前已选择G2，账号自身启用，期间无其他登录或权限变化',target],steps:['进入当前公会G2首页','点击切换公会','查看当前页面'],result:'当前页面为选择公会'}];
 return rows.map(row=>{
  assert(r.来源.some(e=>e.SHA256===hash));
  const isTrigger=end==='admin',proof=[stopProof,...x.规则.filter(q=>q.页面[0]==='guild-home.html'&&q.条款.includes('切换公会')).flatMap(q=>q.来源)];
  const review='依据当前MainBasis公会启停、用户端隐藏与公会端会话规则。各端绑定同一实际公会ID，用户或公会长不执行后台命令；当前所选公会与其他正常公会分开准备。初始列表已包含该公会，排除未被配置展示造成的假阴性；搜索只要求排除目标ID，不假定其他模糊匹配结果为空。后台停用不等于主播关系无效，未据此预期主播、正在直播、运营账号或虚拟金币失效，这些明确不受影响的分支继续独立保留。仅核对本条可观察结果，不宣称真实环境已运行。';
  const p=currentDesign(r,index.页面[row.observe],{description:row.description,point:row.point,pre:[...row.pre,...(!isTrigger?[`${action}；${timing}`]:[])],steps:row.steps,result:row.result,role:row.role,priority:'P1',priorityReason:'公会停用后的状态、用户可见性与管理会话隔离',type:'业务流程',state,proof,review});
  p.页面=[row.observe];p.状态转换标识=id;p.投影类型=isTrigger?'触发动作':'结果观察';p.投影依据=isTrigger?{触发操作步骤:stopSteps,结果观察端:['管理后台','用户App','公会App']}:{共同对象准备:target,本端观察步骤:row.steps.at(-1),结果观察端:[page.endName]};
  if(!isTrigger)p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:action,时点:timing,共同对象:state.共同业务对象,证据:[r.来源.length]}];
  selectPreparation(p,p.用例契约.前置条件.map((条件,i)=>({条件,用途:!isTrigger&&i===p.用例契约.前置条件.length-1?'环境能力':i===0?'入口权限':'状态隔离',必要性:i===0?'绑定本端实际查看角色及登录、选择或初始可见性条件':'绑定同一实际公会及启停前状态，排除其他账号、配置、权限或会话事件对本条结果的影响',关联步骤:[1]})),{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
 });
};}
for(const end of ['admin','user','guild']){console.log(end,await publishSourceContracts(base+'/'+end,author(end),base+'/author-resumed-guild-disable-projections.mjs'));const{refineContracts}=await import('./refine-source-contracts.mjs');console.log(await refineContracts(end,()=>undefined));}
await assertGeneratorPreflightCurrent(process.cwd(),check);
const roots=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const sp=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=roots.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
