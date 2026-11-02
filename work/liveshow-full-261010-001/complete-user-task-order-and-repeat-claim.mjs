import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['welfare-center.html','all-tasks.html'].includes(r.页面[0])||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['welfare-center.html','all-tasks.html','recharge.html'].includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const base=['U1为正常登录普通用户，非运营账号，使用本人任务及金币账户；业务日为2026-10-13，无跨日、任务配置变更、其他资产收支或并发领取；本条任务配置和进度已同步，页面及领奖服务正常'];
 const add=(target,point,pre,steps,result)=>items.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证本人任务条件顺序与同一任务实例领奖结果',用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='welfare-center.html')for(const [kind,low,high] of [['观看直播','10分钟','20分钟'],['送出礼物','1个','3个'],['分享直播间','1次','2次']]){
  const pre=[`${kind}任务已开启，仅配置${high}奖励40金币、${low}奖励20金币两个不同条件；后台录入顺序为高条件再低条件；其他任务配置有效`];
  if(r.条款==='同一任务按条件数值升序，每次只展示下一个尚未完成的条件')add('welfare-center.html',`${kind}初始仅展示最低条件${low}`,[...pre,`U1本日${kind}进度为0，两个条件均未达成且未领取`],['进入本人福利中心',`查看${kind}任务当前展示目标集合`],`${kind}当前展示目标集合仅为${low}`);
  if(r.条款==='当前条件达成但未领取时继续展示，领取后展示下一个条件')add('welfare-center.html',`${kind}低档领取后展示${high}`,[...pre,`U1本日${kind}进度恰好为${low}，低条件已达成未领取，高条件尚未达成；点击领取前本日该任务没有奖励入账`],['进入本人福利中心',`点击${kind}当前低条件的领取入口`,`查看${kind}任务当前目标`],`${kind}当前目标为${high}`);
 }
 if(r.页面[0]==='all-tasks.html'){
  const prepared=['观看、送礼、分享任务均开启，当前条件分别为观看30分钟奖励20金币、送出任意1个礼物奖励30金币、分享1个直播间奖励40金币；本条其他任务数据不属于U1'];
  if(r.条款==='仅展示观看直播 30 分钟、送出任意 1 个礼物、分享 1 个直播间')add('all-tasks.html','所有任务仅含三个指定任务目标',prepared,['进入本人全部任务页面','查看当前任务及目标集合'],'当前任务目标集合仅为观看直播30分钟、送出任意1个礼物、分享1个直播间');
  if(r.条款==='页面不展示任务统计和任务分类标题'){
   add('all-tasks.html','所有任务不展示任务统计',prepared,['进入本人全部任务页面','查看任务统计区域'],'页面不展示任务统计');
   add('all-tasks.html','所有任务不展示任务分类标题',prepared,['进入本人全部任务页面','查看任务分类标题'],'页面不展示任务分类标题');
  }
  if(r.条款==='展示任务完成后可领取的金币数量')for(const [kind,amount] of [['观看直播',20],['送出礼物',30],['分享直播间',40]])add('all-tasks.html',`${kind}全部任务奖励采用配置${amount}`,prepared,['进入本人全部任务页面',`查看${kind}任务的金币奖励`],`${kind}任务展示金币奖励${amount}`);
  if(['每个任务实例仅可领取一次，领取后生成对应资产流水','点击已领取 -> 不重复发放'].includes(r.条款))for(const [kind,amount] of [['观看直播',20],['送出礼物',30],['分享直播间',40]])add('recharge.html',`${kind}同日已领取重复点击余额仅加一次`,[...prepared,`U1本日${kind}当前任务实例已达成但未领取，余额为100金币；其他两个任务不领取`],['进入本人全部任务页面',`点击${kind}任务的领取入口`,`查看${kind}任务成功后的已领取状态`,`点击${kind}任务已领取入口两次`,'刷新本人全部任务页面',`点击${kind}任务已领取入口`,'进入本人充值页面','查看本人金币余额'],`本人金币余额为${100+amount}`);
  if(r.条款==='每个任务实例仅可领取一次，领取后生成对应资产流水')for(const [kind,amount] of [['观看直播',20],['送出礼物',30],['分享直播间',40]]){
   add('balance-detail.html',`${kind}同日重复领奖仅一条奖励流水`,[...prepared,`U1本日${kind}当前任务实例已达成但未领取，本日金币流水没有任务奖励；三个任务各仅配置当前这一个条件，其他两个任务不领取`],['进入本人全部任务页面',`点击${kind}任务的领取入口`,`查看${kind}任务成功后的已领取状态`,`点击${kind}任务已领取入口两次`,'刷新本人全部任务页面',`点击${kind}任务已领取入口`,'进入本人充值页面','点击金币余额明细入口','查看本日任务奖励金币流水集合'],`本日任务奖励金币流水集合仅包含一条变动金币+${amount}`);
   items.at(-1).入口证据=[...proof,...extraction.规则.filter(x=>x.页面[0]==='balance-detail.html'&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源)];
  }
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-task-order-and-repeat-claim.mjs`)));
