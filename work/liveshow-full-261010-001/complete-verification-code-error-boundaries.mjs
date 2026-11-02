import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['auth-phone-login.html','auth-email-login.html'].includes(r.页面[0])||r.字段!=='验证码'||r.条款!=='连续错误 5 次后当前验证码失效')return [];
 const phone=r.页面[0]==='auth-phone-login.html',contact=phone?'手机号':'邮箱';
 return [{执行角色:'普通用户',目标端:'用户App',页面:['live-plaza.html'],入口:index.页面['live-plaza.html'].file,验证子项:`${contact}四次错误后正确验证码可登录`,场景:`验证${contact}验证码在尚未达到五次错误门槛时仍可使用`,用例类型:'逻辑校验',用例契约:{前置条件:['普通用户U1本人账号正常，未登录且不在注销冷静期，服务与网络正常',phone?'U1绑定手机号+60 123456789':'U1绑定邮箱qa1001@example.test','本次有效验证码为123456，已连续提交错误验证码000000四次，尚未重新获取或成功使用验证码；由测试工具控制验证码校验业务时钟，后续本条提交时距验证码发出2分钟，未超过5分钟有效期'],操作步骤:[`进入${contact}验证码登录页`,...(phone?['点击选择国家或地区区号入口','选择马来西亚+60','输入手机号123456789']:['输入邮箱qa1001@example.test']),'输入正确验证码123456','勾选用户协议和隐私政策','点击继续按钮','查看登录结果'],预期结果:['进入用户App已登录首页']},入口证据:extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/登录成功|默认使用|默认使用短信|协议均有效/.test(x.条款)).flatMap(x=>x.来源)}];
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-verification-code-error-boundaries.mjs`)}));
