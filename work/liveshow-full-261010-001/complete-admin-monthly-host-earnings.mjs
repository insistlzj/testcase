import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-monthly-host-earnings.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['admin-monthly-host-earnings.html','admin-dashboard.html','admin-lucky-gift-detail.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const pre=['平台管理员A1本人具备本报表查看、查询及导出权限；查询时业务日期2026年11月16日，全部记录和配置已同步，无并发变更',
 'H1(ID2001)在10月13日获U1和U2成功真实金币赠送：普通G1每份10金币，分别3份和2份；定制J1每份20金币，分别1份和3份；幸运L1每份100金币，共100份；礼物当前价格分别变为30、40、200，旧单价快照不变',
 'H2(ID2002)同日收到大量上述礼物的真实金币赠送；H1在9月15日和11月15日也有大量成功赠送，均不属于本次10月H1记录；H1另收到运营号O1虚拟G1的100份和J1的80份，及普通用户失败G1的20份和失败L1的20份；没有其他记录'];
 const add=(point,steps,result,extra=[])=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-monthly-host-earnings.html'],入口:index.页面['admin-monthly-host-earnings.html'].file,入口证据:proof,验证子项:point,场景:'验证月度主播收益按真实成功赠送及历史配置聚合',用例类型:'逻辑校验',用例契约:{前置条件:[...pre,'除另行指定外，本条幸运赠送时比例为默认1%，当前比例已改为5%；本条L1全部开奖返奖9000金币',...extra],操作步骤:steps,预期结果:[result]}});
 const read=(point,gift,field,result,extra=[])=>add(point,['查询2026年10月范围数据',`查看H1对应${gift}业务记录的${field}`],result,extra);
 if(r.条款==='赠送时礼物单价快照 / 成功赠送数量合计')for(const [gift,price,qty]of [['G1',10,5],['J1',20,4],['L1',100,100]]){
  read(`月度主播${gift}单价使用赠送快照`,gift,'单价',`单价为${price}金币`);
  read(`月度主播${gift}份数累计真实成功`,gift,'份数',`份数为${qty}`);
 }
 if(r.条款==='单价 × 份数')for(const [gift,value]of [['G1',50],['J1',80]])read(`月度主播${gift}收益等于成功礼物价值`,gift,'主播收益',`主播收益为${value}金币`);
 if(r.条款==='单价 × 份数 × 赠送时配置比例，默认 1%')for(const ratio of [1,2])read(`月度主播幸运采用历史${ratio}百分比`,'L1','主播收益',`主播收益为${100*ratio}金币`,[`本条覆盖L1赠送时配置比例为${ratio}%，当前比例5%不回写历史记录`]);
 if(r.条款==='返奖不影响')for(const award of [0,9000,11000])read(`月度主播幸运返奖${award}不改变收益`,'L1','主播收益','主播收益为100金币',[`本条覆盖L1全部开奖返奖合计${award}金币，赠送时收益比例1%`]);
 if(r.条款==='不进入本报表')for(const [gift,qty]of [['G1',5],['J1',4]])read(`月度主播${gift}份数排除运营虚拟赠送`,gift,'份数',`份数为${qty}`);
 if(r.条款==='查询 -> 按日期、主播、礼物和类型聚合')for(const [gift,value]of [['G1',50],['J1',80],['L1',100]])read(`月度主播${gift}记录不混其他主播和月份`,gift,'主播收益',`H1对应${gift}记录主播收益为${value}金币`);
 if(r.条款==='导出 -> 当前结果')add('月度主播收益导出当前完整结果',['查询2026年10月范围数据','查看并记录当前查询完整业务记录集合','点击本页导出入口','查看导出文件全部业务记录集合'],'导出业务记录集合与当前查询完整业务记录集合相同');
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-monthly-host-earnings.mjs`)));
