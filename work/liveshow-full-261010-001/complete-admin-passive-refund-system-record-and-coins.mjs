import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-recharge-order-detail.html'||r.条款!=='被动退款成功后由系统记录退款单并扣回金币'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['admin-recharge-order-detail.html','admin-refund-order.html','admin-user-list.html','admin-user-detail.html']);
 for(const [kind,channel]of [['拒付','DANA'],['Apple','App Store'],['Google','Google Play']])for(const [label,balance,after]of [['充足',200,90],['不足',50,-60]]){
  const order=`RC${kind}${label}`,action=`完成原充值订单${order}的${kind}全额退款成功事件`;
  const pre=['平台管理员A1本人正常登录，有充值订单、退款订单及用户详情查看权限；当前业务日期2026年10月14日；订单与金币服务正常，无并发退款、充值、消费或资料变化',`U1(ID1001，用户甲)的${channel}订单${order}支付成功且未退款，实付5USD，到账基础100及赠送10金币，支付时间10月12日09:00；U1当前真实金币余额${balance}；余额已包含本笔到账和此前合法成功收支，测试样本已准备且无其他处理中订单`,`外部配合：支付渠道测试服务在第三方${action}；A1本条查询前2026年10月13日11:00完成，事件真实成功且系统处理与查询同步已完成；没有后台手动退款操作`];
  const external=[{角色:'支付渠道测试服务',端:'第三方',动作:action,时点:'A1本条查询之前，2026年10月13日11:00已成功完成并同步',共同对象:`U1原充值订单${order}`,证据:[0]}];
  const add=(point,steps,result,observe)=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:[observe],入口:index.页面[observe].file,入口证据:proof,外部配合:external,验证子项:point,场景:'验证成功被动退款由系统生成对应退款记录并扣回基础和赠送金币',用例类型:'业务流程',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
  add(`${kind}退款${label}余额自动生成退款记录`,['进入退款订单列表','点击重置按钮',`输入原充值订单号${order}`,'点击查询按钮','查看对应已完成退款记录数量'],'对应原充值订单的已完成退款记录数为1','admin-refund-order.html');
  add(`${kind}退款${label}余额扣回赠送和基础`,['进入用户列表','点击重置按钮','输入用户ID1001','点击查询按钮','点击U1用户详情入口','查看U1当前真实金币余额'],`U1当前真实金币余额为${after}金币`,'admin-user-detail.html');
 }
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-passive-refund-system-record-and-coins.mjs`)}));
