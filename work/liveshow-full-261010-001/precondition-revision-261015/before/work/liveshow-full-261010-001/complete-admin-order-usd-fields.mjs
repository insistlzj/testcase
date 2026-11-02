import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-recharge-order-detail.html'||r.条款!=='套餐标价 / 渠道实际支付金额，USD')return [];
 return [['订单标价使用订单金额USD','订单金额','12 USD'],['订单实付使用渠道金额USD','实付金额','10 USD']].map(([point,field,value])=>({执行角色:'平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证支付成功订单P1的${field}采用本笔对应金额`,用例类型:'逻辑校验',用例契约:{前置条件:['平台管理员A1正常登录且有充值订单查看权限，当前查看普通用户U1的支付成功订单P1；不是当前套餐编辑页，不修改或退款订单','P1下单时套餐标价12 USD，渠道实际支付金额10 USD，基础100金币、赠送20金币；P2另有不同金额；当前展示数据已同步，没有并发退款、渠道回调或订单变更'],操作步骤:['进入订单P1的充值订单详情',`查看P1的${field}`],预期结果:[`P1的${field}为${value}`]}}));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-order-usd-fields.mjs`)}));
