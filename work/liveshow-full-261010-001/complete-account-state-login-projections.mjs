import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||!['| 正常 | 可登录用户APP|','| 封禁 | 不管是否有主播身份，均无法登录用户APP|'].includes(r.条款))return [];
 const out=[],banned=r.条款.includes('封禁');
 for(const identity of ['普通用户','主播'])for(const method of ['手机号','邮箱']){
  const key=method==='手机号'?'auth-phone-login.html':'auth-email-login.html';
  const steps=['从用户App登录入口进入'+method+'登录页','点击使用密码登录按钮',...(method==='手机号'?['点击选择国家或地区区号入口','选择马来西亚+60','输入手机号123456789']:['输入邮箱qa1001@example.test']),'输入有效密码Old1234!','勾选用户协议和隐私政策','点击继续按钮','查看是否进入已登录首页'];
  out.push({执行角色:identity,目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:`${identity}${method}${banned?'封禁拒绝登录':'正常账号允许登录'}`,场景:`验证${identity}身份账号通过${method}密码登录时遵循${banned?'封禁':'正常'}账号状态`,用例类型:banned?'异常用例':'业务流程',用例契约:{前置条件:[`执行者为${identity}U1本人，用户ID1001，当前用户App未登录，账号状态为${banned?'封禁':'正常'}，账号不处于注销冷静期`,identity==='主播'?'U1具有已通过的主播认证与有效公会关系，直播权限原为开启；本条只验证账号登录，不执行开播':'U1未获得主播身份',`U1绑定${method==='手机号'?'手机号+60 123456789':'邮箱qa1001@example.test'}，当前有效密码Old1234!；凭证验证服务与网络正常，不触发密码错误、请求超时或限流`],操作步骤:steps,预期结果:[banned?'不能进入用户App已登录首页':'进入用户App已登录首页']},入口证据:extraction.规则.filter(x=>x.页面[0]===key&&/密码登录|协议均有效|登录成功/.test(x.条款)).flatMap(x=>x.来源)});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-account-state-login-projections.mjs`)}));
