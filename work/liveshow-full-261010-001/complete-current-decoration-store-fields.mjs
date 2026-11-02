import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-decoration-store-fields.mjs';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,ex,index){
 if(r.规则标识!=='BR-08A964C50DC50D')return [];
 const products=[['头像框','P1','头像框甲',100,'14/10/2026-13/11/2026'],['聊天气泡','P2','气泡乙',200,'15/10/2026-14/11/2026'],['勋章','P3','勋章丙',300,'16/10/2026-15/11/2026']];
 const base=['普通非运营用户U1(ID1001)本人正常登录，当前中文，真实金币余额1000；当前业务日期2026年10月14日，无购买、佩戴或配置并发变化','平台当前商城仅有允许购买且上架的P1头像框甲、P2气泡乙、P3勋章丙，三项类型、资源和四语名称配置合法，U1都尚未获得，商品与资源查询正常','外部准备：具备道具配置权限的平台管理员已于10月14日实际保存P1价格100金币、期限10月14日至11月13日，P2价格200金币、期限10月15日至11月14日，P3价格300金币、期限10月16日至11月15日；本条仅观察商城显示，不在未来可佩戴日期之前测试佩戴'];
 const proof=currentPageEvidence(['my-decoration.html','views/my-decoration/store.html','admin-prop-detail.html']);
 const out=[];
 for(const [type,id,name,price,period] of products){
  const steps=['进入本人我的装扮页','点击装扮商城分类','点击'+type+'商品分类'];
  for(const [label,view,result] of [['类型列表','商品列表','当前'+type+'商品列表仅包含'+id+'的'+name],['名称',''+id+'名称',id+'的名称为'+name],['可佩戴期限',''+id+'可佩戴期限值',id+'的可佩戴期限值为'+period],['金币价格',''+id+'金币价格',id+'的金币价格为'+price+'金币']])out.push({执行角色:'普通用户U1本人',目标端:'用户App',页面:['my-decoration.html'],入口:index.页面['my-decoration.html'].file,验证子项:type+'商城'+label+'取当前商品',场景:'验证装扮商城按所选类型展示当前商品配置',用例类型:'逻辑校验',入口证据:proof,用例契约:{前置条件:base,操作步骤:[...steps,'查看'+view],预期结果:[result]}});
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));
