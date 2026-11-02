import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='welfare-center.html')return [];
 const out=[],base=['普通用户U1正常登录，使用本人的金币账户，三个每日任务均已开启且数据已同步；没有并发领奖或任务进度更新','观看直播任务当前条件30分钟奖励10金币，今日进度10分钟；送出礼物任务当前条件2件奖励20金币，今日进度1件；分享直播间任务当前条件2次奖励30金币，今日进度1次'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证用户每日任务周期中${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='三个任务均按自然日累计，次日进度归零')for(const [kind,unit,from] of [['观看直播','分钟',10],['送出礼物','件',1],['分享直播间','次',1]]){
  const action='推进业务时钟跨过系统任务自然日边界';
  add(`${kind}次日进度归零`,[`测试工具在初次查看今日进度后${action}，系统完成次日任务刷新；没有该任务次日新增行为，本条不把设备本地日期当作业务时区`],['进入福利页',`查看${kind}今日进度`,'重新进入福利页',`查看刷新后${kind}的进度`],`${kind}进度为0${unit}`,{外部配合:[{角色:'测试工具',端:'测试工具',动作:action,时点:'初次查看今日进度后、重新进入福利页前',共同对象:`U1当日${kind}任务进度`,证据:[0]}],状态转换:{共同业务对象:`U1当日${kind}任务进度`,来源状态:`今日进度${from}${unit}`,触发动作:'跨过任务自然日边界后系统刷新进度',执行角色:'系统',操作端:'系统',目标状态:'次日进度为0',观察端:['用户App']}});
 }
 if(r.条款==='全部条件完成并领取后显示“今日已完成”')for(const kind of ['观看直播','送出礼物','分享直播间'])add(`${kind}本日全部领取后完成标记`,[`${kind}的本日所有条件都已完成且各档奖励已成功领取；本条查看前尚未跨次日刷新边界`],['进入福利页',`查看${kind}任务完成标记`],'显示“今日已完成”');
 if(r.条款==='未完成显示去完成或不可领取提示')for(const kind of ['观看直播','送出礼物','分享直播间'])add(`${kind}未完成不显示领取状态`,[],['进入福利页',`查看${kind}任务的当前操作状态`],`${kind}任务不显示可领取状态`);
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-task-day-boundary-and-finished-states.mjs`)}));
