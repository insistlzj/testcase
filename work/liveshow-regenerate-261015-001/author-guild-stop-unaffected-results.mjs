import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/author-guild-stop-unaffected-results.mjs',formal='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(formal),lines=bytes.toString().split(/\r?\n/),hash=fingerprint(bytes),check=await runGeneratorPreflight(process.cwd());
assert(lines[22458].includes('主播关系、主播身份、直播权限、正在进行的直播、运营账号和虚拟金币均不受影响'));
const overview={路径:formal,SHA256:hash,位置:'MainBasis统一需求文档.md:22459',原文:lines[22458],证据类型:'已登记系统概要'};
const state={共同业务对象:'目标公会G1（已记录实际ID）',来源状态:'启用',触发动作:'平台管理员确认停用目标公会G1',执行角色:'平台管理员',操作端:'管理后台',目标状态:'停用',观察端:['管理后台','用户App','公会App']},stateId='ST-'+fingerprint(state).slice(0,16).toUpperCase();
const target='目标公会G1当前启用，已记录实际ID和唯一公会名称；只停用G1，不修改主播账号、认证、关系、直播权限、运营账号状态或余额';
const stop=['进入已记录目标公会G1的详情','点击停用公会','点击确认'];
const review='公会停用和账号、主播关系、直播权限是独立状态。当前系统概要明确列出不受影响的对象，因此停用公会不能作为公会无效关系的反例。各场景先绑定同一实际公会、主播场次或运营账号，停用后进入本端确有的观察页重新读取单一字段；不从旧页面还在显示推断直播存活，不从余额未变推断所有运营功能均可用。非目标因素与并发余额变化被逐项排除。仅补这些确定结果，不声明公会停用全部业务闭环。';
function author(end){return(r,page,x,index)=>{
 let rows=[];
 if(end==='admin'&&r.规则标识==='BR-3D7C96F9A5EE5D')rows=[
  {page:'admin-live-detail.html',point:'停用公会的当前直播状态',description:'验证公会停用不结束主播当前场次',pre:['目标公会G1的已认证主播H1正在进行直播场次S1，已记录主播实际ID、场次实际ID；无主动下播、强制关播、断流或其他权限变更'],steps:['进入直播场次列表','点击重置','输入已记录的直播场次S1完整ID','点击查询','打开场次S1的详情','查看直播状态'],result:'场次S1的直播状态为直播中',proof:['BR-1261DC1E6A3B39','BR-BF1F7199315011','BR-61C7D84B10F5A3']},
  {page:'admin-host-list.html',point:'停用公会的主播关系',description:'验证公会停用后主播保留原公会关系',pre:['目标公会G1有认证通过的主播H1，已记录主播实际ID；H1当前所属公会为G1，无入会、退会或重新审核操作'],steps:['进入主播列表','点击重置','输入已记录的主播H1完整ID','点击查询','查看H1所在行的公会'],result:'主播H1所属公会仍为已记录的G1',proof:['BR-BAEC077B65FCA9']},
  ...['平台','公会'].map(side=>({page:'admin-host-list.html',point:`停用公会的${side}直播权限`,description:`验证公会停用后${side}直播权限保持开启`,pre:['目标公会G1有认证通过的主播H1，已记录主播实际ID；H1账号正常且当前关系有效，平台与公会直播权限均开启，无其他权限、账号或关系变更'],steps:['进入主播列表','点击重置','输入已记录的主播H1完整ID','点击查询',`查看H1开播权限列中的${side}权限`],result:`主播H1的${side}直播权限为开启`,proof:['BR-E24EE6D5E47ED4']})),
  {page:'admin-operation-accounts.html',point:'停用公会的运营账号状态',description:'验证公会停用不改变运营账号启用状态',pre:['目标公会G1有启用的运营账号O1，已记录O1实际系统ID与完整登录账号；没有账号启停或权限变更'],steps:['进入运营账号列表','点击重置','输入已记录的运营账号O1完整登录账号','点击查询','查看O1的账号状态'],result:'运营账号O1的账号状态为启用',proof:['BR-FB7974967BAD5E','BR-7FCB76CD34ABE0']},
  {page:'admin-operation-account-detail.html',point:'停用公会的虚拟金币余额',description:'验证公会停用不扣减运营账号虚拟金币',pre:['目标公会G1有运营账号O1，已记录实际系统ID和完整登录账号；O1累计已发放150虚拟金币、成功消费50虚拟金币，当前余额100，期间无发币、送礼、退款或余额调整'],steps:['进入运营账号列表','点击重置','输入已记录的运营账号O1完整登录账号','点击查询','打开O1详情','查看虚拟金币余额'],result:'运营账号O1的虚拟金币余额为100',proof:['BR-2B717F301C2E04','BR-97DB85E3174339']}
 ];
 if(end==='user'&&r.规则标识==='BR-18B21B61409023')rows=[{page:'live-room-host.html',point:'停用公会后的正常开播',description:'验证公会停用后主播仍可开启普通直播',pre:['主播H1已登录，账号正常、认证通过、当前归属目标公会G1且关系有效，平台与公会直播权限均开启；当前没有进行中的场次','相机和麦克风权限已授予；平台已启用普通房及至少一个直播分类，执行前记录本轮实际可用分类名称'],steps:['进入开播设置','输入直播主题公会停用开播核对','选择已记录的本轮可用分类','选择普通房','点击确认','点击开始直播','查看3秒倒计时结束后的页面'],result:'当前页面为直播间主播视角',proof:['BR-8F5A97A13B735A','BR-E644BEA40F2636','BR-6545F02A8F1B48','BR-088FF1239C1D50']}];
 return rows.map(row=>{assert(r.来源.every(e=>e.SHA256===hash));const admin=end==='admin',timing='本端第1步完成后、第2步开始前，配合平台管理员停用已记录实际ID的目标公会G1；确认停用成功，其余准备状态不变';
  const steps=admin?[...stop,...row.steps]:row.steps,pre=[admin?'平台管理员已登录并具有公会启停及本条数据查看权限':'主播H1使用用户App操作，仅观察本端结果',target,...row.pre,...(!admin?[timing]:[])];
  const filterLines=end==='admin'?[15458,15900,21332]:[];
  const proof=[overview,...x.规则.filter(q=>row.proof.includes(q.规则标识)||q.规则标识==='BR-E99CAD905A2E78').flatMap(q=>q.来源),...filterLines.map(line=>({路径:formal,SHA256:hash,位置:`MainBasis统一需求文档.md:${line}`,原文:lines[line-1],证据类型:'目标端查询入口定位，仅证明操作路径'}))];
  const p=currentDesign(r,index.页面[row.page],{description:row.description,point:row.point,pre,steps,result:row.result,role:admin?'平台管理员':'主播',priority:'P1',priorityReason:'公会级停用必须与主播业务及运营资金隔离',type:'业务流程',state,proof,review});p.页面=[row.page];p.状态转换标识=stateId;p.投影类型=admin?'触发动作':'结果观察';p.投影依据=admin?{触发操作步骤:stop,结果观察端:['管理后台']}:{共同对象准备:target,本端观察步骤:steps.at(-1),结果观察端:['用户App']};
  if(!admin)p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:'停用已记录实际ID的目标公会G1',时点:timing,共同对象:state.共同业务对象,证据:[r.来源.length]}];
  selectPreparation(p,pre.map((条件,i)=>({条件,用途:!admin&&i===pre.length-1?'环境能力':i===0?'入口权限':'状态隔离',必要性:i===0?'限定本端实际执行者和所需入口权限':'绑定同一实际业务对象及本条独立观察的初始状态，排除其他权限和余额或场次变化',关联步骤:[1]})),{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;});
};}
for(const end of ['admin','user']){console.log(end,await publishSourceContracts(base+'/'+end,author(end),script));console.log(await refineContracts(end,()=>undefined));}
await assertGeneratorPreflightCurrent(process.cwd(),check);
const root=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));for(const end of ['user','guild','admin']){const p=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(p));s.状态转换=root.状态转换;await fs.writeFile(p,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
