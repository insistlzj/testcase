import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 const out=[],base=['普通用户U1本人正常登录且已设置有效密码Old1234!；本人已绑定马来西亚手机号+60123456789及邮箱qa001@example.test；账号正常，不处于注销冷静期；没有并发密码或联系方式变更，当前界面中文','重置及随后登录服务正常；本条只触发验证码或确认密码的指定校验错误，不触发网络异常'];
 const add=(point,pre,steps,result,pages=[r.页面[0]])=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:'验证本人密码重置的身份校验失败后保留输入及原有效登录凭据',用例类型:point.includes('隐藏完整')||point.includes('六十秒')?'功能需求':'异常用例',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-7940F648BE546F')for(const channel of ['手机号','邮箱'])for(const kind of ['错误','失效','已使用']){
  const state=kind==='错误'?'本次向当前选中联系方式发出的有效验证码为534621，输入123456不匹配':kind==='失效'?'当前选中联系方式此前收到的验证码123456已超过其实际有效期，验证服务当前将其判定为失效；不约定未明确的有效期分钟数':'当前选中联系方式的验证码123456已在此前成功重置请求中使用，当前有效密码已为Old1234!，该码不能再次用于重置';
  const pre=[`本条选中本人已绑定${channel}验证；${state}`],fill=['进入本人忘记密码页',`点击${channel}验证方式`,'清空验证码输入框','输入验证码123456','清空新密码输入框','输入新密码New1234!','清空确认新密码输入框','输入确认新密码New1234!','点击重置密码按钮'];
  for(const [field,show,result]of [['验证码',[],'验证码输入框仍为123456'],['确认新密码',['点击确认新密码输入框的显示按钮'],'确认新密码输入框仍为New1234!']])add(`重置${channel}验证码${kind}保留${field}`,pre,[...fill,...show,`查看${field}输入框`],result);
  if(channel==='邮箱')add(`重置邮箱验证码${kind}保留新密码`,pre,[...fill,'点击新密码输入框的显示按钮','查看新密码输入框'],'新密码输入框仍为New1234!');
  const login=channel==='手机号'?['点击手机号登录入口','点击使用密码登录按钮','点击选择国家或地区区号入口','选择马来西亚+60','输入手机号123456789']:['点击邮箱登录入口','点击使用密码登录按钮','输入邮箱qa001@example.test'];
  add(`重置${channel}验证码${kind}后原密码仍可登录`,pre,[...fill,'进入本人设置页','点击退出登录入口','点击退出登录确认按钮',...login,'勾选用户协议和隐私政策','输入密码Old1234!','点击继续按钮','查看当前页面'],'当前页面为用户首页',['account-password-reset.html','account-password-change.html','settings.html','auth-login-register.html',channel==='手机号'?'auth-phone-login.html':'auth-email-login.html']);
 }
 if(r.规则标识==='BR-DF856E29C2A84A')for(const channel of ['手机号','邮箱']){const raw=channel==='手机号'?'+60123456789':'qa001@example.test';add(`忘记密码${channel}隐藏完整联系方式`,[],['进入本人忘记密码页',`点击${channel}验证方式`,'查看当前选中联系方式的展示'],`联系方式展示不包含完整${channel}${raw}`);}
 if(r.规则标识==='BR-794CAA9F961B31')for(const channel of ['手机号','邮箱'])add(`重置${channel}验证码六十秒后允许再获取`,['验证码发送服务正常；当前获取验证码按钮未处于倒计时，尚未点击本次获取'],['进入本人忘记密码页',`点击${channel}验证方式`,'点击获取验证码按钮','等待本次60秒倒计时结束','查看获取验证码按钮可用状态'],'获取验证码按钮恢复可点击状态');
 if(r.规则标识==='BR-8842F5D198F985')for(const channel of ['手机号','邮箱'])add(`重置${channel}两次密码不一致显示提示`,[`本次当前选中${channel}有效验证码为534621，尚未使用；无其他校验错误`],['进入本人忘记密码页',`点击${channel}验证方式`,'输入验证码534621','输入新密码New1234!','输入确认新密码Different1234!','点击重置密码按钮','查看密码校验提示'],'出现两次密码不一致的提示');
 if(r.规则标识==='BR-7A2CC98359C28C')for(const channel of ['手机号','邮箱']){
  const item={执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(['account-password-set.html']),验证子项:`设置${channel}两次密码不一致显示提示`,场景:'验证尚未设置密码的本人确认密码与新密码不一致时反馈校验错误',用例类型:'异常用例',用例契约:{前置条件:[`普通用户U1本人正常登录但尚未设置密码，已绑定手机号+60123456789及邮箱qa001@example.test；当前选中${channel}的验证码534621有效且未使用，服务正常，没有并发设置密码或联系方式变更`],操作步骤:['进入本人设置密码页',`点击${channel}验证方式`,'输入验证码534621','输入新密码New1234!','输入确认密码Different1234!','点击完成按钮','查看密码校验提示'],预期结果:['出现两次密码不一致的提示']}};out.push(item);
 }
 for(const item of out)if(item.验证子项.endsWith('后原密码仍可登录')){item.页面=['live-plaza.html',...item.入口证据.map(e=>e.页面).filter(Boolean)];item.页面=[...new Set(item.页面)];item.入口=index.页面['live-plaza.html'].file;item.入口证据.push(...currentPageEvidence(['live-plaza.html']));}
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-password-reset-observable-failure-results.mjs`)));
