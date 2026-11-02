import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-refund-order.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const items=[],proof=currentPageEvidence(['admin-refund-order.html']);
 const data=['平台管理员A1本人正常登录且有退款订单查询和导出权限；业务日期2026年10月14日；服务正常，无并发退款及订单变更',
 'U1(ID1001)有支付成功订单RC1001、RC1002，U2(ID1002)有支付成功订单RC1003、RC1004；四笔原订单各自仅退款一次，退款前均未退款；RC1001、RC1002渠道DANA，RC1003渠道App Store，RC1004渠道Google Play',
 'RC1001手动退款已于2026年10月13日09:00完成，RC1002拒付已于10月13日10:00完成，RC1003 Apple退款已于10月13日11:00完成，RC1004 Google退款已于10月13日12:00完成；四笔各自支付时间10月12日08:00，退款申请或渠道事件开始时间分别为本次完成时间前十分钟；四笔实付金额依次为5、6、7、8USD；系统真实处理完成且数据已同步',
 '另有U1支付成功但未发生退款的RC1999；退款列表除上述四笔已完成退款外没有其他退款记录；各样本使用系统实际生成的退款单号，不预设其格式'];
 const add=(point,steps,result,extra=[])=>items.push({执行角色:'平台管理员A1本人',目标端:'管理后台',页面:['admin-refund-order.html'],入口:page.file,入口证据:proof,验证子项:point,场景:'验证真实完成退款的列表字段和当前筛选导出结果',用例类型:'逻辑校验',用例契约:{前置条件:[...data,...extra],操作步骤:steps,预期结果:[result]}});
 const base=['进入退款订单列表','点击重置按钮','点击查询按钮'];
 if(r.条款==='退款完成时生成，全局唯一'){
  add('四笔不同渠道退款均生成非空单号',[...base,'查看RC1001至RC1004各行的退款单号'],'四笔已完成退款的退款单号均非空');
  add('跨用户渠道退款单号互不重复',[...base,'查看四行退款单号并逐一比较'],'四笔已完成退款的退款单号两两不同');
 }
 if(r.条款==='仅记录已完成结果及完成时间'){
  for(const [kind,order,time]of [['手动','RC1001','09:00'],['拒付','RC1002','10:00'],['Apple','RC1003','11:00'],['Google','RC1004','12:00']]){
   const steps=['进入退款订单列表','点击重置按钮',`输入原充值订单号${order}`,'点击查询按钮'];
   add(`${kind}退款列表状态只取已完成`,[...steps,'查看对应行退款状态'],'对应退款记录状态为已完成');
   add(`${kind}退款时间采用真实完成时点`,[...steps,'查看对应行退款时间'],`对应退款记录时间为2026年10月13日${time}`);
  }
  add('未发生退款的支付订单不列为退款',['进入退款订单列表','点击重置按钮','输入原充值订单号RC1999','点击查询按钮','查看退款记录数量'],'退款记录数量为0');
 }
 if(r.条款==='导出当前结果，表头及顺序与列表一致（不含“操作”列）'){
  for(const [name,filter,orders]of [['U1',['输入用户ID1001'],'RC1001、RC1002'],['Google',['选择退款渠道Google Play'],'RC1004']]){
   const steps=['进入退款订单列表','点击重置按钮',...filter,'点击查询按钮','查看并记录当前全部结果行及表头顺序','点击导出按钮','打开本次下载的导出文件'];
   add(`退款${name}筛选导出当前记录`,[...steps,'查看导出全部原充值订单号'],`导出原充值订单集合为${orders}`);
   add(`退款${name}导出表头顺序对应列表`,[...steps,'将导出表头顺序与列表扣除操作列后的顺序比较'],'导出表头及顺序与当前列表除操作列之外完全一致');
   add(`退款${name}导出不包含操作列`,[...steps,'查看导出文件是否存在操作列'],'导出文件不包含操作列');
  }
 }
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-refund-completed-list-and-export.mjs`)}));
