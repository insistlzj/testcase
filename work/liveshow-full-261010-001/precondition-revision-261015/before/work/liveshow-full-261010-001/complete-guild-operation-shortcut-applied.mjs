import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-operation-account-detail.html'||r.条款!=='随快捷日期或自定义日期更新')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='guild-operation-account-detail.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return ['今日','昨日','本周','上周','本月','上月','自定义'].map(choice=>({执行角色:'公会长本人',目标端:'公会App',页面:['guild-operation-account-detail.html'],入口:index.页面['guild-operation-account-detail.html'].file,验证子项:`运营详情应用${choice}日期范围`,场景:`验证运营账号消费明细应用${choice}筛选`,用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:['公会长A1本人已登录有效公会G1；O1(ID5001)是当前G1运营账号；业务时钟固定为2026年10月13日18:00:00；服务正常，无并发消费或资料变更',`O1详情当前已应用${choice==='自定义'?'本月':'自定义2026年10月11日至10月12日'}范围；本条只观察筛选起止日期，不约定周起始日或零数据行展示方式`],操作步骤:['进入O1(ID5001)运营账号详情','点击快捷日期按钮',`点击${choice}选项`,...(choice==='自定义'?['选择开始日期2026年10月11日','选择结束日期2026年10月12日','点击日期范围确认按钮']:[]),'查看消费明细当前筛选起止日期'],预期结果:[choice==='自定义'?'消费明细当前筛选范围为2026年10月11日至2026年10月12日':`消费明细当前筛选范围为业务日期2026年10月13日对应的${choice}范围`]}}));
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-operation-shortcut-applied.mjs`)}));
