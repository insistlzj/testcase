import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const isRefund=r.页面[0]==='views/live-room/ticket-room-restricted.html'&&r.条款==='已支付金币不退款'||r.页面[0]==='live-room.html'&&r.条款==='场次结束或被踢出后失效且不退款';
 const isHistory=r.页面[0]==='live-end-viewer.html'&&r.条款==='历史消费记录保留';
 if(!isRefund&&!isHistory)return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='live-room-host.html'&&x.条款.includes('二次确认后执行')||x.页面[0]==='profile.html'&&x.字段==='金币余额'||x.页面[0]==='balance-detail.html'&&/当前登录账号的金币流水|购买门票/.test(x.条款)||x.页面[0]==='recharge.html'&&/点击「明细」|当前账号可用金币/.test(x.条款)).flatMap(x=>x.来源);
 const out=[];
 function add(point,kicked,history){
  const action=kicked?'在本人S1主播直播间对在线观众U1二次确认踢出':'在本人S1主播直播间二次确认结束直播';
  const pre=['普通用户U1本人正常登录，账号正常，非运营账号；主播H1门票房S1本场票价20金币，U1仅成功购票一次，门票消费记录T1已入账并进入S1观看','本次外部动作之前U1真实金币余额80，T1扣减20金币，另有此前100金币成功充值记录P1；没有其他收支、退款、奖励或并发资金变更',`外部配合所属主播H1${action}，已成功完成并同步；没有其他处置或新场次变化`,kicked?'U1已因本场踢出离开S1，当前已回到直播广场，尚未重新进入或购买门票':'U1当前显示S1直播结束页，尚未离开结束页或进行其他操作'];
  const steps=[...(kicked?[]:['点击返回首页入口']),'进入本人我的页面',...(history?['点击充值入口','点击明细入口','查看本人S1门票消费T1']:['查看本人金币余额'])];
  out.push({执行角色:'普通用户本人',目标端:'用户App',入口:page.file,页面:[history?'balance-detail.html':'profile.html'],验证子项:point,场景:`验证本人门票在${kicked?'本场踢出':'场次结束'}后的${history?'历史消费保留':'不退款结果'}`,用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[history?'余额明细中仍保留U1购买S1门票的扣减记录T1':'U1真实金币余额仍为80']},入口证据:proof,外部配合:[{角色:'所属主播H1',端:'用户App',动作:action,时点:'U1购票成功入场后、本条本人账务观察前，操作及同步已完成',共同对象:'H1场次S1与U1门票消费T1',证据:[...r.来源,...proof].map((e,i)=>e.页面==='live-room-host.html'?i:-1).filter(i=>i>=0)}]});
 }
 if(isRefund){add('场次结束不退回已付门票金币',false,false);add('本场踢出不退回已付门票金币',true,false);}
 if(isHistory)add('场次结束保留已付门票消费记录',false,true);
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-ticket-ended-and-kicked-no-refund.mjs`)}));
