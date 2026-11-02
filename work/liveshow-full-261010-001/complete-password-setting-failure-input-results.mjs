import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-063D902675D47C')return [];
 const out=[];
 for(const channel of ['手机号','邮箱'])for(const kind of ['错误','失效','已使用']){
  const state=kind==='错误'?'当前选中联系方式的本次有效验证码为534621，123456不匹配':kind==='失效'?'当前选中联系方式的验证码123456已过其实际有效期，当前验证服务将该码判定为失效；不约定有效期分钟数':'当前选中联系方式的验证码123456已被验证服务标记为已使用，不能再次验证；本条测试账号登录密码尚未设置';
  const pre=[`普通用户U1本人正常登录且尚未设置密码，已绑定手机号+60123456789及邮箱qa001@example.test；当前语言中文，账号正常且不在注销冷静期，没有并发密码或联系方式变更`,`本条选择本人已绑定${channel}；${state}；服务及网络正常，不触发其他校验错误`],fill=['进入本人设置密码页',`点击${channel}验证方式`,'清空验证码输入框','输入验证码123456','清空新密码输入框','输入新密码New1234!','清空确认密码输入框','输入确认密码New1234!','点击完成按钮'];
  const add=(field,show,result,pages=['account-password-set.html'])=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:pages[0]==='settings.html'?index.页面['settings.html'].file:page.file,页面:pages,入口证据:currentPageEvidence(pages),验证子项:`设置${channel}验证码${kind}保留${field}`,场景:'验证本人设置密码时验证码校验失败，具体输入字段保持本次内容',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[...fill,...show,`查看${field}输入框`],预期结果:[result]}});
  add('验证码',[],'验证码输入框仍为123456');
  add('确认密码',['点击确认密码输入框的显示按钮'],'确认密码输入框仍为New1234!');
  if(channel==='邮箱')add('新密码',['点击新密码输入框的显示按钮'],'新密码输入框仍为New1234!');
  if(channel==='邮箱')out.push({执行角色:'普通用户U1本人',目标端:'用户App',入口:index.页面['settings.html'].file,页面:['settings.html','account-password-set.html'],入口证据:currentPageEvidence(['settings.html','account-password-set.html']),验证子项:`设置邮箱验证码${kind}后密码仍未设置`,场景:'验证本人邮箱验证码校验失败后，设置页密码状态不发生变化',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[...fill,'点击设置密码页返回按钮','查看本人设置页登录密码状态'],预期结果:['本人设置页登录密码状态显示未设置']}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-password-setting-failure-input-results.mjs`)));
