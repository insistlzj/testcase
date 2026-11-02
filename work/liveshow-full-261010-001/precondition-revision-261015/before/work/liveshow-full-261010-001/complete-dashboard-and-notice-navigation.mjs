import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],key=r.页面[0],add=(point,pre,steps,result,extra={})=>out.push({执行角色:page.role,目标端:page.endName,入口:page.file,验证子项:point,场景:`验证${page.name}中${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},...extra});
 if(key==='admin-dashboard.html'){
  const base=['平台管理员A1正常登录，具备工作台及本条目标记录访问权限；当前最新统计自然日为2026年10月11日，无并发账号或权限变更'];
  if(r.条款==='刷新 -> 重新取数'){
   const pre=[...base,'工作台已显示10月11日活跃用户2人，对应普通登录用户U1和U2；U3当日随后首次启动App，聚合服务已纳入U3并准备返回3人，其他当日数据不变；运营O1及未登录访客V1均不纳入','点击刷新前仍显示原2人，本条刷新取数成功；没有改变最新统计自然日'];
   add('工作台刷新显示最新活跃人数',pre,['点击刷新数据按钮','查看活跃用户指标'],'活跃用户为3人');
  }
  if(r.条款==='点击退款记录或快捷入口 -> 进入对应页面'){
   const destinations=[['实时直播','admin-live-management.html'],['内容告警','admin-content-audit.html'],['举报处理','admin-report-handling.html'],['主播审核','admin-host-review.html']];
   for(const [button,dest]of destinations){const target=index.页面[dest],proof=extraction.规则.filter(x=>x.页面[0]===dest).slice(0,1).flatMap(x=>x.来源);if(!target||!proof.length)throw Error('目标页面来源缺失');add(`工作台${button}快捷入口`,base,['进入工作台页面',`点击${button}快捷入口`,'查看当前页面'],`当前页面为${target.name}`,{入口证据:proof});}
   const target='admin-recharge-order-detail.html';add('工作台被动退款进入对应充值订单',[...base,'工作台被动退款列表包含R1(充值订单号RC202610110001)，普通用户U1经Apple退款已完成；同时存在R2(订单号RC202610110002)，两笔不是同一订单'],['进入工作台页面','点击R1的查看被动退款订单入口','查看充值订单详情的订单号'],'订单号为RC202610110001',{页面:[target],入口:index.页面[target].file,入口证据:extraction.规则.filter(x=>x.页面[0]===target&&/订单号|详情/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)});
  }
 }
 if(key==='guild-notifications.html'&&r.条款==='有关联业务时由详情进入对应记录'||key==='guild-notification-detail.html'&&r.条款==='点击业务入口 -> 进入对应记录'){
  const pre=['公会长C1正常登录，当前管理G1，具有本公会入会申请J1访问权限；J1申请人U1(ID1001)，提交时间2026年10月12日10:00，状态待公会审核','通知N1关联J1，另有N2关联U2(ID1002)的J2；本条只选择N1，J1/J2及通知关联在操作期间无变更'];
  const dest='guild-join-review-detail.html',proof=extraction.规则.filter(x=>x.页面[0]===dest&&/申请人|本次申请|申请时间/.test(x.条款+' '+x.字段)).flatMap(x=>x.来源);
  add('通知业务入口打开原关联申请人',pre,['进入通知消息页面','点击通知N1','点击入会申请业务入口','查看申请人用户ID'],'申请人用户ID为1001',{页面:[dest],入口:index.页面[dest].file,入口证据:proof});
  add('通知业务入口打开原关联申请时间',pre,['进入通知消息页面','点击通知N1','点击入会申请业务入口','查看申请提交时间'],'申请提交时间为12/10/2026 10.00',{页面:[dest],入口:index.页面[dest].file,入口证据:proof});
 }
 return out;
}
for(const end of ['guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-dashboard-and-notice-navigation.mjs`)}));
