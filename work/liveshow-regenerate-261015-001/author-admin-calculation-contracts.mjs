import{publishSourceContracts}from'./source-contract-publisher.mjs';import{currentDesign}from'./reviewed-current-design.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-admin-calculation-contracts.mjs';
const variable=(名称,数值,业务含义,单位)=>({名称,数值,业务含义,单位}),v=变量=>({变量});
function author(r,page,extraction){
 const key=r.页面[0],t=r.条款,f=r.字段,items=[];
 const add=(point,pre,steps,result,data,calculation)=>items.push(currentDesign(r,page,{point,pre,steps,result,data,calculation,priority:'P2',priorityReason:'核对已完成支付或赠礼记录的统计计算，不发起资金结算',type:'逻辑校验',review:`当前原文“${t}”规定本条统计口径。${point}从逐笔原始订单或赠礼记录复算，前提只限定管理员、对象与查询范围；不以预先汇总的后台指标证明自身正确。`}));
 const arpuPages=['admin-dashboard.html','admin-data-overview.html','admin-daily-statistics.html','admin-user-activity-statistics.html'];
 if(arpuPages.includes(key)&&f==='新用户 ARPU'&&/新用户充值金额.*\/.+新用户充值人数/u.test(t)){
  add('ARPU金额除以去重充值人数',['平台管理员已登录','所选统计周期仅有本组新注册付费用户'],[`进入${page.name}`,'查看新用户ARPU'],'新用户ARPU计算结果=4USD/人',[
   '本周期新注册用户共3人：U1有成功充值订单1USD、2USD，U2有成功充值4USD，U3有成功充值5USD；除这些4笔订单外无其他充值；三者均为非运营账号',
  ],{公式:'新用户ARPU=新用户成功充值实付金额之和/去重充值人数',数据范围:'所选统计周期内U1、U2、U3的4笔成功充值订单',结果单位:'USD/人',证据:[0],变量:[variable('p1',1,'U1第一笔成功实付','USD'),variable('p2',2,'U1第二笔成功实付','USD'),variable('p3',4,'U2成功实付','USD'),variable('p4',5,'U3成功实付','USD'),variable('users',3,'本周期去重充值用户数','人')],表达式:{运算:'/',参数:[{运算:'+',参数:[v('p1'),v('p2'),v('p3'),v('p4')]},v('users')]},最终值:4});
 }
 if(arpuPages.includes(key)&&f==='新用户 ARPU'&&t==='分母为 0 时记 0')add('ARPU无人充值为零',['平台管理员已登录','所选统计周期内没有新注册用户成功充值'],[`进入${page.name}`,'查看新用户ARPU'],'新用户ARPU数值为0',['本周期新注册U1、U2仅有未支付订单，不存在支付成功订单'],null);
 if(key==='admin-data-overview.html'&&t.includes('先按汇总金额 / 汇总人数计算，再四舍五入'))add('ARPU汇总后保留两位小数',['平台管理员已登录','所选日期范围仅有本组新注册付费用户'],['进入数据总览','选择包含本组支付的日期范围','点击查询','查看新用户ARPU'],'新用户ARPU计算结果=33.34USD/人',[
  '本期新注册用户共3人：U1成功充值33.33USD、U2成功充值33.33USD、U3成功充值33.35USD；没有其他充值，三者均为非运营账号',
  '规则精度为2小数位，采用四舍五入',
 ],{公式:'round((33.33+33.33+33.35)/3,2)',数据范围:'所选日期范围的3笔新用户成功充值实付订单',结果单位:'USD/人',证据:[0],变量:[variable('p1',33.33,'U1实付','USD'),variable('p2',33.33,'U2实付','USD'),variable('p3',33.35,'U3实付','USD'),variable('users',3,'去重付费人数','人'),variable('precision',2,'需求规定保留小数位数','小数位')],表达式:{运算:'round',参数:[{运算:'/',参数:[{运算:'+',参数:[v('p1'),v('p2'),v('p3')]},v('users')]},v('precision')]},最终值:33.34});
 if(['admin-monthly-host-share.html','admin-monthly-host-earnings.html'].includes(key)&&f==='幸运礼物收益'&&/[×*].*比例/u.test(t))add('幸运礼物按赠送时比例计入',['平台管理员已登录','所选范围仅有主播H1一笔成功幸运礼物赠送'],[`进入${page.name}`,'查询主播H1','查看幸运礼物收益'],'幸运礼物收益计算结果=10金币',[
  '非运营用户U1向H1送出幸运礼物，单价500金币、数量2个，赠送时主播收益比例1%；该笔返奖900金币；随后当前比例改为5%，没有其他收入',
  '百分比换算基准100%',
 ],{公式:'单价×数量×赠送时收益百分比/100',数据范围:'H1本次查询范围内的已成功赠送记录，排除后续配置和返奖影响',结果单位:'金币',证据:[0],变量:[variable('price',500,'赠送时单价','金币'),variable('quantity',2,'成功赠送数量','个'),variable('percent',1,'赠送时有效收益百分比','%'),variable('scale',100,'百分比换算常数','%')],表达式:{运算:'/',参数:[{运算:'*',参数:[v('price'),v('quantity'),v('percent')]},v('scale')]},最终值:10});
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/admin',author,script)));
