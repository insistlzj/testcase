import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],out=[],records=key==='guild-host-data.html',label=records?'直播记录':'违规记录';
 if(!['guild-host-data.html','guild-all-violations.html'].includes(key))return out;
 const add=(point,pre,steps,result,extra=[])=>out.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[key,...extra],入口:page.file,入口证据:currentPageEvidence([key,'guild-violation-host-select.html',...extra]),验证子项:point,场景:`验证本公会${point}`,用例类型:'功能需求',用例契约:{前置条件:['公会长C1本人正常登录且管理启用公会G1；本公会主播H1(ID1001，Alpha)、H2(ID1002，Beta)、H3(ID1003，Gamma)均在会，G2主播H4(ID1004，Delta)不属于G1；C1具有本条查询权限；当前业务日期2026年10月13日，无并发关系或记录变更',...pre],操作步骤:steps,预期结果:[result]}});
 const selection=['点击主播选择入口','点击取消全选','点击H1选择行','点击H2选择行','点击选择完成入口'];
 const data=records?'G1在2026年10月12日每名主播分别只有一场已结束直播S1、S2、S3，分别属于H1、H2、H3，开播时间均10月12日12:00；G2的H4同日有S4；所有场次ID可核对，无同范围其他场次':'G1在2026年10月12日每名主播分别只有一笔账号违规V1、V2、V3，分别属于H1、H2、H3，发生时间均10月12日12:00；G2的H4同日有账号违规V4；所有记录有可核对对象和时间，无同范围其他记录';
 if(['BR-B274A91A8A170A','BR-32CA43E23E8A8B'].includes(r.规则标识)){
  add(`${label}首次进入默认选择全部本会主播`,[data,'本次从公会首页首次进入，没有上次选择或上游传入的主播条件'],[`进入本公会${label}页`,'查看当前已选主播集合'],'已选主播集合为H1、H2、H3');
  add(`${label}选择两名主播回填已选人数`,[data], [`进入本公会${label}页`,...selection,'查看已选人数'],'已选主播人数为2');
  add(`${label}选择两名主播仅保留对应记录`,[data], [`进入本公会${label}页`,...(!records?['选择账号违规范围']:[]),'选择自定义起止日期均为2026年10月12日','点击日期确认按钮',...selection,`查看当前${label}对象集合`],`当前记录集合仅为${records?'S1、S2':'V1、V2'}`);
 }
 if(r.规则标识==='BR-F25702ABA460B9'){
  add('直播记录多选回填保留自定义日期范围',[data],['进入本公会直播记录页','选择自定义起止日期均为2026年10月12日','点击日期确认按钮',...selection,'查看当前起止日期'],'当前起止日期均为2026年10月12日');
  add('直播记录多选回填保留两名主播',[data],['进入本公会直播记录页',...selection,'查看当前已选主播集合'],'当前已选主播集合为H1、H2');
 }
 if(r.规则标识==='BR-47ED2C5DCD24D9')add('违规记录未选主播提示选择主播',[data],['进入本公会违规记录页','点击主播选择入口','点击取消全选','点击选择完成入口','查看本次未选择提示'],'提示选择主播');
 if(r.规则标识==='BR-374BD5E2A1BA94')add('违规记录点击H2进入本人所管主播详情',[data],['进入本公会违规记录页','选择账号违规范围','选择自定义起止日期均为2026年10月12日','点击日期确认按钮','点击V2的主播H2入口','查看主播详情的主播ID'],'当前主播详情ID为1002',['guild-host-detail.html']);
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-multiple-host-filter-observers.mjs`)));
