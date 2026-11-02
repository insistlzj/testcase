import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.页面[0]!=='guild-host-list.html')return [];
 const out=[],pre=[
  '公会长C1本人正常登录，管理启用G1(ID3001)；H1(ID1001)与H2(ID1002)当前及下述所有场次发生时均属于G1；H3(ID1003)在会但未开播；查询服务正常，当前业务日期2026年10月13日，无并发收入、场次或关系变化',
  'H1在10月11日已结束两场90分钟直播，普通礼物成功收益各50金币；10月12日已结束一场120分钟，普通礼物成功收益200金币；H2在10月12日已结束一场180分钟，普通礼物成功收益300金币；H1在10月10日另有一场180分钟普通礼物成功收益900金币，属于两日查询范围外',
  '全部收益来自非运营账号成功普通礼物实际支付，数据已完成统计；H3只有尚未实际开始的建房记录，不计完成开播；G2其他主播H4在10月12日有180分钟、999金币场次，排除；没有其他有效场次或消费'
 ];
 const custom=(from,to)=>['点击快捷日期入口','选择自定义','选择开始日期'+from,'选择结束日期'+to,'点击日期确定按钮'];
 const start=['进入本人公会主播业绩列表'],days=custom('2026年10月11日','2026年10月12日');
 const add=(point,steps,result,extra=[])=>out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-host-list.html'],入口:page.file,入口证据:currentPageEvidence(['guild-host-list.html']),验证子项:point,场景:'验证所属公会所选日期内实际场次及逐主播统计',用例类型:'逻辑校验',用例契约:{前置条件:[...pre.filter((x,i)=>!extra.length||i!==1),...extra],操作步骤:steps,预期结果:[result]}});
 if(r.规则标识==='BR-479C0BC5C779BC')for(const x of [
  {name:'十二日',steps:custom('2026年10月12日','2026年10月12日'),income:500,started:2,met:1},
  {name:'十一日',steps:custom('2026年10月11日','2026年10月11日'),income:100,started:1,met:1},
  {name:'今日无场次',steps:['点击快捷日期入口','选择今日'],income:0,started:0,met:0}
 ])for(const [field,value]of [['主播收益',x.income+'金币'],['开播人数',x.started+'人'],['达标人数',x.met+'人']])add(`切换${x.name}同步更新${field}`,[...start,...days,...x.steps,`查看${field}汇总`],`${field}为${value}`);
 if(r.规则标识==='BR-3E3FD8B47340B9'){
  add('同主播同日两场合计三小时达标',[...start,...custom('2026年10月11日','2026年10月11日'),'查看达标人数'],'达标人数为1人');
  add('同主播跨日两场不拼成有效天',[...start,...days,'查看达标人数'],'达标人数为0人',['本条G1只有H1在11日完成90分钟、12日完成90分钟，H2和H3两日均未开播；H1两日没有其他直播时长或场次']);
  for(const n of [179,180,181])add(`同日直播${n}分钟达标边界`,[...start,...custom('2026年10月11日','2026年10月11日'),'查看达标人数'],`达标人数为${n<180?0:1}人`,[`本条G1只有H1在11日完成一场有效${n}分钟直播，H2和H3当日均未开播；没有同日其他直播时长或场次`]);
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-period-statistics-update.mjs`)));
