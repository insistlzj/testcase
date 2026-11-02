import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(!['BR-AC2AE76FF896E1','BR-3B74BA7848CED4'].includes(r.规则标识))return [];
 const items=[],proof=currentPageEvidence(['admin-recharge-package-detail.html']);
 for(const [field,price,region]of [['价格','6.00','ID'],['地区','5.00','MY']]){
  const pre=['平台管理员A1本人已登录且有充值套餐编辑权限；当前在既有K1(ID4001)编辑表单；K1为常规套餐、已上架、排序1、有效PNG封面，限购及有效时间不限','K1原已保存双平台配置：iOS商品luma.ios100，Android商品luma.android100；两商品已登记为同一档位，价格均5.00 USD、币种USD、地区ID；两平台充值金币100、赠送金币10',`本轮开发者测试账号另提供可选Android商品luma.androidMismatch${field==='价格'?'Price':'Region'}：与iOS商品档位和币种相同，价格${price} USD、地区${region}；本条仅${field}不一致，商品ID未绑定其他套餐，其他条件有效`,'本条不改变iOS商品、金币和其他公共配置；保存及详情读取服务正常且同步，没有并发商品绑定、修改或订单；刷新K1会从服务读取已保存配置'];
  const steps=[`选择Android商品luma.androidMismatch${field==='价格'?'Price':'Region'}`,'输入Android充值金币100','输入Android赠送金币10','点击保存按钮'];
  for(const [point,last,result]of [
   [`双平台${field}不同保存提示不一致`,['查看本次保存提示'],'页面提示所选双平台商品配置不一致'],
   [`双平台${field}不同不覆盖原商品`,['刷新K1详情','查看K1已保存的Android商品ID'],'K1已保存的Android商品ID仍为luma.android100']
  ])items.push({执行角色:'编辑充值套餐的平台管理员A1本人',目标端:'管理后台',页面:['admin-recharge-package-detail.html'],入口:index.页面['admin-recharge-package-detail.html'].file,入口证据:proof,验证子项:point,场景:'验证双平台商品可观察属性不一致时的提示与持久化拦截',用例类型:'异常用例',用例契约:{前置条件:pre,操作步骤:[...steps,...last],预期结果:[result]}});
 }
 return items;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-dual-platform-package-price-region-mismatch.mjs`)}));
