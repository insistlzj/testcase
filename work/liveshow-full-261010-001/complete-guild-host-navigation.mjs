import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const base=['公会长C1本人正常登录公会端，当前管理启用公会G1；主播H1(ID3001)、H2(ID3002)当前均属于G1，账号正常；本条期间没有关系、权限或数据变更'];
 const item=(point,steps,result,key,extra=[])=>({执行角色:'公会长C1本人',目标端:'公会App',入口:page.file,页面:[key],验证子项:point,场景:`验证公会长选择H1后${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...extra],操作步骤:steps,预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===key&&(/主播账号唯一标识|单主播范围由顶部标识|按当前筛选起止日期/.test(x.条款))).flatMap(x=>x.来源)});
 if(r.页面[0]==='guild-member-list.html'&&r.条款==='点击主播 -> 进入主播详情')return [item('成员列表点击H1保留目标ID',['进入当前G1主播列表的在会分类','点击ID3001的H1账号行','查看主播详情的主播ID'],'主播详情的主播ID为3001','guild-host-detail.html',['当前在会列表中H1和H2均可见，无搜索条件'])];
 if(r.页面[0]==='guild-host-list.html'&&r.条款==='点击主播行 -> 进入「主播数据」')return [item('业绩列表点击H1保留目标ID',['进入当前G1主播业绩列表','点击ID3001的H1账号行','查看主播数据顶部主播ID'],'主播数据顶部主播ID为3001','guild-host-summary.html',['当前日期范围内H1和H2均有已同步的历史直播数据，列表中两行均可见'])];
 if(r.页面[0]==='guild-host-summary.html'&&r.条款==='点击主页入口 -> 进入主播详情')return [item('主播数据主页入口保留H1目标',['进入H1的主播数据页面','点击主页入口','查看主播详情的主播ID'],'主播详情的主播ID为3001','guild-host-detail.html')];
 if(r.页面[0]==='guild-host-summary.html'&&r.条款==='点击日或月数据行 -> 进入「直播记录」，带入主播和对应日期或月份')return ['日','月'].flatMap(type=>{
  const selected=type==='日'?'2026年10月12日':'2026年10月',extra=[`当前查看H1主播数据的${type}数据，${selected}数据行已存在；H1在2026年10月12日和2026年9月20日各有历史场次，H2另有同期场次，用于区分所选主播和时间范围`];
  const steps=[`进入H1主播数据的${type}数据`,`点击${selected}数据行`];
  return [item(`${type}数据行带入H1直播记录`,[...steps,'查看直播记录顶部主播标识'],'直播记录仅选中H1(ID3001)','guild-host-data.html',extra),item(`${type}数据行带入对应日期范围`,[...steps,'查看直播记录当前起止日期'],type==='日'?'当前起止日期均对应2026年10月12日':'当前日期范围对应2026年10月1日至2026年10月31日','guild-host-data.html',extra)];
 });
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-host-navigation.mjs`)}));
