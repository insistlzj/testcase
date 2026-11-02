import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='admin-refund-order.html'||r.条款!=='查看 -> 进入原充值订单详情'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['admin-refund-order.html','admin-recharge-order-detail.html']);
 for(const [kind,type,channel,refund,order,paid,base,bonus]of [['手动','手动退款','DANA','RF1001','RC1001',5,500,50],['拒付','被动退款','DANA','RF1002','RC1002',6,600,60],['Apple','被动退款','App Store','RF1003','RC1003',7,700,70],['Google','被动退款','Google Play','RF1004','RC1004',8,800,80]]){
  const pre=['平台管理员A1本人已登录且具有退款订单和充值详情查询权限；统一业务日期2026年10月14日；订单服务正常，无并发退款、支付或资料变化',`U1(ID1001)原订单${order}已支付成功并到账，套餐标价${paid+1}USD、实际支付${paid}USD、基础金币${base}及赠送金币${bonus}；另有同一U1订单RC9999实付9USD和另一用户U2订单RC8888实付8USD，均不属于本次退款`,`本次已成功全额退款，唯一退款单${refund}对应原订单${order}，类型${type}，渠道${channel}；实际退款完成时点2026年10月13日11:00，原支付时点10月12日09:00，原订单到账${base+bonus}金币已扣回；手动退款有管理员核对原因，其他类型由相应渠道或拒付事件完成`];
  for(const [field,last,result]of [['订单号','查看原充值订单号',`充值详情订单号为${order}`],['实付金额','查看实付金额',`充值详情实付金额为${paid}USD`],['总到账金币','查看原订单总到账金币',`充值详情原总到账金币为${base+bonus}金币`],['退款单号','查看退款记录单号',`充值详情退款记录单号为${refund}`],['退款金额','查看退款金额',`充值详情退款金额为${paid}USD`],['扣回金币','查看退款扣回金币',`充值详情扣回金币为${base+bonus}金币`]])items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-recharge-order-detail.html'],入口:index.页面['admin-recharge-order-detail.html'].file,入口证据:proof,验证子项:`${kind}退款查看关联原单${field}`,场景:'验证选择指定退款单后详情与对应原支付、到账及退款单逐字段一致',用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:['进入退款订单列表','点击重置按钮',`输入退款单号${refund}`,'点击查询按钮',`点击${refund}所在行的详情入口`,last],预期结果:[result]}});
 }
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-refund-original-order-navigation.mjs`)}));
