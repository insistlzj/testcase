import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const k=r.页面[0],t=r.条款,out=[],proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const source=[...proof('settings.html',/退出登录|倒计时|冷静期内重新登录/),...proof('views/auth-login-register/deletion-cooling.html',/取消注销|冷静期内保留/),...proof('auth-phone-login.html',/账号和密码|协议|登录成功|进入首页/)];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'用户',目标端:'用户App',页面:[k.startsWith('views/')?'auth-login-register.html':k],入口:index.页面[k.startsWith('views/')?'auth-login-register.html':k].file,用例契约:{前置条件:['执行角色为普通用户U1，用户ID1001，正常账号已绑定马来西亚+60的手机号123456789，已设置有效密码Old1234!，当前界面中文',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证注销申请流程中${point}的业务结果`,用例类型:'业务流程',入口证据:source,...extra});
 const login=['点击手机号登录入口','选择马来西亚+60','选择密码登录方式','输入手机号123456789','输入当前有效密码Old1234!','选择同意当前版本用户协议和隐私政策','点击继续按钮'];
 if(k==='settings.html'&&t==='倒计时结束 -> 提交注销申请，记录七日后的最终删除时间，展示提交结果并退出到登录与注册页')add('注销倒计时完成后退出登录', ['U1真实金币余额99，无待处理状态；当前已在本人设置页，注销确认流程符合实际余额条件，服务正常'],['点击注销账号入口','点击确认注销按钮','等待10秒倒计时完成','查看当前页面'],'进入登录与注册页',{页面:['auth-login-register.html'],入口:index.页面['auth-login-register.html'].file,状态转换:{共同业务对象:'用户注销申请',来源状态:'未申请注销',触发动作:'确认后倒计时完成并提交注销申请',执行角色:'用户',操作端:'用户App',目标状态:'七日冷静期内',观察端:['用户App']}});
 if(k==='settings.html'&&t==='点击取消 -> 停止倒计时，不提交申请')add('倒计时内取消后正常重新登录',['U1真实金币余额99；当前注销确认后的10秒倒计时刚开始，还剩至少8秒，注销申请尚未提交'],['点击倒计时弹窗的取消按钮','点击退出登录入口','点击退出登录确认按钮',...login,'查看登录结果'],'进入首页',{页面:['live-plaza.html'],入口:index.页面['live-plaza.html'].file});
 if(k==='views/auth-login-register/deletion-cooling.html'&&t==='点击取消注销 -> 清除待注销状态并直接登录'){
  const pre=['U1于2026年10月12日10:00已成功提交注销申请，当前受控业务时刻为2026年10月13日10:00，仍在七日冷静期内','当前正在登录与注册页的U1冷静期提示中，本次取消注销请求成功'];
  add('冷静期取消注销直接登录',pre,['点击取消注销按钮','查看当前页面'],'进入首页',{页面:['live-plaza.html'],入口:index.页面['live-plaza.html'].file,状态转换:{共同业务对象:'用户注销申请',来源状态:'七日冷静期内',触发动作:'用户成功取消注销',执行角色:'用户',操作端:'用户App',目标状态:'已取消注销',观察端:['用户App']}});
  add('取消注销后金币资产保留',[...pre,'U1申请前真实金币99；申请后没有其他收支'],['点击取消注销按钮','进入本人我的页面','查看真实金币余额'],'真实金币余额为99',{页面:['profile.html'],入口:index.页面['profile.html'].file,入口证据:[...source,...proof('profile.html',/当前账号可用金币|金币资产/)]});
  add('取消注销后好友关系保留',[...pre,'申请前U2用户ID2002为U1唯一好友；申请后无主动删除或拉黑事件'],['点击取消注销按钮','进入消息中心','点击好友列表入口','查看当前好友列表'],'好友列表包含用户ID2002',{页面:['friend-list.html'],入口:index.页面['friend-list.html'].file,入口证据:[...source,...proof('friend-list.html',/有效好友|当前用户/)]});
  add('取消注销后续登录不再出现冷静期提示',pre,['点击取消注销按钮','进入本人设置页','点击退出登录入口','点击退出登录确认按钮',...login,'查看当前登录结果'],'进入首页',{页面:['live-plaza.html'],入口:index.页面['live-plaza.html'].file});
 }
 if(k==='views/auth-login-register/deletion-cooling.html'&&t==='注销申请提交时间加七日，格式为 MM/DD HH:mm')add('注销冷静期截止时间加七日',['U1已在2026年10月12日10:00成功提交注销申请，当前业务时区与该时间相同，业务时刻为10月13日10:00；当前U1的冷静期提示已显示'],['查看可取消截止时间'],'可取消截止时间显示10/19 10:00');
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-deletion-lifecycle-results.mjs`)}));
