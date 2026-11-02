import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='公会App'||r.规则标识!=='BR-2A7DE7921869BB')return [];
 return [['主播名称','主播乙'],['主播ID','2002']].map(([field,value])=>({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,入口证据:currentPageEvidence(['guild-host-data.html','guild-host-select.html']),验证子项:`单主播业绩顶部${field}采用所选H2`,场景:'验证主播业绩单主播范围顶部标识保留所选账号',用例类型:'功能需求',用例契约:{前置条件:['C1正常登录且管理启用公会G1；H1(ID2001,主播甲)和H2(ID2002,主播乙)为G1有效主播，当前可查看两人的直播业绩，查询正常没有并发昵称或关系变化','本条在直播记录的主播选择页仅勾选H2并完成选择，当前日期范围2026年10月11日至12日；H1和H2在范围内各有已结束场次，但本次只选中H2'],操作步骤:['查看当前仅选中H2的直播记录页',`查看页面顶部主播标识的${field}`],预期结果:[`页面顶部${field}为${value}`]}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-single-host-list-heading.mjs`)));
