import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-income.html'||r.条款!=='点击日数据行 -> 进入主播业绩并带入日期'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['guild-income.html','guild-income-day-detail.html']);
 for(const date of ['2026年10月11日','2026年10月13日','2026年10月14日']){
  const steps=['进入G1经营数据页','点击日数据页签','点击日快捷日期入口','选择自定义','选择开始日期2026年10月11日','选择结束日期2026年10月14日','点击日期范围确认按钮',`点击${date}日数据行`];
  const add=(point,last,result)=>items.push({执行角色:'公会长C1本人',目标端:'公会App',页面:['guild-income-day-detail.html'],入口:index.页面['guild-income-day-detail.html'].file,入口证据:proof,验证子项:point,场景:'验证经营日列表选中日期准确传递到对应主播业绩页',用例类型:'业务流程',用例契约:{前置条件:['公会长C1本人正常登录，管理启用公会G1且有经营和主播业绩查看权限；业务日期2026年10月14日，服务正常，无并发关系或数据变更','H1(ID1001)在上述三日均属于G1并各有一场已完成且统计同步的普通直播；10月11日09:00至10:00、10月13日09:00至10:00、10月14日09:00至10:00；本人操作时点10月14日12:00；三日经营列表都有对应可点击数据行'],操作步骤:[...steps,last],预期结果:[result]}});
  add(`经营日${date.slice(5)}进入正确日期`,'查看目标主播业绩页的当前日期',`主播业绩页当前日期为${date}`);
  if(date!=='2026年10月14日')add(`经营日${date.slice(5)}进入显示历史`,'查看目标主播业绩页历史标记','主播业绩页显示历史标记');
 }
 return items;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-income-day-row-date-navigation.mjs`)}));
