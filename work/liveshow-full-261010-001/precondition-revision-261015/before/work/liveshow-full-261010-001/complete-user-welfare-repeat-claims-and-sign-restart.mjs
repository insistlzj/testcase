import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='welfare-center.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['welfare-center.html','profile.html','recharge.html','balance-detail.html']);
 const add=(point,steps,result,pre,observe='welfare-center.html')=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[observe],入口:index.页面[observe].file,入口证据:proof,验证子项:point,场景:'验证本账号手动福利领取的资产唯一性或断签后首日重算',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.条款==='重复点击或重试不得重复入账')for(const [kind,first,next,unit]of [['观看直播',10,20,'分钟'],['送出礼物',1,3,'个'],['分享直播间',1,2,'次']]){
  const pre=['普通用户U1(ID1001)本人正常登录，业务日期2026年10月14日11:00，服务正常且只有本次用户点击；没有并发收支、领取、配置、任务进度或日期变更',`后台启用${kind}任务，仅配置${first}${unit}奖励5金币、${next}${unit}奖励9金币；U1今日进度为${first}${unit}，首档已达成未领取，下一档未达成；当前本人真实余额70金币，今日没有任何任务奖励流水；本条点击请求均处理完成且查询同步`, '其他任务关闭且没有可领取奖励；本次只连续点击同一首档奖励，不准备或完成下一档'];
  const steps=['进入福利中心',`连续点击${kind}首档奖励领取按钮两次`,'进入本人我的页','点击本人充值入口'];
  add(`${kind}双击领取余额只增加一次`,[...steps,'查看本人当前金币余额'],'本人当前金币余额为75金币',pre,'recharge.html');
  add(`${kind}双击领取只新增一笔奖励流水`,[...steps,'点击金币明细入口','查看今日任务奖励金币增加流水数量'],'今日任务奖励金币增加流水数量为1',pre,'balance-detail.html');
 }
 if(['BR-74BA56CDA68327','BR-3CF8B4275D7B90'].includes(r.规则标识)){
  const pre=['普通用户U1(ID1001)本人正常登录，业务日期2026年10月13日；服务正常，没有并发收支、配置、签到或日期变化','后台连续签到仅配置第1天20金币、第2天30金币且始终启用；U1于10月10日、11日分别手动签到成功，10月12日已登录但整日未手动签到，因此已断签；10月13日仅登录且未手动签到；当前真实余额70金币，今日没有签到奖励，其他任务没有领取'];
  add('断签次日仅登录不自动发首日奖励',['进入福利中心','进入本人我的页','点击本人充值入口','查看本人当前金币余额'],'本人当前金币余额仍为70金币',pre,'recharge.html');
  add('断签后手动签到连续数重算为一',['进入福利中心','点击签到按钮','查看当前连续签到天数'],'当前连续签到天数为1天',pre);
  add('断签首日签到只领取配置二十金币',['进入福利中心','点击签到按钮','进入本人我的页','点击本人充值入口','查看本人当前金币余额'],'本人当前金币余额为90金币',pre,'recharge.html');
 }
 return items;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-welfare-repeat-claims-and-sign-restart.mjs`)}));
