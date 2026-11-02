import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentDesign} from './reviewed-current-design.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',check=await runGeneratorPreflight(process.cwd()),roots=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));
function author(r,page,extraction,index){
 const rows=[];
 if(r.规则标识==='BR-37E4994D36E6EB')rows.push({id:'ST-301AE7398E989579',observe:'auth-login-register.html',role:'用户',description:'验证账号封禁后旧会话不能进入我的页面',point:'账号封禁的既有会话入口结果',pre:['用户账号U1对应已记录实际ID的正常账号，用户App当前会话有效且已进入首页；未申请注销，没有其他登录、退出或网络故障'],steps:['进入当前已登录首页','点击我的','查看当前页面'],result:'当前页面为登录与注册页',extra:extraction.规则.filter(x=>x.页面[0]==='live-plaza.html'&&x.条款.includes('游客点击')).flatMap(x=>x.来源)});
 if(r.规则标识==='BR-982931DFFE0618')rows.push({id:'ST-301AE7398E989579',observe:'auth-login-register.html',role:'用户',description:'验证账号封禁后重新授权显示封禁提示',point:'封禁账号的登录反馈',pre:['用户账号U1对应已记录实际ID的正常既有账号，已绑定可正常完成授权的Google账号；当前位于登录页，未申请注销，第三方授权服务正常'],steps:['进入登录与注册页','勾选用户协议和隐私政策','点击使用Google账号','确认已绑定Google账号的授权','查看登录反馈提示'],result:'显示“账号已被封禁”提示'});
 if(r.规则标识==='BR-989E87704B0F20')rows.push({id:'ST-DA6316740755E74A',observe:'live-plaza.html',role:'用户',description:'验证解封后的既有账号授权登录进入首页',point:'账号解封的重新登录结果',pre:['用户账号U1对应已记录实际ID的封禁既有账号，已绑定可正常完成授权的Google账号；未注销、未处于注销冷静期，第三方授权服务正常'],steps:['进入登录与注册页','勾选用户协议和隐私政策','点击使用Google账号','确认已绑定Google账号的授权','查看当前页面'],result:'当前页面为首页'});
 if(r.规则标识==='BR-CC1FFB3F98E37C'){
  const common={id:'ST-F8CE93CD4FDFD80B',role:'主播',pre:['主播已登录且正在其当前场次直播，已记录主播实际ID和实际场次ID；期间没有其他关播、权限变化、账号状态变化或断流']};
  rows.push({...common,observe:'live-room-host.html',description:'验证后台强制关播后主播端显示关闭提示',point:'强制关播的主播端通知',steps:['进入已记录场次的主播直播间','查看关播提示'],result:'关播提示说明本场直播已被关闭'});
  rows.push({...common,observe:'live-end-host.html',description:'验证确认强制关播提示后进入直播结束页',point:'强制关播确认后的页面去向',steps:['进入已记录场次的主播直播间','点击关播提示中的确认','查看当前页面'],result:'当前页面为直播结束页'});
 }
 return rows.map(row=>{
  const root=roots.状态转换.find(s=>s.状态转换标识===row.id);assert(root);
  const {状态转换标识,证据,关联场景,...state}=root;assert.equal('ST-'+fingerprint(state).slice(0,16).toUpperCase(),row.id);
  const action=`配合管理员在管理后台对已记录共同对象执行“${root.触发动作}”`,timing='本端第1步完成后、第2步开始前完成，配合人员核对处置成功；此期间本端不执行其他操作';
  const proof=[...证据,...(row.extra||[])],review='复用已建立的共同业务对象状态转换，用户或主播只执行本端操作。管理员处置单列为外部配合并绑定同一实际账号或场次，不让观察者伪装成管理员。封禁用例仅证明入口拦截及明确登录反馈，未证明所有在途请求均拒绝；解封用例排除注销冷静期，不改变原截止规则；强制关播仅断言已有提示与确认后的去向，不推断其他端已完成投影。';
  const p=currentDesign(r,index.页面[row.observe],{description:row.description,point:row.point,pre:[...row.pre,`${action}；${timing}`],steps:row.steps,result:row.result,role:row.role,priority:'P1',priorityReason:'账号可用性及强制关播对用户会话和当前场次的影响',type:'业务流程',state,proof,review});
  p.页面=[row.observe];p.状态转换标识=row.id;p.投影类型='结果观察';p.投影依据={共同对象准备:'将状态基线的示例对象绑定上述已记录实际账号ID或场次ID，外部人员和本端使用同一对象',本端观察步骤:row.steps.at(-1),结果观察端:['用户App']};
  p.外部配合=[{角色:'平台管理员',端:'管理后台',动作:action,时点:timing,共同对象:root.共同业务对象,证据:[r.来源.length]}];
  selectPreparation(p,p.用例契约.前置条件.map((条件,i)=>({条件,用途:i===p.用例契约.前置条件.length-1?'环境能力':'状态隔离',必要性:i===p.用例契约.前置条件.length-1?'处置由后台角色完成，缺少同对象配合不能观察本转换':'确定已记录真实对象及转换前状态，排除其他失效或关播原因',关联步骤:[1]})),{删去条件的影响:review,优先级判断:p.优先级依据});recordPreparationReview(p,review);return p;
 });
}
console.log(await publishSourceContracts(base+'/user',author,base+'/author-resumed-user-state-projections.mjs'));await assertGeneratorPreflightCurrent(process.cwd(),check);
const{refineContracts}=await import('./refine-source-contracts.mjs');console.log(await refineContracts('user',()=>undefined));
const current=JSON.parse(await fs.readFile(base+'/reviewed-state-transitions.json'));
for(const end of ['user','guild','admin']){const sp=base+'/'+end+'/state-transition-baseline.json',s=JSON.parse(await fs.readFile(sp));s.状态转换=current.状态转换;await fs.writeFile(sp,JSON.stringify(s,null,2)+'\n');const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}
