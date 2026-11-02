import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,out=[];
 const source=(key,pattern)=>extraction.规则.filter(r=>r.页面[0]===key&&pattern.test(r.条款)).flatMap(r=>r.来源);
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为已登录正常普通用户U1，本条只操作及查看U1自己的账户，当前中文，无并发账务变化',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${point}`,用例类型:'业务流程',...extra});
 if(t==='- 统一使用美元显示并结算'&&key==='recharge.html'){
  const observer='order-income-detail.html',proof=source(observer,/支付金额|退款金额|订单.*快照/);
  add('充值明细支付金额采用美元',['U1充值订单R1已成功支付10 USD，基础100金币、赠送20金币；当前通过R1金币充值流水打开该订单的收入明细'],['查看充值订单R1的支付金额'],'R1支付金额为10 USD',{页面:[observer],入口:index.页面[observer].file,入口证据:proof});
  add('退款明细原支付金额采用美元',['U1订单R1原成功支付10 USD，当前已全额退款；当前通过R1退款扣减流水打开该订单退款明细'],['查看退款订单R1的原支付金额'],'R1原支付金额为10 USD',{页面:[observer],入口:index.页面[observer].file,入口证据:proof});
  add('退款明细退款金额采用美元',['U1订单R1原实付10 USD，当前已完成整单全额退款；当前通过R1退款扣减流水打开该订单退款明细'],['查看退款订单R1的退款金额'],'R1退款金额为10 USD',{页面:[observer],入口:index.页面[observer].file,入口证据:proof});
  add('直播快捷充值套餐采用美元',['U1当前为普通房S1内观众，当前端可购买上架常规套餐P1，价格10 USD，基础100、赠送20金币'],['进入当前普通房S1','点击充值入口','查看快捷充值套餐P1价格'],'套餐P1价格为10 USD',{执行角色:'观众',页面:['live-room.html'],入口:index.页面['live-room.html'].file,入口证据:source('views/live-room/gift-recharge.html',/充值套餐|后台配置/)});
 }
 if(key==='views/live-room/ticket-room-restricted.html'&&t==='已支付金币不退款')for(const event of ['场次已结束','被主播踢出'])add(`门票${event}不返还金币`,[`U1购票前真实金币100，已成功支付50金币购买主播H1场次S1门票；其后没有其他消费、充值或奖励，当前S1${event==='场次已结束'?'已由主播H1结束':'仍在直播，但H1已将U1踢出本场'}`],['进入本人我的页面','查看当前真实金币余额'],'真实金币余额计算结果为100-50=50金币',{页面:['profile.html'],入口:index.页面['profile.html'].file,入口证据:source('profile.html',/当前账号可用金币|金币资产/),计算:{公式:'当前余额 = 购票前余额 - 已支付且不退款的门票金币',数据范围:'本次已完成门票消费及随后结束或踢出期间，无其他账务事件',结果单位:'金币',证据:[0],变量:[{名称:'B',数值:100,单位:'金币',业务含义:'购票前真实金币余额'},{名称:'P',数值:50,单位:'金币',业务含义:'本次成功支付的门票金币'}],表达式:{运算:'-',参数:[{变量:'B'},{变量:'P'}]},最终值:50}});
 if(key==='views/live-room/ticket-room-restricted.html'&&t.startsWith('余额充足并确认购买 ->')){
  const pre='U1当前在S1门票准入弹窗，S1正在直播、价格50金币；U1尚未买本场门票，金币余额100，无封禁、双方拉黑、本场踢出或成员限制，服务确认本次购买成功';
  add('购票成功移除直播遮挡',[pre],['点击确认购买门票按钮','查看当前直播内容遮挡'],'当前直播内容不再被门票准入遮挡',{执行角色:'观众',页面:['live-room.html'],入口:index.页面['live-room.html'].file,状态转换:{共同业务对象:'本场门票观看资格',来源状态:'未购买本场门票',触发动作:'余额充足时确认购买成功',执行角色:'观众',操作端:'用户App',目标状态:'具备本场门票观看资格',观察端:['用户App']}});
  add('购票成功生成单笔门票支出',[pre,'本次购票前U1余额明细没有购买门票记录，确认后没有其他购买行为'],['点击确认购买门票按钮','点击退出直播间入口','进入本人余额充值页面','点击余额明细入口','查看购买门票流水数量'],'余额明细中有1条购买门票流水',{页面:['balance-detail.html'],入口:index.页面['balance-detail.html'].file,入口证据:[...source('balance-detail.html',/购买门票|当前登录账号/),...source('recharge.html',/余额明细/)]});
 }
 if(key==='welfare-center.html'&&t==='全部条件完成并领取后显示“今日已完成”')add('领取最后一档后任务当日完成',['当前业务日“观看直播”任务仅有10分钟、20分钟两档；10分钟奖励已领取，20分钟已经达成且尚未领取；本次领取成功，当前任务已启用且未跨业务日'],['进入充值福利页面','点击观看直播任务当前20分钟档的领取按钮','查看观看直播任务条目'],'观看直播任务条目显示“今日已完成”',{状态转换:{共同业务对象:'每日任务领取进度',来源状态:'最后一档已达成未领取',触发动作:'成功领取最后一档奖励',执行角色:'用户',操作端:'用户App',目标状态:'当日全部档位已领取',观察端:['用户App']}});
 return out;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-currency-and-ticket-results.mjs`)}));
