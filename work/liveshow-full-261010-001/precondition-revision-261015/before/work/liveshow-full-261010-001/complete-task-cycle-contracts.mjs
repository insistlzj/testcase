import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 if(rule.页面[0]!=='welfare-center.html')return[];
 const t=rule.条款,items=[],types=[['观看直播','30分钟','20'],['送出礼物','1个','30'],['分享直播间','1次','40']];
 const add=(point,pre,steps,result)=>items.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为普通账号U1，已登录且不是运营账号',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证任务日周期的${point}`,用例类型:'业务流程'});
 if(t==='三个任务均按自然日累计，次日进度归零')for(const [name,target,reward]of types)add(`${name}跨自然日进度归零`,[`后台${name}任务开启，目标${target}、奖励${reward}金币；U1上一业务自然日已达成并领取，当前进入下一自然日且尚未执行该任务动作`],['进入充值福利页面',`查看${name}任务当前进度`],`${name}任务当前进度为0`);
 if(t.startsWith('任务关闭后立即隐藏'))for(const [name,target,reward]of types)add(`${name}关闭后隐藏`,[`后台原开启${name}任务，目标${target}、奖励${reward}金币；U1已达成但未领取，当前后台已关闭该任务`],['进入充值福利页面',`查看${name}任务条目`],`不展示${name}任务条目`);
 if(t==='当前条件达成但未领取时继续展示，领取后展示下一个条件')for(const [name,target,reward]of types)add(`${name}达成未领取保留条件`,[`后台${name}任务开启，当前最小未领取条件为${target}，奖励${reward}金币；该任务另有更高条件，U1已达成当前条件但尚未领取`],['进入充值福利页面',`查看${name}任务当前展示目标`],`${name}当前展示目标仍为${target}`);
 if(t==='全部条件完成并领取后显示“今日已完成”')for(const [name,target,reward]of types)add(`${name}全部领取完成`,[`后台${name}任务仅配置一个条件${target}、奖励${reward}金币；U1今日已达成并成功领取`],['进入充值福利页面',`查看${name}任务状态`],`${name}任务显示“今日已完成”`);
 if(t.startsWith('领取失败时不改为已领取'))for(const [name,target,reward]of types)add(`${name}领取失败可重试`,[`后台${name}任务开启，目标${target}、奖励${reward}金币；U1今日已达成未领取；测试配合使首次领奖请求失败`],['进入充值福利页面',`点击${name}任务奖励领取入口`,`查看${name}任务领取状态`],`${name}任务仍处于可领取状态`);
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-task-cycle-contracts.mjs`)}));
