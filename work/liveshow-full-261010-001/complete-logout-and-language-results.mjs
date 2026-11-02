import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;
 if(k!=='settings.html')return out;
 const proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['普通用户U1已登录当前设备，账号正常且未申请注销',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证账号设置中${point}时的实际结果`,用例类型:'业务流程',...extra});
 if(t==='退出登录 -> 二次确认')add('退出登录先显示二次确认',['当前处于本人设置页'],['点击退出登录入口','查看退出登录确认弹窗'],'页面展示退出登录二次确认弹窗');
 if(t==='确认后返回登录页')add('退出登录确认返回登录入口',['当前处于本人设置页'],['点击退出登录入口','点击确认退出按钮','查看当前页面'],'当前页面为登录与注册页',{页面:['auth-login-register.html'],入口:index.页面['auth-login-register.html'].file,入口证据:proof('auth-login-register.html',/手机号|邮箱/)});
 if(t==='退出登录只清除当前设备登录会话，不删除账号和资产'){
  const pre=['U1用户ID1001，绑定手机号区号+60、号码123456789，密码Old1234!；退出前真实金币余额120，没有其他入账或消费','本次退出和后续手机号密码登录服务均成功'];
  const steps=['进入本人设置页','点击退出登录入口','点击确认退出按钮','点击手机号登录入口','选择密码登录','选择国家区号+60','输入手机号123456789','输入密码Old1234!','点击登录按钮','进入本人我的页面'];
  const extra={页面:['profile.html'],入口:index.页面['profile.html'].file,入口证据:[...proof('auth-phone.html',/密码登录/),...proof('profile.html',/用户ID|金币资产|当前账号可用金币/)]};
  add('退出再登录保留原账号身份',pre,[...steps,'查看本人用户ID'],'本人用户ID仍为1001',extra);
  add('退出再登录保留原金币资产',pre,[...steps,'查看真实金币余额'],'真实金币余额仍为120金币',extra);
 }
 if(t==='选择后立即更新当前语言并关闭抽屉'){
  for(const lang of ['中文','English','Bahasa Indonesia','Bahasa Melayu'])add(`选择${lang}立即关闭语言抽屉`,[`当前语言不是${lang}，当前在本人设置页`],['点击语言入口',`点击${lang}选项`,'查看语言选择抽屉'],'语言选择抽屉已关闭');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-logout-and-language-results.mjs`)}));
