import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-signin-reward-config-boundary.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.规则标识!=='BR-AE078E6CB16D33')return [];
 const proof=currentPageEvidence(['admin-task-config.html','admin-task-detail.html','welfare-center.html','profile.html','live-plaza.html']);
 const action='在后台任务配置编辑每日签到，保持四语名称和开启状态，将第2天奖励从15改为20，新增第3天条件及25金币奖励，保留第1天10金币，点击保存';
 const combined=[...r.来源,...proof],ext={角色:'平台管理员A1本人',端:'管理后台',动作:action,时点:'系统业务自然日2026年10月14日12:00保存成功且配置查询同步；不提前把新奖励设为当前有效',共同对象:'每日签到固定任务的连续条件与金币奖励版本',证据:combined.map((e,i)=>e.页面==='admin-task-detail.html'&&/次日 00:00|签到按用户当日|达成奖励|达成条件|保存/.test(e.原文)?i:-1).filter(i=>i>=0)};
 const base=['普通用户U1(ID1001)本人正常登录，非游客、非运营账号；平台管理员A1(ID9001)有效登录并有任务编辑权限；签到、配置查询和金币入账服务正常，无其他金币收支、任务领取或并发签到',
  '每日签到原开启，四语名称均已有效填写；原连续条件仅第1天10金币、第2天15金币，最高为第2天；U1已经连续手动签到且昨天无断签；时区遵循本轮已登记的系统业务自然日，不假定机器本地时区',
  '外部配合：A1于2026年10月14日12:00'+action+'；配置保持合法从第1天连续至第3天，不修改系统固定动作、维度或无周期属性，不发生任务关闭和其他配置变化'];
 return [['当日边界前','2026年10月14日23:59:59',2,515],['次日边界起','2026年10月15日00:00:00',3,525]].map(([phase,clock,days,balance])=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:['profile.html'],入口:index.页面['profile.html'].file,验证子项:'签到修改条件奖励后'+phase+'实际入账',场景:'验证手动签到在次日生效边界按实际有效配置发奖',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:[...base,'本条为独立样本：截至当前自然日的昨天U1已连续手动签到'+days+'天，当前自然日尚未签到；签到前可用金币余额500，历史奖励已包含在该500中，不把今天待领取金额预先计入余额',
 '当前系统业务时钟及客户端查询一致设置为'+clock+'；本次点击与入账发生在该固定时点，日切分支已完成配置生效；无跨时点操作，未预设本次应发金额或签到结果'],操作步骤:['进入直播广场','点击福利入口','点击签到按钮','点击我的入口','查看本人可用金币余额'],预期结果:['本人可用金币余额为'+balance+'金币']},外部配合:[ext],...(phase==='次日边界起'?{状态转换:{共同业务对象:'每日签到固定任务的生效条件与奖励配置',来源状态:'10月14日最高第2天奖励15，新第2天20及第3天25已保存待生效',触发动作:'A1保存新签到条件奖励后到达10月15日00:00',执行角色:'平台管理员A1本人',操作端:'管理后台',目标状态:'从第1天至第3天新配置生效，连续超过第3天按25金币发奖',观察端:['用户App']}}:{})}));
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
