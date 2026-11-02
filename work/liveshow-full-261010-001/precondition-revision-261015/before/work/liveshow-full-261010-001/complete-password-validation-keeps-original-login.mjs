import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['BR-8842F5D198F985','BR-557E44D64135AF'].includes(r.规则标识))return [];
 const out=[];
 for(const channel of r.规则标识==='BR-557E44D64135AF'?['手机号']:['手机号','邮箱']){
  const reset=r.规则标识==='BR-8842F5D198F985',pre=['普通用户U1本人正常登录，当前有效密码Old1234!，已绑定马来西亚手机号+60123456789及邮箱qa001@example.test；当前语言中文，账号正常且不在注销冷静期；没有并发密码或联系方式变更，修改、重置及登录服务正常'];
  if(reset)pre.push(`本次选择本人${channel}，验证码534621有效且尚未使用；只触发两次新密码不一致，不触发其他校验错误`);
  const fill=reset?['进入本人忘记密码页',`点击${channel}验证方式`,'清空验证码输入框','输入验证码534621','清空新密码输入框','输入新密码New1234!','清空确认新密码输入框','输入确认新密码Different1234!','点击重置密码按钮']:['进入本人修改密码页','输入当前密码Wrong1234!','输入新密码New1234!','输入确认新密码New1234!','点击保存按钮'];
  const login=channel==='手机号'?['点击手机号登录入口','点击使用密码登录按钮','点击选择国家或地区区号入口','选择马来西亚+60','输入手机号123456789']:['点击邮箱登录入口','点击使用密码登录按钮','输入邮箱qa001@example.test'];
  const pages=['live-plaza.html','settings.html','account-password-change.html','account-password-reset.html','auth-login-register.html',channel==='手机号'?'auth-phone-login.html':'auth-email-login.html'];
  out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:index.页面['live-plaza.html'].file,页面:pages,入口证据:currentPageEvidence(pages),验证子项:reset?`重置${channel}两次密码不一致后原密码仍可登录`:'当前密码错误后原手机号密码仍可登录',场景:'验证本人密码校验未通过时原有效密码继续用于本人登录',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[...fill,'进入本人设置页','点击退出登录入口','点击退出登录确认按钮',...login,'勾选用户协议和隐私政策','输入密码Old1234!','点击继续按钮','查看当前页面'],预期结果:['当前页面为用户首页']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-password-validation-keeps-original-login.mjs`)));
