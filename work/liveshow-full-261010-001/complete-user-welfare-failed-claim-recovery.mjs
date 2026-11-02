import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-AE0A1A65CBF126')return [];
 const items=[],proof=currentPageEvidence(['welfare-center.html','profile.html','recharge.html','balance-detail.html']);
 for(const [kind,first,next,unit]of [['观看直播',10,20,'分钟'],['送出礼物',1,3,'个'],['分享直播间',1,2,'次']]){
  const pre=['普通用户U1(ID1001)本人正常登录，业务日期2026年10月14日11:00；没有其他设备领取、并发收支、配置变更、日期变化或任务进度增长',`仅开启${kind}任务，配置${first}${unit}奖励5金币、${next}${unit}奖励9金币；今日进度为${first}${unit}，首档已达成未领取，下一档未达成；本人当前真实金币余额70，今日没有任务奖励流水`, '领取测试服务预先配置：本条第一次领取请求处理失败且没有入账，第二次领取请求成功；失败之后恢复正常服务，后续查询同步；其他任务关闭且没有可领取奖励'];
  const path=['进入福利中心',`点击${kind}首档奖励领取按钮`,'查看本次领取失败提示',`再次点击同一${kind}首档奖励领取按钮`,`查看${kind}任务展示的下一档未达成条件`,'进入本人我的页','点击本人充值入口'];
  for(const [point,steps,result,observe]of [
   [`${kind}失败后重试余额只增五金币`,[...path,'查看本人当前金币余额'],'本人当前金币余额为75金币','recharge.html'],
   [`${kind}失败后重试只产生一笔流水`,[...path,'点击金币明细入口','查看今日任务奖励金币增加流水数量'],'今日任务奖励金币增加流水数量为1','balance-detail.html']
  ])items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[observe],入口:index.页面[observe].file,入口证据:proof,验证子项:point,场景:'验证本账号任务领取失败且未入账后重试成功的资产结果',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 }
 return items;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-welfare-failed-claim-recovery.mjs`)}));
