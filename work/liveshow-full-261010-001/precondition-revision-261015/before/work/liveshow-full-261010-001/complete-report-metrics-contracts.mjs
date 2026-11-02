import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const calculation=(formula,vars,expr,value,unit)=>({公式:formula,数据范围:'本条指定的有效记录和自然日或自然月',结果单位:unit,证据:[0],变量:vars.map(([名称,数值,单位])=>({名称,数值,单位,业务含义:名称})),表达式:expr,最终值:value});
const sum=(names)=>({运算:'+',参数:names.map(变量=>({变量}))});
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!['admin-data-overview.html','admin-daily-statistics.html','admin-recharge-statistics.html','admin-user-activity-statistics.html','admin-monthly-income-expense.html','admin-host-account-balance.html','admin-guild-account-balance.html'].includes(key))return items;
 const rootCurrency=extraction.规则.find(r=>r.字段==='币种'&&r.条款==='- 统一使用美元显示并结算');
 const add=(point,pre,steps,result,calc)=>items.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,入口证据:rootCurrency?.来源||[],用例契约:{前置条件:[`执行角色为平台管理员，具有${page.name}查询权限`,...pre],操作步骤:[`进入${page.name}页面`,...steps],预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'逻辑校验',...(calc?{计算:calc}:{})});
 const dates=['输入开始日期2026年10月1日','输入结束日期2026年10月2日','点击查询按钮'];
 const day=['输入开始日期2026年10月1日','输入结束日期2026年10月1日','点击查询按钮'];
 const payments='查询范围2026年10月1日至2日，当前数据仅以下非运营账号样本：U1在1日成功充值10 USD和20 USD，在2日成功充值30 USD；U2在2日成功充值40 USD；U3在1日失败支付50 USD，U4在2日待支付60 USD；范围外3日U1成功充值70 USD';
 if(key==='admin-data-overview.html'){
  if(rule.字段==='总充值金额 / 人数'){
   add('跨日充值金额仅成功范围',[payments],[...dates,'查看总充值金额'],'总充值金额计算结果为10+20+30+40=100 USD',calculation('总充值金额 = 范围内成功订单实付金额之和',[['A',10,'USD'],['B',20,'USD'],['C',30,'USD'],['D',40,'USD']],sum(['A','B','C','D']),100,'USD'));
   add('跨日充值人数按每日去重求和',[payments],[...dates,'查看充值人数'],'充值人数计算结果为1+2=3人',calculation('充值人数 = 各日充值去重人数之和',[['A',1,'人'],['B',2,'人']],sum(['A','B']),3,'人'));
  }
  if(rule.字段==='活跃 / 新增用户'){
   add('跨日活跃人数按每日去重求和',['10月1日登录U1启动及前台切回共3次、U2启动1次；2日U1启动1次，U3启动1次；未登录访客V1每天启动1次，运营O1每天启动1次'],[...dates,'查看活跃用户'],'活跃用户计算结果为2+2=4人次',calculation('活跃用户 = 各日去重登录用户数之和',[['A',2,'人次'],['B',2,'人次']],sum(['A','B']),4,'人次'));
  }
  if(rule.字段==='新用户 ARPU'&&t==='新用户充值金额合计 / 新用户充值人数合计')add('跨日新用户ARPU按整体比值',['范围内10月1日新注册U1充值10 USD，2日新注册U2充值20 USD、U3充值30 USD；仅这些成功订单；另有新注册U4未充值'],[...dates,'查看新用户ARPU'],'新用户ARPU计算结果为(10+20+30)/3=20 USD',calculation('新用户ARPU = 新用户充值金额合计 / 新用户充值人数合计',[['A',10,'USD'],['B',20,'USD'],['C',30,'USD'],['N',3,'人']],{运算:'/',参数:[sum(['A','B','C']),{变量:'N'}]},20,'USD'));
 }
 if(key==='admin-daily-statistics.html'){
  if(rule.字段==='总充值金额 / 人数'){
   add('每日充值金额排除其他日期',[payments],[...day,'查看10月1日总充值金额'],'10月1日总充值金额计算结果为10+20=30 USD',calculation('当日总充值金额 = 当日成功实付之和',[['A',10,'USD'],['B',20,'USD']],sum(['A','B']),30,'USD'));
   add('每日充值人数多单去重',[payments],[...day,'查看10月1日充值人数'],'10月1日充值人数为1');
  }
  if(rule.字段==='新用户充值人数 / 金额'){
   const pre='10月1日新注册U1成功支付10 USD和20 USD、U2成功支付30 USD、U3失败支付40 USD，老用户U4当天成功支付50 USD，账号均非运营账号';
   add('每日新用户充值金额不计老用户',[pre],[...day,'查看10月1日新用户充值金额'],'新用户充值金额计算结果为10+20+30=60 USD',calculation('新用户充值金额 = 当日新用户成功实付之和',[['A',10,'USD'],['B',20,'USD'],['C',30,'USD']],sum(['A','B','C']),60,'USD'));
   add('每日新用户充值人数去重',[pre],[...day,'查看10月1日新用户充值人数'],'新用户充值人数为2');
  }
  if(rule.字段==='开播时长中位数'&&t==='有效场次时长升序中位值')add('奇数场次取中间时长',['10月1日非运营主播有效场次时长为10、30、90分钟，无其他有效场次'],[...day,'查看开播时长中位数'],'开播时长中位数为30分钟');
  if(rule.字段==='开播时长中位数'&&t==='偶数取中间两项平均，无数据记 0'){
   add('偶数场次取中间两项平均',['10月1日非运营主播有效场次时长为10、30、50、90分钟，无其他有效场次'],[...day,'查看开播时长中位数'],'开播时长中位数计算结果为(30+50)/2=40分钟',calculation('偶数场次中位数 = 中间两项时长之和 / 2',[['A',30,'分钟'],['B',50,'分钟'],['N',2,'项']],{运算:'/',参数:[sum(['A','B']),{变量:'N'}]},40,'分钟'));
   add('无有效场次中位数为零',['10月1日没有任何有效直播场次'],[...day,'查看开播时长中位数'],'开播时长中位数为0');
  }
  if(rule.字段==='退款订单数 / 金额'){
   const pre='10月1日完成手动退款R1金额10 USD、拒付R2金额20 USD、Apple退款R3金额30 USD；R4金额40 USD处理中，R5金额50 USD于9月30日完成；R1至R3原订单均在9月支付';
   add('退款金额按完成日汇总',[pre],[...day,'查看10月1日退款金额'],'退款金额计算结果为10+20+30=60 USD',calculation('退款金额 = 当日完成退款金额之和',[['A',10,'USD'],['B',20,'USD'],['C',30,'USD']],sum(['A','B','C']),60,'USD'));
   add('退款订单数包含主动被动',[pre],[...day,'查看10月1日退款订单数'],'退款订单数为3');
  }
 }
 if(key==='admin-recharge-statistics.html'){
  if(rule.字段==='总充值金额 / 人数 / 订单'){
   add('充值报表金额仅成功实付',[payments],[...day,'查看10月1日总充值金额'],'总充值金额计算结果为10+20=30 USD',calculation('总充值金额 = 当日成功实付之和',[['A',10,'USD'],['B',20,'USD']],sum(['A','B']),30,'USD'));
   add('充值报表人数按账号去重',[payments],[...day,'查看10月1日充值人数'],'充值人数为1');
   add('充值报表多单分别计数',[payments],[...day,'查看10月1日订单数'],'成功充值订单数为2');
  }
  if(rule.字段==='客单价'&&t==='总充值金额 / 充值人数')add('客单价按充值账号数',['10月1日U1成功支付10和20 USD，U2成功支付30 USD，没有其他成功充值，均非运营账号'],[...day,'查看客单价'],'客单价计算结果为60/2=30 USD',calculation('客单价 = 总充值金额 / 充值人数',[['A',60,'USD'],['N',2,'人']],{运算:'/',参数:[{变量:'A'},{变量:'N'}]},30,'USD'));
  if(rule.字段==='充值金币'&&t==='支付成功订单基础金币合计')add('充值金币不混入套餐赠送',['10月1日成功订单C1基础100赠20，C2基础200赠30；失败C3基础400赠50，无其他订单'],[...day,'查看充值金币'],'充值金币计算结果为100+200=300金币',calculation('充值金币 = 成功订单基础金币之和',[['A',100,'金币'],['B',200,'金币']],sum(['A','B']),300,'金币'));
  if(rule.字段==='充值赠送 / 系统赠送金币'){
   const pre='10月1日成功充值C1赠20、C2赠30；另有成功签到10、任务40、活动50金币发放，无其他金币发放';
   add('套餐赠送与系统赠送分开',[pre],[...day,'查看充值赠送金币'],'充值赠送金币计算结果为20+30=50金币',calculation('充值赠送金币 = 成功套餐赠送之和',[['A',20,'金币'],['B',30,'金币']],sum(['A','B']),50,'金币'));
   add('系统赠送仅系统活动发放',[pre],[...day,'查看系统赠送金币'],'系统赠送金币计算结果为10+40+50=100金币',calculation('系统赠送金币 = 签到 + 任务 + 活动发放',[['A',10,'金币'],['B',40,'金币'],['C',50,'金币']],sum(['A','B','C']),100,'金币'));
  }
  if(rule.字段==='金币净增量')add('金币净增量扣消费不混退款',['10月1日充值基础300、套餐赠送50、系统赠送100金币，实际消费200金币；退款资产扣回120金币另列，无其他变动'],[...day,'查看金币净增量'],'金币净增量计算结果为300+50+100-200=250金币',calculation('金币净增量 = 充值金币 + 充值赠送 + 系统赠送 - 消费金币',[['A',300,'金币'],['B',50,'金币'],['C',100,'金币'],['D',200,'金币']],{运算:'-',参数:[sum(['A','B','C']),{变量:'D'}]},250,'金币'));
 }
 if(key==='admin-user-activity-statistics.html'){
  if(rule.字段==='总充值金额')add('分层总金额为新老之和',['10月1日新用户成功充值合计30 USD，老用户成功充值合计70 USD，无其他成功充值'],[...day,'查看总充值金额'],'总充值金额计算结果为30+70=100 USD',calculation('总充值金额 = 新用户充值金额 + 老用户充值金额',[['A',30,'USD'],['B',70,'USD']],sum(['A','B']),100,'USD'));
  if(rule.字段==='总充值人数')add('分层总人数为新老之和',['10月1日新用户充值人数2、老用户充值人数3，新老类别互斥，样本均非运营账号'],[...day,'查看总充值人数'],'总充值人数计算结果为2+3=5人',calculation('总充值人数 = 新用户充值人数 + 老用户充值人数',[['A',2,'人'],['B',3,'人']],sum(['A','B']),5,'人'));
  if(['新用户 ARPU','老用户 ARPU'].includes(rule.字段)&&t.includes(' / ')){const n=rule.字段.startsWith('新')?'新':'老';add(`${n}用户ARPU按本类充值人数`,[`10月1日${n}用户成功充值金额合计60 USD、充值人数2，另一个类别充值金额90 USD、人数3，类别无重叠`],[...day,`查看${n}用户ARPU`],`${n}用户ARPU计算结果为60/2=30 USD`,calculation(`${n}用户ARPU = 本类金额 / 本类人数`,[['A',60,'USD'],['N',2,'人']],{运算:'/',参数:[{变量:'A'},{变量:'N'}]},30,'USD'));}
 }
 if(rule.条款==='分母为 0 时记 0')add(`${rule.字段.replaceAll(' ','')}零分母为零`,['查询10月1日，本指标的充值人数为0，没有成功充值订单'],[...day,`查看${rule.字段}`],`${rule.字段}为0 USD`);
 if(key==='admin-monthly-income-expense.html'){
  if(rule.字段==='累计充值')add('月充值仅当月成功实付',['2026年10月成功支付10 USD和20 USD，10月失败40 USD，9月成功50 USD，无其他记录'],['查看2026年10月累计充值'],'10月累计充值计算结果为10+20=30 USD',calculation('月累计充值 = 当月成功实付之和',[['A',10,'USD'],['B',20,'USD']],sum(['A','B']),30,'USD'));
  if(rule.字段==='累计退款')add('月退款按完成月份归属',['2026年10月完成手动退款10 USD和Apple退款20 USD，订单均9月支付；9月完成30 USD，10月处理中40 USD，无其他退款'],['查看2026年10月累计退款'],'10月累计退款计算结果为10+20=30 USD',calculation('月累计退款 = 当月完成退款金额之和',[['A',10,'USD'],['B',20,'USD']],sum(['A','B']),30,'USD'));
 }
 if(['admin-host-account-balance.html','admin-guild-account-balance.html'].includes(key)){
  const object=key.startsWith('admin-host')?'主播':'公会';
  if(rule.字段==='账户余额')add(`${object}账户余额含有符号修正`,[`${object}O1仅有导入分成入账100 USD、正向修正20 USD、负向修正30 USD，没有其他余额变动`],[`输入${object}O1的ID`,'点击查询按钮','查看O1账户余额'],'O1账户余额计算结果为100+20-30=90 USD',calculation('账户余额 = 分成入账 + 正向修正 - 负向修正',[['A',100,'USD'],['B',20,'USD'],['C',30,'USD']],{运算:'-',参数:[sum(['A','B']),{变量:'C'}]},90,'USD'));
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-report-metrics-contracts.mjs`)}));
