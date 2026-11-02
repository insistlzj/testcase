import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!['guild-notifications.html','guild-notification-detail.html','guild-login.html'].includes(key))return items;
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:'公会长',目标端:'公会App',入口:page.file,用例契约:{前置条件:['执行角色为平台创建的公会长A1，当前管理G1且具有目标记录访问资格',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'业务流程',...extra});
 const fixture='A1已登录G1，通知N1关联入会申请J1；J1当前为待公会审核，申请人为用户U1；N1生成标题“入会申请”，摘要“U1待审核”，正文“用户U1申请加入G1”，生成时间2026年10月12日10:00，之后J1状态不变化';
 if(key==='guild-notifications.html'){
  if(rule.字段==='标题'&&t==='业务事件及结果')add('通知标题显示事件',[fixture],['进入通知消息页面','查看N1标题'],'N1标题显示“入会申请”');
  if(rule.字段==='摘要'&&t==='对象、处理结果或待处理数量')add('通知摘要显示当前事件对象',[fixture],['进入通知消息页面','查看N1摘要'],'N1摘要显示“U1待审核”');
  if(rule.字段==='未读标记'&&t.startsWith('未读通知')){
   add('未读通知显示圆点',[fixture,'N1尚未被A1查看'],['进入通知消息页面','查看N1未读标记'],'N1显示未读圆点');
   add('已读通知不显示圆点',[fixture,'N1已经由A1查看'],['进入通知消息页面','查看N1未读标记'],'N1不显示未读圆点');
  }
  if(t==='点击通知 -> 进入通知详情')add('通知卡片进入所选详情',[fixture],['进入通知消息页面','点击通知N1','查看通知详情标题'],'通知详情标题为“入会申请”',{页面:['guild-notification-detail.html'],入口证据:extraction.规则.filter(r=>r.页面[0]==='guild-notification-detail.html'&&r.字段==='标题').flatMap(r=>r.来源)});
 }
 if(key==='guild-notification-detail.html'){
  if(rule.字段==='标题'&&t==='对应通知的标题')add('通知详情保留标题',[fixture],['进入通知N1详情','查看标题'],'标题为“入会申请”');
  if(rule.字段==='发送时间'&&t==='通知生成时间')add('通知详情使用生成时间',[fixture,'当前查看时点为2026年10月12日12:00'],['进入通知N1详情','查看发送时间'],'发送时间显示12/10/2026 10.00');
  if(rule.字段==='正文'&&t==='业务对象、状态变化及处理信息')add('通知详情显示事件正文',[fixture],['进入通知N1详情','查看正文'],'正文为“用户U1申请加入G1”');
  if(t==='进入详情 -> 标记为已读')add('进入详情清除未读标记',[fixture,'N1尚未被A1查看，当前通知列表显示N1未读圆点'],['点击通知N1','点击返回通知消息入口','查看N1未读标记'],'N1不再显示未读圆点',{页面:['guild-notifications.html'],入口证据:extraction.规则.filter(r=>r.页面[0]==='guild-notifications.html'&&r.字段==='未读标记').flatMap(r=>r.来源),状态转换:{共同业务对象:'公会通知已读状态',来源状态:'未读',触发动作:'进入通知详情',执行角色:'公会长',操作端:'公会App',目标状态:'已读',观察端:['公会App']}});
  if(rule.字段==='业务入口'&&t.startsWith('有关联记录且有权限时')){
   add('关联有权记录显示业务入口',[fixture],['进入通知N1详情','查看业务入口'],'显示关联申请J1的业务入口');
   add('无关联记录不显示业务入口',['A1已登录，通知N2只有公告正文，不关联任何业务记录'],['进入通知N2详情','查看业务入口'],'不显示业务入口');
   add('无权限关联记录不显示业务入口',['A1已登录，通知N3关联其当前没有查看权限的记录K1；通知N3本身可查看'],['进入通知N3详情','查看业务入口'],'不显示业务入口');
  }
  if(t==='点击业务入口 -> 进入对应记录')add('通知进入所关联申请',[fixture],['进入通知N1详情','点击关联入会申请入口','查看申请单号'],'申请详情的申请单号为J1',{页面:['guild-join-review-detail.html'],入口证据:extraction.规则.filter(r=>r.页面[0]==='guild-join-review-detail.html'&&/单号|申请/.test(r.字段)).flatMap(r=>r.来源)});
 }
 if(key==='guild-login.html'){
  if(t==='运营账号不能登录公会端')add('运营账号禁止公会端登录',['A1当前已退出公会端；准备平台创建的运营账号O1，O1启用且密码Ab123456正确'],['进入公会登录页面','输入公会账号O1','输入密码Ab123456','点击登录按钮','查看当前页面'],'仍停留在公会登录页面');
  if(t.startsWith('账号已停用 ->'))add('停用公会长显示停用提示',['A1账号已停用，当前未登录，密码Ab123456正确'],['进入公会登录页面','输入公会账号A1','输入密码Ab123456','点击登录按钮','查看提示'],'提示“账号已停用”');
  if(t.startsWith('旧设备检测到会话失效 ->'))add('新设备成功登录旧设备提示',['本条执行设备D1原已登录A1；外部设备D2使用A1正确凭据登录成功，D1当前检测到会话失效'],['查看旧设备会话提示'],'提示“账号已在其他设备登录”',{外部配合:['同一测试公会长账号在设备D2完成成功登录；本条只由D1执行观察']});
  if(t.startsWith('确认后清除本地会话并返回公会登录页'))add('确认失效会话返回登录',['A1在D1原已登录并操作公会资料；D2登录成功使D1失效，D1当前显示“账号已在其他设备登录”'],['点击会话失效提示确认按钮','查看当前页面'],'返回公会登录页',{外部配合:['设备D2事先完成同账号成功登录，触发D1失效']});
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-guild-notification-contracts.mjs`)}));
