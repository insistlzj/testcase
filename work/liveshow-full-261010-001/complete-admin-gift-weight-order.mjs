import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-gift-detail.html'||r.条款!=='整数，数值越大越靠前')return [];
 return ['普通','定制'].map(kind=>{
 const target=kind==='普通'?'admin-gift-list.html':'admin-custom-gift.html';
 const proof=extraction.规则.filter(x=>x.页面[0]===target&&/排序|单价/.test(x.条款)).flatMap(x=>x.来源);
 return {执行角色:`具有${kind}礼物维护权限的平台管理员A1本人`,目标端:'管理后台',入口:page.file,页面:[target],验证子项:`${kind}礼物提高排序权重后前移`,场景:`验证A1将${kind}礼物G1权重提高至G2以上后当前列表的顺序`,用例类型:'逻辑校验',用例契约:{前置条件:[`平台管理员A1本人已登录并有${kind}礼物维护权限；仅有同类型G1(ID1001，礼物甲)和G2(ID1002，礼物乙)，两者均上架，G1权重1、G2权重2，原列表G2在G1前`,`G1、G2四语名称、必填图标资源及价格均已有效保存${kind==='定制'?'，生效时间2026年10月13日10:00、失效时间2026年10月14日10:00':''}；保存查询服务正常，无并发配置或状态变化`],操作步骤:['进入G1礼物详情','点击编辑入口','输入排序权重3','点击保存按钮',`点击${kind}礼物导航入口`,'查看G1和G2的列表顺序'],预期结果:['礼物列表中G1排在G2之前']},入口证据:proof};
 });
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-gift-weight-order.mjs`)}));
