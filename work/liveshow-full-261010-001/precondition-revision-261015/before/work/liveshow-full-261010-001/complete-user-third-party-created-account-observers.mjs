import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['BR-C1893869727F31','BR-405DA47337F66A','BR-6F709BA2845E94'].includes(r.规则标识))return [];
 const out=[],proof=currentPageEvidence(['auth-login-register.html','auth-profile-completion.html','profile.html','settings.html']);
 for(const [provider,entry]of [['Google','使用Google账号'],['Facebook','Facebook登录'],['Apple ID','Apple登录'],['TikTok','TikTok登录']]){
  const add=(point,target,pre,steps,result)=>out.push({执行角色:`用户U1本人（${provider}登录）`,目标端:'用户App',页面:[target,'auth-login-register.html'],入口:index.页面[target].file,入口证据:proof,验证子项:`${provider}${point}`,场景:`验证${provider}第三方账号分流及本人资料结果`,用例类型:'业务流程',用例契约:{前置条件:[`设备为iOS，当前没有Luma Live登录会话；U1操作自己的有效${provider}测试账号P1；认证、资料保存及查询服务正常，当前中文界面，无并发绑定、资料修改或账号状态变更`,...pre],操作步骤:steps,预期结果:[result]}});
  const login=['进入登录与注册页','勾选当前版本用户协议和隐私政策',`点击${entry}入口`,`在${provider}授权界面确认本次P1有效授权`];
  if(r.规则标识==='BR-C1893869727F31'){
   for(const field of ['昵称','头像'])add(`首次授权跳过后保留系统默认${field}`,'profile.html',[`${provider}账号P1及本次返回的有效平台账号标识此前均未关联Luma Live账号；首次注册生成的默认资料在补全页可以观察；本条不输入昵称或选择头像`],[...login,`记录资料补全页初始${field}为DEFAULT1`,'点击先跳过以后再改按钮','进入U1本人我的页',`查看本人${field}`],`本人${field}仍为资料补全页初始DEFAULT1`);
   add('新建账号再次有效授权保留本人用户ID','profile.html',[`${provider}账号P1及返回的有效平台账号标识此前未关联Luma Live账号；本条两次授权使用同一P1及同一有效平台账号标识`],[...login,'点击先跳过以后再改按钮','进入U1本人我的页','记录本次新账号用户ID为UID1','点击设置入口','点击退出登录按钮','点击二次确认退出登录按钮','勾选当前版本用户协议和隐私政策',`点击${entry}入口`,`在${provider}授权界面确认同一P1第二次有效授权`,'进入U1本人我的页','查看本人用户ID'],'本人用户ID仍为第一次登录记录的UID1');
  }
  if(r.规则标识==='BR-405DA47337F66A')add('已有平台标识只登录对应U1账号','profile.html',[`${provider}账号P1返回的平台账号标识明确只绑定Luma Live正常账号U1(ID1001)；另一个同平台账号P2绑定U2(ID1002)，两者身份标识不同；两个Luma账号均已完成资料补全`],[...login,'进入本人我的页','查看本人用户ID'],'本人用户ID为1001');
  if(r.规则标识==='BR-6F709BA2845E94')for(const fail of ['用户取消','授权失败','缺少有效账号标识'])add(`${fail}后重试有效授权仍进入首次资料补全`,'auth-profile-completion.html',[`${provider}账号P1及有效标识此前从未关联Luma Live账号；初次授权可准备${fail}返回，下一次授权恢复正常并返回同一P1的有效标识；本条不预设异常回调后的App处理状态`],['进入登录与注册页','勾选当前版本用户协议和隐私政策',`点击${entry}入口`,fail==='用户取消'?`在${provider}授权界面点击取消授权`:`触发预置${provider}${fail}回调`, `点击${entry}入口`,`在${provider}授权界面确认P1本次有效授权`,'查看当前页面'],'当前页面为首次资料补全页');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-third-party-created-account-observers.mjs`)));
