import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const key=r.页面[0];if(!['guild-operation-account-detail.html','guild-operation-gift-records.html'].includes(key))return [];
 const out=[],base=['公会长C1(ID1001)本人正常登录，当前管理G1且有运营账号数据查看权限；G1仅有有效运营账号O1(ID2001)和O2(ID2002)，本条没有新增送礼或权限变化','筛选页当前业务日期2026年10月12日；已有成功送礼R1(O1，11/10/2026 10.00)、R2(O1，12/10/2026 10.00)、R3(O2，11/10/2026 11.00)、R4(O2，12/10/2026 11.00)，均为单价10金币、数量1的普通礼物；没有其他成功送礼记录'],add=(point,steps,result,extra={},pre=[])=>out.push({执行角色:'公会长本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会运营数据${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(key==='guild-operation-account-detail.html'&&['点击进入对应送礼记录','点击日期消费 -> 进入送礼记录并带入账号和日期'].includes(r.条款)){
  const target='guild-operation-gift-records.html',extra={页面:[target],入口:index.页面[target].file,入口证据:extraction.规则.filter(x=>x.页面[0]===target&&/支持多选|每行一笔/.test(x.条款)).flatMap(x=>x.来源)},steps=['进入运营账号O1详情','点击11/10/2026日期消费行'];
  add('消费日期行打开送礼记录页',[...steps,'查看当前页面'],`当前页面为${index.页面[target].name}`,extra);
  add('消费日期行只带入本账号本日',[...steps,'查看成功送礼记录列表'],'成功送礼记录列表仅包含R1',extra);
 }
 if(key==='guild-operation-gift-records.html'&&r.条款==='默认全部运营账号、今日'){
  const pre=['本次从运营工具的送礼记录入口首次进入，不从单个账号或日期消费行带入参数，未保存其他筛选偏好'];
  add('送礼记录独立入口默认今日',['进入送礼记录页','查看当前快捷日期'],'当前快捷日期为今日',{},pre);
  add('送礼记录独立入口默认全部账号',['进入送礼记录页','点击选择运营账号入口','查看当前账号筛选范围'],'当前账号筛选范围为全部运营账号',{},pre);
  add('送礼默认仅列本日各账号记录',['进入送礼记录页','查看当前成功送礼记录列表'],'当前成功送礼记录列表仅包含R2、R4',{},pre);
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-operation-date-navigation-and-defaults.mjs`)}));
