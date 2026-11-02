import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 const cash=r.页面[0]==='admin-recharge-statistics.html',cohort=r.页面[0]==='admin-user-activity-statistics.html';
 if((!cash&&!cohort)||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const target=r.页面[0],proof=extraction.规则.filter(x=>[target,'admin-dashboard.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const common=['平台管理员A1本人有本页查询及导出权限；统一业务时区当前日期2026年10月13日；全部事件及统计已同步，无并发变更；不预设查询结果'];
 const giftData=['10月13日普通用户成功真实金币消费：普通礼物100、定制礼物200、门票50、幸运礼物礼物总价值1000；幸运礼物全部开奖已完成且一次净额结算完成；另有运营账号虚拟礼物999及失败真实消费5000，均不纳入本日业务消费；无其他消费',
 '同日另有已成功充值退款扣回120金币，其退款资产扣减流水已按实际业务生成；该退款不属于赠礼或门票消费；前日普通用户消费7000，不纳入本日'];
 const cohortData=['U1于10月13日00:00注册，两笔成功充值分别实付5USD、15USD；U2于10月13日12:00注册但未成功充值；U3于10月12日23:59:59注册，10月13日两笔成功充值实付10USD、30USD；U4于此前注册，10月13日仅有失败及待支付订单；U5于10月14日注册并成功充值，属日期范围之外；各账号ID互不重复，U1和U3均为普通用户',
 '只有上述支付事件，各成功支付时间处于相应业务自然日，原订单没有退款；运营账号没有真实充值，虚拟发放不属于充值'];
 const add=(point,steps,result,data)=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证每日充值报表的消费口径及新老充值用户分层',用例类型:'逻辑校验',用例契约:{前置条件:[...common,...data],操作步骤:steps,预期结果:[result]}});
 if(cash&&r.条款==='普通、定制、门票扣减金币 + 幸运礼物扣减金币 - 返奖')for(const award of [0,900,1400])add(`每日消费金币返奖${award}口径`,['查询2026年10月13日数据','查看消费金币指标'],`消费金币为${1350-award}金币`,[...giftData,`本条幸运礼物总返奖${award}金币`]);
 if(cash&&r.条款==='退款扣回金币按退款资产流水单列，不并入消费金币')add('每日消费不混入充值退款扣回',['查询2026年10月13日数据','查看消费金币指标'],'消费金币为450金币',[...giftData,'本条幸运礼物总返奖900金币']);
 if(cash&&r.条款==='查询 -> 更新明细和汇总')add('每日充值查询更新当前日金额汇总',['查询2026年10月13日数据','查看总充值金额指标'],'总充值金额为60USD',cohortData);
 if(cash&&r.条款==='查询 -> 更新明细和汇总')add('每日充值查询更新当前日明细集合',['查询2026年10月13日数据','查看全部明细行对应的业务日期集合'],'业务日期集合只包含2026年10月13日',[...cohortData,'查询前页面已显示10月12日查询结果，需以本次查询刷新明细']);
 if(cohort&&r.条款==='当日注册 / 统计日前注册且当日充值成功的去重用户'){
  add('充值分层当天注册成功充值去重',['查询2026年10月13日数据','查看新用户充值人数'],'新用户充值人数为1',cohortData);
  add('充值分层前日注册成功充值去重',['查询2026年10月13日数据','查看老用户充值人数'],'老用户充值人数为1',cohortData);
 }
 if(cohort&&r.条款==='查询 -> 按自然日过滤')add('充值分层查询仅当前自然日记录',['查询2026年10月13日数据','查看全部结果行的业务日期集合'],'业务日期集合只包含2026年10月13日',cohortData);
 if(r.条款==='导出 -> 当前结果')add(`${cash?'每日充值汇总':'新老充值分层'}导出当前记录集合`,['查询2026年10月13日数据','查看并记录当前结果完整记录集合','点击本页导出入口','查看导出文件全部业务记录集合'],'导出业务记录集合与当前查询完整记录集合相同',cohortData);
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-recharge-and-cohort-report-gaps.mjs`)));
