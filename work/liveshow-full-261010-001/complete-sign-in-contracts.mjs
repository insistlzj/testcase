import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 if(rule.页面[0]!=='welfare-center.html')return[];
 const t=rule.条款,items=[];
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:'用户',目标端:'用户App',入口:page.file,用例契约:{前置条件:['执行角色为普通用户U1，账号正常且已登录，不是运营账号',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证每日签到的${point}`,用例类型:'业务流程',...extra});
 const balance=extraction.规则.find(r=>r.页面[0]==='profile.html'&&r.字段==='金币余额'),nav=index.页面['welfare-center.html'].entryEvidence.find(e=>e.原文.includes('♙我的'));
 const balanceProof=[...balance.来源,{路径:balance.来源[0].路径,SHA256:balance.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${nav.行}`,原文:nav.原文,证明内容:'签到页我的导航进入当前账号余额观察页'}];
 const paid=(point,pre,reward)=>add(point,['签到功能已开启，当前有效配置仅第1天20金币、第2天30金币；不配置其他连续天数奖励','U1签到前可用金币50，没有其他待结算资产变更',...pre],['进入充值福利页面','点击签到按钮','点击我的导航入口','查看金币余额'],`金币余额计算结果为50+${reward}=${50+reward}金币`,{页面:['profile.html'],入口证据:balanceProof,计算:{公式:'签到后余额 = 签到前余额 + 本次签到奖励',数据范围:'U1本次成功手动签到，无其他资产变更',结果单位:'金币',证据:[0],变量:[{名称:'B',业务含义:'签到前余额',单位:'金币',数值:50},{名称:'R',业务含义:'本次签到奖励',单位:'金币',数值:reward}],表达式:{运算:'+',参数:[{变量:'B'},{变量:'R'}]},最终值:50+reward}});
 if(t.startsWith('点击「签到」成功后才计入连续天数并领取当日金币')){
  add('签到成功显示已签到',['U1今日尚未手动签到，签到功能开启，本次请求成功'],['进入充值福利页面','点击签到按钮','查看签到按钮文案'],'签到按钮显示「已签到」');
  add('签到成功禁止再次点击',['U1今日尚未手动签到，签到功能开启，本次请求成功'],['进入充值福利页面','点击签到按钮','查看签到按钮可操作状态'],'签到按钮不可再次点击');
 }
 if(t.startsWith('当日未手动签到即断签')){
  paid('只登录不签到不发奖励后次日重算',['U1过去已连续签到2天，昨天仅登录但未手动签到，今天尚未签到'],20);
 }
 if(t.startsWith('例如仅配置第 1 天 +20、第 2 天 +30')){
  paid('第一个连续日领取首日奖励',['U1此前没有签到记录，今日尚未签到'],20);
  paid('第二个连续日领取第二档',['U1昨天第一次手动签到成功，今天尚未签到'],30);
  paid('第三个连续日沿用最高档',['U1截至昨天连续手动签到成功2天，今天尚未签到'],30);
  paid('后续连续日不自动循环',['U1截至昨天连续手动签到成功9天，今天尚未签到'],30);
 }
 if(t.startsWith('签到关闭时按钮禁用')){
  add('关闭签到按钮禁用',['平台签到功能当前关闭，U1今日未签到'],['进入充值福利页面','查看签到按钮可操作状态'],'签到按钮不可操作');
  add('关闭期间不触发断签后续累加',['U1上次成功连续签到2天；随后平台关闭签到功能持续两天；今天已重新开启且U1尚未签到'],['进入充值福利页面','查看连续签到天数'],'已成功连续签到天数仍为2');
  paid('重开签到继续最高档',['U1上次已连续成功签到2天，平台关闭签到功能持续两天；今天重新开启且U1尚未签到'],30);
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-sign-in-contracts.mjs`)}));
