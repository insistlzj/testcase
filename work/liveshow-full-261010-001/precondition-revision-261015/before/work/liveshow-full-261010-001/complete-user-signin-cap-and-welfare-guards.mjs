import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='welfare-center.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['welfare-center.html','profile.html','recharge.html','auth-login-register.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const add=(point,target,actor,pre,steps,result,state)=>items.push({执行角色:actor,目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证签到连续记录及福利入口按当前配置处理',用例类型:'业务流程',...(state?{状态转换:state}:{}),用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.条款==='签到关闭后保留签到区域并禁用按钮，其余任务关闭后立即隐藏')add('关闭签到后仍保留签到业务区域','welfare-center.html','普通用户U1本人',['U1正常登录且不是运营账号；后台签到任务已关闭，其他三种任务仍开启；任务配置及页面查询已同步，无并发配置变更'],['进入福利中心','查看签到业务区域是否仍存在'],'页面仍存在签到业务区域');
 if(r.条款==='连续天数以手动签到成功为准，仅登录不计为签到')add('本日手动签到后连续天数由2增3','welfare-center.html','普通用户U1本人',['签到配置持续开启，连续第1、2、3天奖励分别为20、30、40金币；普通用户U1昨天已完成连续第2天手动签到，今天已登录但尚未签到；签到服务正常，无其他设备并发签到'],['进入福利中心','点击今日签到按钮','查看连续签到成功天数'],'连续签到成功天数为3',{共同业务对象:'U1连续手动签到记录',来源状态:'昨日连续成功2天，本日尚未手动签到',触发动作:'U1本日点击签到且签到服务处理成功',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:'本日手动签到成功，连续成功3天',观察端:['用户App']});
 if(r.条款==='超过后台配置的最高连续天数 n 后，第 n+1 天及以后每天签到均领取第 n 天的奖励，直至断签'||r.条款==='不自动循环')for(const days of [3,4,10])add(`连续签到${days+1}天仍取最高档40金币`,'recharge.html','普通用户U1本人',[
  `普通用户U1已登录；签到当前启用，后台仅连续第1、2、3天条件，奖励分别20、30、40金币；昨日已成功连续签到${days}天，没有断签或关闭任务；今天已登录但没有手动签到`,
  '本次签到前本人余额100金币；签到、余额和配置服务正常并已同步，没有其他资产变动或并发签到，不预设本次到账金额'],['进入福利中心','点击今日签到按钮','进入本人我的页','点击充值入口','查看当前金币余额'],'当前金币余额为140金币',{共同业务对象:'U1连续手动签到及最高档奖励',来源状态:`昨日连续成功${days}天，本日未签到，余额100金币，最高档第3天40金币`,触发动作:'U1本日点击签到且签到服务处理成功',执行角色:'普通用户U1本人',操作端:'用户App',目标状态:`本日连续第${days+1}天签到成功，奖励40金币到账，余额140金币`,观察端:['用户App']});
 if(r.条款==='游客可浏览并进入邀请好友页')add('游客福利邀请入口允许浏览','invite-friends.html','未登录游客',['当前会话未登录，邀请活动开启；查询及页面服务正常，没有已登录账号身份，不预设任何本人邀请码或个人邀请记录'],['进入福利中心','点击邀请好友卡片','查看当前页面'],'当前页面为邀请好友页');
 if(r.条款==='签到、领奖和充值操作跳转登录')for(const kind of ['签到','充值'])add(`游客福利${kind}操作进入登录`,'auth-login-register.html','未登录游客',['当前会话未登录，后台签到与充值福利开启；界面及登录入口服务正常，未发起第三方授权或登录'],['进入福利中心',kind==='签到'?'点击签到按钮':'点击充值福利卡片','查看当前页面'],'当前页面为登录与注册页');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-signin-cap-and-welfare-guards.mjs`)));
