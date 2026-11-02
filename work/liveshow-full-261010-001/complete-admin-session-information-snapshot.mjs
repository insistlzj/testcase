import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-live-detail.html'||r.条款!=='场次 ID、主播、房型、标题和时间取本场快照')return [];
 const base=['平台管理员A1正常登录，具备场次S1详情查看权限，当前位于已结束场次S1的详情页，数据已同步且无并发变更','S1主播H1(ID2001)，房型为门票房，标题“旧场主题甲”，2026年10月11日09:00开播、10:00结束；场次快照完整','同一主播直播间ID9001长期不变，但2026年10月12日新建场次S2为普通房、标题“新场主题乙”；S1与S2场次ID互不相同，当前仍查看S1'];
 return [['场次ID','S1'],['主播ID','2001'],['房型','门票房'],['标题','旧场主题甲'],['开播时间','2026年10月11日09:00'],['结束时间','2026年10月11日10:00']].map(([field,value])=>({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:`后台历史场次${field}保留本场快照`,场景:`验证后台查看S1时${field}不会使用同主播S2的当前数据`,用例类型:'功能需求',用例契约:{前置条件:base,操作步骤:[`查看S1详情中的${field}`],预期结果:[`${field}为${value}`]}}));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-session-information-snapshot.mjs`)}));
