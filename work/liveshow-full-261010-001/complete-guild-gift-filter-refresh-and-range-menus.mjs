import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],file=r.页面[0],proof=currentPageEvidence([file,'guild-operation-account-select.html']);
 const pre=['公会长C1本人正常登录，管理启用公会G1；有本会运营数据及经营数据查看权限，当前业务日期为2026年10月13日；服务正常，无并发资料、送礼或关系变更'];
 const add=(point,steps,result,data=[])=>items.push({执行角色:'公会长C1本人',目标端:'公会App',页面:[file],入口:page.file,入口证据:proof,验证子项:point,场景:'验证公会数据范围菜单和实际筛选变化后的单项结果',用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...data],操作步骤:steps,预期结果:[result]}});
 if(file==='guild-operation-gift-records.html'&&r.条款==='筛选变化 -> 刷新汇总和列表'){
  const data=['G1仅有运营账号O1(ID5001，运营甲，登录账号AlphaOp01)和O2(ID5002，运营乙，登录账号BetaOp02)；10月11日O1成功普通礼物R1单价10、数量2、消费20金币；10月12日O1成功定制礼物R2单价30、数量1、消费30金币，O2成功普通礼物R3单价20、数量2、消费40金币；全部使用虚拟金币','10月12日O1另有失败送礼R4消费示例999金币；G2运营O3同日成功R5消费888金币；没有其他成功送礼记录；数据均已同步','本条从独立送礼记录入口进入，初始日期今日10月13日，无当天送礼记录；初始选中全部运营账号'];
  const custom=['进入G1运营送礼记录页','点击快捷日期入口','选择自定义','选择开始日期2026年10月11日','选择结束日期2026年10月12日','点击日期范围确认按钮'];
  for(const [name,steps,records,count,amount]of [['十一至十二日',custom,'R1、R2、R3',3,90],['仅十二日',[...custom,'点击快捷日期入口','选择自定义','选择开始日期2026年10月12日','选择结束日期2026年10月12日','点击日期范围确认按钮'],'R2、R3',2,70],['仅O1',[...custom,'点击运营账号筛选入口','取消勾选运营乙(BetaOp02)','点击完成按钮'],'R1、R2',2,50]]){
   add(`运营筛选${name}刷新送礼列表`,[...steps,'查看全部送礼记录集合'],`成功送礼记录集合为${records}`,data);
   add(`运营筛选${name}刷新送礼次数`,[...steps,'查看总送礼次数'],`总送礼次数为${count}次`,data);
   add(`运营筛选${name}刷新消费总额`,[...steps,'查看总消费金币'],`总消费金币为${amount}虚拟金币`,data);
  }
 }
 if(file==='guild-income.html'&&r.条款==='本周、上周、本月、上月、自定义，默认本月')for(const choice of ['本周','上周','本月','上月','自定义'])add(`经营日范围提供${choice}选项`,['进入G1经营数据页','点击日数据页签','点击日快捷日期入口',`查看${choice}选项`],`日范围菜单提供${choice}选项`);
 if(file==='guild-income.html'&&r.条款==='近半年、近一年、自定义，默认近半年')for(const choice of ['近半年','近一年','自定义'])add(`经营月范围提供${choice}选项`,['进入G1经营数据页','点击月数据页签','点击月快捷日期入口',`查看${choice}选项`],`月范围菜单提供${choice}选项`);
 return items;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-gift-filter-refresh-and-range-menus.mjs`)}));
