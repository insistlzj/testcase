import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 const consumption=r.页面[0]==='admin-consumption-order-detail-report.html',refund=r.页面[0]==='admin-refund-order-detail-report.html',recharge=r.页面[0]==='admin-recharge-order-detail-report.html';
 if((!consumption&&!refund&&!recharge)||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const target=r.页面[0],proof=extraction.规则.filter(x=>[target,'admin-lucky-gift-config.html','admin-recharge-order-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const basic=['平台管理员A1本人具备本页查询和导出权限，相关业务事件及报表已同步，无并发数据或配置变更；准备订单和业务状态，不预设当前报表显示值'];
 const paid=['充值订单R1原用户U1(ID1001)，商品P1购买时名称AlphaPack、标价19.90USD，优惠后实际支付9.90USD；创建时间2026年10月12日23:58，成功支付时间10月13日00:01，原支付渠道Google Play；P1现已更名BetaPack、标价29.90USD，未改变原订单快照'];
 const refundData=[...paid,'R1于10月13日10:00申请退款，11:30全额退款完成；另有U1订单R2退款处理中、U2订单R3于10月13日退款完成、U1订单R4于10月14日退款完成；这些均为真实充值订单；另有成功普通礼物及门票消费订单，消费订单没有退款；上述之外无数据'];
 const rechargeData=[...paid,'R1未退款；同日U1订单R2支付失败、R5待支付，U2订单R3支付成功，U1订单R4于10月14日支付成功；上述之外无数据'];
 const consumeData=['普通用户U1(ID1001)于2026年10月13日成功消费C1普通礼物单价10金币、3份，C2定制礼物单价20金币、2份，C3门票单价5金币、1份，均在H1场次S1发生；全部为真实金币；礼物现售价已改变为30、40金币，不改变消费快照',
 '另有运营号O1同日虚拟金币礼物V1、U1同日失败消费F1、U2同日成功真实消费C4、U1次日成功真实消费C5；无其他数据；本页查询时上述场次已结束，H1已另开场次S2'];
 const items=[];
 const add=(point,steps,result,extra=[],data=consumption?consumeData:refund?refundData:rechargeData)=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证订单明细报表按原业务数据及当前查询范围呈现',用例类型:'逻辑校验',用例契约:{前置条件:[...basic,...data,...extra],操作步骤:steps,预期结果:[result]}});
 const query=consumption?'查询2026年10月13日且用户关键字为U1的数据':refund?'查询退款完成日期2026年10月13日且用户U1的数据':'查询支付成功日期2026年10月13日且用户U1的数据';
 const read=(point,field,result,extra=[],data)=>add(point,[query,`查看${field}`],result,extra,data);
 if(consumption){
  if(r.条款==='消费时单价快照 / 成功数量')for(const [id,price,count]of [['C1',10,3],['C2',20,2]]){read(`消费报表${id}单价快照`,`${id}单价`,`单价为${price}金币`);read(`消费报表${id}成功份数`,`${id}份数`,`份数为${count}`);}
  if(r.条款==='普通、定制、门票为单价 × 份数'||r.条款==='普通、定制、门票 = 消费金币')for(const [id,value]of [['C1',30],['C2',40],['C3',5]]){const field=r.字段;read(`消费报表${id}${field}计算`,`${id}${field}`,`${field}为${value}金币`);}
  if(r.条款==='幸运礼物为全部开奖后一次结算的净消耗，可为负'||r.条款==='幸运礼物 = 礼物价值 × 配置比例')for(const award of [0,900,1100]){
   const host=r.字段==='主播收益';const data=[`U1于2026年10月13日在H1场次S1成功赠送幸运礼物L1，该订单礼物总价值1000金币；本商品主播收益比例配置为1%，该订单全部开奖已完成且总中奖返还${award}金币，单笔结算完成；没有其他订单`];
   read(`幸运消费报表中奖${award}${host?'主播收益':'净消耗'}`,`L1${host?'主播收益':'消费金币'}`,`${host?'主播收益':'消费金币'}为${host?10:1000-award}金币`,[],data);
  }
  if(r.条款==='消费发生的直播场次')read('消费报表保留发生场次S1','C1场次ID','场次ID为S1');
  if(r.条款==='只统计成功真实金币消费'||r.条款==='查询 -> 时间和关键字取交集')read(r.条款.startsWith('查询')?'消费报表日期用户条件取交集':'消费报表排除失败及虚拟消费','全部订单编号集合','订单编号集合包含且仅包含C1、C2和C3');
  if(r.条款==='消费订单只读且不可退款')read('消费报表C1只读及退款能力','C1记录的可执行修改及退款操作','C1不允许修改或退款');
 }
 if(refund){
  if(r.条款==='主动或被动退款的完成时间')for(const kind of ['主动','被动'])read(`退款报表${kind}完成时间`,'R1退款时间','退款时间表示2026年10月13日11:30',[`本条R1属于${kind}退款，完成时间已由成功退款事件确认`]);
  if(r.条款==='原充值订单用户和套餐'){read('退款报表原订单用户','R1退款用户ID','退款用户ID为1001');read('退款报表原订单商品','R1商品名称','商品名称为AlphaPack');}
  if(r.条款==='仅充值退款，不包含礼物或门票消费退款'||r.条款==='查询 -> 时间和用户取交集')read(r.条款.startsWith('查询')?'退款报表日期用户条件取交集':'退款报表只收已完成充值退款','全部退款原订单编号集合','原订单编号集合只包含R1');
 }
 if(recharge){
  if(r.条款==='支付成功时间')read('充值报表采用支付成功时间','R1充值时间','充值时间表示2026年10月13日00:01');
  if(r.条款==='原订单用户和套餐快照'){read('充值报表原订单用户','R1充值用户ID','充值用户ID为1001');read('充值报表商品名称快照','R1套餐名称','套餐名称为AlphaPack');}
  if(r.条款==='实付金额，USD')read('充值报表优惠后实付美元金额','R1充值金额','充值金额为9.90USD');
  if(r.条款==='仅支付成功订单'||r.条款==='查询 -> 时间和用户取交集')read(r.条款.startsWith('查询')?'充值报表日期用户条件取交集':'充值报表排除失败和待支付','全部订单编号集合','订单编号集合只包含R1');
 }
 if(r.条款==='导出 -> 当前结果')add(`${consumption?'消费':refund?'退款':'充值'}报表导出当前查询记录`,[query,'查看并记录当前查询结果的完整记录集合','点击本页导出入口','读取导出文件全部业务记录集合'],'导出的业务记录集合与当前查询结果完整记录集合相同');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-order-report-details.mjs`)));
