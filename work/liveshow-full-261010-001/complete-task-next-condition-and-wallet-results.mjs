import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='welfare-center.html')return [];
 const out=[],types=[['观看直播','30分钟','60分钟',20],['送出礼物','1个','2个',30],['分享直播间','1次','2次',40]],base=['普通用户U1正常登录，不是运营账号；任务、钱包及网络服务正常，当前语言中文，没有其他资产变动或并发领取'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证当前任务领取流程中${point}的业务结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 for(const [kind,target,next,reward] of types){
  if(r.条款==='当前条件达成但未领取时继续展示，领取后展示下一个条件')add(`${kind}领取后显示下一档`,[`${kind}任务已启用，后台仅配置目标${target}和${next}两档，奖励分别${reward}和${reward+10}金币；U1今日刚达成${target}，尚未达成${next}且未领取`,`测试服务配合本次当前档领奖请求成功；点击前尚未入账`],['进入福利中心',`点击${kind}当前档任务领取入口`,`查看${kind}当前展示的任务目标`],`${kind}当前展示目标为${next}`);
  if(r.条款==='领取失败时不改为已领取，提示失败并允许重试')add(`${kind}领取失败给出失败提示`,[`${kind}任务已启用，当前目标${target}、奖励${reward}金币；U1已经达成但未领取；测试服务令本次领取请求失败`],['进入福利中心',`点击${kind}当前档任务领取入口`,'查看本次任务奖励领取提示'],'显示本次任务奖励领取失败的提示');
  if(r.条款==='奖励仅为金币，不自动发放')add(`${kind}达成未领取不自动加余额`,[`${kind}任务已启用，目标${target}、奖励${reward}金币；U1已达成但未领取，达成前当前账号真实金币为100，期间没有其他资产事件`],['进入福利中心',`查看${kind}当前条件已达成而尚未领取`,'进入我的页面','查看当前账号金币余额'],'当前账号金币余额仍为100金币',{页面:['profile.html'],入口:index.页面['profile.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='profile.html'&&x.字段==='金币余额').flatMap(x=>x.来源)});
  if(r.条款==='领取成功后更新领取记录、钱包金币余额及金币流水')add(`${kind}成功领取增加本人余额`,[`${kind}任务已启用，目标${target}、奖励${reward}金币；U1已经达成而未领取，点击前真实金币为100`,`测试服务配合本次当前档领取返回成功并同步钱包，点击前没有发生本次入账`],['进入福利中心',`点击${kind}当前档任务领取入口`,'进入我的页面','查看当前账号金币余额'],`当前账号金币余额合计为100+${reward}=${100+reward}金币`,{页面:['profile.html'],入口:index.页面['profile.html'].file,入口证据:extraction.规则.filter(x=>x.页面[0]==='profile.html'&&x.字段==='金币余额').flatMap(x=>x.来源),计算:{公式:'领取前金币余额与本次领取奖励之和',数据范围:`U1本次${kind}当前档成功领取，无其他资产事件`,结果单位:'金币',证据:[0],变量:[{名称:'B',数值:100,单位:'金币',业务含义:'领取前真实金币余额'},{名称:'R',数值:reward,单位:'金币',业务含义:'当前档配置的金币奖励'}],表达式:{运算:'+',参数:[{变量:'B'},{变量:'R'}]},最终值:100+reward}});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-task-next-condition-and-wallet-results.mjs`)}));
