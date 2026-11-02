import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-violation-host-select.html')return [];
 const pre=['公会长C1本人管理启用公会G1(ID2001)，有违规记录查询权限；从违规记录页点击主播筛选进入本选择页，原违规范围为账号违规，原日期为2026年10月11日至12日','选择页全部可选主播恰为H1(ID3001，音乐甲)、H2(ID3002，音乐乙)、H3(ID4003，舞蹈丙)；账号昵称与ID均按所列当前资料登记，另有同名公会G2(ID9001)用于区分公会与主播标识','初始仅选中H3；没有其他可选账号、资料变化或并发选择修改，查询服务正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]).flatMap(x=>x.来源);
 const make=(point,steps,result,extra=[],obs)=>({执行角色:'查询G1违规记录的公会长C1本人',目标端:'公会App',入口:page.file,...(obs?{页面:[obs]}:{}),验证子项:point,场景:`验证C1从违规页进入多选主播页后${point}的业务结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='按主播名称或主播 ID 模糊匹配')return [make('违规选择按昵称局部匹配',['在搜索主播昵称或ID输入框输入“音乐”','查看搜索结果'],'搜索结果仅包含H1、H2'),make('违规选择按主播ID局部匹配',['在搜索主播昵称或ID输入框输入“300”','查看搜索结果'],'搜索结果仅包含H1、H2')];
 if(r.条款==='主播账号唯一标识')return [make('违规选择显示主播ID而非公会ID',['清空搜索输入框','查看H1行主播ID'],'H1行主播ID为3001')];
 if(r.条款==='搜索结果人数与当前已选主播数分别显示')return [make('违规搜索人数采用两个匹配账号',['输入搜索词“音乐”','查看结果人数'],'结果人数为2人'),make('违规已选人数不采用搜索人数',['输入搜索词“音乐”','查看已选人数'],'已选人数为1人')];
 if(r.条款==='支持多选，全选全部主播')return [make('违规主播全选包含全部三名',['清空搜索词','点击全选主播','查看已选人数'],'已选人数为3人')];
 if(r.条款==='全部选中后切换取消全选')return [make('违规主播全部选中切换取消全选',['清空搜索词','点击全选主播','查看全选按钮'],'全选按钮切换为取消全选'),make('违规主播取消全选清除选择',['清空搜索词','点击全选主播','点击取消全选','查看已选人数'],'已选人数为0人')];
 if(r.条款==='支持多选')return [make('违规主播H1H2可同时选中',['清空搜索词','点击H3取消其选择','点击H1','点击H2','查看选中标记'],'选中标记同时存在于H1、H2')];
 if(r.条款==='完成后返回违规记录或直播记录，回填主播并保留其他筛选条件')return [make('违规多选完成回填两名主播',['清空搜索词','点击H3取消选择','点击H1','点击H2','完成选择','查看违规记录页主播筛选'],'违规记录页已选主播为H1、H2',[],'guild-all-violations.html'),make('违规多选返回保留账号违规范围',['清空搜索词','点击H1','完成选择','查看违规记录页违规范围'],'违规范围仍为账号违规',[],'guild-all-violations.html'),make('违规多选返回保留日期起止',['清空搜索词','点击H1','完成选择','查看违规记录页日期范围'],'日期范围仍为2026年10月11日至12日',[],'guild-all-violations.html')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-violation-selector.mjs`)}));
