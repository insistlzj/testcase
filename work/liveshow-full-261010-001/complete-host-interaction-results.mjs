import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;
 const proof=(key,re)=>extraction.规则.filter(x=>x.页面[0]===key&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,role,pre,steps,result,extra={})=>out.push({执行角色:role,目标端:'用户App',入口:index.页面['live-room-host.html'].file,页面:['live-room-host.html'],用例契约:{前置条件:[`执行角色为${role}，当前已正常登录，仅执行本角色可用的路径`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证当前直播场次互动中的${point}结果`,用例类型:'业务流程',...extra});
 if(k==='views/live-room-host/cohost-invite-notice.html'&&t==='拒绝 -> 关闭该邀请'){
  const pre=['H1当前在自己的普通房场次S1直播且未连麦；H2在普通房S2直播且未连麦，双方无拉黑关系','H1仅收到H2的一个有效邀请I1，I1提示刚出现，拒绝请求成功；观察在提示自动关闭的4秒内完成，期间没有其他邀请'];
  add('拒绝连麦关闭当前邀请提示','主播',pre,['点击I1提示中的拒绝按钮','立即查看I1邀请提示'],'不显示I1邀请提示',{状态转换:{共同业务对象:'主播连麦邀请',来源状态:'收到有效邀请',触发动作:'主播拒绝邀请',执行角色:'主播',操作端:'用户App',目标状态:'已拒绝',观察端:['用户App']}});
  add('拒绝唯一邀请后待处理数归零','主播',pre,['点击I1提示中的拒绝按钮','查看待处理连麦邀请数量'],'待处理连麦邀请数量为0',{入口证据:proof('live-room-host.html',/当前仍有效的邀请数量/)});
 }
 if(k==='views/live-room-host/more-actions.html'&&t==='清屏会清空操作时点之前的所有公屏评论消息'){
  const pre='H1当前在自己的普通房S1直播；当前公屏已有审核通过的三条评论“旧评论甲”“旧评论乙”“旧评论丙”，全部生成于清屏操作前；本条期间没有其他新评论';
  add('主播清屏移除全部既有评论','主播',[pre],['点击打开全部功能入口','点击清屏按钮','查看公屏评论'],'公屏不包含上述三条既有评论');
  const action='在S1直播中点击清屏按钮';
  add('观众同步看不到清屏前评论','观众',['U1已经进入H1普通房S1且属于当前在线观众，不重新进房',pre,`外部配合主播H1${action}，该操作已成功处理`],['查看当前公屏评论'],'公屏不包含上述三条既有评论',{页面:['live-room.html'],入口:index.页面['live-room.html'].file,外部配合:[{角色:'主播',端:'用户App',动作:action,时点:'U1观察前',共同对象:'S1公屏评论集合',证据:[0]}]});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-host-interaction-results.mjs`)}));
