import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-all-violations.html')return [];
 const pre=['公会长C1本人管理启用G1(ID2001)，有违规查询权限，进入违规记录页；H1(ID3001，主播甲)和H2(ID3002，主播乙)属于G1，当前主播筛选为全部，违规范围为直播间违规','已登记合法直播违规记录：V0属于H1、举报于2026年10月10日12:00；V1属于H1、举报于10月11日00:00；V2属于H2、举报于10月12日23:59；V3属于H1、举报于10月13日00:00；本页无其他直播违规记录','V1的违规类型ID为T1，平台当前配置名称为类型甲；另有账号违规A1属于H1、发生于10月11日10:00；上述记录及账号资料没有并发更新，查询服务正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 const range=['点击日期范围入口','选择开始日期2026年10月11日','选择结束日期2026年10月12日','点击确定'];
 const make=(point,steps,result,extra=[])=>({执行角色:'查询本公会G1违规记录的公会长C1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证C1查询固定违规记录集合时${point}的查询结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='按当前筛选起止日期统计，包含开始日和结束日')return [make('违规范围包含起止日并排除外日',[...range,'查看直播间违规记录名单'],'记录名单仅包含V1、V2')];
 if(r.条款==='读取平台违规类型配置')return [make('违规类型展示平台当前配置名称',[...range,'查看V1违规类型'],'V1违规类型为类型甲')];
 if(r.条款==='对应主播或账号名称和 ID，可进入主播详情')return [make('违规V1主播名称对应实际H1',[...range,'查看V1主播名称'],'V1主播名称为主播甲'),make('违规V1主播标识对应实际H1',[...range,'查看V1主播ID'],'V1主播ID为3001')];
 if(r.条款==='筛选变化 -> 刷新记录')return [make('违规切换账号范围刷新匹配记录',[...range,'点击违规范围选择器','选择账号违规','查看记录名单'],'记录名单仅包含A1')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-violation-query-results.mjs`)}));
