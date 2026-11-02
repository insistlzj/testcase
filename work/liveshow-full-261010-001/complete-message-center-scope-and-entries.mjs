import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='message-center.html')return [];
 const out=[],base=['普通用户U1(ID1001)本人正常登录，当前查看本人消息；测试期间没有新的消息、关系变化或其他设备查看'],add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证本人消息中心${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='数据范围：当前登录账号的私信和有效粉丝团会话'){
  add('消息私信列表只含本人会话',['U1仅有与好友U2(ID1002)的私信C1(ID10001)，其他用户U3与U4仅有其相互私信C2(ID10002)，C1和C2都有成功消息记录'],['进入消息中心','点击消息分类','查看私信会话列表'],'私信会话列表仅包含U1的C1');
  add('粉丝团列表只含本人有效团籍',['U1仅有H1的F1有效团籍及粉丝群C1(ID10001)，此前在H2的F2团籍已失效；U3仅有H3的F3有效团籍及粉丝群C3(ID10003)，三群均有历史消息'],['进入消息中心','点击粉丝团分类','查看粉丝群会话列表'],'粉丝群会话列表仅包含F1的C1');
 }
 if(r.条款==='私信和粉丝群分别维护会话'){
  const pre=['U1与好友主播H1(ID2001)有私信C1(ID10001)，同时属于H1的F1有效粉丝团，对应群聊C2(ID10002)，两会话都有已成功消息'];
  add('消息分类保留私信独立会话',pre,['进入消息中心','点击消息分类','查看H1对应会话'],'消息分类显示H1私信会话C1');
  add('粉丝团分类保留群聊独立会话',pre,['进入消息中心','点击粉丝团分类','查看F1对应会话'],'粉丝团分类显示F1群聊会话C2');
 }
 if(r.条款==='系统通知、互动通知、开播提醒使用独立入口')for(const [label,key]of [['系统通知','system-notifications.html'],['互动通知','interaction-notifications.html'],['开播提醒','live-notifications.html']])add(`${label}独立入口打开本类页面`,['三类通知入口均可访问，当前账号没有页面访问限制'],['进入消息中心','点击消息分类',`点击${label}入口`,'查看当前页面'],`当前页面为${index.页面[key].name}`,{页面:[key],入口:index.页面[key].file,入口证据:extraction.规则.filter(x=>x.页面[0]===key).slice(0,1).flatMap(x=>x.来源)});
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-message-center-scope-and-entries.mjs`)}));
