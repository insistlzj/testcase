import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-B7492B01FB6B1D','BR-E56A2E78596806'].includes(r.规则标识)||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['admin-refund-order.html','admin-recharge-order-detail.html','admin-user-list.html','admin-user-detail.html','recharge.html']);
 for(const [label,base,bonus,after]of [['小于负额',20,10,-30],['正好抵清',50,10,0],['超过负额',90,10,40]]){
  const action=`在用户App充值页点击常规套餐K2价格按钮并成功完成该套餐支付`;
  items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-user-detail.html'],入口:index.页面['admin-user-detail.html'].file,入口证据:proof,验证子项:`退款负余额后充值${label}余额`,场景:'验证已扣成负数的真实金币余额被后续成功充值先行抵扣',用例类型:'业务流程',外部配合:[{角色:'普通用户U1本人',端:'用户App',动作:action,时点:'A1查询前2026年10月13日12:00成功完成且入账同步',共同对象:'U1真实金币余额及新订单RC2001',证据:[0]}],用例契约:{前置条件:[
  '平台管理员A1本人正常登录且有用户真实余额查看权限；业务日期2026年10月14日，服务正常，无并发充值、退款、消费或资料变更',
  'U1(ID1001，用户甲)的RC1001支付成功后已全额退款；退款前真实金币余额50金币，RC1001原基础100加赠送10金币全部扣回，退款完成后余额为-60金币；退款处理已经同步，没有其他待处理订单',
  `U1的当前平台有可购买的上架常规套餐K2，价格5USD，基础${base}金币和赠送${bonus}金币；U1为普通用户且正常登录，套餐配置到下单入账均未改变；本条使用新订单RC2001，仅一次成功入账，没有重复支付`,
  `外部配合：普通用户U1本人${action}；A1查询前2026年10月13日12:00成功完成且入账同步；本条不验证具体支付渠道或未登记的渠道选择控件`
  ],操作步骤:['进入用户列表','点击重置按钮','输入用户ID1001','点击查询按钮','点击U1用户详情入口','查看U1当前真实金币余额'],预期结果:[`U1当前真实金币余额为${after}金币`]}});
 }
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-negative-balance-followup-recharge.mjs`)}));
