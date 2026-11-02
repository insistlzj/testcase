import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['settings.html','views/auth-login-register/deletion-cooling.html'].includes(r.页面[0])||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['settings.html','auth-login-register.html','auth-phone-login.html','views/auth-login-register/deletion-cooling.html','live-plaza.html','profile.html','friend-list.html','message-center.html','direct-message.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const base=['普通用户U1(ID1001，昵称AlphaCancel)已于2026年10月12日10:00:00提交注销申请，截止时间为10月19日10:00:00；当前业务时钟固定为10月13日18:00:00，申请尚未取消，不在最终删除时点；账号手机号为+62 81712345678，登录密码Valid123!，凭证校验服务正常',
 '注销申请提交前已记录U1资料昵称AlphaCancel、金币余额99、与普通用户U2(ID2002)的有效双向好友关系、双方私聊C1中10月11日的文字“冷静期保留消息”；申请后没有充值、消费、改名、关系变更或聊天删除；U1不是运营账号'];
 const login=['进入登录与注册页','点击使用手机号入口','选择国家区号+62','输入手机号81712345678','点击使用密码登录入口','输入密码Valid123!','勾选用户协议和隐私政策','点击继续按钮'];
 const cancel=[...login,'点击冷静期弹窗取消注销按钮'];
 const make=(point,actor,steps,result,target,pre=base)=>({执行角色:actor,目标端:'用户App',页面:[target],入口:index.页面[target].file,验证子项:point,场景:'验证注销冷静期的账号恢复及原有社交数据保留',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(['取消注销 -> 清除待注销状态，原有数据和关系保持不变','取消注销后清除待注销状态并进入首页，暂不取消则关闭弹窗','点击取消注销 -> 清除待注销状态并直接登录'].includes(r.条款)){const items=[
  make('冷静期取消注销直接进入首页','普通用户U1本人',[...cancel,'查看当前页面'],'当前页面为已登录首页','live-plaza.html'),
  make('取消注销保留本人原昵称','普通用户U1本人',[...cancel,'点击我的入口','查看本人昵称'],'本人昵称为AlphaCancel','profile.html'),
  make('取消注销保留原金币余额','普通用户U1本人',[...cancel,'点击我的入口','查看金币余额'],'本人金币余额为99','profile.html'),
  make('取消注销保留原双向好友','普通用户U1本人',[...cancel,'点击我的入口','点击查看好友列表入口','查看好友列表中U2账号'],'好友列表包含U2(ID2002)','friend-list.html'),
  make('取消注销保留原私聊文字','普通用户U1本人',[...cancel,'点击消息入口','点击与U2的私聊会话C1','查看10月11日历史文字消息'],'C1中保留文字“冷静期保留消息”','direct-message.html'),
  make('取消注销后再登录不再命中原申请','普通用户U1本人',[...cancel,'点击我的入口','点击设置入口','点击退出登录入口','点击退出登录确认按钮',...login,'查看当前页面'],'当前页面为已登录首页','live-plaza.html')
 ];if(r.条款==='取消注销后清除待注销状态并进入首页，暂不取消则关闭弹窗')items.push(make('原申请暂不取消仅关闭冷静期弹窗','普通用户U1本人',[...login,'点击冷静期弹窗暂不取消按钮','查看冷静期弹窗'],'当前冷静期弹窗已关闭','auth-login-register.html'),make('原申请暂不取消停留登录页','普通用户U1本人',[...login,'点击冷静期弹窗暂不取消按钮','查看当前页面'],'当前页面仍为登录与注册页','auth-login-register.html'));return items;}
 if(['期间账号、资产、社交关系、聊天记录及创建的粉丝团均保留','冷静期内保留账号、资产、社交关系、聊天记录及创建的粉丝团，不执行最终删除'].includes(r.条款))return [
  make('好友侧冷静期保留U1关系','普通用户U2本人',['点击我的入口','点击查看好友列表入口','查看好友列表中U1账号'],'好友列表包含U1(ID1001)','friend-list.html',[...base,'本条执行者为普通用户U2本人，U2当前有效会话已登录；本条不取消U1注销，不切换为U1操作']),
  make('好友侧冷静期保留原私聊文字','普通用户U2本人',['点击消息入口','点击与U1的私聊会话C1','查看10月11日历史文字消息'],'C1中保留文字“冷静期保留消息”','direct-message.html',[...base,'本条执行者为普通用户U2本人，U2当前有效会话已登录；本条不取消U1注销，不切换为U1操作'])
 ];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-cooling-cancel-and-social-preservation.mjs`)}));
