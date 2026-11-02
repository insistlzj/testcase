import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-host-list.html')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/公会关系|退会|包含开始日|礼物金币总和|3 小时/.test(x.条款)).flatMap(x=>x.来源);
 const base=['公会长C1本人正常登录，管理启用公会G1(ID2001，公会甲)，业绩查询服务正常；H1(ID3001，主播甲)在2026年10月10日至11日属于G1，12日已退出G1并加入G2(ID2002，公会乙)，当前不属于G1','H1在10月11日于G1完成一场有效直播3小时、收到成功普通礼物100金币；10月12日于G2完成另一场3小时、收到成功普通礼物900金币；两场均为非运营账号实际支付，没有其他收益、失败或撤销消费','G1没有其他主播、直播场次或历史公会关系数据，无并发关系及收益变化；筛选本月，当前日期2026年10月13日'];
 const make=(point,observe,result)=>({执行角色:'查看G1历史业绩的公会长C1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证H1退出G1后${point}的历史统计结果`,用例类型:'逻辑校验',用例契约:{前置条件:base,操作步骤:['点击快捷日期入口','选择本月',observe],预期结果:[result]},入口证据:proof});
 if(r.条款==='历史退会主播显示【退会】，保留归属当前公会期间的业绩')return [make('历史业绩列表保留退出主播','查看H1主播甲的业绩列表行','当前列表包含H1主播甲'),make('历史业绩退出主播显示退会标记','查看H1主播甲行的退会标记','H1主播甲行显示【退会】')];
 if(r.条款==='统计以直播发生时的公会关系为准')return [make('退会业绩只归直播时G1关系','查看H1本月金币收益','H1本月G1收益为100金币，不包含G2的900金币')];
 if(r.条款==='所选日期范围内所有主播直播间计入收益的礼物金币总和')return [make('本会总收益保留已退会历史','查看本月主播收益汇总','本月G1主播收益汇总为100金币')];
 if(r.条款==='所选日期范围内至少完成 1 场直播的去重主播数')return [make('本会开播人数包含期间完成退会主播','查看本月开播人数','本月G1开播人数为1人')];
 if(r.条款==='所选周期内达到有效天标准的去重主播人数')return [make('本会达标人数包含历史关系有效天','查看本月达标人数','本月G1达标人数为1人')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-historical-performance.mjs`)}));
