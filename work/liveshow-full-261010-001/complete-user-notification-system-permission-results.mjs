import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='settings.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['settings.html','live-notifications.html','interaction-notifications.html','user-home.html','start-live-settings.html']);
 const pre=['普通用户U1(ID1001)本人已登录手机D1，App账号与系统时钟均固定为2026年10月13日；D1联网，通知投递服务正常，不存在免打扰、通知汇总延迟、电量限制或其他设备会话事件','主播H1(ID3001，主播甲)账号正常，认证和公会关系有效，平台与公会开播权限均开启，未受权限锁定；本次标题新直播甲、唯一场次S1(ID7001)，此前场次S0(ID7000，标题旧直播甲)已结束','本次配合事件的通知处理和手机投递均完成后再观察，期间没有其他开播、其他App事件或本App其他推送；本条仅观察U1本人D1上的本次通知结果，不把未展示推送写成服务端请求断言'];
 const add=(point,steps,result,data,external,observe='settings.html')=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[observe],入口:index.页面[observe].file,入口证据:proof,外部配合:external,验证子项:point,场景:'验证U1本设备系统权限、账号提醒开关与关注关系对应的单项通知结果',用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...data],操作步骤:steps,预期结果:[result]}});
 const ext=[{角色:'主播H1本人',端:'用户App',动作:'在有效权限下成功开始标题新直播甲的普通房场次S1',时点:'U1指定开关、关注关系及设备权限已生效且本条通知观察之前',共同对象:'H1场次S1开播事件',证据:[0]}];
 const inspect=['进入本人设置页','查看开播提醒当前开关','切换App到后台','打开手机D1通知中心','查看本次新增开播提醒'];
 if(r.条款==='手机系统通知权限未开启时不发送站外推送')for(const permission of ['未开启','已拒绝'])add(`系统权限${permission}不新增开播站外通知`,inspect,'D1通知中心没有本次H1开播提醒',[`U1当前关注H1，开播提醒开启；D1系统通知权限${permission}，通知中心初始没有本App通知；外部主播H1成功开始S1，事件处理已完成`],ext);
 if(r.条款==='取得手机系统通知权限后另发送站外推送')for(const os of ['iOS','Android'])add(`${os}授权且提醒开启收到S1推送`,inspect,'D1通知中心包含本次H1开播提醒',[`D1为${os}手机，系统通知权限已开启且本App通知类别允许显示；U1当前关注H1，开播提醒开启，开播前通知中心初始没有本App通知；外部主播H1成功开始S1，事件处理已完成`],ext);
 if(r.条款==='关闭时两者均不新增，历史站内消息保留')add('关闭开播提醒不新增站外推送',inspect,'D1通知中心没有本次H1开播提醒',['D1系统通知权限已开启且允许本App显示；U1当前关注H1，但在S1开播前已关闭开播提醒；外部主播H1成功开始S1，事件处理已完成'],ext);
 if(r.条款==='取关后不再接收该主播后续开播提醒')add('已取关H1后不新增本站外推送',inspect,'D1通知中心没有本次H1开播提醒',['D1系统通知权限已开启且允许本App显示；U1开播提醒开启，但在S1开播前已取消对H1的关注；外部主播H1成功开始S1，事件处理已完成'],ext);
 if(r.条款==='开播提醒开启时仍生成站内消息，互动通知和待处理好友申请也不受系统权限影响')for(const permission of ['未开启','已拒绝'])for(const kind of ['新增关注','待处理好友申请']){
  const action=kind==='新增关注'?'成功关注U1':'通过U1主页成功发送给U1的好友申请F1';
  const external=[{角色:'普通用户U2本人',端:'用户App',动作:action,时点:'D1指定系统权限生效后、U1本条观察前',共同对象:kind==='新增关注'?'U2对U1新增关注事件':'U2向U1提交的好友申请F1',证据:[0]}];
  add(`系统权限${permission}保留${kind}`,['进入消息中心','点击互动通知入口',`查看U2本次${kind}记录`],kind==='新增关注'?'互动通知包含U2本次新增关注记录':'互动通知包含U2的F1好友申请，处理状态为待处理',[`D1系统通知权限${permission}，U1此前互动通知没有U2本次记录；U2(ID1002，用户乙)正常登录，双方互未拉黑且尚非好友，没有重复待处理申请；外部U2${action}，事件处理已完成`],external,'interaction-notifications.html');
 }
 return items;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-notification-system-permission-results.mjs`)}));
