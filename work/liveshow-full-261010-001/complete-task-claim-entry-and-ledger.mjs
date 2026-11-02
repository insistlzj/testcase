import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='welfare-center.html')return [];
 const out=[],types=[['观看直播','30分钟',20],['送出礼物','1个',30],['分享直播间','1次',40]],base=['普通用户U1正常登录，不是运营账号，当前语言中文；后台任务配置和进度已同步，没有其他资产变动或并发领取'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证${point}与本次条件领取结果对应`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 for(const [kind,target,reward] of types){
  if(r.条款==='标题显示后台配置的当前语言任务名称，目标值单独显示，并展示当前进度、金币奖励和领取状态')add(`${kind}达成未领显示领取入口`,[`${kind}任务启用，当前条件目标${target}、奖励${reward}金币；U1已达成当前档且尚未领取，该任务另有更高未达成条件`],['进入福利中心',`查看${kind}当前档的领取操作状态`],`${kind}当前档显示领取入口`,{入口证据:extraction.规则.filter(x=>x.页面[0]==='welfare-center.html'&&x.条款==='完成后显示领取').flatMap(x=>x.来源)});
  if(r.条款==='领取成功后更新领取记录、钱包金币余额及金币流水')for(const [field,result] of [['变动类型','本次任务奖励金币流水的类型为“任务奖励”'],['变动金币',`本次任务奖励金币流水的变动金币为+${reward}`]])add(`${kind}成功领取流水${field}`,[`${kind}任务已启用，当前条件目标${target}、奖励${reward}金币；U1已达成而未领取，当前业务日尚无任何任务奖励流水`,`测试服务配合本次领奖成功并同步钱包；点击领取前未产生本次奖励流水，期间没有其他奖励事件`],['进入福利中心',`点击${kind}当前档的领取入口`,'进入充值页面','点击金币余额明细入口','查看本次任务奖励金币流水',`查看该流水的${field}`],result,{页面:['balance-detail.html'],入口:index.页面['balance-detail.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='balance-detail.html'&&['变动类型','变动金币'].includes(x.字段)||x.页面[0]==='recharge.html'&&/明细/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-task-claim-entry-and-ledger.mjs`)}));
