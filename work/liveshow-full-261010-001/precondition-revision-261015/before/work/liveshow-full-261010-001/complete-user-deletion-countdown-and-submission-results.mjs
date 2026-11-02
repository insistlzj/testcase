import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.页面[0]!=='settings.html')return [];
 const out=[],proof=currentPageEvidence(['settings.html','auth-login-register.html','views/auth-login-register/deletion-cooling.html']);
 const pre=['普通用户U1本人正常登录当前用户App，实际金币余额50金币，尚未申请注销；无并发收支或账号操作','U1已绑定本人Google账号，后续使用该原Google账号授权；授权与账号服务正常，本条始终使用同一设备','当前在本人设置页，只点击一次注销入口，按实际余额进入可确认情境，不把原型余额交替演示作为业务判定'];
 const start=['点击注销账号入口','点击确认注销按钮'];
 const relogin=['勾选当前版本用户协议和隐私政策','点击Google登录入口','完成U1原Google账号的有效授权'];
 const add=(point,steps,result,extra=[],observer='settings.html')=>out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[observer,'settings.html'],入口:page.file,入口证据:proof,验证子项:point,场景:`验证本人注销流程的${point}`,用例类型:'业务流程',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-F9CC50DFEE7EFF')add('确认注销后初始倒计时为十秒',[...start,'查看本次新弹窗的初始倒计时'],'本次注销弹窗的初始倒计时为10秒');
 if(r.规则标识==='BR-F9CC50DFEE7EFF')add('确认注销后倒计时自动递减至零',[...start,'查看本次新弹窗的倒计时直至归零'],'本次注销倒计时自动从10秒递减到0秒');
 if(r.规则标识==='BR-EB1393B8423144'){
  add('倒计时结束自动展示注销提交结果',[...start,'查看本次倒计时直至自动结束','查看本次注销申请提交结果'],'展示本次注销申请的提交结果');
  add('本人倒计时提交后重新授权进入冷静期',[...start,'查看本次倒计时直至自动结束','查看提交结果及返回的登录与注册页',...relogin,'查看本次账号登录结果'],'显示U1本次注销申请的冷静期可操作弹窗',[],'auth-login-register.html');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-deletion-countdown-and-submission-results.mjs`)));
