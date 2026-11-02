import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-host-data.html'||r.条款!=='点击直播场次 -> 进入「直播场次详情」，带入主播 ID、日期和场次 ID')return [];
 const pre=['公会长C1正常登录且当前管理启用公会G1，H1(ID3001)与H2(ID3002)均在G1；当前可查看本公会的历史直播记录，关系与记录均无并发变更','当前日期筛选包含2026年10月12日和2026年10月13日，主播筛选为全部；H1场次S1(ID5001)主题场次甲，开播于2026年10月12日10:05且已结束，H1另有2026年10月13日的S2(ID5002)主题场次乙，H2在2026年10月12日另有S3(ID5003)主题场次丙；三个场次均发生于各自有效G1关系期间'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-live-gift-detail.html'&&['场次信息字段'].includes(x.章节)).flatMap(x=>x.来源);
 return [['场次列表点击S1保留场次ID','场次ID','场次详情的场次ID为5001'],['场次列表点击S1保留主播ID','主播ID','场次详情的主播ID为3001'],['场次列表点击S1保留开播时间','开播时间','场次详情的开播时间对应2026年10月12日10:05']].map(([point,field,result])=>({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,页面:['guild-live-gift-detail.html'],验证子项:point,场景:`验证在多主播多场次的记录中选中S1后核对${field}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入当前公会直播记录页','点击H1在2026年10月12日10:05开始的场次甲记录',`查看直播场次详情的${field}`],预期结果:[result]},入口证据:proof}));
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-session-detail-identity.mjs`)}));
