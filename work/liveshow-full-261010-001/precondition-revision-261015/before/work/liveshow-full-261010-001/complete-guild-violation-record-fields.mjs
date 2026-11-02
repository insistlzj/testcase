import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-all-violations.html')return [];
 const pre=['公会长C1本人正常登录，管理启用G1(ID2001)，有违规记录查看权限；H1(ID3001，主播甲)及H2(ID3002，主播乙)属于G1；当前已进入违规页，主播筛选为全部，日期范围包含2026年10月11日至12日','已登记平台记录：直播间违规V1属于H1，举报时间2026年10月11日10:00，事件发生10:50，处理结果警告；直播间违规V2属于H2，举报时间11:00，事件发生09:00，处理结果关闭场次','账号违规V3属于H1，发生时间2026年10月12日12:00，举报时间08:00，处理结果账号封禁；账号违规V4属于H2，发生时间13:00，举报时间07:00，处理结果关闭直播权限；另有H2直播间违规V5举报于10月11日09:00，未有处置结果','本条只查询上述已登记记录，不在公会端执行平台处置；各记录的合法形成条件由受控测试数据保证，没有其他记录、处置更新或并发主播变更，查询及同步正常'];
 const proof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&/违规或账号违规|举报时间|处理结果|筛选变化/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,scope,steps,result)=>({执行角色:'查看G1违规记录的公会长C1本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证C1查询${scope}记录时${point}的字段结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['点击违规范围选择器',`选择${scope}`,...steps],预期结果:[result]},入口证据:proof});
 if(r.条款==='直播间违规显示举报时间，账号违规显示发生时间')return [make('直播违规时间不采用事件发生时点','直播间违规',['查看V1的举报时间'],'V1举报时间对应2026年10月11日10:00'),make('账号违规时间不采用举报时点','账号违规',['查看V3的发生时间'],'V3发生时间对应2026年10月12日12:00')];
 if(r.条款==='按该时间倒序')return [make('直播违规按举报时间降序','直播间违规',['查看V1、V2、V5的记录顺序'],'记录顺序为V2、V1、V5'),make('账号违规按发生时间降序','账号违规',['查看V3与V4的记录顺序'],'记录顺序为V4、V3')];
 if(r.条款==='警告、关闭场次、关闭直播权限、账号封禁等')return [['V1','直播间违规','警告'],['V2','直播间违规','关闭场次'],['V3','账号违规','账号封禁'],['V4','账号违规','关闭直播权限']].map(([id,scope,result])=>make(`公会违规${id}展示实际处置结果`,scope,[`查看${id}处理结果`],`${id}处理结果为${result}`));
 if(r.条款==='无处置结果显示“-”')return [make('公会违规无处置使用占位','直播间违规',['查看V5处理结果'],'V5处理结果为“-”')];
 if(r.条款==='直播间违规或账号违规')return [make('直播违规范围不混入账号记录','直播间违规',['查看当前记录名单'],'当前记录名单仅包含V1、V2、V5'),make('账号违规范围不混入直播记录','账号违规',['查看当前记录名单'],'当前记录名单仅包含V3、V4')];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-violation-record-fields.mjs`)}));
