import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-AC2AE76FF896E1','BR-3B74BA7848CED4'].includes(r.规则标识))return [];
 const pre=['平台管理员A1本人正常登录且有充值套餐编辑权限；当前既有K1(ID4001)为常规上架套餐，排序1、有效PNG封面、限购和有效时间不限；无并发修改或商品绑定',
 'K1原已保存iOS商品luma.ios100及Android商品luma.android100；有效商品档位相同、数值价格均5.00、币种USD、地区ID；双方充值金币100、赠送金币10',
 '本轮商品目录测试服务准备Android候选luma.androidCurrencyMismatch：沿用同一商品档位及地区ID、数值价格5.00，但返回币种IDR，与iOS商品USD不同；候选未绑定其他套餐；该异常目录数据仅用于币种一致性拦截，不宣称是真实商店可售配置或允许用IDR结算',
 '商品选择与保存服务正常；本条仅替换Android商品，其他字段均有效且不变；刷新K1从服务读取持久化配置'];
 const steps=['进入K1充值套餐详情','选择Android商品luma.androidCurrencyMismatch','输入Android充值金币100','输入Android赠送金币10','点击保存按钮'];
 return [
  {point:'双平台币种不同保存提示不一致',last:['查看本次保存提示'],result:'页面提示所选双平台商品配置不一致'},
  {point:'双平台币种不同不覆盖原商品',last:['刷新K1详情','查看已保存的Android商品ID'],result:'K1已保存的Android商品ID仍为luma.android100'}
 ].map(x=>({执行角色:'编辑充值套餐的平台管理员A1本人',目标端:'管理后台',入口:index.页面['admin-recharge-package-detail.html'].file,页面:['admin-recharge-package-detail.html'],验证子项:x.point,场景:'验证异常商品目录币种不一致时的保存拦截',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[...steps,...x.last],预期结果:[x.result]},入口证据:currentPageEvidence(['admin-recharge-package-detail.html'])}));
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-package-currency-mismatch.mjs`)}));
