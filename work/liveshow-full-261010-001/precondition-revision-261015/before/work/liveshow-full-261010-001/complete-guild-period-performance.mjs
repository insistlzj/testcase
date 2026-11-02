import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-host-list.html')return [];
 const pre=['公会长C1本人正常登录，当前管理启用公会G1(ID2001，公会甲)，仅H1(ID3001)、H2(ID3002)在以下全部场次发生时属于G1；无运营账号或他会数据混入','所有以下场次均已完成：H1在2026年10月11日直播2小时、成功普通礼物收益100金币，10月12日直播2小时、收益200金币；H2在10月11日完成两场各1.5小时、收益各50金币，10月12日完成1小时、收益50金币','H1在10月10日和10月13日另有完成场次，各成功普通礼物收益900金币，作为日期范围外记录；本条不统计这些日期','收益均来自非运营账号成功实际支付的普通礼物金币，不存在幸运礼物、定制礼物、门票、失败、撤销消费或分成金额；无其他场次、并发收入与关系变化，查询服务正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/包含开始日|3 小时|非分成金额|去重主播|随选中日期/.test(x.条款)).flatMap(x=>x.来源);
 const start=['点击快捷日期入口','选择自定义日期','选择开始日期2026年10月11日','选择结束日期2026年10月12日','确认本次日期范围'];
 const make=(point,observe,result)=>({执行角色:'查看本公会G1业绩的公会长C1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证C1选择包含两个自然日的业绩范围时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:[...start,observe],预期结果:[result]},入口证据:proof});
 if(r.条款==='所选周期内该主播计入收益的金币数，非分成金额')return [make('H1周期收益包含开始日和结束日','查看H1行收益','H1收益金币计算结果为100+200=300金币'),make('H2周期收益累加日内两场','查看H2行收益','H2收益金币计算结果为50+50+50=150金币')];
 if(r.条款==='所选日期范围内所有主播直播间计入收益的礼物金币总和')return [make('周期总收益排除范围外日期','查看主播收益汇总','主播收益金币计算结果为100+200+50+50+50=450金币')];
 if(r.条款==='所选日期范围内至少完成 1 场直播的去重主播数')return [make('周期多场同主播只计一人','查看开播人数汇总','开播人数为2人')];
 if(r.条款==='所选周期内达到有效天标准的去重主播人数')return [make('周期达标人数按自然日时长判定','查看达标人数汇总','达标人数为1人')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-period-performance.mjs`)}));
