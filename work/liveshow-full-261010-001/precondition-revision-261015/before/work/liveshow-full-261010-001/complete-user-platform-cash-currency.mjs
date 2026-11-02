import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.章节!=='系统概要货币政策'||r.条款!=='- 统一使用美元显示并结算')return [];
 const targets=['profile.html','recharge.html','live-room.html','order-income-detail.html'];
 const proof=extraction.规则.filter(x=>targets.includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 return ['iOS','Android'].flatMap(platform=>[
  ['recharge.html','充值页套餐支付金额',['进入U1本人我的页','点击充值入口','查看可购买常规套餐P1当前支付金额'],'P1当前支付金额为9.90美元（USD）',false],
  ['live-room.html','直播快捷充值套餐金额',['进入当前普通房S1','点击充值入口','查看快捷充值套餐P1当前支付金额'],'P1当前支付金额为9.90美元（USD）',false],
  ['order-income-detail.html','成功充值订单支付金额',['查看本人成功充值订单R1的支付金额'],'R1支付金额为9.9美元（USD）',false],
  ['order-income-detail.html','退款订单原支付金额',['查看本人退款明细R1的支付金额'],'R1原支付金额为9.9美元（USD）',true],
  ['order-income-detail.html','退款订单实际退款金额',['查看本人退款明细R1的退款金额'],'R1退款金额为9.9美元（USD）',true]
 ].map(([target,field,steps,result,refund])=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,验证子项:`${platform}现金币种${field}`,场景:'验证充值与退款对应的实际现金金额采用美元',用例类型:'功能需求',入口证据:proof,
  用例契约:{前置条件:[`普通用户U1(ID1001)本人已登录正常账号，在${platform}测试设备使用当前有效会话；当日没有并发收支、套餐变更或退款状态变化；本条只观察本人的套餐与订单`,
   '上架常规套餐P1同时启用iOS与Android，两个有效商店商品的币种、地区、类型及销售价格一致，当前均为9.90 USD，基础100、赠送20金币；商店商品及支付查询服务正常；S1是H1正在直播的普通房，U1可正常观看',
   ...(target==='order-income-detail.html'?[`本人原充值订单R1使用${platform}对应渠道成功实付9.90 USD，原套餐快照为基础100、赠送20金币；${refund?'R1现已成功整单全额退款，实际退款币种USD及金额9.90':'R1现为支付成功且未退款'}；当前通过R1${refund?'退款扣减':'充值入账'}流水打开该笔收入明细`]:[])],操作步骤:steps,预期结果:[result]}})));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-platform-cash-currency.mjs`)));
