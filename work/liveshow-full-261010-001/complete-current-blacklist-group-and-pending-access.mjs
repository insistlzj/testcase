import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-blacklist-group-and-pending-access.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 const out=[],add=(point,role,key,pre,steps,result)=>out.push({执行角色:role,目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:'拉黑确认或取消后的群聊与申请访问',用例类型:'业务流程',入口证据:currentPageEvidence([r.页面[0],key,'message-center.html','interaction-notifications.html','user-home.html','host-home.html','chat-settings.html','fan-group-chat.html','my-fan-clubs.html']),用例契约:{前置条件:['当前语言中文，账号均为正常注册非运营账号，相关服务与网络正常；无其他关系变更或并发申请；观察者本人已登录',...pre],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-E9D9F05F367F35')for(const entry of ['user-home.html','host-home.html','chat-settings.html'])for(const actor of ['发起方','接收方']){
  const host=entry!=='user-home.html',an=host?'主播甲H1':'用户甲U1',bn=host?'主播乙H2':'用户乙U2',a=host?'H1(ID2001)':'U1(ID1001)',b=host?'H2(ID2002)':'U2(ID1002)',own=actor==='接收方',who=own?bn:an,target=own?an:bn;
  const open=entry==='chat-settings.html'?['进入与'+target+'的已有私信会话','点击聊天设置入口']:['进入'+target+'的'+(host?'主播':'用户')+'主页','点击更多操作'];
  const act=[...open,'点击拉黑','点击拉黑确认弹窗的取消按钮'];
  add(entry+'申请'+actor+'取消拉黑后原申请仍待处理',bn+'本人','interaction-notifications.html',[a+'昵称'+an+'，'+b+'昵称'+bn+'；'+(host?'双方均为已认证主播':'双方均为普通用户')+'；双方从未成为好友且无任何方向拉黑，'+an+'向'+bn+'发出的J1(ID7001)为唯一待处理好友申请；接收方原通知N1(ID7101)仍待处理',...(entry==='chat-settings.html'?['双方在申请J1之前曾在未成为好友的三条限额内成功发送一条私信，现保留已有会话和聊天设置入口；本条不在申请处理中发送新消息']:[]),...(own?[]:['外部配合：'+who+'本人'+act.join('，')+'，仅取消弹窗，没有提交确认拉黑；接收方不操作申请'])],[...(own?act:[]),'进入消息中心','点击互动通知','查看J1的原申请通知N1'],'J1的原申请通知N1仍为待处理');
 }
 if(r.规则标识==='BR-300128D3632439')for(const actor of ['H1','H2'])for(const observer of ['H1','H2']){
  const own=actor===observer,who=observer==='H1'?'主播甲H1':'主播乙H2',other=observer==='H1'?'主播乙H2':'主播甲H1',tn=actor==='H1'?'主播甲H1':'主播乙H2',target=actor==='H1'?'主播乙H2':'主播甲H1',group=observer==='H1'?'F2':'F1';
  const act=['进入'+target+'的主播主页','点击更多操作','点击拉黑','点击确认拉黑'];
  add(actor+'确认拉黑后'+observer+'消息中心移除对方群会话',who+'本人','message-center.html',['H1(ID2001，主播甲)创建F1，H2(ID2002，主播乙)创建F2；双方均为正常认证主播，原互相关注，分别有对方团的有效团籍与群籍，消息中心的粉丝团分类原显示对方粉丝群会话','双方原无任何方向拉黑；本条两个粉丝团均不解散，没有其他退出、移除、退会或账号注销操作',...(own?[]:['外部配合：'+tn+'本人'+act.join('，')+'，确认拉黑成功；'+who+'本人不主动退团'])],[...(own?act:[]),'进入消息中心','点击粉丝团分类','查看本人有效粉丝团会话列表'],who+'消息中心的粉丝团会话列表不包含'+other+'创建的'+group+'群会话');
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
