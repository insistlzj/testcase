import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='recharge.html'||r.条款!=='当前套餐实际支付金额，单位 USD，保留两位小数')return [];
 return [[10,'10.00'],[10.5,'10.50'],[10.55,'10.55']].map(([value,shown])=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:`充值套餐价格${value}显示两位小数`,场景:`验证常规可购套餐P1价格为${value}美元时的价格格式`,用例类型:'逻辑校验',用例契约:{前置条件:['普通用户U1本人正常登录且账号正常，当前可进入本人充值页，非运营账号；无并发充值、商品变更或其他账号切换',`当前可购买上架常规套餐P1，后台价格为${value} USD，基础100金币，赠送20金币；P2价格不同，本条只观察P1，不发起实际支付`],操作步骤:['进入本人充值页','查看P1套餐的价格及支付按钮金额'],预期结果:[`P1价格金额显示${shown} USD`]}}));
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-package-price-format.mjs`)}));
