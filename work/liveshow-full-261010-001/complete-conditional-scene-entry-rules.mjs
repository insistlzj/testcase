import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const line=Number(r.来源[0].位置.split(':').at(-1)),out=[];if(page.endName!=='用户App'||![1391,3543,4441,5122,5354].includes(line))return out;
 const add=(point,key,pre,steps,result,proofKeys)=>out.push({执行角色:'普通用户',目标端:'用户App',页面:[key],入口:index.页面[key].file,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证当前场景条件成立时的${point}`,用例类型:'业务流程',入口证据:extraction.规则.filter(x=>proofKeys.includes(x.页面[0])).flatMap(x=>x.来源)});
 if(line===1391)add('从我的查看本人粉丝数据','follower-list.html',['普通用户U1(ID1001)本人已登录，当前在本人的我的页','U1当前有效粉丝只有U2(ID1002)、U3(ID1003)；另一用户U4(ID1004)的粉丝为U5(ID1005)，U5不是U1粉丝，数据已同步'],['点击查看粉丝列表入口','查看粉丝用户ID列表'],'粉丝列表仅包含用户ID1002和1003',['profile.html','follower-list.html']);
 if(line===3543)for(const action of ['主播中心','开始直播'])add(`无主播身份点击${action}进入申请`,'host-center-pending.html',['普通用户U1本人已登录，账号正常，尚未获得主播身份，没有在播场次，当前位于本人的我的页'],[`点击${action}入口`,'查看当前页面'],'当前页面为申请成为主播页',['profile.html','host-center-pending.html']);
 if(line===4441)add('首次第三方授权进入资料补全','auth-profile-completion.html',['当前为Android用户App未登录状态，选择新测试Google账号qa-new-001，尚未关联任何Luma Live账号','本次Google系统授权成功，账号创建服务正常，未发生封禁或注销冷静期拦截'],['进入用户App登录与注册页','点击Google登录入口','使用测试Google账号qa-new-001完成本次系统授权','查看授权成功后的App当前页面'],'当前页面为资料补全页',['auth-login-register.html','auth-profile-completion.html']);
 if(line===5122)add('首次进入首页先显示通知用途说明','views/live-plaza/notification-intro.html',['普通用户U1首次成功登录后首次进入首页，账号资料已补全且正常；此前没有选择开启通知或暂不开启','用户App当前语言中文，系统通知权限未申请，通知说明尚未处理'],['首次进入首页','查看当前通知授权说明'],'首页显示通知用途说明',['live-plaza.html','views/live-plaza/notification-intro.html']);
 if(line===5354)add('普通用户赠礼不足进入直播内快捷充值','views/live-room/gift-recharge.html',['普通用户U1本人已登录并在主播H1有效普通房中，U1可赠礼','普通礼物G1当前上架单价10金币，U1真实金币9，没有并发消费或奖励'],['打开直播间礼物面板','选择普通礼物G1','选择数量1','点击赠送','查看当前充值视图'],'当前打开直播间快捷充值视图',['views/live-room/gift-panel.html','views/live-room/gift-recharge.html']);
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-conditional-scene-entry-rules.mjs`)}));
