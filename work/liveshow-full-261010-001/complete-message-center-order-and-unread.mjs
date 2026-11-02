import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0];if(!['message-center.html','system-notifications.html','interaction-notifications.html'].includes(key))return [];
 const out=[],base=['普通用户U1(ID1001)本人正常登录，当前查看本人消息；服务和消息同步可用，没有本条以外的新消息、关系变更或已读操作'],add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人消息${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(key==='message-center.html'&&['系统通知、互动通知、开播提醒固定置顶','系统通知、互动通知、开播提醒固定置顶在顶部，不随最后消息时间参与会话排序'].includes(r.条款))add('三类通知置顶不随私信时间移动',['系统通知、互动通知、开播提醒入口最后记录时间分别为12/10/2026 08.00、08.10、08.20；U1与好友U2的私信C1最后消息时间为12/10/2026 10.00，私信更新晚于三类通知'],['进入消息中心','点击消息分类','查看三类通知入口与C1的位置'],'三类通知入口均位于C1上方');
 if(key==='message-center.html'&&r.条款==='时间相同按会话 ID 从大到小排序')add('私信会话同时间按ID倒序',['U1仅有与好友U2、U3、U4的私信会话C1(ID10001)、C2(ID10002)、C3(ID10003)，最后消息时间均为12/10/2026 10.00；三者不是固定置顶通知'],['进入消息中心','点击消息分类','查看私信会话顺序'],'私信会话从上到下为C3、C2、C1');
 if(key==='message-center.html'&&r.条款==='进入会话 -> 清除该会话未读数'){
  const pre=['U1与好友U2的私信会话C1未读3条，与好友U3的C2未读5条；两会话均有效，无新消息且没有其他设备查看'],steps=['进入消息中心','点击消息分类','点击U2对应C1私信会话','点击返回消息中心入口'];
  const proof=extraction.规则.filter(x=>x.页面[0]==='direct-message.html').slice(0,1).flatMap(x=>x.来源);
  add('进入C1后本人未读数清零',pre,[...steps,'查看C1未读数'],'C1未读数为0',{入口证据:proof});
  add('进入C1不清除其他会话未读',pre,[...steps,'查看C2未读数'],'C2未读数仍为5',{入口证据:proof});
 }
 if(key==='message-center.html'&&r.条款==='收到新消息 -> 更新最后消息、时间、排序和未读数'){
  const pre=['U1已停留消息中心消息分类，未打开私信会话；好友U2对应C1(ID10001)最后消息为旧消息甲，时间12/10/2026 09.00、未读3条；好友U3对应C2(ID10002)最后消息时间12/10/2026 10.00','测试配合U2向U1成功发送一条文本消息新消息乙，服务端成功发送时间12/10/2026 10.05；本条发出后消息已到达U1，U1不打开C1'],extra={入口证据:extraction.规则.filter(x=>x.页面[0]==='direct-message.html'&&x.条款==='发送成功 -> 消息写入会话并更新消息中心').flatMap(x=>x.来源),外部配合:[{角色:'好友U2',端:'用户App',动作:'U2向U1成功发送一条文本消息新消息乙',时点:'U1停留消息中心期间，本条读取前',共同对象:'U1与U2的私信会话C1',证据:[0,1]}]};
  add('收到新私信更新最后消息',pre,['查看C1最后消息'],'C1最后消息为新消息乙',extra);
  add('收到新私信更新服务端时间',pre,['查看C1最后消息时间'],'C1最后消息时间为2026年10月12日10时05分',extra);
  add('收到新私信重排会话',pre,['查看C1与C2的上下顺序'],'私信会话顺序为C1、C2',extra);
  add('收到新私信累计本人未读数',pre,['查看C1未读数'],'C1未读数计算结果为3+1=4条',{...extra,计算:{公式:'当前未读数 = 原未读数 + 本次新收到消息数',数据范围:'本人未打开的C1私信会话',结果单位:'条',证据:[0],变量:[{名称:'N',数值:3,单位:'条',业务含义:'本次收到前未读消息数'},{名称:'A',数值:1,单位:'条',业务含义:'本次新收到消息数'}],表达式:{运算:'+',参数:[{变量:'N'},{变量:'A'}]},最终值:4}});
 }
 if(['system-notifications.html','interaction-notifications.html'].includes(key)&&['时间相同时按通知 ID 从大到小排序','时间相同按通知 ID 从大到小排序'].includes(r.条款)){
  const type=key==='system-notifications.html'?'系统':'互动';add(`${type}通知同时间按ID倒序`,[`U1仅有三条${type}通知N1(ID10001)、N2(ID10002)、N3(ID10003)，服务端发生时间均为12/10/2026 10.00；系统通知类型为平台通知，互动通知类型为来自不同用户的新增关注`],[`进入${type}通知页`,'查看通知列表顺序'],'通知列表从上到下为N3、N2、N1');
 }
 if(key==='system-notifications.html'&&r.条款==='首次进入或查看后记为已读')add('首次进入系统通知记为已读',['U1仅有一条未读平台系统通知N1(ID10001)，此前尚未进入或查看N1'],['进入系统通知页','查看N1已读状态'],'N1已读状态为已读');
 if(key==='system-notifications.html'&&r.条款==='通知内容只读，不提供跳转或业务操作'){
  add('系统通知内容不提供业务操作',['U1仅有有效平台系统通知N1(ID10001)，其内容用于传达平台处理结果'],['进入系统通知页','查看N1的业务操作入口'],'N1不提供业务操作入口');
  add('系统通知内容不提供业务跳转',['U1仅有有效平台系统通知N1(ID10001)，其内容用于传达平台处理结果'],['进入系统通知页','查看N1的业务跳转入口'],'N1不提供业务跳转入口');
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-message-center-order-and-unread.mjs`)}));
