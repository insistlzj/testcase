import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 const viewer=r.页面[0]==='admin-monthly-viewer-consumption.html',sales=r.页面[0]==='admin-monthly-gift-sales.html';
 if((!viewer&&!sales)||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const target=r.页面[0],proof=extraction.规则.filter(x=>[target,'admin-dashboard.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const common=['平台管理员A1本人有本报表查看、查询及导出权限；当前业务日期2026年10月13日，相关事件及查询已同步，无并发变更；不预设查询结果'];
 const viewerData=['普通用户U1(ID1001)在10月13日成功消费普通礼物100、定制礼物200、门票50金币，幸运礼物送出总价值1000金币，全部开奖及净额结算已完成；另有失败消费5000、提交后已撤销且未完成的消费6000，均不是成功订单',
 'U2(ID1002)同日成功普通礼物消费5000金币；运营账号O1同日仅虚拟普通礼物消费999金币；U1在9月15日有真实消费7000、11月15日有真实消费8000，均在本次10月范围外；除了本条指定数据，没有其他消费'];
 const salesData=['本业务10月中，普通礼物G1成功真实赠送分别为U1的3份、2份和U2的1份，每份赠送时价格10金币；普通礼物G2成功真实赠送10份，单价50；定制礼物J1成功真实赠送4份，单价20；幸运礼物L1成功真实赠送10份，单价100，全部开奖总返奖900金币；礼物目前单价分别已变为30、60、40、200，不改变旧记录',
 '另有运营账号虚拟G1赠送100份、U1失败G1请求20份、U1已撤销且未完成的J1请求30份；9月及11月各有大量成功G1赠送，均在本次10月范围外；除此之外无赠送记录'];
 const add=(point,steps,result,data)=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:point,场景:'验证月度消费及礼物销量报表按真实业务与历史价格计算',用例类型:'逻辑校验',用例契约:{前置条件:[...common,...data],操作步骤:steps,预期结果:[result]}});
 const readViewer=(point,field,result,award=900,extra=[])=>add(point,['查询2026年10月范围数据',`查看U1对应记录的${field}`],result,[...viewerData,`本条幸运礼物全部开奖返奖合计${award}金币`,...extra]);
 const readSales=(point,gift,field,result)=>add(point,['查询2026年10月范围数据',`查看${gift}对应记录的${field}`],result,salesData);
 if(viewer){
  if(r.条款==='成功订单扣减金币合计')for(const [kind,value]of [['普通',100],['定制',200],['门票',50]])readViewer(`月度用户${kind}消费真实成功口径`,`${kind}消费金币`,`${kind}消费为${value}金币`);
  if(r.条款==='全部开奖后一次结算的送出价值－返奖金币，可为负')for(const award of [0,900,1400])readViewer(`月度用户幸运返奖${award}净消耗`,'幸运礼物消费金币',`幸运礼物净消耗为${1000-award}金币`,award);
  if(r.条款==='普通 + 定制 + 幸运礼物净消耗 + 门票')for(const award of [0,900,1400])readViewer(`月度用户返奖${award}累计消费`,'累计消费金币',`累计消费为${1350-award}金币`,award);
  if(r.条款==='失败、撤销和虚拟金币不计')readViewer('月度用户累计排除失败撤销虚拟','累计消费金币','累计消费为450金币');
  if(r.条款==='失败、撤销和虚拟金币不计')add('月度用户消费不出现运营账号统计',['查询2026年10月范围数据','查看是否存在O1对应的业务用户统计记录'],'本次业务用户统计结果不包含O1记录',[...viewerData,'本条幸运礼物全部开奖返奖合计900金币']);
  if(r.条款==='充值退款不回滚已完成消费')readViewer('月度用户充值退款不回滚既有消费','累计消费金币','累计消费仍为450金币',900,['本条U1原充值订单已全额退款，已独立扣回120充值金币；原充值退款不撤销上述成功消费订单']);
  if(r.条款==='查询 -> 按日期和用户聚合')readViewer('月度用户查询不混其他用户及其他月','累计消费金币','U1对应记录累计消费为450金币');
 }
 if(sales){
  if(r.条款==='赠送时商品金币单价快照')for(const [gift,value]of [['G1',10],['J1',20],['L1',100]])readSales(`月度销量${gift}历史单价快照`,gift,'单价',`单价为${value}金币`);
  if(r.条款==='成功赠送份数合计')for(const [gift,value]of [['G1',6],['J1',4],['L1',10]])readSales(`月度销量${gift}真实成功份数`,gift,'销量',`销量为${value}份`);
  if(r.条款==='Σ（单价 × 份数），表示礼物价值')for(const [gift,value]of [['G1',60],['J1',80],['L1',1000]])readSales(`月度销量${gift}销售额礼物价值`,gift,'销售额',`销售额为${value}金币`);
  if(r.条款==='幸运礼物不减返奖')readSales('月度幸运销量返奖不减销售额','L1','销售额','销售额为1000金币');
  if(r.条款==='仅真实金币成功消费，虚拟金币送礼不计')readSales('月度销量不纳入虚拟及失败赠送','G1','销量','销量为6份');
  if(r.条款==='仅真实金币成功消费，虚拟金币送礼不计')readSales('月度定制销量不纳入虚拟及撤销赠送','J1','销量','销量为4份');
  if(r.条款==='仅真实金币成功消费，虚拟金币送礼不计')readSales('月度幸运销量不纳入失败赠送','L1','销量','销量为10份');
  if(r.条款==='查询 -> 按日期、礼物和类型聚合')for(const [type,gifts]of [['普通礼物','G1和G2'],['定制礼物','J1'],['幸运礼物','L1']])add(`月度销量${type}类型聚合`,['查询2026年10月范围数据',`查询${type}类型数据`,'查看全部查询记录对应的礼物集合'],`记录对应礼物集合包含且仅包含${gifts}`,salesData);
 }
 if(r.条款==='导出 -> 当前结果')add(`${viewer?'月度用户消费':'月度礼物销量'}导出当前记录`,['查询2026年10月范围数据','查看并记录当前查询完整记录集合','点击本页导出入口','查看导出文件全部业务记录集合'],'导出业务记录集合与当前查询完整记录集合相同',viewer?[...viewerData,'本条幸运礼物全部开奖返奖合计900金币']:salesData);
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-viewer-and-gift-monthly-reports.mjs`)));
