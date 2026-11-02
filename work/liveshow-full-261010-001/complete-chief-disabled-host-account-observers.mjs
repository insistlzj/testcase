import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-97027E2A91FB03'||page.endName!=='用户App')return [];
 const action='将G1的公会长C1账号状态设为停用并保存管理账号',proof=currentPageEvidence(['auth-phone-login.html','auth-country-select.html','profile.html','live-plaza.html','admin-guild-detail.html']);
 const pre=['主播H1(ID2001，AlphaHost)账号正常，绑定本人手机号+60123456789，已设置有效密码Old1234!；已认证并在启用公会G1，当前未开播且本设备未登录；不处于封禁或注销冷静期',
 '公会长C1为G1的管理账号；G1公会状态保持启用，H1账号、当前有效公会关系及直播权限没有变更；手机号验证、协议、登录和个人资料查询服务正常，无并发退出或其他设备登录',
 `外部配合：平台管理员P1在管理后台${action}；操作成功并同步后H1才执行本条登录；没有停用G1公会或H1主播账号`];
 const login=['进入手机号登录页面','点击使用密码登录按钮','点击选择国家或地区区号入口','选择马来西亚+60','清空手机号输入框','输入手机号123456789','清空密码输入框','输入密码Old1234!','勾选用户协议和隐私政策','点击继续按钮'];
 return [
  ['C1账号停用后本会H1仍可登录用户App','live-plaza.html',[...login,'查看登录后的当前页面'],'当前页面为用户App首页'],
  ['C1账号停用后H1登录仍使用原账号','profile.html',[...login,'进入本人我的页面','查看本人用户ID'],'本人用户ID仍为2001']
 ].map(([point,key,steps,result])=>({执行角色:'主播H1本人',目标端:'用户App',页面:[key],入口:index.页面[key].file,入口证据:proof,验证子项:point,场景:'验证仅停用公会长管理账号不限制名下主播账号登录',用例类型:'业务流程',外部配合:[{角色:'平台管理员',端:'管理后台',动作:action,时点:'H1执行本条用户App登录之前',共同对象:'G1的公会长C1账号与名下主播H1账号',证据:[...r.来源,...proof].map((_,i)=>i)}],用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-chief-disabled-host-account-observers.mjs`)));
